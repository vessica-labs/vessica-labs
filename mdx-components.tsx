import type { MDXComponents } from 'mdx/types';
import { Callout, CodeBlock, Availability } from './components/docs-ui';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (p) => <h1 className="doc-h1" {...p} />,
    h2: (p) => <h2 className="doc-h2" {...p} />,
    h3: (p) => <h3 className="doc-h3" {...p} />,
    p: (p) => <p className="doc-p" {...p} />,
    a: (p) => <a className="doc-link" {...p} />,
    ul: (p) => <ul className="doc-list" {...p} />,
    ol: (p) => <ol className="doc-list doc-ordered" {...p} />,
    table: (p) => <div className="table-wrap"><table {...p} /></div>,
    pre: CodeBlock,
    blockquote: (p) => <blockquote className="doc-quote" {...p} />,
    Callout,
    Availability,
    ...components,
  };
}
