/**
 * Minimal ambient types for jsdom.
 *
 * jsdom is an existing development dependency used by the build verifier and contract tests, but
 * `@types/jsdom` is not part of the approved dependency set. This declaration covers only the API
 * this project uses.
 */
declare module 'jsdom' {
  export type JSDOMOptions = {
    readonly contentType?: string;
    readonly url?: string;
    readonly pretendToBeVisual?: boolean;
  };

  export class JSDOM {
    constructor(html?: string, options?: JSDOMOptions);
    readonly window: Window;
  }
}
