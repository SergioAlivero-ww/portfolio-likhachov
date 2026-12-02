// Helpers for drawings built in SVG (FlowFigure, TreeFigure).
// Labels come from MDX as plain strings. Words in `backticks` are code and are drawn in mono,
// like inline code in Markdown.

export interface LabelPart {
  text: string;
  code: boolean;
}

/** "URL has `?share=`?" → "URL has " (text), "?share=" (code), "?" (text) */
export function labelParts(label: string): LabelPart[] {
  return label
    .split('`')
    .map((text, i) => ({ text, code: i % 2 === 1 }))
    .filter((part) => part.text !== '');
}

/** The label without backticks, for screen readers */
export function plainLabel(label: string): string {
  return label.replaceAll('`', '');
}
