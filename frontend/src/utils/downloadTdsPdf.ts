import { TechnicalSheet } from '../data/technicalSheets';
import { Product } from '../types';

const PLAIN: Record<string, string> = {
  '²': '2',
  '°': ' deg',
  '–': '-',
  '—': '-',
  '’': "'",
  '‘': "'",
  '“': '"',
  '”': '"',
  '•': '-',
};

function plain(value: string): string {
  return value.replace(/[^\x20-\x7E]/g, (char) => PLAIN[char] ?? ' ');
}

function pdfEscape(value: string): string {
  return plain(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrap(value: string, width: number): string[] {
  const words = plain(value).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > width && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

export function sheetLines(product: Product, sheet: TechnicalSheet): string[] {
  const lines = [
    'SELECTO PAINTS',
    'Technical data sheet',
    product.name,
    sheet.headline,
    '',
    'Description',
    ...wrap(sheet.summary, 90),
  ];

  if (sheet.scope) {
    lines.push('', 'Product scope', ...wrap(sheet.scope, 90));
  }

  lines.push('', 'Features');
  sheet.features.forEach((feature) => {
    lines.push(...wrap(feature.detail ? `${feature.title}: ${feature.detail}` : feature.title, 90));
  });

  lines.push('', 'Technical information');
  sheet.specs.forEach((spec) => {
    lines.push(...wrap(`${spec.label}: ${spec.value}`, 90));
  });

  if (sheet.surfaceIntro) {
    lines.push('', 'Surface preparation', ...wrap(sheet.surfaceIntro, 90));
  }
  sheet.surfaceSections.forEach((section) => {
    lines.push('', section.title);
    section.steps.forEach((step) => lines.push(...wrap(`- ${step}`, 90)));
  });

  lines.push('', 'Application');
  sheet.application.forEach((step) => lines.push(...wrap(`- ${step}`, 90)));
  sheet.applicationCues?.forEach((cue) => lines.push(...wrap(`- ${cue}`, 90)));
  if (sheet.tools?.length) {
    lines.push('', 'Tools');
    sheet.tools.forEach((tool) => lines.push(...wrap(`- ${tool}`, 90)));
  }

  lines.push('', 'Safety and handling precautions');
  sheet.safety.forEach((step) => lines.push(...wrap(`- ${step}`, 90)));

  lines.push('', 'Storage');
  sheet.storage.forEach((step) => lines.push(...wrap(`- ${step}`, 90)));

  if (!sheet.supplied) {
    lines.push('', 'Figures marked Not published were not on a supplied Selecto technical sheet.');
  }

  return lines;
}

/** Builds a text PDF with no extra library. Object ids are written in order. */
export function buildTechnicalSheetPdf(lines: string[]): Uint8Array {
  const leading = 14;
  const perPage = 52;
  const pages: string[][] = [];
  for (let index = 0; index < lines.length; index += perPage) {
    pages.push(lines.slice(index, index + perPage));
  }
  if (pages.length === 0) pages.push(['SELECTO PAINTS']);

  const contents = pages.map((pageLines) => {
    const commands = ['BT', '/F1 11 Tf', '48 800 Td', `${leading} TL`];
    pageLines.forEach((line, lineIndex) => {
      if (lineIndex > 0) commands.push('T*');
      commands.push(`(${pdfEscape(line)}) Tj`);
    });
    commands.push('ET');
    return commands.join('\n');
  });

  const objects: string[] = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, index) => `${3 + index} 0 R`).join(' ')}] >>`,
  ];
  pages.forEach((_, index) => {
    const contentId = 3 + pages.length + index;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${3 + pages.length * 2} 0 R >> >> >>`,
    );
  });
  contents.forEach((stream) => {
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  const header = '%PDF-1.4\n';
  let cursor = header.length;
  const offsets = [0];
  const body = objects
    .map((object, index) => {
      const chunk = `${index + 1} 0 obj\n${object}\nendobj\n`;
      offsets.push(cursor);
      cursor += chunk.length;
      return chunk;
    })
    .join('');

  const xrefAt = header.length + body.length;
  let xref = `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((value) => {
    xref += `${String(value).padStart(10, '0')} 00000 n \n`;
  });
  const trailer = `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF`;
  return new TextEncoder().encode(header + body + xref + trailer);
}

export function downloadTechnicalSheetPdf(product: Product, sheet: TechnicalSheet) {
  const bytes = buildTechnicalSheetPdf(sheetLines(product, sheet));
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${product.id}-technical-data-sheet.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
