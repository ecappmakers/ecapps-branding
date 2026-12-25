export type IllustrationProduct = 'accounts' | 'devsuite' | 'ecapps' | 'friends-electricals' | 'hr' | 'inv8' | 'masterflow' | 'pixos' | 'pos' | 'service-delivery' | 'shlk' | 'store';
export interface IllustrationInfo {
    /** The file name under illustrations/, without .svg. */
    name: string;
    /** The app the scene belongs to; null for pictures every app can use. */
    product: IllustrationProduct | null;
    /** What can be seen, for a spoken description. */
    shows: string;
    /** When to use it. */
    use: string;
    /** The large drawing is 8:3 instead of 4:3. The small one is always 4:3. */
    wide?: true;
}
export interface Illustration extends IllustrationInfo {
    /** 4:3, for about 160 px wide and more. With `wide` it is 8:3, for about 320 px and more. */
    svg: string;
    /** 4:3, fewer and thicker lines, for less than about 160 px. */
    small: string;
}
//# sourceMappingURL=types.d.ts.map