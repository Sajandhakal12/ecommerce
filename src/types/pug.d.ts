// pug.d.ts
// Put this file at the project root (or in a folder included by "typeRoots" / "include" in tsconfig.json)

declare module '*.pug' {
  /**
   * Importing a .pug file gives you a function that accepts locals and returns HTML string.
   *
   * Example:
   *   import tpl from './template.pug';
   *   const html = tpl({ title: 'Hello' });
   */
  const template: (locals?: Record<string, any>) => string;
  export default template;
}

declare module 'pug' {
  export type PugOptions = Record<string, any>;

  /** Compile a Pug string into a rendering function (server-side). */
  export function compile(source: string, options?: PugOptions): (locals?: Record<string, any>) => string;

  /** Render a Pug string directly (returns HTML). */
  export function render(source: string, locals?: Record<string, any>, options?: PugOptions): string;

  /** Render a .pug file by path (returns HTML). */
  export function renderFile(path: string, locals?: Record<string, any>, options?: PugOptions): string;

  /** Compile to a client-side JS function string. */
  export function compileClient(source: string, options?: PugOptions): string;

  /** Compile client + dependency tracking. */
  export function compileClientWithDependenciesTracked(
    source: string,
    options?: PugOptions,
  ): {
    body: string;
    dependencies: string[];
  };

  const pug: {
    compile: typeof compile;
    render: typeof render;
    renderFile: typeof renderFile;
    compileClient: typeof compileClient;
    compileClientWithDependenciesTracked: typeof compileClientWithDependenciesTracked;
  };

  export default pug;
}
