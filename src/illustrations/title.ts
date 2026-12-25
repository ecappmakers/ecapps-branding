/** Pictures are decoration and hidden from screen readers. Give one a title only when it says something the text beside it doesn't. */
export function withTitle(svg: string, title: string): string {
  const safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return svg.replace(' aria-hidden="true">', () => ` role="img"><title>${safe}</title>`);
}
