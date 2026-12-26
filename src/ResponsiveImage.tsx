import { useState } from 'react';
type Props={fallbackText?:string;src:string;alt:string;srcSet?:string;sizes?:string;priority?:boolean;ratio?:string;fit?:'cover'|'contain'};
export function ResponsiveImage({fallbackText,src,alt,srcSet,sizes,priority=false,ratio='4/3',fit='cover'}:Props){
 const [failed,setFailed]=useState('');
 return <div className="media-frame" style={{aspectRatio:ratio}}>{src&&failed!==src?<img src={src} alt={alt} srcSet={srcSet||undefined} sizes={srcSet?sizes:undefined} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" style={{objectFit:fit}} onError={()=>setFailed(src)}/>:<span className="media-fallback">{fallbackText??`${alt} — image unavailable`}</span>}</div>;
}
