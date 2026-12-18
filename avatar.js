/* Avatar de Luciana y su ropero.
   Las estrellas se ganan en Primer grado y en Familias de palabras; acá se gastan en ropa y accesorios.
   Se usa en primer-grado.html, familias.html y ropero.html. */
(function(){
const KEY='luciana_ropero_v1';
const GAME_KEYS=['primergrado_luciana_v1','familias_luciana_v1'];
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}};

// Colores: [arriba, abajo] o, si tiene más de dos, un arcoíris de costado
const ARCO=['#E5405E','#F59A23','#F5D33B','#3DBE6C','#2D9CDB','#8B52E0'];
const C={violeta:['#8B52E0','#4A2298'],rosa:['#F49AC1','#D6337E'],celeste:['#8FD3F4','#2D7DD2'],roja:['#F0636B','#B3202C'],verde:['#7ED69A','#1E8A4C'],dorada:['#FFE27A','#D9A100'],negra:['#3A3348','#17141E'],lila:['#D9C2F5','#9B6FE0'],blanca:['#FFFFFF','#DCD6E6'],arco:ARCO};

// Catálogo: cada prenda va en un lugar (slot). Lo que cuesta 0 ya lo tiene.
const SLOTS=[
  ['sombrero','Sombrero','🎩'],['vestido','Pollera','👗'],['capa','Capa','🦸'],['remera','Remera','👚'],['botas','Botas','👢'],
  ['cara','Cara','🕶️'],['mano','En la mano','🪄'],['mascota','Mascota','🐾'],['magia','Magia','✨']];
const ITEMS=[
  {id:'som-violeta',s:'sombrero',n:'Sombrero de bruja violeta',p:0,col:C.violeta},
  {id:'som-no',s:'sombrero',n:'Sin sombrero',p:0,e:'🚫'},
  {id:'som-rosa',s:'sombrero',n:'Sombrero de bruja rosa',p:8,col:C.rosa},
  {id:'som-celeste',s:'sombrero',n:'Sombrero de bruja celeste',p:8,col:C.celeste},
  {id:'som-mono',s:'sombrero',n:'Moño rosa',p:10,e:'🎀'},
  {id:'som-flores',s:'sombrero',n:'Corona de flores',p:12,e:'🌸'},
  {id:'som-estrellas',s:'sombrero',n:'Vincha de estrellas',p:15,e:'⭐'},
  {id:'som-dorado',s:'sombrero',n:'Sombrero de bruja dorado',p:20,col:C.dorada},
  {id:'som-corona',s:'sombrero',n:'Corona de princesa',p:25,e:'👑'},
  {id:'ves-negra',s:'vestido',n:'Pollera de tul negra',p:0,col:C.negra},
  {id:'ves-rosa',s:'vestido',n:'Pollera rosa',p:6,col:C.rosa},
  {id:'ves-lila',s:'vestido',n:'Pollera lila',p:6,col:C.lila},
  {id:'ves-celeste',s:'vestido',n:'Pollera celeste',p:6,col:C.celeste},
  {id:'ves-verde',s:'vestido',n:'Pollera verde',p:8,col:C.verde},
  {id:'ves-dorada',s:'vestido',n:'Pollera dorada',p:15,col:C.dorada},
  {id:'ves-arco',s:'vestido',n:'Pollera arcoíris',p:25,col:C.arco},
  {id:'cap-violeta',s:'capa',n:'Capa violeta',p:0,col:C.violeta},
  {id:'cap-no',s:'capa',n:'Sin capa',p:0,e:'🚫'},
  {id:'cap-rosa',s:'capa',n:'Capa rosa',p:8,col:C.rosa},
  {id:'cap-roja',s:'capa',n:'Capa roja',p:10,col:C.roja},
  {id:'cap-celeste',s:'capa',n:'Capa celeste',p:10,col:C.celeste},
  {id:'cap-dorada',s:'capa',n:'Capa dorada',p:20,col:C.dorada},
  {id:'cap-arco',s:'capa',n:'Capa arcoíris',p:30,col:C.arco},
  {id:'rem-negra',s:'remera',n:'Remera negra',p:0,col:C.negra},
  {id:'rem-blanca',s:'remera',n:'Remera blanca',p:5,col:C.blanca},
  {id:'rem-rosa',s:'remera',n:'Remera rosa',p:5,col:C.rosa},
  {id:'rem-celeste',s:'remera',n:'Remera celeste',p:5,col:C.celeste},
  {id:'bot-negras',s:'botas',n:'Botitas negras',p:0,col:C.negra},
  {id:'bot-rosas',s:'botas',n:'Botitas rosas',p:6,col:C.rosa},
  {id:'bot-rojas',s:'botas',n:'Botitas rojas',p:6,col:C.roja},
  {id:'bot-doradas',s:'botas',n:'Botitas doradas',p:15,col:C.dorada},
  {id:'car-no',s:'cara',n:'Nada',p:0,e:'🙂'},
  {id:'car-lentes',s:'cara',n:'Anteojos',p:8,e:'👓'},
  {id:'car-sol',s:'cara',n:'Anteojos de sol',p:10,e:'🕶️'},
  {id:'man-no',s:'mano',n:'Nada',p:0,e:'✋'},
  {id:'man-paleta',s:'mano',n:'Chupetín',p:6,e:'🍭'},
  {id:'man-flor',s:'mano',n:'Flor',p:6,e:'🌷'},
  {id:'man-globo',s:'mano',n:'Globo',p:8,e:'🎈'},
  {id:'man-libro',s:'mano',n:'Libro',p:8,e:'📖'},
  {id:'man-varita',s:'mano',n:'Varita mágica',p:10,e:'🪄'},
  {id:'mas-no',s:'mascota',n:'Nada',p:0,e:'🚫'},
  {id:'mas-perro',s:'mascota',n:'Perrito',p:12,e:'🐶'},
  {id:'mas-conejo',s:'mascota',n:'Conejito',p:12,e:'🐰'},
  {id:'mas-gato',s:'mascota',n:'Gato negro',p:15,e:'🐈‍⬛'},
  {id:'mas-lechuza',s:'mascota',n:'Lechuza',p:15,e:'🦉'},
  {id:'mas-unicornio',s:'mascota',n:'Unicornio',p:30,e:'🦄'},
  {id:'mas-dragon',s:'mascota',n:'Dragón',p:35,e:'🐉'},
  {id:'mag-no',s:'magia',n:'Nada',p:0,e:'🚫'},
  {id:'mag-brillos',s:'magia',n:'Brillitos',p:10,e:'✨'},
  {id:'mag-corazones',s:'magia',n:'Corazones',p:12,e:'💖'},
  {id:'mag-estrellas',s:'magia',n:'Lluvia de estrellas',p:15,e:'🌟'},
  {id:'mag-arco',s:'magia',n:'Arcoíris',p:20,e:'🌈'}];
const BY={};ITEMS.forEach(i=>BY[i.id]=i);
const DEF={sombrero:'som-violeta',vestido:'ves-negra',capa:'cap-violeta',remera:'rem-negra',botas:'bot-negras',cara:'car-no',mano:'man-no',mascota:'mas-no',magia:'mag-no'};

function load(){const s=read(KEY);return {spent:s.spent||0,own:s.own||[],on:Object.assign({},DEF,s.on||{})}}
function save(st){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
// Estrellas para gastar = las ganadas en los juegos menos las ya gastadas
function earned(){return GAME_KEYS.reduce((t,k)=>t+(+read(k).stars||0),0)}
function wallet(){return Math.max(0,earned()-load().spent)}
function owns(st,id){return BY[id].p===0||st.own.includes(id)}

let uid=0;
function grad(id,col,vertical){
  const side=col.length>2,stops=col.map((c,k)=>`<stop offset="${k/(col.length-1)}" stop-color="${c}"/>`).join('');
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${side?1:vertical?0:1}" y2="${side?0:1}">${stops}</linearGradient>`;
}
const E=(ch,x,y,s,r=0)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" stroke="none"${r?` transform="rotate(${r} ${x} ${y})"`:''}>${ch}</text>`;

// Dibujo de Luciana (el mismo de luciana-bruja-2.svg) con la ropa elegida
function svg(on){
  on=Object.assign({},DEF,on||{});
  const u='av'+(++uid),it=s=>BY[on[s]]||BY[DEF[s]];
  const hat=it('sombrero'),cape=it('capa'),skirt=it('vestido').col,shirt=it('remera').col,boots=it('botas').col;
  const shirtC=shirt[1]==='#17141E'?'#1D1824':shirt[0],shirtL=shirt[1]==='#17141E'?'#4E4560':shirt[1];
  const skirtLine=skirt[1]==='#17141E'?'#5B5170':'rgba(255,255,255,.55)';
  const bootC=boots[1],bootL=boots[1]==='#17141E'?'#6B6180':boots[0];
  const witch=!!hat.col;
  const magia={'mag-brillos':['✨',[[110,140],[620,180],[90,520],[640,560],[120,900],[630,880]],70],'mag-corazones':['💖',[[110,150],[620,170],[80,500],[650,520],[110,880],[640,900]],64],'mag-estrellas':['🌟',[[100,120],[630,150],[70,460],[660,500],[95,860],[640,870]],64]}[on.magia];
  const mano={'man-paleta':E('🍭',540,640,120,-10),'man-flor':E('🌷',535,650,110,-8),'man-globo':E('🎈',560,520,170),'man-libro':E('📖',520,735,110,-6),'man-varita':E('🪄',545,670,130,-25)}[on.mano]||'';
  const pet={'mas-perro':E('🐶',600,940,150),'mas-conejo':E('🐰',600,940,150),'mas-gato':E('🐈‍⬛',115,950,150),'mas-lechuza':E('🦉',580,430,120),'mas-unicornio':E('🦄',110,930,160),'mas-dragon':E('🐉',600,920,170)}[on.mascota]||'';
  const head={'som-mono':E('🎀',448,212,110,18),'som-flores':[[262,232],[312,206],[360,198],[408,206],[458,232]].map(([x,y])=>E('🌸',x,y,62)).join(''),
    'som-estrellas':[[270,222],[318,200],[366,194],[414,200],[462,222]].map(([x,y])=>E('⭐',x,y,52)).join(''),'som-corona':E('👑',360,168,170)}[hat.id]||'';
  const face={'car-lentes':E('👓',360,338,230),'car-sol':E('🕶️',360,338,230)}[on.cara]||'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -30 720 1060" role="img" aria-label="Luciana">
  <defs>${grad(u+'h',witch?hat.col:C.violeta)}${grad(u+'c',cape.col||C.violeta)}${grad(u+'s',skirt,true)}
    <linearGradient id="${u}hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17121A"/><stop offset="1" stop-color="#2A2230"/></linearGradient>
    <path id="${u}st" d="M0-11L3-3L11-3L5 2L7 10L0 5L-7 10L-5 2L-11-3L-3-3Z" fill="#EDBE45" stroke="#9A7316" stroke-width="1.5"/>
    <path id="${u}mo" d="M6-11A12 12 0 1 0 6 11A9 9 0 1 1 6-11Z" fill="#EDBE45" stroke="#9A7316" stroke-width="1.5"/></defs>
  ${on.magia==='mag-arco'?E('🌈',360,330,560):''}
  ${magia?magia[1].map(([x,y])=>E(magia[0],x,y,magia[2])).join(''):''}
  <g stroke="#0F0B12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    ${cape.col?`<path d="M292 470Q170 600 138 792Q190 818 240 775L305 610Z" fill="url(#${u}c)"/><path d="M428 470Q550 600 588 802Q566 806 548 848Q505 812 472 782L415 610Z" fill="url(#${u}c)"/>
    <g stroke="none"><use href="#${u}st" x="172" y="728"/><use href="#${u}mo" x="200" y="782"/><use href="#${u}st" x="158" y="780"/><use href="#${u}st" x="548" y="735"/><use href="#${u}st" x="562" y="785"/><use href="#${u}mo" x="518" y="792"/></g>`:''}
    <path d="M250 225Q178 340 192 578Q214 612 265 592L300 480H420L455 592Q506 612 528 578Q542 340 470 225Z" fill="url(#${u}hr)"/>
    <path d="M300 745L310 930H352L360 745Z" fill="#E2AC85"/><path d="M382 745L390 930H432L440 745Z" fill="#E2AC85"/>
    <path d="M320 805Q345 798 343 840Q341 890 328 915Q322 870 318 840Q314 815 320 805Z" fill="#D2502A" opacity=".75" stroke="none"/>
    <path d="M308 842q22 10 44 0M390 842q22 10 44 0" fill="none" stroke="#B37A58" stroke-width="3"/>
    <path d="M304 912H358L362 972Q364 996 334 998Q292 1000 293 972Z" fill="${bootC}"/><path d="M384 912H438L449 972Q450 1000 408 998Q378 996 380 972Z" fill="${bootC}"/>
    <path d="M304 940H360M384 940H441" fill="none" stroke="${bootL}" stroke-width="5"/>
    <rect x="322" y="932" width="16" height="16" rx="3" fill="#C8C2D4" stroke-width="2"/><rect x="402" y="932" width="16" height="16" rx="3" fill="#C8C2D4" stroke-width="2"/>
    <path d="M304 975q6-14 22-16M392 975q6-14 22-16" fill="none" stroke="${bootL}" stroke-width="4"/>
    <path d="M285 575Q360 595 435 575Q490 640 520 740Q495 768 470 745Q445 775 415 748Q388 778 360 750Q332 778 305 748Q275 775 250 745Q225 768 200 740Q230 640 285 575Z" fill="url(#${u}s)"/>
    <path d="M305 600L262 742M345 605L332 758M395 605L410 758M420 600L462 742" fill="none" stroke="${skirtLine}" stroke-width="3"/>
    <path d="M285 590Q360 612 435 590" fill="none" stroke="${skirtLine}" stroke-width="3"/>
    <g fill="#fff" stroke="none"><circle cx="285" cy="660" r="2.5"/><circle cx="320" cy="705" r="2"/><circle cx="350" cy="650" r="2.5"/><circle cx="378" cy="715" r="2"/><circle cx="405" cy="660" r="2.5"/><circle cx="440" cy="710" r="2"/><circle cx="255" cy="715" r="2"/><circle cx="338" cy="735" r="2.5"/><circle cx="470" cy="690" r="2"/><circle cx="310" cy="630" r="2"/><circle cx="420" cy="625" r="2"/></g>
    <path d="M292 468Q360 450 428 468L438 582Q360 604 282 582Z" fill="${shirtC}"/>
    <path d="M292 490L238 600L214 690" fill="none" stroke-width="44"/><path d="M428 490L482 600L506 690" fill="none" stroke-width="44"/>
    <path d="M292 490L238 600L214 690" fill="none" stroke="${shirtC}" stroke-width="35"/><path d="M428 490L482 600L506 690" fill="none" stroke="${shirtC}" stroke-width="35"/>
    <path d="M196 700Q196 688 214 692Q232 696 232 708Q232 730 216 738Q196 742 192 724Z" fill="#E2AC85"/>
    <path d="M488 702Q490 690 506 692Q524 694 526 706L534 736Q534 744 526 740L520 726L520 748Q516 754 510 748L508 730L500 750Q494 754 491 746L494 726L484 738Q478 738 480 730Z" fill="#E2AC85"/>
    <path d="M318 440H402L410 480Q360 496 310 480Z" fill="${shirt[1]==='#17141E'?'#262030':shirtL}"/>
    <path d="M360 490Q326 470 322 498Q326 520 360 500Q394 520 398 498Q394 470 360 490Z" fill="#262030" stroke="#4E4560"/>
    <path d="M354 502L336 566M366 502L384 566" fill="none" stroke="#4E4560" stroke-width="5"/>
    <circle cx="360" cy="496" r="7" fill="#17141E" stroke="#4E4560"/>
    <g transform="rotate(8 360 330)">
      <path d="M232 320Q232 200 360 200Q488 200 488 320Q488 445 360 450Q232 445 232 320Z" fill="#E9B890"/>
      <ellipse cx="274" cy="384" rx="28" ry="15" fill="#E9744F" opacity=".45" stroke="none"/><ellipse cx="446" cy="384" rx="28" ry="15" fill="#E9744F" opacity=".45" stroke="none"/>
      <ellipse cx="298" cy="330" rx="34" ry="40" fill="#fff"/><ellipse cx="422" cy="330" rx="34" ry="40" fill="#fff"/>
      <ellipse cx="300" cy="335" rx="25" ry="32" fill="#22120E" stroke="none"/><ellipse cx="420" cy="335" rx="25" ry="32" fill="#22120E" stroke="none"/>
      <circle cx="291" cy="319" r="10" fill="#fff" stroke="none"/><circle cx="411" cy="319" r="10" fill="#fff" stroke="none"/>
      <circle cx="309" cy="349" r="4.5" fill="#fff" stroke="none"/><circle cx="429" cy="349" r="4.5" fill="#fff" stroke="none"/>
      <path d="M260 322Q272 286 304 288Q324 290 333 310" fill="none" stroke-width="8"/><path d="M460 322Q448 286 416 288Q396 290 387 310" fill="none" stroke-width="8"/>
      <path d="M262 314l-13-7M267 302l-11-11M458 314l13-7M453 302l11-11" fill="none"/>
      <path d="M272 272Q300 256 328 272M392 272Q420 256 448 272" fill="none" stroke="#17121A" stroke-width="7"/>
      <path d="M352 372Q360 380 368 372" fill="none" stroke="#A9694A" stroke-width="4"/>
      <path d="M322 398Q360 428 398 398" fill="none" stroke="#8E2F3C" stroke-width="5"/>
      <path d="M316 394q6 1 8 6M404 394q-6 1-8 6" fill="none" stroke="#8E2F3C" stroke-width="3"/>
      <path d="M222 360Q204 214 310 196Q360 186 410 196Q516 214 498 360Q492 290 452 250Q426 234 402 232Q404 250 382 264Q394 240 368 226Q356 256 316 268Q338 248 332 232Q298 236 268 254Q228 290 222 360Z" fill="url(#${u}hr)"/>
      ${face}
      ${witch?`<path d="M268 200Q320 110 362 40Q388 0 408 -18Q406 20 414 60Q436 130 452 200Q360 228 268 200Z" fill="url(#${u}h)"/>
      <path d="M352 66Q372 30 394 6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/>
      <ellipse cx="360" cy="212" rx="186" ry="42" fill="url(#${u}h)"/>
      <path d="M208 208Q250 186 286 184M440 184Q490 190 520 212" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/>
      <g stroke="none"><use href="#${u}st" x="388" y="42"/><use href="#${u}mo" x="370" y="96"/><use href="#${u}st" x="404" y="128"/><use href="#${u}st" x="330" y="150"/><use href="#${u}mo" x="414" y="178"/><use href="#${u}st" x="250" y="218"/><use href="#${u}mo" x="350" y="232"/><use href="#${u}st" x="470" y="222"/></g>`:head}
    </g>
    <path d="M240 250Q202 430 232 600Q272 592 288 500Q268 440 252 390Q238 340 240 250Z" fill="url(#${u}hr)"/>
    <path d="M480 270Q526 440 488 600Q448 592 432 500Q452 440 472 396Q486 340 480 270Z" fill="url(#${u}hr)"/>
    <path d="M238 360Q226 470 248 570M258 450Q258 510 266 560M492 380Q502 480 472 570M458 470Q456 520 450 560" fill="none" stroke="#6E6480" stroke-width="3"/>
  </g>
  ${mano}${pet}
</svg>`;
}
// Pone el avatar vestido adentro de cada elemento con data-avatar
function mount(root){(root||document).querySelectorAll('[data-avatar]').forEach(el=>{el.innerHTML=svg(load().on)})}
window.Avatar={ITEMS,SLOTS,BY,DEF,load,save,wallet,earned,owns,svg,mount,swatch:col=>`linear-gradient(${col.length>2?'90deg':'180deg'},${col.join(',')})`,
  // ¿Le alcanza para algo que todavía no tiene?
  canBuy:()=>{const st=load(),w=wallet();return ITEMS.some(i=>!owns(st,i.id)&&i.p<=w)}};
})();
