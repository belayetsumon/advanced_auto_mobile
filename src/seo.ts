import { business, services } from './content';
export const pages = [
{path:'/',title:'Automobile services',description:business.tagline},
{path:'/about',title:'About us',description:'Learn about Advanced Automobile and its vehicle service focus.'},
{path:'/services',title:'Services',description:'Explore automobile diagnostics, maintenance and repair services.'},
{path:'/gallery',title:'Gallery',description:'Explore the workshop gallery and vehicle service showcase.'},
{path:'/why-choose-us',title:'Why choose us',description:'Explore our vehicle service approach and diagnostic catalogue.'},
{path:'/contact',title:'Contact us',description:'Find workshop contact and appointment inquiry information.'},
{path:'/faq',title:'FAQ',description:'Answers to common vehicle service and appointment inquiry questions.'},
{path:'/privacy',title:'Privacy policy',description:'Information about website privacy and external appointment forms.'},
{path:'/terms',title:'Terms and conditions',description:'Information about service inquiries and website terms.'},
...services.map(s=>({path:'/services/'+s.slug,title:s.title,description:s.items.join(', ')+'.'}))
];
export function siteOrigin(value:string|undefined){if(!value)return '';try{const url=new URL(value);return url.protocol==='https:' && url.pathname==='/' && !url.search && !url.hash && !url.username && !url.password?url.origin:''}catch{return ''}}
export function pageMetadata(path:string){const page=pages.find(p=>p.path.toLowerCase()===path.toLowerCase());return {title:page?page.title+' | '+business.name:'Page not found | '+business.name,description:page?.description??'The requested page could not be found.',known:!!page}}
