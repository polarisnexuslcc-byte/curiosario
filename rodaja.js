/* Curiosario · Cajón n.º 2 · Una rodaja.
   Se carga la primera vez que se abre el cajón. Usa lo que el mueble deja en window.CURIOSARIO.
   El árbol sale de un número: mismo número, misma rodaja. Es el mismo número que el de la isla donde creció.
   Lo único cierto es la regla general (un anillo por año; anchos los años buenos, estrechos los malos).
   El árbol, su especie y lo que le pasó cada año son inventados. */
(function(){
var C=window.CURIOSARIO;
if(!C||C.rodaja){return;}
var el=C.el,S=C.S,azarDe=C.azarDe;
var TINTA="#221c15",LATON="#c8a04a",CLARA="#eadfc2",CORTEZA="#4f3019",NUDO="#6a4326";
var NOTAS=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880,1046.5,1174.66];
var DOSPI=6.2832,PUNTOS=120,PASO=190;
/* Especies inventadas. Ninguna sale en las guías. */
var ESPECIES=["desprisero","ventanio","lunesio","silbanco","tardeluzo","cajonero","casimento","preguntero","despertino","llaverino","trasnochero","bostezalero"];
/* Lo que le pasó al árbol, según cómo saliera el anillo. Todo inventado. */
var ANCHOS=[
["El año de las lluvias a tiempo","Llovió cuando tocaba y paró cuando tocaba. No se ha vuelto a ver."],
["El año del verano largo","El calor duró hasta muy tarde y el árbol lo aprovechó entero."],
["El año del claro","Cayó el vecino de al lado y, con pena y todo, entró más luz."],
["El año del arroyo","Un arroyo cambió de sitio y pasó cerca. Al siguiente se volvió a ir."],
["El año de la tardeluz","Hubo muchas tardes de tardeluz. Se nota en la madera, que salió clara."],
["El año sin prisa","Todo fue viniendo a su hora. Creció con desprisa, que es como mejor se crece."],
["El año de los pájaros","Anidaron tres familias en la copa. Hicieron ruido y dejaron abono."],
["El año de la primavera adelantada","Brotó antes que nadie y luego no heló. Salió bien de milagro."],
["El año de las hojas","Echó tantas que en otoño no se veía el suelo."],
["El año del estirón","Le dio por crecer. Nadie sabe por qué ese y no otro."]
];
var ESTRECHOS=[
["El año de la seca","No llovió casi. El árbol hizo lo justo y se guardó el resto."],
["El año de la helada tardía","Ya había brotado cuando heló. Hubo que empezar otra vez."],
["El año de las orugas","Se le comieron media copa. Ellas sí que engordaron."],
["El año de la sombra","Un vecino más alto le tapó el sol. Creció hacia un lado, a ver."],
["El año del vendaval","Perdió una rama gorda y se pasó el año cerrando la herida."],
["El año de la nevada","Cayó una nevada de las que se cuentan. Aguantó, pero creció poco."],
["El año de la lunesía","Empezó cada lunes con muchas ganas, y poco más. También pasa."],
["El año del granizo","Granizó en mal momento. Las hojas quedaron como un colador."],
["El año del charco","Se encharcó el pie y estuvo con las raíces mojadas hasta el verano."],
["El año del descanso","No le pasó nada malo. Sencillamente no le apeteció."]
];
var NORMALES=[
["El año del gato","Se le subió un gato y hubo que esperar a que bajara solo. Bajó."],
["El año de la cuerda","Sirvió de poste para una cuerda de tender. No se quejó."],
["El año de la bicicleta","Alguien dejó una bicicleta apoyada en él todo el verano."],
["El año del nido","Anidó alguien en la tercera rama. Hizo ruido y compañía."],
["El año del cometa","Pasó un cometa. El árbol no se enteró, pero estaba."],
["El año del columpio","Le colgaron un columpio. Duró dos veranos."],
["El año de la inicial","Alguien grabó una letra en la corteza. Ya no se lee cuál."],
["El año corriente","No pasó nada y estuvo muy bien. Fue un año de bostezal."],
["El año de la siesta","Alguien cogió la costumbre de dormir debajo. El árbol le guardó la sombra."],
["El año de la seta","Le salió una seta al pie. Se fue como vino."],
["El año de la silbancia","Pasaba alguien silbando todas las tardes. Nunca se supo qué canción era."],
["El año de las hormigas","Una fila de hormigas lo subió y lo bajó entero. Varias veces."],
["El año del paraguas","Alguien se dejó un paraguas colgado de una rama. El dueño sigue sin aparecer."],
["El año de la niebla","Hubo niebla casi todas las mañanas. Desde dentro no se notó."],
["El año del mapa","Vino alguien a dibujar el mapa de la isla y lo apuntó como «árbol». Nada más."],
["El año de la cometa","Se le enredó una cometa en la copa. Ondeó hasta el invierno."],
["El año del eco","Gritaron algo desde lejos y el tronco lo devolvió, un poco más bajito."],
["El año del banco","Pusieron un banco a su sombra. Sigue allí, y al sol cuando puede."],
["El año de la ventanía","Alguien lo estuvo mirando por una ventana, sin buscar nada. El árbol se dejó."]
];
var SIN=[
"De este no consta nada. Algo pasaría.",
"Nadie apuntó nada. El árbol sí: apuntó este anillo.",
"Sin noticias. En un árbol, eso es buena noticia.",
"No hay nada escrito. El anillo, por lo menos, está."
];
var CLASE=["Anillo finísimo: casi no creció.","Anillo estrecho: año flaco.","Anillo corriente: ni mucho ni poco.","Anillo ancho: año bueno.","Anillo gordo: creció todo lo que quiso."];
var num=0,A=null,sel=-1,sonando=false,espera=null,capaSel=null;

function deHoy(){var d=new Date();return d.getDate()*100+d.getMonth()+1;}
function vacia(n){while(n.firstChild){n.removeChild(n.firstChild);}}
function pie(t){el("r-pie").textContent=t;}
function baraja(l,r){
  var c=l.slice(),j,k,x;
  for(j=c.length-1;j>0;j--){k=Math.floor(r()*(j+1));x=c[j];c[j]=c[k];c[k]=x;}
  return c;
}

/* El árbol n. La forma sale de un azar y las historias de otro:
   así se pueden añadir historias sin que cambie el dibujo de ninguna rodaja. */
function planta(n){
  var r=azarDe(n*2+2000003),a={n:n,arm:[],w:[],z:[],c:[],cl:[],j:[]},i,k,zz=0,suma=0,fi;
  a.anillos=12+Math.floor(r()*23);
  a.especie=ESPECIES[Math.floor(r()*ESPECIES.length)];
  a.arm.push([0.04+r()*0.1,r()*DOSPI]);
  for(k=2;k<=5;k++){a.arm.push([(0.07/k)*(0.3+r()*0.9),r()*DOSPI]);}
  fi=r()*DOSPI;
  for(i=0;i<a.anillos;i++){
    zz=0.5*zz+(r()+r()+r()-1.5)*1.15;
    a.z.push(zz);
    a.w.push(Math.max(0.42,(0.75+1.3*Math.exp(-i/(a.anillos*0.45)))*Math.exp(0.55*zz)));
    a.cl.push(zz>1?2:zz>0.5?1:zz<-1?-2:zz<-0.5?-1:0);
    suma+=a.w[i];
    fi+=(r()-0.5)*0.5;
    a.j.push(fi);
  }
  for(i=0,zz=0;i<a.anillos;i++){zz+=a.w[i];a.c.push(zz/suma);}
  a.wmin=Math.min.apply(null,a.w);a.wmax=Math.max.apply(null,a.w);
  /* Señales: la marca de un susto y el nudo de una rama. No todas las rodajas las tienen. */
  a.marca=-1;a.nudo=-1;
  if(r()<0.6){a.marca=2+Math.floor(r()*(a.anillos-5));}
  a.marcaT=r()*DOSPI;a.marcaL=0.7+r()*0.5;
  if(r()<0.55){a.nudo=2+Math.floor(r()*(a.anillos-5));if(a.nudo===a.marca){a.nudo=-1;}}
  a.nudoT=r()*DOSPI;
  a.grietas=[];
  k=1+(r()<0.4?1:0);
  for(i=0;i<k;i++){a.grietas.push([r()*DOSPI,0.04+r()*0.1,0.55+r()*0.42,r(),r(),r()]);}
  a.corteza=[r()*DOSPI,r()*DOSPI];
  /* Encaja la rodaja en la lámina: se mide con escala 1 y luego se centra. */
  var x0=9,x1=-9,y0=9,y1=-9,t,q,mejor=0;
  a.px=0;a.py=0;a.C=1;a.tAncho=0;
  for(i=0;i<PUNTOS;i++){
    t=i/PUNTOS*DOSPI;q=radio(a,a.anillos-1,t);
    x0=Math.min(x0,q*Math.cos(t));x1=Math.max(x1,q*Math.cos(t));
    y0=Math.min(y0,q*Math.sin(t));y1=Math.max(y1,q*Math.sin(t));
    if(q>mejor){mejor=q;a.tAncho=t;}
  }
  a.C=Math.min(256/(x1-x0),250/(y1-y0));
  a.px=180-a.C*(x0+x1)/2;a.py=150-a.C*(y0+y1)/2;
  /* Las historias. */
  var rs=azarDe(n*2+3000017),an=baraja(ANCHOS,rs),es=baraja(ESTRECHOS,rs),no=baraja(NORMALES,rs),h;
  a.hist=[];
  for(i=0;i<a.anillos;i++){
    if(i===0){h=["El primer año","El punto del centro. Entonces era un palito con dos hojas, y ya iba en serio."];}
    else if(i===a.anillos-1){h=["El último año","El de fuera, pegado a la corteza. Es el más nuevo, y el que huele."];}
    else if(i===a.marca){h=["El año del susto","Cayó un rayo cerca y se chamuscó por un lado. La marca oscura es de entonces."];}
    else if(i===a.nudo){h=["El año de la rama","Por aquí echó una rama. El nudo es lo que queda de ella."];}
    else if(a.cl[i]>0){h=an.length?an.shift():["Un año bueno","Sin más señas. Se le nota en el anillo."];}
    else if(a.cl[i]<0){h=es.length?es.shift():["Un año flaco","Sin más señas. Se le nota en el anillo."];}
    else if(rs()<0.3||!no.length){h=["Un año sin apuntar",SIN[Math.floor(rs()*SIN.length)]];}
    else{h=no.shift();}
    a.hist.push(h);
  }
  return a;
}
function silueta(a,t){var s=1;for(var k=0;k<a.arm.length;k++){s+=a.arm[k][0]*Math.sin((k+1)*t+a.arm[k][1]);}return s;}
/* Distancia del corazón al borde de fuera del anillo i, en la dirección t. */
function radio(a,i,t){return a.C*a.c[i]*silueta(a,t)*(1+0.008*Math.sin(3*t+a.j[i]));}
function borde(a,t){return a.C*silueta(a,t)*(1.055+0.012*Math.sin(9*t+a.corteza[0])+0.008*Math.sin(17*t+a.corteza[1]));}
function camino(a,f){
  var d="",t,q;
  for(var i=0;i<PUNTOS;i++){
    t=i/PUNTOS*DOSPI;q=f(t);
    d+=(i?"L":"M")+(a.px+q*Math.cos(t)).toFixed(1)+" "+(a.py+q*Math.sin(t)).toFixed(1);
  }
  return d+"Z";
}
function forma(a,i){return camino(a,function(t){return radio(a,i,t);});}
/* Punto en mitad del anillo i, en la dirección t. */
function medio(a,i,t){
  var q=(radio(a,i,t)+(i?radio(a,i-1,t):0))/2;
  return[a.px+q*Math.cos(t),a.py+q*Math.sin(t)];
}
/* Qué hay en el punto (x,y) de la lámina: un anillo (0…), la corteza (anillos) o papel (-1). */
function queHay(a,x,y){
  var dx=x-a.px,dy=y-a.py,d=Math.sqrt(dx*dx+dy*dy),t=Math.atan2(dy,dx);
  for(var i=0;i<a.anillos;i++){if(d<=radio(a,i,t)){return i;}}
  return d<=borde(a,t)+2?a.anillos:-1;
}
function notaDe(i){
  var k=A.wmax>A.wmin?Math.round((1-(A.w[i]-A.wmin)/(A.wmax-A.wmin))*11):5;
  return NOTAS[Math.max(0,Math.min(11,k))];
}

function muestra(n){
  calla();
  num=n;sel=-1;A=planta(n);
  var svg=el("rodaja"),a=A,i,t,p,q,d;
  vacia(svg);
  svg.appendChild(S("path",{d:camino(a,function(t){return borde(a,t);}),fill:CORTEZA}));
  svg.appendChild(S("path",{d:forma(a,a.anillos-1),fill:CLARA,stroke:TINTA,"stroke-width":"1.2","stroke-linejoin":"round"}));
  for(i=0;i<a.anillos-1;i++){
    svg.appendChild(S("path",{d:forma(a,i),fill:"none",stroke:TINTA,"stroke-width":a.cl[i]<0?"0.9":"0.7",opacity:a.cl[i]<0?"0.62":"0.48"}));
  }
  if(a.marca>=0){
    d="";
    for(i=0;i<=14;i++){
      t=a.marcaT+a.marcaL*i/14;q=radio(a,a.marca,t);
      d+=(i?"L":"M")+(a.px+q*Math.cos(t)).toFixed(1)+" "+(a.py+q*Math.sin(t)).toFixed(1);
    }
    svg.appendChild(S("path",{d:d,fill:"none",stroke:TINTA,"stroke-width":"2.6","stroke-linecap":"round",opacity:"0.85"}));
  }
  if(a.nudo>=0){
    p=medio(a,a.nudo,a.nudoT);
    q=Math.max(3.2,(radio(a,a.nudo,a.nudoT)-radio(a,a.nudo-1,a.nudoT))*0.9);
    var gr=(a.nudoT*180/Math.PI).toFixed(1),tr="rotate("+gr+" "+p[0].toFixed(1)+" "+p[1].toFixed(1)+")";
    svg.appendChild(S("ellipse",{cx:p[0].toFixed(1),cy:p[1].toFixed(1),rx:q.toFixed(1),ry:(q*0.72).toFixed(1),fill:NUDO,stroke:TINTA,"stroke-width":"0.7",transform:tr}));
    svg.appendChild(S("ellipse",{cx:p[0].toFixed(1),cy:p[1].toFixed(1),rx:(q*0.45).toFixed(1),ry:(q*0.3).toFixed(1),fill:"none",stroke:TINTA,"stroke-width":"0.5",opacity:"0.7",transform:tr}));
  }
  for(i=0;i<a.grietas.length;i++){
    var g=a.grietas[i],fin=a.C*silueta(a,g[0]);
    d="";
    for(var k=0;k<=4;k++){
      t=g[0]+(k===0||k===4?0:(g[2+k]-0.5)*0.05);q=fin*(g[1]+(g[2]-g[1])*k/4);
      d+=(k?"L":"M")+(a.px+q*Math.cos(t)).toFixed(1)+" "+(a.py+q*Math.sin(t)).toFixed(1);
    }
    svg.appendChild(S("path",{d:d,fill:"none",stroke:TINTA,"stroke-width":"0.9","stroke-linecap":"round","stroke-linejoin":"round",opacity:"0.55"}));
  }
  capaSel=S("g",{});
  svg.appendChild(capaSel);
  svg.appendChild(S("circle",{cx:a.px.toFixed(1),cy:a.py.toFixed(1),r:"1.5",fill:TINTA}));
  /* Un alfiler cada diez años, por donde la rodaja es más ancha, para no perder la cuenta. */
  for(i=10;i<=a.anillos;i+=10){
    p=medio(a,i-1,a.tAncho);
    svg.appendChild(S("circle",{cx:p[0].toFixed(1),cy:p[1].toFixed(1),r:"2.1",fill:LATON,stroke:TINTA,"stroke-width":"0.6"}));
    var e=S("text",{x:p[0].toFixed(1),y:(p[1]-4.5).toFixed(1),"text-anchor":"middle",stroke:CLARA,"stroke-width":"2.6","stroke-linejoin":"round","paint-order":"stroke"});
    e.textContent=String(i);svg.appendChild(e);
  }
  var hoy=(n===deHoy());
  el("r-t").textContent="Rodaja de "+a.especie;
  el("r-n").textContent="Árbol n.º "+n+" · "+a.anillos+" anillos · no consta en ningún bosque";
  el("r-isla").textContent="isla n.º "+n;
  el("r-hoy").hidden=hoy;
  el("r-ced").hidden=true;
  el("r-l").hidden=false;
  try{history.replaceState(null,"","#arbol-"+n);}catch(err){}
}
function resalta(){
  vacia(capaSel);
  if(sel<0){return;}
  capaSel.appendChild(S("path",{d:forma(A,sel)+(sel?forma(A,sel-1):""),fill:LATON,"fill-rule":"evenodd",stroke:LATON,"stroke-width":"1","stroke-linejoin":"round",opacity:"0.78"}));
}
function cuenta(i){
  var h=A.hist[i],ced=el("r-ced");
  el("r-et").textContent="Anillo "+(i+1)+" de "+A.anillos+", contando desde el centro";
  el("r-nom").textContent=h[0];
  el("r-txt").textContent=(i===0||i===A.anillos-1?"":CLASE[A.cl[i]+2]+" ")+h[1];
  ced.hidden=false;
  return ced;
}
function elige(i,mira){
  calla();
  sel=i;resalta();
  C.tono(notaDe(i),0.14,0.7);
  var ced=cuenta(i);
  pie("");
  if(mira){try{ced.scrollIntoView({behavior:"smooth",block:"nearest"});}catch(e){}}
}
function toca(ev){
  if(!A){return;}
  var svg=el("rodaja"),r=svg.getBoundingClientRect();
  if(!r.width||!r.height){return;}
  var i=queHay(A,(ev.clientX-r.left)/r.width*360,(ev.clientY-r.top)/r.height*300);
  if(i<0){return;}
  if(i===A.anillos){calla();pie("Eso es la corteza. Los años van por dentro.");return;}
  elige(i,true);
}
function antes(){
  if(sel===0){calla();pie("Antes de ese no había árbol.");return;}
  elige(sel<0?A.anillos-1:sel-1,false);
}
function despues(){
  if(sel===A.anillos-1){calla();pie("Después de ese ya viene la corteza.");return;}
  elige(sel<0?0:sel+1,false);
}
/* La rodaja suena del centro a la corteza: grave el anillo ancho, agudo el estrecho. */
function calla(){
  if(!sonando){return false;}
  if(espera!==null){clearTimeout(espera);espera=null;}
  sonando=false;
  el("r-suena").textContent="Hacerla sonar";
  return true;
}
function suena(){
  if(calla()){
    if(sel>=0){cuenta(sel);pie("Parada en el año "+(sel+1)+".");}else{pie("Parada.");}
    return;
  }
  var k=0;
  el("r-suena").textContent="Parar";
  el("r-ced").hidden=true;
  pie("Del centro a la corteza: grave si el año fue ancho, agudo si fue flaco."+(C.conSonido&&!C.conSonido()?" Va sin sonido: se ve, pero no se oye.":""));
  function paso(){
    espera=null;
    if(el("sala-1").hidden){calla();sel=-1;resalta();return;}
    if(k>=A.anillos){
      calla();sel=-1;resalta();
      pie(A.anillos+" años en "+Math.round(A.anillos*PASO/1000)+" segundos. Se dice pronto.");
      return;
    }
    sel=k;resalta();
    C.tono(notaDe(k),0.13,0.6);
    k++;
    espera=setTimeout(paso,PASO);
  }
  sonando=true;paso();
}
function otra(){
  var n=1+Math.floor(Math.random()*99999);
  if(n===num){n=n%99999+1;}
  C.tono(392,0.1,0.5);
  muestra(n);
  pie("Otra rodaja, de otro árbol. Esta también huele.");
}
function vuelve(){
  C.tono(523.25,0.1,0.5);
  muestra(deHoy());
  pie("La de hoy. Lleva el número del día.");
}
el("rodaja").addEventListener("click",toca);
el("r-suena").addEventListener("click",suena);
el("r-antes").addEventListener("click",antes);
el("r-despues").addEventListener("click",despues);
el("r-otra").addEventListener("click",otra);
el("r-hoy").addEventListener("click",vuelve);
el("r-isla").addEventListener("click",function(){
  var n=num;
  calla();
  C.nota("<b>Cajón n.º 6.</b> La isla donde creció el árbol n.º "+n+".");
  C.abreSala(5,n);
});
C.rodaja={
  /* Sin número, la rodaja de hoy (día y mes del aparato); si ya había una puesta, se queda. */
  abre:function(n){
    if(n){muestra(n);pie("Toca un anillo, o ve de año en año con los botones.");return;}
    if(!num){muestra(deHoy());pie("La de hoy. Toca un anillo, o ve de año en año con los botones.");}
  },
  /* Para las pruebas del taller. */
  planta:planta,medio:medio,queHay:queHay,radio:radio,arbol:function(){return A;},elegido:function(){return sel;}
};
})();
