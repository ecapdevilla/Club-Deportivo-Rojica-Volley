/* AUDITOR de Mi Piel. Abre cualquier página con ?auditar al final de la dirección,
   o pega este archivo en la consola del navegador y ejecuta Auditor.revisar(). */
(()=>{
const lienzo=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
const rgba=c=>{lienzo.clearRect(0,0,1,1);lienzo.fillStyle=c;lienzo.fillRect(0,0,1,1);const d=lienzo.getImageData(0,0,1,1).data;return[d[0],d[1],d[2],d[3]/255]};
const mezclar=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
const lum=c=>{const[r,g,b]=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const razon=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return(x+.05)/(y+.05)};
function fondo(el){const capas=[];for(let e=el;e;e=e.parentElement){const c=rgba(getComputedStyle(e).backgroundColor);if(c[3]>0)capas.push(c);if(c[3]===1)break}return capas.reverse().reduce((b,c)=>mezclar(c,b),[255,255,255,1])}
const visible=e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&e.getClientRects().length>0;
const nombre=e=>e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')+' "'+(e.textContent||'').trim().slice(0,25)+'"';
function revisar(){
  const f=[],pon=(regla,e,detalle='')=>f.push({regla,elemento:e?nombre(e):'',detalle});
  document.querySelectorAll('body *').forEach(e=>{
    if(!visible(e)||e.closest('[disabled],.auditor,svg'))return;
    if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;
    const s=getComputedStyle(e),bg=fondo(e),r=razon(mezclar(rgba(s.color),bg),bg),px=parseFloat(s.fontSize);
    const min=(px>=24||(px>=18.66&&+s.fontWeight>=700))?3:4.5;
    if(r<min-.02)pon('contraste',e,r.toFixed(2)+':1, mínimo '+min+':1');
  });
  document.querySelectorAll('input,select,textarea').forEach(e=>{if(visible(e)&&!e.labels?.length&&!e.getAttribute('aria-label'))pon('campo sin etiqueta',e)});
  document.querySelectorAll('button,a[href]').forEach(e=>{
    if(!visible(e))return;
    if(!e.textContent.trim()&&!e.getAttribute('aria-label')&&!e.querySelector('img[alt]:not([alt=""])'))pon('control sin nombre',e);
    const r=e.getBoundingClientRect(),enTexto=e.tagName==='A'&&getComputedStyle(e).display==='inline';
    if(!enTexto&&(r.height<24||r.width<24))pon('zona táctil menor de 24px',e,Math.round(r.width)+'x'+Math.round(r.height));
  });
  document.querySelectorAll('img:not([alt])').forEach(e=>pon('imagen sin alt',e));
  if(document.querySelectorAll('h1').length!==1)pon('debe haber un solo h1',null,document.querySelectorAll('h1').length+' encontrados');
  if(!document.documentElement.lang)pon('falta el idioma de la página');
  if(!document.querySelector('meta[name="description"]'))pon('falta la descripción de la página');
  if(document.documentElement.scrollWidth>innerWidth+1)pon('desplazamiento horizontal',null,document.documentElement.scrollWidth+'px');
  return f;
}
window.Auditor={revisar,razon,rgba};
if(location.search.includes('auditar')&&(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)))addEventListener('load',()=>setTimeout(()=>{
  const f=revisar(),d=document.createElement('aside');d.className='auditor';
  d.style.cssText='position:fixed;right:12px;bottom:12px;z-index:999;width:min(380px,calc(100% - 24px));max-height:60vh;overflow:auto;background:#111;color:#fff;padding:16px;border-radius:10px;font:13px/1.5 system-ui';
  const t=document.createElement('b');t.textContent=f.length?f.length+' puntos por corregir':'Sin fallos automáticos';d.append(t);
  f.forEach(x=>{const p=document.createElement('div');p.textContent=`${x.regla}: ${x.elemento} ${x.detalle}`;d.append(p)});
  document.body.append(d);
},900));
})();
