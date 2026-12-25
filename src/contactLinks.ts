export function httpsLink(value:string){try{const u=new URL(value.trim());return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
export function bookingLink(value:string){const href=httpsLink(value);if(!href)return '';const u=new URL(href);return (u.hostname==='forms.gle'&&u.pathname.length>1)||(u.hostname==='docs.google.com'&&u.pathname.startsWith('/forms/'))?href:''}
export function emailLink(value:string){const email=value.trim();return /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)?'mailto:'+email:''}
export function phoneLink(value:string){const phone=value.trim().replace(/[\s().-]/g,'');return /^\+?\d{7,15}$/.test(phone)?'tel:'+phone:''}
