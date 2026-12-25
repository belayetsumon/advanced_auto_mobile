import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { pages, pageMetadata, siteOrigin } from './src/seo';
const escapeHtml=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export default defineConfig(({mode})=>{
 const env=loadEnv(mode,'.','VITE_');
 const origin=siteOrigin(env.VITE_SITE_URL);
 const enabled=env.VITE_ENABLE_INDEXING==='true' && !!origin;
 return {plugins:[react(),{name:'static-route-seo',apply:'build',enforce:'post',generateBundle(_,bundle){
 const index=bundle['index.html'];
 if(!index || index.type!=='asset')return;
 const template=String(index.source);
 for(const page of pages){
 const meta=pageMetadata(page.path);
 const canonical=origin?origin+page.path:'';
 const html=template.replace(/<title>.*?<\/title>/,'<title>'+escapeHtml(meta.title)+'</title>').replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+escapeHtml(meta.description)+'">').replace(/<meta property="og:title"[^>]*>/,'<meta property="og:title" content="'+escapeHtml(meta.title)+'">').replace(/<meta property="og:description"[^>]*>/,'<meta property="og:description" content="'+escapeHtml(meta.description)+'">').replace(/<meta name="robots"[^>]*>/,'<meta name="robots" content="'+(enabled?'index,follow':'noindex,nofollow')+'">').replace('</head>',(canonical?'<link rel="canonical" href="'+escapeHtml(canonical)+'"><meta property="og:url" content="'+escapeHtml(canonical)+'">':'')+'</head>');
 if(page.path==='/')index.source=html;else this.emitFile({type:'asset',fileName:page.path.slice(1)+'/index.html',source:html});
 }
 this.emitFile({type:'asset',fileName:'robots.txt',source:enabled?'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n'});
 if(enabled)this.emitFile({type:'asset',fileName:'sitemap.xml',source:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+escapeHtml(origin+p.path)+'</loc></url>').join('')+'</urlset>'});
 }}],server:{host:'0.0.0.0',port:3000,strictPort:true}};
});
