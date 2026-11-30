/* PIEL PRO (opcional) */
(()=>{
/* brillo que sigue el cursor en .foco */
document.addEventListener('pointermove',e=>{const t=e.target.closest?.('.foco');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--x',e.clientX-r.left+'px');t.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
/* código de verificación: avanza, retrocede y acepta pegar */
document.querySelectorAll('.codigo-otp').forEach(g=>{const c=[...g.querySelectorAll('input')];
  const poner=(i,t)=>{const d=t.replace(/\D/g,'');[...d].forEach((n,k)=>{if(c[i+k])c[i+k].value=n});c[Math.min(i+d.length,c.length-1)].focus()};
  c.forEach((x,i)=>{x.addEventListener('input',()=>{const v=x.value;x.value='';poner(i,v)});x.addEventListener('paste',e=>{e.preventDefault();poner(i,e.clipboardData.getData('text'))});x.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!x.value&&i)c[i-1].focus()})});
});
/* <svg class="grafica-linea" data-valores="3,5,4,8" viewBox="0 0 300 100"> */
document.querySelectorAll('.grafica-linea').forEach(s=>{const v=(s.dataset.valores||'').split(',').map(Number).filter(n=>Number.isFinite(n)&&n>=0);if(!v.length)return;const m=Math.max(...v,1);const p=v.map((n,i)=>`${i*300/Math.max(v.length-1,1)},${100-n/m*90}`).join(' ');s.innerHTML=`<polygon points="0,100 ${p} 300,100"/><polyline points="${p}"/>`});
/* data-copiar="#id" */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copiar]');if(!b)return;const t=document.querySelector(b.dataset.copiar).textContent;try{await navigator.clipboard.writeText(t);Piel.avisar('Copiado')}catch(x){Piel.avisar('No se pudo copiar. Selecciona el texto.')}});
})();

/* v4.1: tablas grandes, listas ordenables y rango de fechas */
(()=>{
/* <table data-paginar="20" id="x"> + <input data-buscar="x"> + <nav data-pie="x"> */
document.querySelectorAll('table[data-paginar]').forEach(t=>{
  const cuerpo=t.tBodies[0],por=Math.max(1,+t.dataset.paginar||20),pie=document.querySelector(`[data-pie="${t.id}"]`),q=document.querySelector(`[data-buscar="${t.id}"]`);
  const todas=[...cuerpo.rows];let pag=0;
  const boton=(txt,paso,off)=>{const b=Object.assign(document.createElement('button'),{type:'button',className:'boton mini secundario',textContent:txt,disabled:off});b.onclick=()=>{pag+=paso;pintar();(pie.querySelector('button:not(:disabled)'))?.focus()};return b};
  function pintar(){
    const f=(q?.value||'').toLowerCase(),filas=todas.filter(r=>r.textContent.toLowerCase().includes(f)),n=Math.max(1,Math.ceil(filas.length/por));
    pag=Math.min(Math.max(pag,0),n-1);
    cuerpo.replaceChildren(...filas.slice(pag*por,(pag+1)*por));
    pie?.replaceChildren(boton('Anterior',-1,pag===0),Object.assign(document.createElement('span'),{textContent:`Página ${pag+1} de ${n}, ${filas.length} registros`}),boton('Siguiente',1,pag>=n-1));
  }
  q?.addEventListener('input',()=>{pag=0;pintar()});pintar();
});
/* <ul class="reordenar">: arrastrar con el mouse o usar los botones */
document.querySelectorAll('.reordenar').forEach(l=>{
  let movido=null;
  l.querySelectorAll('li').forEach(li=>{
    li.draggable=true;
    const nombre=li.textContent.trim();
    [['Subir',-1,'↑'],['Bajar',1,'↓']].forEach(([a,d,s])=>{const b=Object.assign(document.createElement('button'),{type:'button',className:'boton mini secundario',textContent:s});b.setAttribute('aria-label',`${a} ${nombre}`);b.onclick=()=>{const o=d<0?li.previousElementSibling:li.nextElementSibling;if(o){d<0?o.before(li):o.after(li);b.focus();Piel.avisar(`${nombre}: posición ${[...l.children].indexOf(li)+1}`)}};li.append(b)});
    li.addEventListener('dragstart',e=>{movido=li;e.dataTransfer.setData('text/plain',nombre)});
    li.addEventListener('dragend',()=>movido=null);
  });
  l.addEventListener('dragover',e=>{const o=e.target.closest('li');if(!movido||!o||o===movido)return;e.preventDefault();const r=o.getBoundingClientRect();e.clientY<r.top+r.height/2?o.before(movido):o.after(movido)});
  l.addEventListener('drop',e=>e.preventDefault());
});
/* <fieldset data-rango> con dos input date */
document.querySelectorAll('[data-rango]').forEach(g=>{const[a,b]=g.querySelectorAll('input[type=date]');a.onchange=()=>{b.min=a.value;if(b.value&&b.value<a.value)b.value=a.value};b.onchange=()=>{a.max=b.value;if(a.value&&a.value>b.value)a.value=b.value}});
})();
