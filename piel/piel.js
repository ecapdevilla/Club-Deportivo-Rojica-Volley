/* MI PIEL: iconos y comportamientos. Sin librerías. */
(()=>{
const I={
 check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 flecha:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 calendario:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4"/>',
 usuario:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-5.500 8-5.500s6.500 1.500 8 5.500"/>',
 grafica:'<path d="M4 4v16h16M8 16v-4m4 4V8m4 8v-6"/>',
 inicio:'<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z"/>',
 ajustes:'<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle cx="15.5" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/>',
 campana:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>',
 buscar:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
 mas:'<path d="M12 5v14M5 12h14"/>',
 cerrar:'<path d="m6 6 12 12M18 6 6 18"/>',
 correo:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
 candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 reloj:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 escudo:'<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
 rayo:'<path d="M13 3 5 14h6l-1 7 9-12h-6z"/>',
 corazon:'<path d="M12 20S4 15 4 9.500a4 4 0 0 1 8-1 4 4 0 0 1 8 1C20 15 12 20 12 20z"/>',
 bolsa:'<path d="M5 8h14l-1 12H6zM9 10V7a3 3 0 0 1 6 0v3"/>',
 lugar:'<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
 sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M19 5l-1.500 1.500m-11 11L5 19"/>',
 'editar':'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',
 'borrar':'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
 'copiar':'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
 'descargar':'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 'subir':'<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>',
 'archivo':'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
 'carpeta':'<path d="M3 6h6l2 2h10v11H3z"/>',
 'imagen':'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
 'camara':'<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3"/>',
 'video':'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',
 'telefono':'<path d="M5 4h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c-9 2-18-7-16-16"/>',
 'chat':'<path d="M4 5h16v11H9l-5 4z"/>',
 'enviar':'<path d="M4 12 20 4l-5 16-3-7zM12 13l8-9"/>',
 'compartir':'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8 11 8-4M8 13l8 4"/>',
 'enlace':'<path d="M10 14 14 10M9 8l2-3a4 4 0 0 1 6 6l-2 2M15 16l-2 3a4 4 0 0 1-6-6l2-2"/>',
 'ojo':'<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',
 'estrella':'<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2L6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>',
 'filtro':'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
 'ordenar':'<path d="M8 4v16M4 8l4-4 4 4M16 20V4m-4 12 4 4 4-4"/>',
 'actualizar':'<path d="M20 11a8 8 0 0 0-14-5L4 8m0-5v5h5M4 13a8 8 0 0 0 14 5l2-2m0 5v-5h-5"/>',
 'arriba':'<path d="m6 15 6-6 6 6"/>',
 'abajo':'<path d="m6 9 6 6 6-6"/>',
 'izquierda':'<path d="m15 6-6 6 6 6"/>',
 'derecha':'<path d="m9 6 6 6-6 6"/>',
 'volver':'<path d="M19 12H5m6-6-6 6 6 6"/>',
 'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 'alerta':'<path d="M12 3 2 20h20zM12 10v4M12 17v.5"/>',
 'ayuda':'<circle cx="12" cy="12" r="9"/><path d="M9.500 9a2.500 2.500 0 1 1 3.500 2.500c-1 .5-1 1-1 2M12 17v.5"/>',
 'exito':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 'error':'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
 'tarjeta':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
 'billetera':'<path d="M4 7h15v13H4zM4 7l12-3v3M15 13.5h4"/>',
 'dinero':'<path d="M12 3v18M16 7c-1-2-8-2.500-8 1.500s8 3 8 7-7 3.500-8 1.500"/>',
 'caja':'<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>',
 'camion':'<path d="M2 6h12v11H2zM14 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
 'tienda':'<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6"/>',
 'carrito':'<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
 'etiqueta':'<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.5" cy="7.5" r="1"/>',
 'regalo':'<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C5 7 8 1 12 7c4-6 7 0 0 0"/>',
 'usuarios':'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-4 4-5 7-5s6 1 7 5M16 5a3.500 3.500 0 0 1 0 6M18 15c2 1 3 2 4 5"/>',
 'empresa':'<path d="M4 21V4h10v17M14 9h6v12M3 21h18M7 8h4M7 12h4M7 16h4"/>',
 'libro':'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
 'bandera':'<path d="M5 21V4h12l-2 4 2 4H5"/>',
 'globo':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"/>',
 'nube':'<path d="M7 18a4.500 4.500 0 0 1 0-9 5.500 5.500 0 0 1 10.500 1 4 4 0 0 1-.5 8z"/>',
 'servidor':'<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.500h.5M8 16.500h.5"/>',
 'base-datos':'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',
 'codigo':'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
 'robot':'<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13v1M15 13v1M9 17h6"/>',
 'chispa':'<path d="M12 3c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"/>',
 'micro':'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 'play':'<path d="M7 4v16l13-8z"/>',
 'pausa':'<path d="M8 5v14M16 5v14"/>',
 'luna':'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
 'salir':'<path d="M10 4H5v16h5M9 12h11m-4-4 4 4-4 4"/>',
 'llave':'<circle cx="8" cy="14" r="4"/><path d="m11 11 9-8M16 7l3 3"/>',
 'imprimir':'<path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/>',
 'wifi':'<path d="M3 9c5-5 13-5 18 0M6 13c3-3 9-3 12 0M9 16.500c2-2 4-2 6 0M12 20h.5"/>',
 'mapa':'<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'
};
const raiz=document.documentElement;
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const leer=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
if(leer('piel-modo'))raiz.dataset.modo=leer('piel-modo');

function iconos(base=document){
  base.querySelectorAll('i[data-icono]').forEach(el=>{
    const t=document.createElement('span');
    t.innerHTML='<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">'+(Object.hasOwn(I,el.dataset.icono)?I[el.dataset.icono]:'')+'</svg>';
    el.replaceWith(t.firstChild);
  });
}
let zona,reloj;
function avisar(texto){
  /* una sola región viva, para que los lectores de pantalla la anuncien */
  if(!zona){zona=document.createElement('div');zona.setAttribute('role','status')}
  (document.querySelector('dialog[open]')||document.body).append(zona);
  zona.className='aviso-flotante';zona.textContent=texto;zona.hidden=false;
  clearTimeout(reloj);reloj=setTimeout(()=>{zona.hidden=true;zona.textContent=''},3500);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a'); if(!b)return;
  const d=b.dataset;
  if(b.classList.contains('abrir-menu')){const m=document.querySelector('.menu');b.setAttribute('aria-expanded',m.classList.toggle('abierto'))}
  else if(b.closest('.menu'))b.closest('.menu').classList.remove('abierto');
  if(d.abrir){const x=document.getElementById(d.abrir);if(x instanceof HTMLDialogElement&&!x.open)x.showModal()}
  if('cerrar' in d)b.closest('dialog')?.close();
  if(d.aviso)avisar(d.aviso);
  if(d.elegir!==undefined)raiz.dataset.tema=d.elegir;
  if('modo' in d){const m=raiz.dataset.modo==='oscuro'?'claro':'oscuro';raiz.dataset.modo=m;guardar('piel-modo',m)}
  if(d.panel){
    const g=b.closest('.pestanas');
    g.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-selected',x===b);const p=document.getElementById(x.dataset.panel);if(p)p.hidden=x!==b});
  }
});
/* Formularios de demostración: <form data-demo="Mensaje"> */
document.addEventListener('submit',e=>{
  const f=e.target; if(!f.dataset.demo)return;
  e.preventDefault(); const m=f.dataset.demo; f.closest('dialog')?.close(); f.reset(); avisar(m);
});
iconos();
window.Piel={avisar,iconos,nombresIconos:Object.keys(I)};
})();
/* v2: buscar, filtrar y ordenar */
(()=>{
/* <input data-filtra="#lista"> o <select data-filtra="#lista"> ; elementos con [data-item] */
function filtrar(sel){
  const caja=document.querySelector(sel); if(!caja)return;
  const normal=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const filtros=[...document.querySelectorAll(`[data-filtra="${sel}"]`)].map(c=>normal(c.value));
  let n=0;
  caja.querySelectorAll('[data-item]').forEach(el=>{el.hidden=!filtros.every(f=>normal(el.textContent).includes(f));if(!el.hidden)n++});
  const v=document.querySelector(`[data-vacio="${sel}"]`); if(v)v.hidden=n>0;
}
document.addEventListener('input',e=>{if(e.target.dataset.filtra)filtrar(e.target.dataset.filtra)});
document.addEventListener('click',e=>{
  const b=e.target.closest('th button'); if(!b)return;
  const th=b.closest('th'),tabla=th.closest('table'),i=th.cellIndex,asc=th.getAttribute('aria-sort')!=='ascending';
  tabla.querySelectorAll('th').forEach(x=>x.removeAttribute('aria-sort'));
  th.setAttribute('aria-sort',asc?'ascending':'descending');
  const t=tabla.tBodies[0];
  /* valores como $1.300.000 se comparan como números */
  const num=s=>/^[-+$\s\d.,%]+$/.test(s)&&/\d/.test(s)?Number(s.replace(/[$\s.%+]/g,'').replace(',','.')):null;
  [...t.rows].sort((a,z)=>{const x=a.cells[i].textContent.trim(),y=z.cells[i].textContent.trim(),m=num(x),n=num(y);return (m!==null&&n!==null?m-n:x.localeCompare(y,'es',{numeric:true}))*(asc?1:-1)}).forEach(r=>t.append(r));
});
})();

/* v3: modo del sistema, teclado y patrones */
(()=>{
const r=document.documentElement;
let g=null;try{g=localStorage.getItem('piel-modo')}catch(e){}
if(!g&&!r.dataset.modo&&matchMedia('(prefers-color-scheme: dark)').matches)r.dataset.modo='oscuro';
/* enlace para saltar al contenido */
const m=document.querySelector('main');
if(m){m.id||='contenido';const a=Object.assign(document.createElement('a'),{className:'saltar',href:'#'+m.id,textContent:'Saltar al contenido'});document.body.prepend(a)}
/* pestañas con flechas */
document.addEventListener('keydown',e=>{
  const t=e.target.closest?.('.pestanas button');
  if(t&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const l=[...t.parentElement.children],n=l[(l.indexOf(t)+(e.key==='ArrowRight'?1:l.length-1))%l.length];n.focus();n.click()}
  const c=document.querySelector('dialog.comandos');
  if(c&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();c.open?c.close():c.showModal()}
});
/* validación con mensaje: <form data-validar> */
document.querySelectorAll('form[data-validar]').forEach(f=>{
  f.noValidate=true;
  f.addEventListener('submit',e=>{
    let primero=null;
    f.querySelectorAll('input,select,textarea').forEach((c,i)=>{
      c.parentElement.querySelector('.mensaje-error')?.remove();c.removeAttribute('aria-invalid');c.removeAttribute('aria-describedby');
      if(c.validity.valid)return;
      const s=Object.assign(document.createElement('span'),{className:'mensaje-error',id:'error-'+(c.name||i),textContent:c.validity.valueMissing?'Completa este campo.':c.type==='email'?'Escribe un correo como nombre@dominio.com.':c.validationMessage});
      c.after(s);c.setAttribute('aria-invalid','true');c.setAttribute('aria-describedby',s.id);primero||=c;
    });
    if(primero){e.preventDefault();e.stopImmediatePropagation();primero.focus()}
  });
});
if(location.search.includes('auditar')&&(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname))){const base=document.querySelector('script[src$="piel.js"]').src.replace('piel.js','auditor.js');document.body.append(Object.assign(document.createElement('script'),{src:base,onload:()=>dispatchEvent(new Event('load'))}))}
})();

/* v4.1: pestañas accesibles, menús y Escape */
(()=>{
document.querySelectorAll('.pestanas[role=tablist]').forEach((g,n)=>{
  const t=[...g.querySelectorAll('button')];
  const pintar=()=>t.forEach(b=>b.tabIndex=b.getAttribute('aria-selected')==='true'?0:-1);
  t.forEach((b,i)=>{const p=document.getElementById(b.dataset.panel);if(!p)return;b.type='button';b.id||=`pestana-${n}-${i}`;b.setAttribute('aria-controls',p.id);p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id)});
  g.addEventListener('click',()=>queueMicrotask(pintar));pintar();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const m=document.querySelector('.menu.abierto');
  if(m){m.classList.remove('abierto');const b=document.querySelector('.abrir-menu');b.setAttribute('aria-expanded','false');b.focus()}
  document.querySelectorAll('details.desplegable[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()});
});
document.addEventListener('click',e=>document.querySelectorAll('details.desplegable[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('.desplegable button,.desplegable a'))d.open=false}));
})();
