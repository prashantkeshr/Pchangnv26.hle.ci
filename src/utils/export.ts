import type { Doc } from './doc';

export function download(name: string, data: Blob | string, type = 'text/plain') {
  const blob = typeof data === 'string' ? new Blob([data], { type: `${type};charset=utf-8` }) : data;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** Flattened [section, col…] rows shared by CSV and PNG. */
function sectionRows(s: Doc['sections'][number]): string[][] {
  if (s.rows) return s.rows.map((r) => [r.label, r.value]);
  return s.table ?? [];
}

const csvCell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
export function toCSV(doc: Doc): string {
  const out = [[doc.title], [doc.subtitle], []] as string[][];
  for (const s of doc.sections) {
    if (s.heading) out.push([s.heading]);
    if (s.columns) out.push(s.columns);
    out.push(...sectionRows(s));
    if (s.note) out.push([s.note]);
    out.push([]);
  }
  return '﻿' + out.map((r) => r.map(csvCell).join(',')).join('\r\n');
}

export const toJSON = (doc: Doc) => JSON.stringify(doc, null, 2);

const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, '\\$&');
const ymd = (y: number, m: number, d: number) => `${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`;
/** RFC 5545 line folding at 75 octets. */
function fold(line: string) {
  const enc = new TextEncoder();
  let out = '', len = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (len + n > 74) { out += '\r\n '; len = 1; }
    out += ch;
    len += n;
  }
  return out;
}
export function toICS(doc: Doc): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KAAL//Panchang//EN', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${icsText(doc.title)}`];
  doc.events.forEach((e, i) => {
    const next = new Date(Date.UTC(e.date.y, e.date.m - 1, e.date.d + 1));
    lines.push('BEGIN:VEVENT', `UID:${doc.file}-${i}@tithi.hle.co.in`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(e.date.y, e.date.m, e.date.d)}`,
      `DTEND;VALUE=DATE:${ymd(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate())}`,
      `SUMMARY:${icsText(e.title)}`, `DESCRIPTION:${icsText(e.description)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export function toHTML(doc: Doc, extraSvg = ''): string {
  const body = doc.sections.map((s) => {
    const head = s.heading ? `<h2>${esc(s.heading)}</h2>` : '';
    const thead = s.columns ? `<thead><tr>${s.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>` : '';
    const rows = s.rows
      ? s.rows.map((r) => `<tr class="${r.tone ?? ''}"><th scope="row">${esc(r.label)}</th><td>${esc(r.value)}</td></tr>`)
      : (s.table ?? []).map((r, i) => `<tr class="${s.tones?.[i] ?? ''}">${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`);
    return `${head}${rows.length ? `<table>${thead}<tbody>${rows.join('')}</tbody></table>` : ''}${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}`;
  }).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(doc.title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Serif+Devanagari:wght@600;700&display=swap" rel="stylesheet">
<style>@page{size:A4 ${doc.landscape ? 'landscape' : 'portrait'};margin:12mm}
body{font:${doc.landscape ? '9.5pt' : '10.5pt'}/1.5 'Noto Sans','Noto Sans Devanagari',sans-serif;color:#1C2238;margin:24px}
h1{font:700 18pt 'Noto Serif Devanagari',serif;margin:0;border-bottom:3px double #A92D1D;padding-bottom:4px}
h2{font:600 12pt 'Noto Serif Devanagari',serif;color:#A92D1D;margin:14px 0 4px;break-after:avoid}
table{width:100%;border-collapse:collapse}th,td{border:1px solid #BDAF90;padding:3px 7px;text-align:left;vertical-align:top;white-space:pre-line}
thead th{background:#EADFC3}tbody th{width:32%;background:#FBF6E9;font-weight:600}tr{break-inside:avoid}tr.holiday td,tr.holiday th{color:#A92D1D}
.note,.sub{font-size:9pt;color:#444B63}@media print{body{margin:0}}</style></head>
<body><h1>${esc(doc.title)}</h1><p class="sub">${esc(doc.subtitle)}</p>${extraSvg}${body}<p class="note">KAAL · tithi.hle.co.in</p></body></html>`;
}

/** Renders the document to a PNG on canvas (browser text shaping keeps Devanagari correct). */
export async function toPNG(doc: Doc): Promise<Blob> {
  await document.fonts.ready;
  const W = doc.landscape ? 1600 : 1100;
  const PAD = 40, LH = 24;
  const font = (w: number, s: number) => `${w} ${s}px 'Noto Sans Devanagari','Inter',sans-serif`;
  const cv = document.createElement('canvas');
  const g = cv.getContext('2d')!;

  const wrap = (text: string, width: number): string[] => {
    const out: string[] = [];
    for (const para of text.split('\n')) {
      let line = '';
      for (const word of para.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (g.measureText(next).width > width && line) { out.push(line); line = word; } else line = next;
      }
      out.push(line);
    }
    return out;
  };

  const paint = (draw: boolean): number => {
    let y = PAD + 30;
    g.textBaseline = 'alphabetic';
    g.font = font(700, 28);
    if (draw) { g.fillStyle = '#1C2238'; g.fillText(doc.title, PAD, y); }
    y += 28;
    g.font = font(400, 15);
    if (draw) { g.fillStyle = '#444B63'; g.fillText(doc.subtitle, PAD, y); }
    y += 18;
    for (const s of doc.sections) {
      if (s.heading) {
        y += 30;
        g.font = font(600, 19);
        if (draw) { g.fillStyle = '#A92D1D'; g.fillText(s.heading, PAD, y); }
        y += 8;
      }
      const rows = sectionRows(s);
      const all = s.columns ? [s.columns, ...rows] : rows;
      if (all.length) {
        const n = all[0]!.length;
        const inner = W - PAD * 2;
        const weights = Array.from({ length: n }, (_, i) => Math.min(40, Math.max(6, ...all.map((r) => Math.max(...(r[i] ?? '').split('\n').map((x) => x.length))))));
        const sum = weights.reduce((a, b) => a + b, 0);
        const widths = weights.map((w) => (w / sum) * inner);
        all.forEach((row, ri) => {
          const isHead = !!s.columns && ri === 0;
          g.font = font(isHead ? 600 : 400, 15);
          const cells = row.map((c, i) => wrap(c, widths[i]! - 16));
          const h = Math.max(...cells.map((c) => c.length)) * LH + 10;
          if (draw) {
            let x = PAD;
            const tone = s.rows ? s.rows[ri]?.tone : s.tones?.[ri - (s.columns ? 1 : 0)];
            cells.forEach((lines, i) => {
              g.fillStyle = isHead ? '#EADFC3' : '#FBF8F0';
              g.fillRect(x, y, widths[i]!, h);
              g.strokeStyle = '#BDAF90';
              g.strokeRect(x, y, widths[i]!, h);
              g.fillStyle = tone === 'holiday' ? '#A92D1D' : '#1C2238';
              lines.forEach((l, k) => g.fillText(l, x + 8, y + 21 + k * LH));
              x += widths[i]!;
            });
          }
          y += h;
        });
      }
      if (s.note) {
        g.font = font(400, 13);
        for (const l of wrap(s.note, W - PAD * 2)) { y += 20; if (draw) { g.fillStyle = '#444B63'; g.fillText(l, PAD, y); } }
      }
    }
    y += 34;
    g.font = font(400, 13);
    if (draw) { g.fillStyle = '#61677F'; g.fillText('KAAL · tithi.hle.co.in', PAD, y); }
    return y + PAD;
  };

  cv.width = W;
  cv.height = 10;
  const H = Math.min(Math.ceil(paint(false)), 16000);
  cv.height = H;
  g.fillStyle = '#F5EFE3';
  g.fillRect(0, 0, W, H);
  paint(true);
  return new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('PNG export failed'))), 'image/png'));
}
