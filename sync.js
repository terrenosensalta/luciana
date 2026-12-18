/* Guarda los avances en la planilla de Google "Avances de Luciana" (la misma que usa Escuela).
   El link de conexión se guarda solo en este celular, nunca en el código público.
   Uso: Sync.init('primergrado', {get, set, score, onLoad}); Sync.rec(actividad, bien, detalle, estrellas); Sync.save(); */
(function(){
const DBK='luciana_db';
const okUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u);
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
let app='',opt=null,queue=[],timer=null,busy=false;
const url=()=>ls.get(DBK)||'';
const qk=()=>'luciana_q_'+app;
const keepQ=()=>{if(queue.length>500)queue=queue.slice(-500);ls.set(qk(),JSON.stringify(queue))};

async function pull(u=url()){const j=await (await fetch(u)).json();if(!j.ok)throw new Error('planilla');return j}
async function push(){
  const u=url();if(!u||busy||!opt)return false;busy=true;let ok=false;const batch=queue.slice(0,200);
  try{
    const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({app,resultados:batch,progreso:opt.get()})});
    if((await r.json()).ok){ok=true;queue=queue.slice(batch.length);keepQ()}
  }catch(e){}
  busy=false;if(ok&&queue.length)save();return ok;
}
// Espera unos segundos para juntar varios cambios en un solo envío; si no hay internet, queda en cola
function save(){if(!url())return;clearTimeout(timer);timer=setTimeout(push,2500)}
function rec(a,ok,d,s){if(!app)return;queue.push({t:new Date().toISOString(),a,ok:!!ok,d:String(d||'').slice(0,140),s:s||0});keepQ();save()}
// Al abrir: si en la planilla hay más avances (por ejemplo, de otro celular), los recupera
function adoptIfBetter(j){
  const r=j.apps&&j.apps[app];
  if(r&&r.datos&&opt.score(r.datos)>opt.score(opt.get())){opt.set(r.datos);if(opt.onLoad)opt.onLoad(true);return true}
  return false;
}
function init(name,o){
  app=name;opt=o;try{queue=JSON.parse(ls.get(qk())||'[]')}catch(e){queue=[]}
  if(url())pull().then(j=>{if(!adoptIfBetter(j))save()}).catch(()=>{});
}

// Ventanita para pegar el link de la planilla (desde Primer grado)
function settings(){
  const m=document.createElement('div');m.className='ov';
  m.innerHTML=`<div class="box" style="text-align:left"><h2 style="text-align:center">📊 Guardar avances</h2>
    <p style="font-size:17px">Pegá el link de la planilla “Avances de Luciana”. Así sus estrellas, niveles y ropa quedan guardados y se recuperan en otro celular.</p>
    <input id="sy-u" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="${url()}" style="width:100%;min-height:48px;padding:6px 10px;border-radius:12px;border:3px solid #D4DCEB;font:inherit;font-size:15px;font-weight:600">
    <p id="sy-st" style="font-size:16px;min-height:24px"></p>
    <div class="row"><button class="btn soft" id="sy-x">Cerrar</button><button class="btn" id="sy-ok">Conectar</button></div></div>`;
  document.body.appendChild(m);
  const st=m.querySelector('#sy-st');
  m.querySelector('#sy-x').onclick=()=>m.remove();
  m.querySelector('#sy-ok').onclick=async()=>{
    const u=m.querySelector('#sy-u').value.trim();
    if(!u){ls.del(DBK);st.textContent='Desconectada: los avances quedan solo en este celular.';return}
    if(!okUrl(u)){st.textContent='❌ Ese link no es el de la planilla. Tiene que empezar con https://script.google.com/macros/s/ y terminar en /exec';return}
    st.textContent='Conectando…';
    try{
      const j=await pull(u);ls.set(DBK,u);
      const r=j.apps&&j.apps[app],better=r&&r.datos&&opt.score(r.datos)>opt.score(opt.get());
      st.innerHTML=`✅ Conectada.${r&&r.guardado?` Último guardado: ${r.guardado}.`:''} <a href="${j.url}" target="_blank" rel="noopener">Abrir planilla</a>`;
      if(better){const b=document.createElement('button');b.className='btn';b.style.marginTop='8px';b.textContent='⬇️ Recuperar avances de la planilla';
        b.onclick=()=>{opt.set(r.datos);m.remove();if(opt.onLoad)opt.onLoad(true)};st.appendChild(document.createElement('br'));st.appendChild(b)}
      else push();
    }catch(e){st.textContent='❌ No pude conectarme. Revisá el link y que la planilla esté publicada para “Cualquier usuario”.'}
  };
}
window.Sync={init,rec,save,push,settings,connected:()=>!!url()};
})();
