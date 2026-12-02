// Inline formatting for short texts from the MDX frontmatter, the same rule as in Markdown:
// `code` becomes <code>code</code>. Everything else is escaped, so the text shows exactly as written.
export function inline(text: string): string {
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}
