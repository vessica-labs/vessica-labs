import type { MetadataRoute } from 'next';
import { allDocs,docPath } from '../lib/docs';
export default function sitemap():MetadataRoute.Sitemap{const base='https://vessica-labs-production.up.railway.app';return ['','/product','/knowledge','/roadmap',...allDocs.map(d=>docPath(d.slug))].map(path=>({url:base+path,changeFrequency:path.startsWith('/docs')?'weekly':'monthly',priority:path===''?1:path==='/docs'?0.9:0.7}))}
