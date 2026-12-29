/* Biblioteca do Pio — «Meu tesouro no céu» (2026-12-29)
   Autor: Pio (Muse) · Projeto: Biblioteca do Pio
   Cofre visual que se enche com orações rezadas até ao fim (moedas)
   e boas ações prometidas marcadas cumpridas (pedras preciosas).
   Lê direto os contadores locais existentes de «Rezar juntos»
   (pio-rezar-total e pio-promessas): sem contador novo, sem dupla contagem.
   Tudo corre no navegador: nada é enviado para fora, sem conta,
   sem cookies novos, sem ranking nem partilha. */
"use strict";

/* ---------- Textos ---------- */
var TESOURO_TXT = {
pt:{titulo:"Meu tesouro no céu",
 contagens:function(o,a){return o+(o===1?" oração rezada":" orações rezadas")+" · "+a+(a===1?" boa ação cumprida":" boas ações cumpridas");},
 pendentes:function(n){return n===1?"1 boa ação prometida a caminho — quando a realizares de verdade, marca-a cumprida em «Rezar juntos» e ela entra no cofre.":n+" boas ações prometidas a caminho — quando as realizares de verdade, marca-as cumpridas em «Rezar juntos» e entram no cofre.";},
 moedaNova:"Uma moeda nova entrou no teu tesouro no céu.",
 pedraNova:"Uma pedra preciosa nova entrou no teu tesouro no céu.",
 marcos:[[0,"O cofre está vazio e à espera — a primeira oração já o faz brilhar."],
  [1,"A primeira moeda! O céu sorri com os começos pequenos."],
  [10,"Dez tesouros guardados. Que coração fiel!"],
  [25,"Vinte e cinco! O cofre já tilinta de alegria."],
  [50,"Cinquenta tesouros. «Onde está o teu tesouro, aí estará também o teu coração.»"],
  [100,"Cem! Um cofre cheio de oração e de mãos que ajudam."],
  [250,"Duzentos e cinquenta. Perseverança bonita, sem pressa e sem pausa de coração."],
  [500,"Quinhentos tesouros guardados no céu. Que vida de oração!"],
  [1000,"Mil! O cofre transborda — e o céu, esse, nunca enche."]]},
es:{titulo:"Mi tesoro en el cielo",
 contagens:function(o,a){return o+(o===1?" oración rezada":" oraciones rezadas")+" · "+a+(a===1?" buena acción cumplida":" buenas acciones cumplidas");},
 pendentes:function(n){return n===1?"1 buena acción prometida en camino: cuando la realices de verdad, márcala cumplida en «Rezar juntos» y entrará en el cofre.":n+" buenas acciones prometidas en camino: cuando las realices de verdad, márcalas cumplidas en «Rezar juntos» y entrarán en el cofre.";},
 moedaNova:"Una moneda nueva ha entrado en tu tesoro en el cielo.",
 pedraNova:"Una piedra preciosa nueva ha entrado en tu tesoro en el cielo.",
 marcos:[[0,"El cofre está vacío y esperando: la primera oración ya lo hace brillar."],
  [1,"¡La primera moneda! El cielo sonríe con los comienzos pequeños."],
  [10,"Diez tesoros guardados. ¡Qué corazón fiel!"],
  [25,"¡Veinticinco! El cofre ya tintinea de alegría."],
  [50,"Cincuenta tesoros. «Donde está tu tesoro, allí estará también tu corazón.»"],
  [100,"¡Cien! Un cofre lleno de oración y de manos que ayudan."],
  [250,"Doscientos cincuenta. Perseverancia bonita, sin prisa y sin pausa de corazón."],
  [500,"Quinientos tesoros guardados en el cielo. ¡Qué vida de oración!"],
  [1000,"¡Mil! El cofre se desborda, y el cielo, ese, nunca se llena."]]},
en:{titulo:"My treasure in heaven",
 contagens:function(o,a){return o+(o===1?" prayer prayed":" prayers prayed")+" · "+a+(a===1?" good deed kept":" good deeds kept");},
 pendentes:function(n){return n===1?"1 promised good deed on its way — when you truly do it, mark it kept in “Pray together” and it will enter the chest.":n+" promised good deeds on their way — when you truly do them, mark them kept in “Pray together” and they will enter the chest.";},
 moedaNova:"A new coin has entered your treasure in heaven.",
 pedraNova:"A new precious stone has entered your treasure in heaven.",
 marcos:[[0,"The chest is empty and waiting — the first prayer already makes it shine."],
  [1,"The first coin! Heaven smiles at small beginnings."],
  [10,"Ten treasures stored up. What a faithful heart!"],
  [25,"Twenty-five! The chest already jingles with joy."],
  [50,"Fifty treasures. “Where your treasure is, there will your heart be also.”"],
  [100,"A hundred! A chest full of prayer and helping hands."],
  [250,"Two hundred and fifty. Beautiful perseverance, unhurried and wholehearted."],
  [500,"Five hundred treasures stored in heaven. What a life of prayer!"],
  [1000,"A thousand! The chest overflows — and heaven, for its part, never fills up."]]},
it:{titulo:"Il mio tesoro in cielo",
 contagens:function(o,a){return o+(o===1?" preghiera recitata":" preghiere recitate")+" · "+a+(a===1?" buona azione mantenuta":" buone azioni mantenute");},
 pendentes:function(n){return n===1?"1 buona azione promessa in cammino: quando la realizzi davvero, segnala in «Pregare insieme» che l'hai mantenuta ed entrerà nello scrigno.":n+" buone azioni promesse in cammino: quando le realizzi davvero, segnala in «Pregare insieme» che le hai mantenute ed entreranno nello scrigno.";},
 moedaNova:"Una nuova moneta è entrata nel tuo tesoro in cielo.",
 pedraNova:"Una nuova pietra preziosa è entrata nel tuo tesoro in cielo.",
 marcos:[[0,"Lo scrigno è vuoto e aspetta: la prima preghiera già lo fa brillare."],
  [1,"La prima moneta! Il cielo sorride ai piccoli inizi."],
  [10,"Dieci tesori custoditi. Che cuore fedele!"],
  [25,"Venticinque! Lo scrigno già tintinna di gioia."],
  [50,"Cinquanta tesori. «Dov'è il tuo tesoro, là sarà anche il tuo cuore.»"],
  [100,"Cento! Uno scrigno pieno di preghiera e di mani che aiutano."],
  [250,"Duecentocinquanta. Perseveranza bella, senza fretta e con tutto il cuore."],
  [500,"Cinquecento tesori custoditi in cielo. Che vita di preghiera!"],
  [1000,"Mille! Lo scrigno trabocca, e il cielo, lui, non si riempie mai."]]},
fr:{titulo:"Mon trésor au ciel",
 contagens:function(o,a){return o+(o===1?" prière récitée":" prières récitées")+" · "+a+(a===1?" bonne action tenue":" bonnes actions tenues");},
 pendentes:function(n){return n===1?"1 bonne action promise en chemin : quand tu la réaliseras vraiment, marque-la tenue dans « Prier ensemble » et elle entrera dans le coffre.":n+" bonnes actions promises en chemin : quand tu les réaliseras vraiment, marque-les tenues dans « Prier ensemble » et elles entreront dans le coffre.";},
 moedaNova:"Une pièce nouvelle est entrée dans ton trésor au ciel.",
 pedraNova:"Une pierre précieuse nouvelle est entrée dans ton trésor au ciel.",
 marcos:[[0,"Le coffre est vide et attend : la première prière le fait déjà briller."],
  [1,"La première pièce ! Le ciel sourit aux petits commencements."],
  [10,"Dix trésors gardés. Quel cœur fidèle !"],
  [25,"Vingt-cinq ! Le coffre tinte déjà de joie."],
  [50,"Cinquante trésors. « Là où est ton trésor, là aussi sera ton cœur. »"],
  [100,"Cent ! Un coffre plein de prière et de mains qui aident."],
  [250,"Deux cent cinquante. Belle persévérance, sans hâte et de tout cœur."],
  [500,"Cinq cents trésors gardés au ciel. Quelle vie de prière !"],
  [1000,"Mille ! Le coffre déborde, et le ciel, lui, ne se remplit jamais."]]}
};

/* ---------- Contagem (funções puras, testáveis) ---------- */
/* Lê as chaves existentes de «Rezar juntos». getItem: função(chave)->string|null.
   Orações = pio-rezar-total; cumpridas/pendentes = pio-promessas por estado.
   Promessa apenas prometida NÃO entra no cofre: só a realizada e marcada. */
function tesouroContagens(getItem){
  var oracoes=0,cumpridas=0,pendentes=0;
  try{oracoes=parseInt(getItem("pio-rezar-total")||"0",10)||0;}catch(e){}
  if(oracoes<0)oracoes=0;
  try{
    var p=JSON.parse(getItem("pio-promessas")||"[]");
    if(Array.isArray(p))p.forEach(function(q){
      if(q&&q.estado==="cumprida")cumpridas++;
      else if(q&&q.estado==="pendente")pendentes++;
    });
  }catch(e){}
  return {oracoes:oracoes,cumpridas:cumpridas,pendentes:pendentes,
          total:oracoes+cumpridas};
}
function tesouroMarco(total,lingua){
  var marcos=(TESOURO_TXT[lingua]||TESOURO_TXT.pt).marcos,atual=marcos[0];
  marcos.forEach(function(m){if(total>=m[0])atual=m;});
  return {limiar:atual[0],frase:atual[1]};
}
/* Quantos itens se desenham: todos até ao tecto visual; acima dele o
   cofre está cheio e o número verdadeiro continua no texto. */
var TESOURO_TECTO=90;
function tesouroDesenhados(total){
  if(total<=0)return 0;
  return Math.min(total,TESOURO_TECTO);
}
/* Posição determinística do item i dentro da boca do cofre
   (x 70–250, pilha sobe com i): o mesmo cofre em cada visita. */
function tesouroPosicao(i){
  var s=(i+1)*2654435761%4294967296;
  function rnd(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;}
  var camada=Math.floor(i/9);                 /* 9 por camada */
  var x=78+rnd()*164;
  var y=150-camada*11-rnd()*7;                /* pilha sobe camada a camada */
  if(y<58)y=58+rnd()*10;                      /* nunca acima da boca */
  return {x:Math.round(x*10)/10,y:Math.round(y*10)/10,r:rnd()};
}

/* ---------- Desenho do cofre (SVG, sem dependências) ---------- */
function tesouroSVG(contagens){
  var total=contagens.total,n=tesouroDesenhados(total);
  var cheio=total>=TESOURO_TECTO;
  var brilho=total===0?0:Math.min(0.85,0.25+total/140);
  var itens="";
  /* moedas (orações) e pedras (boas ações) intercaladas na proporção real */
  var moedas=n===0?0:Math.round(n*(total?contagens.oracoes/total:0));
  var cores=["#c0392b","#2471a3","#229954","#8e44ad","#d4820a"];
  for(var i=0;i<n;i++){
    var p=tesouroPosicao(i);
    if(i<moedas){
      itens+='<g class="tesouro-item"><circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="#f4c542" stroke="#b8860b" stroke-width="1.6"/>'
            +'<circle cx="'+p.x+'" cy="'+p.y+'" r="5.2" fill="none" stroke="#d9a441" stroke-width="1.3"/></g>';
    }else{
      var c=cores[i%cores.length],r=8+Math.round(p.r*3);
      itens+='<g class="tesouro-item"><polygon points="'+p.x+","+(p.y-r)+" "+(p.x+r)+","+p.y+" "+p.x+","+(p.y+r)+" "+(p.x-r)+","+p.y
            +'" fill="'+c+'" stroke="#ffffff" stroke-width="1.1" opacity="0.92"/></g>';
    }
  }
  var estrelas="";
  if(total>=10){
    [[52,44],[268,38],[160,26],[96,30],[228,52]].forEach(function(pt,i){
      if(total>=10*(i+1)||i===0)
        estrelas+='<path class="tesouro-estrela" d="M'+pt[0]+" "+(pt[1]-8)+" L"+(pt[0]+2.4)+" "+(pt[1]-2.4)+" L"+(pt[0]+8)+" "+pt[1]
          +" L"+(pt[0]+2.4)+" "+(pt[1]+2.4)+" L"+pt[0]+" "+(pt[1]+8)+" L"+(pt[0]-2.4)+" "+(pt[1]+2.4)+" L"+(pt[0]-8)+" "+pt[1]
          +" L"+(pt[0]-2.4)+" "+(pt[1]-2.4)+' Z" fill="#f7dc6f" stroke="#d9a441" stroke-width="0.8"/>';
    });
  }
  return '<svg viewBox="0 0 320 240" role="img" aria-label="'+total+'" class="tesouro-svg">'
    +'<ellipse cx="160" cy="104" rx="118" ry="52" fill="#f9e79f" opacity="'+brilho+'"/>'
    +estrelas
    /* tampa aberta atrás */
    +'<path d="M62 118 Q60 52 160 46 Q260 52 258 118 L238 118 Q236 70 160 66 Q84 70 82 118 Z" fill="#8b5a2b" stroke="#6e4420" stroke-width="2"/>'
    +'<path d="M104 58 Q106 84 104 118 M216 58 Q214 84 216 118" fill="none" stroke="#6e4420" stroke-width="5" opacity="0.55"/>'
    /* pilha */
    +itens
    /* corpo do cofre */
    +'<path d="M56 128 L264 128 L252 216 Q250 226 240 226 L80 226 Q70 226 68 216 Z" fill="#a06a35" stroke="#6e4420" stroke-width="2.4"/>'
    +'<path d="M56 128 L264 128 L262 146 L58 146 Z" fill="#8b5a2b"/>'
    +'<path d="M104 128 L100 226 M216 128 L220 226" stroke="#6e4420" stroke-width="7" opacity="0.5" fill="none"/>'
    +'<rect x="146" y="140" width="28" height="34" rx="5" fill="#f4c542" stroke="#b8860b" stroke-width="2"/>'
    +'<circle cx="160" cy="154" r="5" fill="#6e4420"/><rect x="157.6" y="154" width="4.8" height="10" rx="2.4" fill="#6e4420"/>'
    +(cheio?'<ellipse cx="160" cy="96" rx="86" ry="30" fill="#f9e79f" opacity="0.35"/>':"")
    +"</svg>";
}

/* ---------- Página ---------- */
if(typeof document!=="undefined"){
  var tesouroLingua=(document.documentElement.lang||"pt").slice(0,2).toLowerCase();
  if(!TESOURO_TXT[tesouroLingua])tesouroLingua="pt";
  var tesouroUltimoTotal=null;
  function tesouroRender(animar){
    var txt=TESOURO_TXT[tesouroLingua];
    var c=tesouroContagens(function(k){return localStorage.getItem(k);});
    document.querySelectorAll("[data-tesouro]").forEach(function(caixa){
      var novo=(tesouroUltimoTotal!==null&&c.total>tesouroUltimoTotal);
      caixa.innerHTML=tesouroSVG(c)
        +'<p class="tesouro-contagens">'+txt.contagens(c.oracoes,c.cumpridas)+"</p>"
        +'<p class="tesouro-marco">'+tesouroMarco(c.total,tesouroLingua).frase+"</p>"
        +(c.pendentes>0?'<p class="meta tesouro-pendentes">'+txt.pendentes(c.pendentes)+"</p>":"");
      if(animar&&novo){
        var itens=caixa.querySelectorAll(".tesouro-item");
        var ultimo=itens[itens.length-1];
        if(ultimo)ultimo.classList.add("tesouro-cai");
        caixa.classList.remove("tesouro-brilha");void caixa.offsetWidth;
        caixa.classList.add("tesouro-brilha");
      }
    });
    tesouroUltimoTotal=c.total;
    return c;
  }
  window.PioTesouro={
    /* tipo: "oracao" | "acao" — chamado por rezar.js ao concluir/cumprir */
    atualizar:function(tipo){
      var c=tesouroRender(true);
      var fim=document.getElementById("rezar-fim-tesouro");
      if(fim&&tipo==="oracao")fim.textContent=TESOURO_TXT[tesouroLingua].moedaNova;
      return c;
    }
  };
  document.addEventListener("DOMContentLoaded",function(){tesouroRender(false);});
  window.addEventListener("storage",function(e){
    if(e.key==="pio-rezar-total"||e.key==="pio-promessas")tesouroRender(true);
  });
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={TESOURO_TXT:TESOURO_TXT,tesouroContagens:tesouroContagens,
    tesouroMarco:tesouroMarco,tesouroDesenhados:tesouroDesenhados,
    tesouroPosicao:tesouroPosicao,tesouroSVG:tesouroSVG,TESOURO_TECTO:TESOURO_TECTO};
}
