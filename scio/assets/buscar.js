
(function(){
const salida=document.getElementById('resultados');
const estado=document.getElementById('estado');
const entrada=document.getElementById('q');
const datos=window.SCIO_REFERENCIAS||{libros:[],versiculos:[]};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]+/g,' ').replace(/\s+/g,' ').trim();}
const alias={};
datos.libros.forEach((l,i)=>{alias[norm(l.nombre)]=i;alias[norm(l.slug)]=i;(l.alias||[]).forEach(a=>alias[norm(a)]=i);});
function enlace(id){const v=datos.versiculos[id];const l=datos.libros[v[0]];return {href:'libros/'+l.slug+'/'+v[1]+'.html#v'+v[2],texto:l.nombre+' '+v[1]+','+v[2]};}
function mostrar(ids,mensaje){estado.textContent=mensaje;salida.innerHTML='';ids.slice(0,200).forEach(id=>{const e=enlace(id);const li=document.createElement('li');const a=document.createElement('a');a.href=e.href;a.textContent=e.texto;li.appendChild(a);salida.appendChild(li);});if(ids.length>200){const li=document.createElement('li');li.textContent='… y '+(ids.length-200)+' resultados más; refine la búsqueda.';salida.appendChild(li);}}
function buscarReferencia(q){
 const m=norm(q).match(/^(.+?)\s+(\d+)(?:\s+(\d+))?$/); if(!m)return null;
 const li=alias[m[1].trim()]; if(li===undefined)return null;
 const cap=Number(m[2]), ver=m[3]?Number(m[3]):null;
 const ids=[]; datos.versiculos.forEach((v,id)=>{if(v[0]===li&&v[1]===cap&&(ver===null||v[2]===ver))ids.push(id);});
 return ids;
}
function cargarFragmento(letra){return new Promise((resolve,reject)=>{window.SCIO_INDICE=window.SCIO_INDICE||{};if(window.SCIO_INDICE[letra])return resolve(window.SCIO_INDICE[letra]);const s=document.createElement('script');s.src='assets/indice/'+letra+'.js';s.onload=()=>resolve(window.SCIO_INDICE[letra]||{});s.onerror=()=>resolve({});document.head.appendChild(s);});}
async function buscarPalabras(q){
 const terminos=norm(q).split(' ').filter(x=>x.length>=3);
 if(!terminos.length){mostrar([],'Escriba una referencia o palabras de al menos tres letras.');return;}
 estado.textContent='Buscando…';
 let actual=null;
 for(const t of terminos){
   const frag=await cargarFragmento(t[0]);
   const ids=new Set(frag[t]||[]);
   actual=actual===null?ids:new Set([...actual].filter(x=>ids.has(x)));
   if(!actual.size)break;
 }
 const ids=[...(actual||[])].sort((a,b)=>a-b);
 mostrar(ids,ids.length+' versículo(s) con todas las palabras buscadas.');
}
document.getElementById('form-busqueda').addEventListener('submit',ev=>{ev.preventDefault();const q=entrada.value;const ref=buscarReferencia(q);if(ref!==null){mostrar(ref,ref.length+' resultado(s) por referencia.');}else{buscarPalabras(q);}});
const inicial=new URLSearchParams(location.search).get('q');if(inicial){entrada.value=inicial;document.getElementById('form-busqueda').requestSubmit();}
})();
