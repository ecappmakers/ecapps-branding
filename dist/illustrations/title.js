"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withTitle = withTitle;
/** Pictures are decoration and hidden from screen readers. Give one a title only when it says something the text beside it doesn't. */
function withTitle(svg, title) {
    const safe = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return svg.replace(' aria-hidden="true">', () => ` role="img"><title>${safe}</title>`);
}
//# sourceMappingURL=title.js.map