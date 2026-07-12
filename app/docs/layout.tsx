import { DocsSidebar } from '../../components/docs-shell';
export default function DocsLayout({children}:{children:React.ReactNode}){return <main id="main" className="docs-shell"><DocsSidebar/><div className="docs-main">{children}</div></main>}
