/* Curiosario · Cajón n.º 7 · Cielo por estrenar.
   Se carga la primera vez que se abre el cajón. Usa lo que el mueble deja en window.CURIOSARIO.
   Las estrellas salen de un número (el del cielo): mismo número, mismo cielo.
   Nada de lo que hay aquí es astronomía: ni las estrellas, ni los nombres, ni lo que se cuenta de ellas. */
(function(){
var C=window.CURIOSARIO;
if(!C||C.cielo){return;}
var el=C.el,S=C.S,azarDe=C.azarDe;
var PAPEL="#fbf7ec",LATON="#c8a04a";
var NOTAS=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880,1046.5,1174.66];
/* Nombres inventados, según la forma de lo que se dibuje. */
var DOS=["El Palillo","La Aguja Sola","El Lápiz Corto","La Raja de Luna","El Tornillo que Sobra","La Cerilla"];
var TRES=["La Percha","La Esquina Doblada","El Bostezo","La Ceja","El Codo del Pasillo","La Cuchara de Madera"];
var CERRADAS=["El Posavasos","El Marco sin Cuadro","La Ventana sin Visillo","El Charco","La Miga","El Imán de Nevera","La Segunda Taza","El Botón de Repuesto","La Isla sin Atlas","El Cajón Visto por Dentro"];
var RAMAS=["El Llaverío","La Silla Perchero","La Planta que Sale Sola","El Paraguas del Revés","El Mapa Mal Doblado","El Manojo de Péndulos","La Escoba"];
var LARGAS=["La Cuerda Guardada","La Cremallera Atascada","El Pasillo Vacío","La Tira de Música","El Hilo Suelto","La Lista de Tareas","La Sobremesa"];
var NORMALES=["El Calcetín Desparejado","El Paraguas Olvidado","La Llave Pequeña","La Pelusa Mayor","La Pelusa Menor","El Cajón Entreabierto","La Hoja Arrancada","El Bolígrafo sin Tinta","La Bombilla que Avisa","El Péndulo Suelto","El Pan de Ayer"];
var TODAS=NORMALES.concat(CERRADAS,RAMAS,LARGAS,TRES,DOS);
var CUANDO=[
"Se ve mejor en noches de lunesía.",
"Asoma cuando alguien deja el cajón entreabierto.",
"Sale tarde y se recoge pronto.",
"Solo se distingue de reojo.",
"Está ahí toda la noche, pero hay que saber que está.",
"Se ve desde cualquier ventana donde quepa una ventanía.",
"Hay quien la ve del revés, y también vale.",
"Luce más a las tantas, en pleno trasnochario.",
"Aparece en cuanto el cajón cierra del todo."
];
var DICEN=[
"No sirve para orientarse, y por eso mismo se guarda.",
"Quien la encuentra a la primera suele encontrar también las llaves.",
"Señala, más o menos, hacia el cajón 3. Por la pelusa.",
"En las islas del cajón 6 la miran para saber si ya es fiesta.",
"Si se mira mucho rato, parece otra cosa. Eso también cuenta.",
"Nadie la había visto antes que tú, que yo sepa.",
"Tiene una estrella que titila a destiempo. No se lo tengas en cuenta.",
"Los péndulos del cajón 9 dicen que la vieron primero. No hay pruebas.",
"Se le puede pedir un deseo pequeño, de los que caben en un cajón.",
"Va cinco minutos adelantada, como los relojes de cocina.",
"Hace buena pareja con la luna a medias."
];
var MAXIMO=40;
var num=0,estrellas=[],nodos=[],trazo=[],cielos={},capaHechas=null,capaTrazo=null;

function estaNoche(){var d=new Date();return d.getDate()*100+d.getMonth()+1;}
function notaDe(i){var k=Math.floor((1-(estrellas[i][1]-24)/252)*11.99);return NOTAS[Math.max(0,Math.min(11,k))];}
function vacia(n){while(n.firstChild){n.removeChild(n.firstChild);}}
function pie(t){el("c-pie").textContent=t;}
/* De la lista de estrellas tocadas, los trazos sin repetir. */
function trazos(t){
  var v={},l=[];
  for(var i=1;i<t.length;i++){
    var a=Math.min(t[i-1],t[i]),b=Math.max(t[i-1],t[i]),k=a*64+b;
    if(!v[k]){v[k]=1;l.push([a,b]);}
  }
  return l;
}
function raya(e,color,ancho,op){
  var a=estrellas[e[0]],b=estrellas[e[1]];
  return S("line",{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:b[0].toFixed(1),y2:b[1].toFixed(1),stroke:color,"stroke-width":ancho,"stroke-linecap":"round",opacity:op});
}

/* Monta el cielo n: polvo de fondo, estrellas que se pueden tocar y dos capas para las líneas. */
function muestra(n){
  num=n;trazo=[];
  if(!cielos[n]){cielos[n]=[];}
  var r=azarDe(n*2+1000003),svg=el("cielo"),quiero=19+Math.floor(r()*5),intentos=0,i,j;
  estrellas=[];nodos=[];
  while(estrellas.length<quiero&&intentos<600){
    intentos++;
    var x=24+r()*312,y=24+r()*252,cabe=true;
    for(j=0;j<estrellas.length;j++){
      var dx=estrellas[j][0]-x,dy=estrellas[j][1]-y;
      if(dx*dx+dy*dy<1600){cabe=false;break;}
    }
    if(cabe){estrellas.push([x,y,1.6+Math.pow(r(),2)*2.1]);}
  }
  estrellas.sort(function(a,b){return a[1]-b[1];});
  vacia(svg);
  var polvo=S("g",{"class":"polvo"});
  for(i=0;i<70;i++){
    var p=S("circle",{cx:(r()*360).toFixed(1),cy:(r()*300).toFixed(1),r:(0.35+r()*0.55).toFixed(2),fill:PAPEL,opacity:(0.25+r()*0.45).toFixed(2)});
    if(i%4===0){p.style.animation="titila "+(2.5+r()*3).toFixed(1)+"s "+(r()*3).toFixed(1)+"s ease-in-out infinite";}
    polvo.appendChild(p);
  }
  svg.appendChild(polvo);
  capaHechas=S("g",{});capaTrazo=S("g",{});
  svg.appendChild(capaHechas);svg.appendChild(capaTrazo);
  var capaE=S("g",{});
  for(i=0;i<estrellas.length;i++){
    (function(i){
      var e=estrellas[i],x=e[0].toFixed(1),y=e[1].toFixed(1);
      var g=S("g",{"class":"estrella",tabindex:"0",role:"button","aria-label":"Estrella "+(i+1),"aria-pressed":"false"});
      g.appendChild(S("circle",{cx:x,cy:y,r:"19",fill:"transparent","pointer-events":"all"}));
      g.appendChild(S("circle",{"class":"aro",cx:x,cy:y,r:"7.5",fill:"none"}));
      if(e[2]>2.6){g.appendChild(S("path",{d:"M"+(e[0]-6.5).toFixed(1)+" "+y+"H"+(e[0]+6.5).toFixed(1)+"M"+x+" "+(e[1]-6.5).toFixed(1)+"V"+(e[1]+6.5).toFixed(1),stroke:PAPEL,"stroke-width":"0.5",opacity:"0.7"}));}
      g.appendChild(S("circle",{cx:x,cy:y,r:e[2].toFixed(2),fill:PAPEL}));
      g.addEventListener("click",function(){toca(i);});
      g.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toca(i);}});
      nodos.push(g);capaE.appendChild(g);
    })(i);
  }
  svg.appendChild(capaE);
  var hoy=(n===estaNoche());
  el("cielo-t").textContent=hoy?"El cielo de esta noche":"Otro cielo";
  el("c-hoy").hidden=hoy;
  el("c-ced").hidden=true;
  el("cielo-l").hidden=false;
  pinta();
  try{history.replaceState(null,"","#cielo-"+n);}catch(e){}
}

/* Repinta las líneas, los rótulos y el estado de cada estrella. Las estrellas no se vuelven a crear. */
function pinta(){
  var hechas=cielos[num],ed=trazos(trazo),en={},i,j;
  vacia(capaHechas);vacia(capaTrazo);
  for(i=0;i<hechas.length;i++){
    var h=hechas[i],sx=0,ymax=0,ymin=300,cuantas=0,vistas={};
    for(j=0;j<h.e.length;j++){
      capaHechas.appendChild(raya(h.e[j],PAPEL,"0.8","0.55"));
      for(var q=0;q<2;q++){
        var k=h.e[j][q];
        if(!vistas[k]){vistas[k]=1;cuantas++;sx+=estrellas[k][0];ymax=Math.max(ymax,estrellas[k][1]);ymin=Math.min(ymin,estrellas[k][1]);}
      }
    }
    var medio=h.nombre.length*2.3+4,tx=Math.max(medio,Math.min(360-medio,sx/cuantas)),ty=ymax+15;
    if(ty>294){ty=ymin-10;}
    var t=S("text",{x:tx.toFixed(1),y:ty.toFixed(1),"text-anchor":"middle"});
    t.textContent=h.nombre;capaHechas.appendChild(t);
  }
  for(i=0;i<ed.length;i++){capaTrazo.appendChild(raya(ed[i],LATON,"1.3","1"));}
  for(i=0;i<trazo.length;i++){en[trazo[i]]=1;}
  var ultima=trazo.length?trazo[trazo.length-1]:-1;
  for(i=0;i<nodos.length;i++){
    nodos[i].setAttribute("class","estrella"+(en[i]?" en":"")+(i===ultima?" punta":""));
    nodos[i].setAttribute("aria-pressed",en[i]?"true":"false");
  }
  var c=hechas.length;
  el("cielo-n").textContent="Cielo n.º "+num+" · "+estrellas.length+" estrellas · "+(c===0?"ninguna constelación todavía":c===1?"1 constelación":c+" constelaciones");
}
function cuentaUnidas(){var v={},n=0;for(var i=0;i<trazo.length;i++){if(!v[trazo[i]]){v[trazo[i]]=1;n++;}}return n;}
function avisa(){
  var n=cuentaUnidas();
  if(n===0){pie(cielos[num].length?"Puedes empezar otra, con las mismas estrellas o con distintas.":"Toca una estrella para empezar.");}
  else if(n===1){pie("Ya tienes una. Toca otra y las uno.");}
  else{pie(n+" estrellas unidas. Sigue, o ponle nombre.");}
}
function toca(i){
  var ultima=trazo.length?trazo[trazo.length-1]:-1;
  if(i===ultima){pie("Esa es la última que has tocado. Toca otra, o ponle nombre a lo que llevas.");return;}
  if(trazo.length>=MAXIMO){pie("Con tanto trazo ya no se distingue nada. Ponle nombre, o deshaz alguno.");return;}
  trazo.push(i);
  C.tono(notaDe(i),0.14,0.7);
  pinta();avisa();
}
function deshace(){
  if(!trazo.length){pie(cielos[num].length?"No hay nada que deshacer. Lo que ya tiene nombre se queda con él.":"No hay nada que deshacer todavía.");return;}
  trazo.pop();
  pinta();avisa();
}

/* El nombre sale de la forma (cerrada, con ramas, larga…) y de qué estrellas se han unido:
   el mismo dibujo en el mismo cielo recibe siempre el mismo nombre. */
function nombra(ed){
  var g={},nS=0,mx=0,h=(num*2654435761)>>>0,ks=[],i,k;
  for(i=0;i<ed.length;i++){
    g[ed[i][0]]=(g[ed[i][0]]||0)+1;g[ed[i][1]]=(g[ed[i][1]]||0)+1;
    ks.push(ed[i][0]*64+ed[i][1]);
  }
  for(k in g){nS++;if(g[k]>mx){mx=g[k];}}
  ks.sort(function(a,b){return a-b;});
  for(i=0;i<ks.length;i++){h=Math.imul(h^ks[i],16777619)>>>0;}
  var r=azarDe(h),lista=nS===2?DOS:ed.length>=nS?CERRADAS:mx>=3?RAMAS:nS>=6?LARGAS:nS===3?TRES:NORMALES;
  var usados={},hechas=cielos[num],p=Math.floor(r()*lista.length),nombre="";
  for(i=0;i<hechas.length;i++){usados[hechas[i].nombre]=1;}
  for(i=0;i<lista.length&&!nombre;i++){if(!usados[lista[(p+i)%lista.length]]){nombre=lista[(p+i)%lista.length];}}
  for(i=0;i<TODAS.length&&!nombre;i++){if(!usados[TODAS[i]]){nombre=TODAS[i];}}
  if(!nombre){nombre=lista[p]+", otra vez";}
  var texto=nS+" estrellas y "+ed.length+(ed.length===1?" trazo. ":" trazos. ")+CUANDO[Math.floor(r()*CUANDO.length)]+" "+DICEN[Math.floor(r()*DICEN.length)];
  return{nombre:nombre,texto:texto};
}
function bautiza(){
  var ed=trazos(trazo);
  if(!ed.length){pie(trazo.length?"Con una sola estrella no hay constelación. Toca otra.":"Primero une unas cuantas estrellas. Con dos ya vale.");return;}
  var n=nombra(ed),orden=[],v={},i;
  for(i=0;i<trazo.length;i++){if(!v[trazo[i]]){v[trazo[i]]=1;orden.push(trazo[i]);}}
  cielos[num].push({e:ed,nombre:n.nombre});
  trazo=[];
  pinta();
  el("c-et").textContent="Constelación n.º "+cielos[num].length+" del cielo n.º "+num;
  el("c-nom").textContent=n.nombre;
  el("c-txt").textContent=n.texto;
  var ced=el("c-ced");
  ced.hidden=false;
  pie("Apuntada. Se queda en este cielo mientras dure la visita.");
  /* La constelación suena: sus estrellas, en el orden en que se tocaron. */
  for(i=0;i<orden.length&&i<10;i++){
    (function(i,f){setTimeout(function(){if(!el("sala-6").hidden){C.tono(f,0.1,0.6);}},i*130);})(i,notaDe(orden[i]));
  }
  try{ced.scrollIntoView({behavior:"smooth",block:"nearest"});}catch(e){}
}
function otro(){
  var n=1+Math.floor(Math.random()*99999);
  if(n===num){n=n%99999+1;}
  C.tono(392,0.1,0.5);
  muestra(n);
  pie("Otro cielo. Aquí tampoco hay nada con nombre.");
}
function vuelve(){
  C.tono(523.25,0.1,0.5);
  muestra(estaNoche());
  pie(cielos[num].length?"El de esta noche, con lo que dejaste apuntado.":"El de esta noche. Sigue sin estrenar.");
}
el("c-nombra").addEventListener("click",bautiza);
el("c-deshace").addEventListener("click",deshace);
el("c-otro").addEventListener("click",otro);
el("c-hoy").addEventListener("click",vuelve);
C.cielo={
  /* Sin número, el cielo de esta noche (día y mes del aparato); si ya había uno puesto, se queda. */
  abre:function(n){
    if(n){muestra(n);avisa();return;}
    if(!num){muestra(estaNoche());avisa();}
  },
  /* Para las pruebas del taller. */
  estrellas:function(){return estrellas;},nombra:nombra,trazos:trazos
};
})();
