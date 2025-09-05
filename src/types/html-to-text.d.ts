// html-to-text.d.ts

declare module 'html-to-text' {
  export interface HtmlToTextOptions {
    /**
     * Maximum length of a line in characters before word-wrapping.
     * Default: 65
     */
    wordwrap?: number | null;

    /**
     * Ignore all document images.
     */
    ignoreImage?: boolean;

    /**
     * Ignore all document tables.
     */
    ignoreHref?: boolean;

    /**
     * Preserve newlines.
     */
    preserveNewlines?: boolean;

    /**
     * Custom selectors handling.
     */
    selectors?: {
      selector: string;
      format?: 'inline' | 'block' | 'skip' | 'table';
      options?: Record<string, any>;
    }[];

    [key: string]: any; // allow extra options
  }

  /**
   * Converts HTML string to plain text.
   *
   * @param html - the HTML string
   * @param options - configuration
   */
  export function convert(html: string, options?: HtmlToTextOptions): string;

  // Legacy support alias
  export function htmlToText(html: string, options?: HtmlToTextOptions): string;

  const htmlToTextExport: {
    convert: typeof convert;
    htmlToText: typeof htmlToText;
  };

  export default htmlToTextExport;
}
