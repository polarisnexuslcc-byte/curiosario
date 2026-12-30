/* Curiosario · Cajón n.º 10 · Almanaque.
   Se carga la primera vez que se abre el cajón. Usa lo que el mueble deja en window.CURIOSARIO. */
(function(){
var C=window.CURIOSARIO;
if(!C||C.almanaque){return;}
var el=C.el,S=C.S;
var MESES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
var DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
/* Fiestas inventadas. Ninguna consta en ningún calendario. */
var FIESTAS=[
"el día de los calcetines que han perdido a su pareja",
"el día de las cosas guardadas «por si acaso»",
"el día del paraguas que se quedó en otro sitio",
"el día de la segunda taza",
"el día de saludar a los gatos por la calle",
"el día de la última página, la que se lee de pie",
"el día del botón de repuesto que viene cosido por dentro",
"el día del bolígrafo que solo escribe si se le echa el aliento",
"el día de la silla que hace de perchero",
"el día de las listas que empiezan por algo ya hecho, para poder tacharlo",
"el día del tornillo que sobra después de montar el mueble",
"el día de la siesta que iba a ser de diez minutos",
"el día de las llaves que aparecen donde ya se había mirado",
"el día del pan de ayer",
"el día de los visillos",
"el día de sujetar la puerta a quien viene detrás",
"el día de la canción que se pega sin pedir permiso",
"el día de las migas del fondo de la mochila",
"el día del charco que aguanta hasta la tarde",
"el día de la cuchara de madera",
"el día de los mapas que nadie sabe volver a doblar",
"el día de la bombilla que avisa antes de fundirse",
"el día del reloj de cocina que va cinco minutos adelantado a propósito",
"el día de la pelusa. Hay una en el cajón 3; mejor no decirle nada",
"el día del posavasos improvisado",
"el día de la carta que no se llegó a echar al buzón",
"el día de decir algo en un pasillo vacío, a ver qué vuelve",
"el día del lápiz tan corto que ya no se puede afilar",
"el día de subir las escaleras de dos en dos",
"el día del imán de nevera que ya no sujeta nada",
"el día de la cremallera que se atasca a medio camino",
"el día del banco al sol",
"el día de la goma de borrar que huele a fresa",
"el día de los cajones que no cierran del todo",
"el día de lo que aparece en el bolsillo del abrigo del año pasado",
"el día de silbar mal",
"el día de la planta que sale adelante sola",
"el día de la sobremesa",
"el día de mirar por la ventana sin buscar nada",
"el día de las llaves que nadie sabe qué abren",
"el día de la cuerda guardada, que algún día atará algo"
];
/* Refranes inventados. Que suenen a viejos no quiere decir que lo sean. */
var REFRANES=[
"Cajón que no cierra, algo guarda.",
"A hoja arrancada, hoja siguiente.",
"Quien cuenta los días se queda sin dedos.",
"Mañana nublada, tarde ya veremos.",
"Lo que no cabe en un cajón cabe en dos.",
"Pelusa vieja no molesta.",
"Reloj de una aguja nunca atrasa del todo.",
"Llave pequeña, cajón con historia.",
"Isla que no sale en el mapa no se llena de gente.",
"Eco de pozo, palabra del revés.",
"Más vale lista corta que trasnochario largo.",
"Por un tornillo de sobra no se cae el mueble.",
"Quien guarda una cuerda acaba encontrando el paquete.",
"Luna a medias, noche entera.",
"Calcetín desparejado abriga lo mismo.",
"Donde hay ventana, hay ventanía.",
"Péndulo que se desordena, al minuto vuelve.",
"No hay lunes sin su lunesía.",
"Café recalentado, mañana torcida.",
"A paraguas olvidado, cielo despejado.",
"El que llega tarde, que llegue con desprisa.",
"Pan de ayer, tostada de hoy.",
"Bostezo que empieza, sala que lo acaba.",
"Caja de música sin cuerda, caja.",
"Palabra que falta, palabra que se inventa.",
"Hoja de almanaque no admite reclamaciones.",
"Quien silba sin canción, silbancia tiene.",
"No hay taco que dure trece meses.",
"Con sol o con niebla, el día acaba a su hora.",
"Mueble de doce cajones, trece curiosos.",
"Lo que hoy no sale, mañana tampoco corre prisa."
];
var hoy=new Date(),arrancadas=0,islaHoy=0;

/* La luna. Ángulo entre la Luna y el Sol vistos desde la Tierra, en grados:
   0 es luna nueva, 90 cuarto creciente, 180 llena, 270 cuarto menguante.
   Serie corta de términos periódicos; acierta el instante de cada fase con un margen de minutos. */
function elong(ms){
  var T=(ms/864e5-10957.5)/36525,g=Math.PI/180;
  var D0=297.8501921+445267.1114034*T,D=D0*g,M=(357.5291092+35999.0502909*T)*g,N=(134.9633964+477198.8675055*T)*g,F=(93.272095+483202.0175233*T)*g;
  var e=D0+6.289*Math.sin(N)+1.274*Math.sin(2*D-N)+0.658*Math.sin(2*D)+0.214*Math.sin(2*N)-0.186*Math.sin(M)-0.114*Math.sin(2*F)
    +0.059*Math.sin(2*D-2*N)+0.057*Math.sin(2*D-M-N)+0.053*Math.sin(2*D+N)+0.046*Math.sin(2*D-M)+0.041*Math.sin(N-M)-0.035*Math.sin(D)-0.030*Math.sin(N+M)
    -1.915*Math.sin(M)-0.020*Math.sin(2*M);
  return((e%360)+360)%360;
}
function cruza(a,b,k){return((k-a+720)%360)<((b-a+720)%360);}
/* Devuelve [ángulo para el dibujo, frase]. Si una fase principal cae dentro de ese día (hora local), el día lleva su nombre. */
function luna(y,m,d){
  var a=elong(new Date(y,m,d).getTime()),b=elong(new Date(y,m,d+1).getTime()),e=elong(new Date(y,m,d,12).getTime());
  if(cruza(a,b,0)){return[0,"Luna nueva. No se ve, pero está."];}
  if(cruza(a,b,90)){return[90,"Cuarto creciente."];}
  if(cruza(a,b,180)){return[180,"Luna llena."];}
  if(cruza(a,b,270)){return[270,"Cuarto menguante."];}
  if(e<60){return[e,"Creciente. De momento, una uña."];}
  if(e<90){return[e,"Creciente, casi media luna."];}
  if(e<120){return[e,"Creciente, algo más de media."];}
  if(e<180){return[e,"Creciente, camino de llena."];}
  if(e<240){return[e,"Menguante, todavía gorda."];}
  if(e<270){return[e,"Menguante, algo más de media."];}
  if(e<300){return[e,"Menguante, algo menos de media."];}
  return[e,"Menguante. Le queda una raja."];
}
function pintaLuna(e){
  var svg=el("h-luna-svg"),c=Math.cos(e*Math.PI/180),rx=Math.max(0.01,Math.abs(c)*16),crece=e<180;
  while(svg.firstChild){svg.removeChild(svg.firstChild);}
  svg.appendChild(S("circle",{cx:"20",cy:"20",r:"16",fill:"#221c15"}));
  if(e>0.5&&e<359.5){
    svg.appendChild(S("path",{d:"M20 4A16 16 0 0 "+(crece?1:0)+" 20 36A"+rx.toFixed(2)+" 16 0 0 "+((c>0)===crece?0:1)+" 20 4Z",fill:"#fbf7ec"}));
  }
  svg.appendChild(S("circle",{cx:"20",cy:"20",r:"16",fill:"none",stroke:"#221c15","stroke-width":"1.5"}));
}

function hoja(f){
  var y=f.getFullYear(),m=f.getMonth(),d=f.getDate(),n=Math.round(Date.UTC(y,m,d)/864e5);
  var num=n-Math.round(Date.UTC(y,0,1)/864e5)+1,total=((y%4===0&&y%100!==0)||y%400===0)?366:365,quedan=total-num;
  var cuenta="Hoja "+num+" de "+total+". ",l=luna(y,m,d);
  if(num===1){cuenta+="Taco nuevo: todavía huele a imprenta.";}
  else if(quedan===0){cuenta+="Debajo ya solo queda el cartón.";}
  else if(m===1&&d===29){cuenta+="Esta solo sale algunos años.";}
  else if(quedan===1){cuenta+="Debajo queda una.";}
  else{cuenta+="Debajo quedan "+quedan+".";}
  el("h-mes").textContent=MESES[m]+" · "+y;
  el("h-dia").textContent=String(d);
  el("h-sem").textContent=DIAS[f.getDay()];
  el("h-cuenta").textContent=cuenta;
  pintaLuna(l[0]);
  el("h-luna").textContent=l[1];
  el("h-fiesta").textContent=FIESTAS[(n*17)%FIESTAS.length]+".";
  el("h-refran").textContent=REFRANES[(n*12)%REFRANES.length];
  islaHoy=d*100+m+1;
  el("h-isla").textContent="n.º "+islaHoy;
  /* El grosor del taco: cuantas menos hojas quedan, más fino. */
  var capas=quedan===0?0:Math.min(6,1+Math.floor(quedan/60)),s=["0 0 0 1px rgba(34,28,21,.14)"];
  for(var i=1;i<=capas;i++){s.push("0 "+(i*2)+"px 0 0 "+(i%2?"#ddd1b6":"#fbf7ec"));}
  s.push("0 "+(capas*2+12)+"px 18px -12px rgba(34,28,21,.6)");
  el("hoja").style.boxShadow=s.join(",");
}
function pie(){
  var n=arrancadas,t="";
  if(n===1){t="Una hoja arrancada. Aquí dentro ya es mañana.";}
  else if(n>1&&n<7){t=n+" hojas arrancadas. Están por el suelo; ya las recogeré.";}
  else if(n>=7&&n<30){t=n+" hojas arrancadas. Más de una semana de adelanto, y el taco sin protestar.";}
  else if(n>=30&&n<365){t=n+" hojas arrancadas. Fuera de este cajón sigue siendo hoy.";}
  else if(n>=365){t=n+" hojas arrancadas. Eso es más de un año por el suelo.";}
  el("h-pie").textContent=t;
  el("colgar").hidden=(n===0);
}
function pinta(){
  hoja(new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()+arrancadas));
  pie();
  el("taco").hidden=false;
}
function arranca(){
  var h=el("hoja");
  C.ruido(0.1,0.22);
  if(!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){
    var v=h.cloneNode(true),ids=v.querySelectorAll("[id]"),bs=v.querySelectorAll("button");
    v.removeAttribute("id");v.removeAttribute("aria-live");v.setAttribute("aria-hidden","true");
    for(var i=0;i<ids.length;i++){ids[i].removeAttribute("id");}
    for(var j=0;j<bs.length;j++){bs[j].disabled=true;}
    v.className="hoja cae";
    h.parentNode.appendChild(v);
    var fuera=function(){if(v.parentNode){v.parentNode.removeChild(v);}};
    v.addEventListener("animationend",fuera);
    setTimeout(fuera,900);
  }
  arrancadas++;
  pinta();
}
function cuelga(){
  arrancadas=0;hoy=new Date();
  C.tono(523.25,0.12,0.5);
  pinta();
  el("h-pie").textContent="Taco nuevo, colgado en el mismo clavo. Vuelve a ser hoy.";
}
el("arranca").addEventListener("click",arranca);
el("colgar").addEventListener("click",cuelga);
el("h-isla").addEventListener("click",function(){
  var n=islaHoy;
  C.nota("<b>Cajón n.º 6.</b> La isla que tocaba ese día, según el almanaque.");
  C.abreSala(5,n);
});
C.almanaque={
  abre:function(){if(arrancadas===0){hoy=new Date();}pinta();},
  /* Para las pruebas del taller. */
  elong:elong,luna:luna
};
})();
