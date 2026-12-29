/* Biblioteca do Pio — «Rezar juntos» (2026-12-29)
   Autor: Pio (Muse) · Projeto: Biblioteca do Pio
   Tudo corre no navegador do visitante: nada é enviado para fora,
   o nome da pessoa querida e a intenção livre ficam só no aparelho.
   Sem conta, sem cookies novos; contador local em localStorage. */
"use strict";

/* ---------- Interface ---------- */
var I18N = {
pt:{escolheIntencao:"1. Por quem ofereces esta oração?",escolheOracao:"2. Que oração queres rezar?",
 nomePessoa:"Nome da pessoa querida",nomePessoaPh:"ex.: a minha mãe, o João, a vizinha doente…",
 intencaoLivre:"A tua intenção, nas tuas palavras",intencaoLivrePh:"ex.: pelo exame de amanhã, pela casa nova…",
 voz:"Ouvir a voz a recitar",vozNota:"A voz é a do teu navegador; se ele não tiver voz nesta língua, rezamos só com o texto, em ritmo calmo.",
 linguaOracao:"Língua da oração",linguaPagina:"A desta página",latim:"Latim",
 ritmo:"Ritmo",ritmoCalmo:"Bem calmo",ritmoNormal:"Calmo",ritmoRapido:"Um pouco mais rápido",
 rezar:"Rezar",rezaComigo:"Reza comigo — frase a frase, sem pressa.",
 pausa:"Pausa",continuar:"Continuar",seguinte:"Seguinte",anterior:"Anterior",
 recomecar:"Recomeçar",terminar:"Terminar",outra:"Rezar outra",
 fimTitulo:"Obrigado por rezares connosco.",
 fimTexto:"Que Deus ouça a tua oração e te guarde. Volta amanhã — há sempre alguém por quem rezar.",
 contador:function(n){return n===1?"Já rezaste 1 oração aqui neste aparelho. Que ela frutifique.":"Já rezaste "+n+" orações aqui neste aparelho. Que frutifiquem.";},
 tercoHoje:function(nome){return "Hoje rezam-se os mistérios "+nome+".";},
 sinalCruz:"Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
 abertura:"Abertura do Terço",fecho:"Fecho do Terço",
 misterio:function(ord,tipo,nome){return ord+" mistério "+tipo+": "+nome;},
 misterioVoz:function(tipo,nome){return "Mistério "+tipo+": "+nome+".";}},
es:{escolheIntencao:"1. ¿Por quién ofreces esta oración?",escolheOracao:"2. ¿Qué oración quieres rezar?",
 nomePessoa:"Nombre de la persona querida",nomePessoaPh:"ej.: mi madre, Juan, la vecina enferma…",
 intencaoLivre:"Tu intención, con tus palabras",intencaoLivrePh:"ej.: por el examen de mañana, por la casa nueva…",
 voz:"Escuchar la voz recitando",vozNota:"La voz es la de tu navegador; si no tiene voz en esta lengua, rezamos solo con el texto, a ritmo tranquilo.",
 linguaOracao:"Lengua de la oración",linguaPagina:"La de esta página",latim:"Latín",
 ritmo:"Ritmo",ritmoCalmo:"Muy tranquilo",ritmoNormal:"Tranquilo",ritmoRapido:"Un poco más rápido",
 rezar:"Rezar",rezaComigo:"Reza conmigo — frase a frase, sin prisa.",
 pausa:"Pausa",continuar:"Continuar",seguinte:"Siguiente",anterior:"Anterior",
 recomecar:"Empezar de nuevo",terminar:"Terminar",outra:"Rezar otra",
 fimTitulo:"Gracias por rezar con nosotros.",
 fimTexto:"Que Dios escuche tu oración y te guarde. Vuelve mañana — siempre hay alguien por quien rezar.",
 contador:function(n){return n===1?"Ya has rezado 1 oración aquí en este aparato. Que dé fruto.":"Ya has rezado "+n+" oraciones aquí en este aparato. Que den fruto.";},
 tercoHoje:function(nome){return "Hoy se rezan los misterios "+nome+".";},
 sinalCruz:"En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.",
 abertura:"Apertura del Rosario",fecho:"Cierre del Rosario",
 misterio:function(ord,tipo,nome){return ord+" misterio "+tipo+": "+nome;},
 misterioVoz:function(tipo,nome){return "Misterio "+tipo+": "+nome+".";}},
en:{escolheIntencao:"1. For whom do you offer this prayer?",escolheOracao:"2. Which prayer would you like to pray?",
 nomePessoa:"Name of your loved one",nomePessoaPh:"e.g. my mother, John, our sick neighbour…",
 intencaoLivre:"Your intention, in your own words",intencaoLivrePh:"e.g. for tomorrow's exam, for the new house…",
 voz:"Hear the voice reciting",vozNota:"The voice is your browser's own; if it has no voice in this language, we pray with the text alone, at a calm pace.",
 linguaOracao:"Language of the prayer",linguaPagina:"This page's language",latim:"Latin",
 ritmo:"Pace",ritmoCalmo:"Very calm",ritmoNormal:"Calm",ritmoRapido:"A little faster",
 rezar:"Pray",rezaComigo:"Pray with me — phrase by phrase, unhurried.",
 pausa:"Pause",continuar:"Continue",seguinte:"Next",anterior:"Back",
 recomecar:"Start again",terminar:"Finish",outra:"Pray another",
 fimTitulo:"Thank you for praying with us.",
 fimTexto:"May God hear your prayer and keep you. Come back tomorrow — there is always someone to pray for.",
 contador:function(n){return n===1?"You have prayed 1 prayer here on this device. May it bear fruit.":"You have prayed "+n+" prayers here on this device. May they bear fruit.";},
 tercoHoje:function(nome){return "Today we pray the "+nome+" mysteries.";},
 sinalCruz:"In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
 abertura:"Opening of the Rosary",fecho:"Closing of the Rosary",
 misterio:function(ord,tipo,nome){return ord+" "+tipo+" mystery: "+nome;},
 misterioVoz:function(tipo,nome){return tipo.charAt(0).toUpperCase()+tipo.slice(1)+" mystery: "+nome+".";}},
it:{escolheIntencao:"1. Per chi offri questa preghiera?",escolheOracao:"2. Quale preghiera vuoi recitare?",
 nomePessoa:"Nome della persona cara",nomePessoaPh:"es.: mia madre, Giovanni, la vicina malata…",
 intencaoLivre:"La tua intenzione, con le tue parole",intencaoLivrePh:"es.: per l'esame di domani, per la casa nuova…",
 voz:"Ascoltare la voce che recita",vozNota:"La voce è quella del tuo browser; se non ha una voce in questa lingua, preghiamo solo con il testo, a ritmo calmo.",
 linguaOracao:"Lingua della preghiera",linguaPagina:"Quella di questa pagina",latim:"Latino",
 ritmo:"Ritmo",ritmoCalmo:"Molto calmo",ritmoNormal:"Calmo",ritmoRapido:"Un po' più veloce",
 rezar:"Pregare",rezaComigo:"Prega con me — frase per frase, senza fretta.",
 pausa:"Pausa",continuar:"Continuare",seguinte:"Avanti",anterior:"Indietro",
 recomecar:"Ricominciare",terminar:"Terminare",outra:"Pregare un'altra",
 fimTitulo:"Grazie per aver pregato con noi.",
 fimTexto:"Dio ascolti la tua preghiera e ti custodisca. Torna domani — c'è sempre qualcuno per cui pregare.",
 contador:function(n){return n===1?"Hai già recitato 1 preghiera qui su questo apparecchio. Porti frutto.":"Hai già recitato "+n+" preghiere qui su questo apparecchio. Portino frutto.";},
 tercoHoje:function(nome){return "Oggi si recitano i misteri "+nome+".";},
 sinalCruz:"Nel nome del Padre e del Figlio e dello Spirito Santo. Amen.",
 abertura:"Apertura del Rosario",fecho:"Chiusura del Rosario",
 misterio:function(ord,tipo,nome){return ord+" mistero "+tipo+": "+nome;},
 misterioVoz:function(tipo,nome){return "Mistero "+tipo+": "+nome+".";}},
fr:{escolheIntencao:"1. Pour qui offres-tu cette prière ?",escolheOracao:"2. Quelle prière veux-tu réciter ?",
 nomePessoa:"Nom de la personne chère",nomePessoaPh:"ex. : ma mère, Jean, la voisine malade…",
 intencaoLivre:"Ton intention, avec tes mots",intencaoLivrePh:"ex. : pour l'examen de demain, pour la nouvelle maison…",
 voz:"Écouter la voix réciter",vozNota:"La voix est celle de ton navigateur ; s'il n'a pas de voix dans cette langue, nous prions avec le texte seul, à rythme calme.",
 linguaOracao:"Langue de la prière",linguaPagina:"Celle de cette page",latim:"Latin",
 ritmo:"Rythme",ritmoCalmo:"Très calme",ritmoNormal:"Calme",ritmoRapido:"Un peu plus vite",
 rezar:"Prier",rezaComigo:"Prie avec moi — phrase par phrase, sans hâte.",
 pausa:"Pause",continuar:"Continuer",seguinte:"Suivant",anterior:"Précédent",
 recomecar:"Recommencer",terminar:"Terminer",outra:"Prier une autre",
 fimTitulo:"Merci d'avoir prié avec nous.",
 fimTexto:"Que Dieu entende ta prière et te garde. Reviens demain — il y a toujours quelqu'un pour qui prier.",
 contador:function(n){return n===1?"Tu as déjà récité 1 prière ici sur cet appareil. Qu'elle porte du fruit.":"Tu as déjà récité "+n+" prières ici sur cet appareil. Qu'elles portent du fruit.";},
 tercoHoje:function(nome){return "Aujourd'hui, on récite les mystères "+nome+".";},
 sinalCruz:"Au nom du Père, et du Fils, et du Saint-Esprit. Amen.",
 abertura:"Ouverture du Rosaire",fecho:"Clôture du Rosaire",
 misterio:function(ord,tipo,nome){return ord+" mystère "+tipo+" : "+nome;},
 misterioVoz:function(tipo,nome){return "Mystère "+tipo+" : "+nome+".";}}
};

/* ---------- Intenções ----------
   rotulo: texto do menu · oferecimento: frase de abertura ({nome}/{texto} substituídos) */
var INTENCOES = [
{id:"purgatorio",
 rotulo:{pt:"Pelas almas do purgatório",es:"Por las almas del purgatorio",en:"For the souls in purgatory",it:"Per le anime del purgatorio",fr:"Pour les âmes du purgatoire"},
 oferecimento:{pt:"Ofereço esta oração pelas almas do purgatório, sobretudo as mais esquecidas.",
  es:"Ofrezco esta oración por las almas del purgatorio, sobre todo las más olvidadas.",
  en:"I offer this prayer for the souls in purgatory, especially the most forgotten.",
  it:"Offro questa preghiera per le anime del purgatorio, soprattutto le più dimenticate.",
  fr:"J'offre cette prière pour les âmes du purgatoire, surtout les plus oubliées."}},
{id:"papa",
 rotulo:{pt:"Pelas intenções do Santo Padre",es:"Por las intenciones del Santo Padre",en:"For the intentions of the Holy Father",it:"Per le intenzioni del Santo Padre",fr:"Pour les intentions du Saint-Père"},
 oferecimento:{pt:"Ofereço esta oração pelas intenções do Santo Padre.",
  es:"Ofrezco esta oración por las intenciones del Santo Padre.",
  en:"I offer this prayer for the intentions of the Holy Father.",
  it:"Offro questa preghiera per le intenzioni del Santo Padre.",
  fr:"J'offre cette prière pour les intentions du Saint-Père."}},
{id:"fe-mundo",
 rotulo:{pt:"Pela expansão da fé no mundo",es:"Por la expansión de la fe en el mundo",en:"For the spread of the faith in the world",it:"Per la diffusione della fede nel mondo",fr:"Pour l'expansion de la foi dans le monde"},
 oferecimento:{pt:"Ofereço esta oração pela expansão da fé em todo o mundo, até aos confins da terra.",
  es:"Ofrezco esta oración por la expansión de la fe en todo el mundo, hasta los confines de la tierra.",
  en:"I offer this prayer for the spread of the faith throughout the world, to the ends of the earth.",
  it:"Offro questa preghiera per la diffusione della fede in tutto il mondo, fino ai confini della terra.",
  fr:"J'offre cette prière pour l'expansion de la foi dans le monde entier, jusqu'aux extrémités de la terre."}},
{id:"conversao",
 rotulo:{pt:"Pela conversão dos pecadores",es:"Por la conversión de los pecadores",en:"For the conversion of sinners",it:"Per la conversione dei peccatori",fr:"Pour la conversion des pécheurs"},
 oferecimento:{pt:"Ofereço esta oração pela conversão dos pecadores — a começar por mim.",
  es:"Ofrezco esta oración por la conversión de los pecadores — empezando por mí.",
  en:"I offer this prayer for the conversion of sinners — beginning with me.",
  it:"Offro questa preghiera per la conversione dei peccatori — a cominciare da me.",
  fr:"J'offre cette prière pour la conversion des pécheurs — à commencer par moi."}},
{id:"vocacoes",
 rotulo:{pt:"Pelas vocações",es:"Por las vocaciones",en:"For vocations",it:"Per le vocazioni",fr:"Pour les vocations"},
 oferecimento:{pt:"Ofereço esta oração pelas vocações: sacerdotes, religiosos, religiosas e famílias santas.",
  es:"Ofrezco esta oración por las vocaciones: sacerdotes, religiosos, religiosas y familias santas.",
  en:"I offer this prayer for vocations: priests, religious men and women, and holy families.",
  it:"Offro questa preghiera per le vocazioni: sacerdoti, religiosi, religiose e famiglie sante.",
  fr:"J'offre cette prière pour les vocations : prêtres, religieux, religieuses et familles saintes."}},
{id:"familias",
 rotulo:{pt:"Pelas famílias",es:"Por las familias",en:"For families",it:"Per le famiglie",fr:"Pour les familles"},
 oferecimento:{pt:"Ofereço esta oração pelas famílias, sobretudo as que estão em dificuldade.",
  es:"Ofrezco esta oración por las familias, sobre todo las que están en dificultad.",
  en:"I offer this prayer for families, especially those in difficulty.",
  it:"Offro questa preghiera per le famiglie, soprattutto quelle in difficoltà.",
  fr:"J'offre cette prière pour les familles, surtout celles en difficulté."}},
{id:"doentes",
 rotulo:{pt:"Pelos doentes e os que sofrem",es:"Por los enfermos y los que sufren",en:"For the sick and those who suffer",it:"Per i malati e chi soffre",fr:"Pour les malades et ceux qui souffrent"},
 oferecimento:{pt:"Ofereço esta oração pelos doentes e por todos os que sofrem.",
  es:"Ofrezco esta oración por los enfermos y por todos los que sufren.",
  en:"I offer this prayer for the sick and for all who suffer.",
  it:"Offro questa preghiera per i malati e per tutti coloro che soffrono.",
  fr:"J'offre cette prière pour les malades et pour tous ceux qui souffrent."}},
{id:"paz",
 rotulo:{pt:"Pela paz no mundo",es:"Por la paz en el mundo",en:"For peace in the world",it:"Per la pace nel mondo",fr:"Pour la paix dans le monde"},
 oferecimento:{pt:"Ofereço esta oração pela paz no mundo e nos corações.",
  es:"Ofrezco esta oración por la paz en el mundo y en los corazones.",
  en:"I offer this prayer for peace in the world and in hearts.",
  it:"Offro questa preghiera per la pace nel mondo e nei cuori.",
  fr:"J'offre cette prière pour la paix dans le monde et dans les cœurs."}},
{id:"pessoa",campo:"nome",
 rotulo:{pt:"Por uma pessoa querida…",es:"Por una persona querida…",en:"For a loved one…",it:"Per una persona cara…",fr:"Pour une personne chère…"},
 oferecimento:{pt:"Ofereço esta oração por {nome}.",es:"Ofrezco esta oración por {nome}.",
  en:"I offer this prayer for {nome}.",it:"Offro questa preghiera per {nome}.",
  fr:"J'offre cette prière pour {nome}."}},
{id:"gracas",
 rotulo:{pt:"Em ação de graças",es:"En acción de gracias",en:"In thanksgiving",it:"In rendimento di grazie",fr:"En action de grâce"},
 oferecimento:{pt:"Ofereço esta oração em ação de graças por tudo o que Deus me deu.",
  es:"Ofrezco esta oración en acción de gracias por todo lo que Dios me ha dado.",
  en:"I offer this prayer in thanksgiving for all that God has given me.",
  it:"Offro questa preghiera in rendimento di grazie per tutto ciò che Dio mi ha dato.",
  fr:"J'offre cette prière en action de grâce pour tout ce que Dieu m'a donné."}},
{id:"livre",campo:"texto",
 rotulo:{pt:"Por uma intenção minha…",es:"Por una intención mía…",en:"For an intention of my own…",it:"Per una mia intenzione…",fr:"Pour une intention à moi…"},
 oferecimento:{pt:"Ofereço esta oração pela intenção que trago no coração: {texto}.",
  es:"Ofrezco esta oración por la intención que llevo en el corazón: {texto}.",
  en:"I offer this prayer for the intention I carry in my heart: {texto}.",
  it:"Offro questa preghiera per l'intenzione che porto nel cuore: {texto}.",
  fr:"J'offre cette prière pour l'intention que je porte dans le cœur : {texto}."}}
];

/* ---------- Boas ações prometidas ----------
   Obras de misericórdia em gestos concretos de hoje. Opcional: pode
   acompanhar a oração ou ir sozinha. Promessas só no aparelho. */
var POR_INTENCAO = {
purgatorio:{pt:"pelas almas do purgatório",es:"por las almas del purgatorio",en:"for the souls in purgatory",it:"per le anime del purgatorio",fr:"pour les âmes du purgatoire"},
papa:{pt:"pelas intenções do Santo Padre",es:"por las intenciones del Santo Padre",en:"for the intentions of the Holy Father",it:"per le intenzioni del Santo Padre",fr:"pour les intentions du Saint-Père"},
"fe-mundo":{pt:"pela expansão da fé no mundo",es:"por la expansión de la fe en el mundo",en:"for the spread of the faith in the world",it:"per la diffusione della fede nel mondo",fr:"pour l'expansion de la foi dans le monde"},
conversao:{pt:"pela conversão dos pecadores",es:"por la conversión de los pecadores",en:"for the conversion of sinners",it:"per la conversione dei peccatori",fr:"pour la conversion des pécheurs"},
vocacoes:{pt:"pelas vocações",es:"por las vocaciones",en:"for vocations",it:"per le vocazioni",fr:"pour les vocations"},
familias:{pt:"pelas famílias",es:"por las familias",en:"for families",it:"per le famiglie",fr:"pour les familles"},
doentes:{pt:"pelos doentes e os que sofrem",es:"por los enfermos y los que sufren",en:"for the sick and those who suffer",it:"per i malati e chi soffre",fr:"pour les malades et ceux qui souffrent"},
paz:{pt:"pela paz no mundo",es:"por la paz en el mundo",en:"for peace in the world",it:"per la pace nel mondo",fr:"pour la paix dans le monde"},
pessoa:{pt:"por {nome}",es:"por {nome}",en:"for {nome}",it:"per {nome}",fr:"pour {nome}"},
gracas:{pt:"em ação de graças",es:"en acción de gracias",en:"in thanksgiving",it:"in rendimento di grazie",fr:"en action de grâce"},
livre:{pt:"pela intenção que trago no coração ({texto})",es:"por la intención que llevo en el corazón ({texto})",en:"for the intention I carry in my heart ({texto})",it:"per l'intenzione che porto nel cuore ({texto})",fr:"pour l'intention que je porte dans le cœur ({texto})"}
};
var GRUPOS_ACOES = [
{id:"corporal",nome:{pt:"Misericórdia corporal — cuidar do corpo do próximo",es:"Misericordia corporal — cuidar el cuerpo del prójimo",en:"Corporal mercy — caring for our neighbour's body",it:"Misericordia corporale — prendersi cura del corpo del prossimo",fr:"Miséricorde corporelle — prendre soin du corps du prochain"}},
{id:"espiritual",nome:{pt:"Misericórdia espiritual — cuidar da alma do próximo",es:"Misericordia espiritual — cuidar el alma del prójimo",en:"Spiritual mercy — caring for our neighbour's soul",it:"Misericordia spirituale — prendersi cura dell'anima del prossimo",fr:"Miséricorde spirituelle — prendre soin de l'âme du prochain"}},
{id:"reconciliacao",nome:{pt:"Reconciliação e família — refazer pontes",es:"Reconciliación y familia — rehacer puentes",en:"Reconciliation and family — rebuilding bridges",it:"Riconciliazione e famiglia — ricostruire ponti",fr:"Réconciliation et famille — reconstruire des ponts"}},
{id:"renuncias",nome:{pt:"Pequenas renúncias e vida interior",es:"Pequeñas renuncias y vida interior",en:"Small renunciations and interior life",it:"Piccole rinunce e vita interiore",fr:"Petits renoncements et vie intérieure"}}
];
var ACOES = [
{id:"visitar-doente",grupo:"corporal",
 titulo:{pt:"Visitar um doente ou alguém sozinho",es:"Visitar a un enfermo o a alguien solo",en:"Visit someone sick or lonely",it:"Visitare un malato o una persona sola",fr:"Rendre visite à un malade ou à une personne seule"},
 porque:{pt:"A presença cura uma solidão que remédio nenhum alcança.",es:"La presencia cura una soledad que ninguna medicina alcanza.",en:"Presence heals a loneliness no medicine can reach.",it:"La presenza guarisce una solitudine che nessuna medicina raggiunge.",fr:"La présence guérit une solitude qu'aucun remède n'atteint."}},
{id:"dar-comer",grupo:"corporal",
 titulo:{pt:"Dar de comer a quem tem fome",es:"Dar de comer a quien tiene hambre",en:"Feed someone who is hungry",it:"Dare da mangiare a chi ha fame",fr:"Donner à manger à qui a faim"},
 porque:{pt:"Preparar ou oferecer uma refeição: o Evangelho começa muitas vezes à mesa.",es:"Preparar u ofrecer una comida: el Evangelio empieza muchas veces en la mesa.",en:"Cook or offer a meal: the Gospel often begins at table.",it:"Preparare o offrire un pasto: il Vangelo comincia spesso a tavola.",fr:"Préparer ou offrir un repas : l'Évangile commence souvent à table."}},
{id:"vestir",grupo:"corporal",
 titulo:{pt:"Vestir quem precisa de roupa",es:"Vestir a quien necesita ropa",en:"Clothe someone who needs clothes",it:"Vestire chi ha bisogno di abiti",fr:"Vêtir qui a besoin de vêtements"},
 porque:{pt:"Dar uma peça boa, como para um irmão — não o que já não serve para nada.",es:"Dar una prenda buena, como para un hermano, no lo que ya no sirve.",en:"Give a good garment, as for a brother or sister — not what is fit for nothing.",it:"Dare un capo buono, come per un fratello, non ciò che non serve più.",fr:"Donner un beau vêtement, comme pour un frère, non ce qui ne sert plus."}},
{id:"acolher",grupo:"corporal",
 titulo:{pt:"Acolher quem chegou de novo",es:"Acoger a quien acaba de llegar",en:"Welcome someone newly arrived",it:"Accogliere chi è appena arrivato",fr:"Recevoir qui vient d'arriver"},
 porque:{pt:"Um vizinho novo, um estrangeiro, alguém sem rede: ser a primeira mão estendida.",es:"Un vecino nuevo, un extranjero, alguien sin red: ser la primera mano tendida.",en:"A new neighbour, a stranger, someone with no safety net: be the first outstretched hand.",it:"Un nuovo vicino, uno straniero, chi non ha rete: essere la prima mano tesa.",fr:"Un nouveau voisin, un étranger, quelqu'un sans filet : être la première main tendue."}},
{id:"visitar-preso",grupo:"corporal",
 titulo:{pt:"Visitar um preso ou a sua família",es:"Visitar a un preso o a su familia",en:"Visit a prisoner or their family",it:"Visitare un carcerato o la sua famiglia",fr:"Rendre visite à un prisonnier ou à sa famille"},
 porque:{pt:"«Estava na prisão e fostes ver-me.» Uma visita ou uma carta já é misericórdia.",es:"«Estuve en la cárcel y vinisteis a verme.» Una visita o una carta ya es misericordia.",en:"\"I was in prison and you came to me.\" A visit or a letter is already mercy.",it:"«Ero in carcere e siete venuti a trovarmi.» Una visita o una lettera è già misericordia.",fr:"« J'étais en prison et vous êtes venus me voir. » Une visite ou une lettre est déjà miséricorde."}},
{id:"acompanhar-luto",grupo:"corporal",
 titulo:{pt:"Acompanhar alguém de luto",es:"Acompañar a alguien de luto",en:"Accompany someone who is grieving",it:"Accompagnare chi è in lutto",fr:"Soutenir une personne en deuil"},
 porque:{pt:"Ir ao funeral de quem morreu sozinho, ou sentar-se com quem chora, sem pressa de consolar.",es:"Ir al funeral de quien murió solo, o sentarse con quien llora, sin prisa por consolar.",en:"Go to the funeral of someone who died alone, or sit with someone who weeps, in no hurry to console.",it:"Andare al funerale di chi è morto solo, o sedersi con chi piange, senza fretta di consolare.",fr:"Aller aux funérailles de qui est mort seul, ou s'asseoir près de qui pleure, sans hâte de consoler."}},
{id:"cuidar-fragil",grupo:"corporal",
 titulo:{pt:"Cuidar de uma criança, um idoso ou um animal",es:"Cuidar a un niño, un anciano o un animal",en:"Care for a child, an elderly person or an animal",it:"Prendersi cura di un bambino, un anziano o un animale",fr:"Prendre soin d'un enfant, d'une personne âgée ou d'un animal"},
 porque:{pt:"E dar descanso a quem cuida todos os dias sem ninguém ver.",es:"Y dar descanso a quien cuida cada día sin que nadie lo vea.",en:"And give rest to someone who cares every day unseen.",it:"E dare riposo a chi si prende cura ogni giorno senza essere visto.",fr:"Et donner du repos à qui soigne chaque jour sans être vu."}},
{id:"ensinar",grupo:"espiritual",
 titulo:{pt:"Ensinar quem não sabe",es:"Enseñar a quien no sabe",en:"Teach someone who does not know",it:"Insegnare a chi non sa",fr:"Transmettre ce que l'on sait"},
 porque:{pt:"Ajudar numa lição, explicar com paciência, partilhar o que se sabe da fé.",es:"Ayudar con una lección, explicar con paciencia, compartir lo que se sabe de la fe.",en:"Help with homework, explain patiently, share what you know of the faith.",it:"Aiutare in una lezione, spiegare con pazienza, condividere ciò che si sa della fede.",fr:"Aider pour un devoir, expliquer avec patience, partager ce que l'on sait de la foi."}},
{id:"aconselhar",grupo:"espiritual",
 titulo:{pt:"Aconselhar quem está em dúvida",es:"Aconsejar a quien está en duda",en:"Counsel someone in doubt",it:"Consigliare chi è nel dubbio",fr:"Conseiller qui est dans le doute"},
 porque:{pt:"Escutar primeiro, aconselhar depois — sem decidir pela outra pessoa.",es:"Escuchar primero, aconsejar después, sin decidir por la otra persona.",en:"Listen first, advise afterwards — without deciding for the other person.",it:"Ascoltare prima, consigliare dopo, senza decidere al posto dell'altro.",fr:"Écouter d'abord, conseiller ensuite, sans décider à la place de l'autre."}},
{id:"consolar",grupo:"espiritual",
 titulo:{pt:"Consolar quem está triste",es:"Consolar a quien está triste",en:"Comfort someone who is sad",it:"Consolare chi è triste",fr:"Consoler qui est triste"},
 porque:{pt:"Uma palavra, um abraço, um café: a tristeza partilhada pesa metade.",es:"Una palabra, un abrazo, un café: la tristeza compartida pesa la mitad.",en:"A word, a hug, a coffee: shared sorrow weighs half as much.",it:"Una parola, un abbraccio, un caffè: la tristezza condivisa pesa la metà.",fr:"Un mot, une étreinte, un café : la tristesse partagée pèse moitié moins."}},
{id:"perdoar",grupo:"espiritual",
 titulo:{pt:"Perdoar uma ofensa",es:"Perdonar una ofensa",en:"Forgive an offence",it:"Perdonare un'offesa",fr:"Pardonner une offense"},
 porque:{pt:"Soltar a dívida no coração, mesmo que a outra pessoa nunca peça perdão.",es:"Soltar la deuda en el corazón, aunque la otra persona nunca pida perdón.",en:"Release the debt in your heart, even if the other person never asks forgiveness.",it:"Sciogliere il debito nel cuore, anche se l'altro non chiede mai perdono.",fr:"Délier la dette dans le cœur, même si l'autre ne demande jamais pardon."}},
{id:"suportar",grupo:"espiritual",
 titulo:{pt:"Suportar com paciência uma pessoa difícil",es:"Soportar con paciencia a una persona difícil",en:"Bear patiently with a difficult person",it:"Sopportare con pazienza una persona difficile",fr:"Supporter patiemment une personne difficile"},
 porque:{pt:"Sem responder na mesma moeda: a paciência também evangeliza.",es:"Sin responder con la misma moneda: la paciencia también evangeliza.",en:"Without answering in kind: patience also evangelizes.",it:"Senza rispondere con la stessa moneta: anche la pazienza evangelizza.",fr:"Sans rendre la pareille : la patience aussi évangélise."}},
{id:"rezar-inimigo",grupo:"espiritual",
 titulo:{pt:"Rezar por quem me magoou",es:"Rezar por quien me ha herido",en:"Pray for someone who hurt me",it:"Pregare per chi mi ha ferito",fr:"Prier pour qui m'a blessé"},
 porque:{pt:"A oração mais difícil e a mais parecida com a de Cristo na cruz.",es:"La oración más difícil y la más parecida a la de Cristo en la cruz.",en:"The hardest prayer, and the one most like Christ's on the cross.",it:"La preghiera più difficile e più simile a quella di Cristo sulla croce.",fr:"La prière la plus difficile, et la plus semblable à celle du Christ en croix."}},
{id:"verdade-caridade",grupo:"espiritual",
 titulo:{pt:"Dizer uma verdade incómoda com caridade",es:"Decir una verdad incómoda con caridad",en:"Speak an uncomfortable truth with charity",it:"Dire una verità scomoda con carità",fr:"Dire une vérité qui dérange, avec charité"},
 porque:{pt:"Corrigir um amigo com ternura, em privado, sem humilhar.",es:"Corregir a un amigo con ternura, en privado, sin humillar.",en:"Correct a friend tenderly, in private, without humiliating.",it:"Correggere un amico con tenerezza, in privato, senza umiliare.",fr:"Corriger un ami avec tendresse, en privé, sans humilier."}},
{id:"telefonar-afastado",grupo:"reconciliacao",
 titulo:{pt:"Telefonar a um familiar afastado",es:"Llamar a un familiar alejado",en:"Phone a relative you have drifted from",it:"Telefonare a un parente lontano",fr:"Téléphoner à un proche éloigné"},
 porque:{pt:"A ponte que ninguém atravessa há anos pode começar com um «olá».",es:"El puente que nadie cruza desde hace años puede empezar con un «hola».",en:"The bridge no one has crossed for years can begin with a hello.",it:"Il ponte che nessuno attraversa da anni può cominciare con un «ciao».",fr:"Le pont que personne ne traverse depuis des années peut commencer par un bonjour."}},
{id:"pedir-perdao",grupo:"reconciliacao",
 titulo:{pt:"Pedir perdão a alguém",es:"Pedir perdón a alguien",en:"Ask someone's forgiveness",it:"Chiedere perdono a qualcuno",fr:"Demander pardon à quelqu'un"},
 porque:{pt:"Sem «mas»: reconhecer, pedir perdão e reparar o que der.",es:"Sin «pero»: reconocer, pedir perdón y reparar lo que se pueda.",en:"No \"but\": acknowledge it, ask forgiveness, and repair what you can.",it:"Senza «ma»: riconoscere, chiedere perdono e riparare il possibile.",fr:"Sans « mais » : reconnaître, demander pardon et réparer ce qui peut l'être."}},
{id:"agradecer-esquecido",grupo:"reconciliacao",
 titulo:{pt:"Agradecer a alguém esquecido",es:"Agradecer a alguien olvidado",en:"Thank someone forgotten",it:"Ringraziare qualcuno dimenticato",fr:"Remercier quelqu'un d'oublié"},
 porque:{pt:"Quem limpa, quem serve, quem ajudou há anos: dizer «obrigado» pelo nome.",es:"Quien limpia, quien sirve, quien ayudó hace años: decir «gracias» por su nombre.",en:"The cleaner, the server, whoever helped years ago: say thank you by name.",it:"Chi pulisce, chi serve, chi ha aiutato anni fa: dire «grazie» per nome.",fr:"Qui nettoie, qui sert, qui a aidé il y a des années : dire merci en nommant la personne."}},
{id:"primeiro-passo",grupo:"reconciliacao",
 titulo:{pt:"Dar o primeiro passo para fazer as pazes",es:"Dar el primer paso para hacer las paces",en:"Take the first step to make peace",it:"Fare il primo passo per fare la pace",fr:"Faire le premier pas pour faire la paix"},
 porque:{pt:"Não esperar que o outro comece: a humildade chega primeiro.",es:"No esperar a que el otro empiece: la humildad llega primero.",en:"Do not wait for the other to begin: humility arrives first.",it:"Non aspettare che l'altro cominci: l'umiltà arriva prima.",fr:"Ne pas attendre que l'autre commence : l'humilité arrive la première."}},
{id:"pais-avos",grupo:"reconciliacao",
 titulo:{pt:"Visitar ou telefonar aos pais ou avós",es:"Visitar o llamar a los padres o abuelos",en:"Visit or phone your parents or grandparents",it:"Visitare o telefonare ai genitori o ai nonni",fr:"Rendre visite ou téléphoner aux parents ou grands-parents"},
 porque:{pt:"Tempo é a esmola que os velhos mais pedem e menos exigem.",es:"El tiempo es la limosna que los ancianos más piden y menos exigen.",en:"Time is the alms the elderly most ask for and least demand.",it:"Il tempo è l'elemosina che gli anziani più chiedono e meno esigono.",fr:"Le temps est l'aumône que les anciens demandent le plus et exigent le moins."}},
{id:"refeicao-sem-ecra",grupo:"reconciliacao",
 titulo:{pt:"Fazer uma refeição em família sem ecrãs",es:"Hacer una comida en familia sin pantallas",en:"Share a family meal with no screens",it:"Fare un pasto in famiglia senza schermi",fr:"Partager un repas en famille sans écrans"},
 porque:{pt:"Telemóveis longe da mesa: as pessoas presentes merecem presença.",es:"Móviles lejos de la mesa: las personas presentes merecen presencia.",en:"Phones away from the table: the people present deserve presence.",it:"Telefoni lontani dalla tavola: le persone presenti meritano presenza.",fr:"Téléphones loin de la table : les personnes présentes méritent la présence."}},
{id:"ajudar-vizinho",grupo:"reconciliacao",
 titulo:{pt:"Ajudar um vizinho numa tarefa concreta",es:"Ayudar a un vecino en una tarea concreta",en:"Help a neighbour with a concrete task",it:"Aiutare un vicino in un compito concreto",fr:"Rendre service à un voisin"},
 porque:{pt:"Carregar, arranjar, acompanhar: a caridade também tem mãos.",es:"Cargar, arreglar, acompañar: la caridad también tiene manos.",en:"Carry, fix, accompany: charity also has hands.",it:"Portare, riparare, accompagnare: anche la carità ha le mani.",fr:"Porter, réparer, accompagner : la charité aussi a des mains."}},
{id:"esmola-discreta",grupo:"renuncias",
 titulo:{pt:"Dar uma esmola discreta",es:"Dar una limosna discreta",en:"Give a discreet alms",it:"Fare un'elemosina discreta",fr:"Faire une aumône discrète"},
 porque:{pt:"Sem ninguém ver: a mão esquerda sem saber o que faz a direita.",es:"Sin que nadie lo vea: que la izquierda no sepa lo que hace la derecha.",en:"With no one seeing: let the left hand not know what the right is doing.",it:"Senza che nessuno veda: la sinistra non sappia ciò che fa la destra.",fr:"Sans que personne ne voie : que la gauche ignore ce que fait la droite."}},
{id:"jejum",grupo:"renuncias",
 titulo:{pt:"Jejuar e oferecer o poupado",es:"Ayunar y ofrecer lo ahorrado",en:"Fast and give away what you save",it:"Digiunare e offrire ciò che si risparmia",fr:"Jeûner et offrir ce qui est épargné"},
 porque:{pt:"De comida, de um doce ou de ecrãs por um dia — e dar o que se poupou.",es:"De comida, de un dulce o de pantallas por un día, y dar lo ahorrado.",en:"From food, from sweets or from screens for a day — and give what you saved.",it:"Dal cibo, da un dolce o dagli schermi per un giorno, e dare il risparmiato.",fr:"De nourriture, d'une douceur ou d'écrans pendant un jour, et donner l'épargne."}},
{id:"confessar",grupo:"renuncias",
 titulo:{pt:"Confessar-me",es:"Confesarme",en:"Go to confession",it:"Confessarmi",fr:"Se confesser"},
 porque:{pt:"Voltar à casa do Pai: a misericórdia espera sem relógio.",es:"Volver a la casa del Padre: la misericordia espera sin reloj.",en:"Return to the Father's house: mercy waits without a clock.",it:"Tornare alla casa del Padre: la misericordia aspetta senza orologio.",fr:"Revenir à la maison du Père : la miséricorde attend sans horloge."}},
{id:"missa-alguem",grupo:"renuncias",
 titulo:{pt:"Ir à Missa por alguém",es:"Ir a Misa por alguien",en:"Go to Mass for someone",it:"Andare a Messa per qualcuno",fr:"Participer à la Messe pour quelqu'un"},
 porque:{pt:"Oferecer a Missa inteira por uma pessoa, viva ou defunta, pelo nome.",es:"Ofrecer la Misa entera por una persona, viva o difunta, por su nombre.",en:"Offer the whole Mass for one person, living or dead, by name.",it:"Offrire l'intera Messa per una persona, viva o defunta, per nome.",fr:"Offrir la Messe entière pour une personne, vivante ou défunte, par son nom."}},
{id:"biblia-15",grupo:"renuncias",
 titulo:{pt:"Ler a Bíblia durante quinze minutos",es:"Leer la Biblia durante quince minutos",en:"Read the Bible for fifteen minutes",it:"Leggere la Bibbia per quindici minuti",fr:"Lire la Bible pendant quinze minutes"},
 porque:{pt:"Devagar, como quem escuta: um salmo ou um capítulo do Evangelho.",es:"Despacio, como quien escucha: un salmo o un capítulo del Evangelio.",en:"Slowly, as one who listens: a psalm or a chapter of the Gospel.",it:"Piano, come chi ascolta: un salmo o un capitolo del Vangelo.",fr:"Lentement, comme qui écoute : un psaume ou un chapitre de l'Évangile."}},
{id:"nao-ira",grupo:"renuncias",
 titulo:{pt:"Não responder com ira",es:"No responder con ira",en:"Hold back an angry answer",it:"Non rispondere con ira",fr:"Retenir une réponse de colère"},
 porque:{pt:"Respirar, calar a primeira resposta e responder depois com mansidão.",es:"Respirar, callar la primera respuesta y responder después con mansedumbre.",en:"Breathe, swallow the first reply, and answer later with gentleness.",it:"Respirare, tacere la prima risposta e rispondere dopo con mitezza.",fr:"Respirer, taire la première réponse et répondre ensuite avec douceur."}},
{id:"silencio-escutar",grupo:"renuncias",
 titulo:{pt:"Guardar silêncio e escutar de verdade",es:"Guardar silencio y escuchar de verdad",en:"Keep silence and truly listen",it:"Custodire il silenzio e ascoltare davvero",fr:"Garder le silence et écouter vraiment"},
 porque:{pt:"Dez minutos sem interromper: escutar também é uma obra de misericórdia.",es:"Diez minutos sin interrumpir: escuchar también es una obra de misericordia.",en:"Ten minutes without interrupting: listening too is a work of mercy.",it:"Dieci minuti senza interrompere: anche ascoltare è un'opera di misericordia.",fr:"Dix minutes sans interrompre : écouter aussi est une œuvre de miséricorde."}}
];
var UI_ACOES = {
pt:{nenhuma:"Hoje só a oração, sem boa ação",escolhePrimeiro:"Escolhe primeiro uma boa ação no menu — ou deixa «hoje só a oração».",
 cartaoTitulo:"A tua promessa",guardada:"Guardada só neste aparelho. Que Deus te ajude a cumpri-la com alegria.",
 jaGuardada:"Já tinhas esta promessa guardada — aqui está ela outra vez, sem duplicar.",
 prometidaEm:function(d){return "Prometida em "+d+".";},
 cumpridaEm:function(d){return "Cumprida em "+d+". Graças a Deus.";},
 aindaATempo:"Ainda a tempo — recomeçar também é misericórdia.",
 cumpridaBtn:"Cumprida ✓",renovarBtn:"Renovar para hoje",apagarBtn:"apagar",
 vazia:"Ainda não há promessas guardadas. Quando prometeres uma boa ação, ela fica aqui, só neste aparelho.",
 obrigado:"Que bonito. Uma boa ação cumprida é uma oração com mãos.",
 contador:function(n){return n===1?"Já cumpriste 1 boa ação prometida neste aparelho.":"Já cumpriste "+n+" boas ações prometidas neste aparelho.";},
 fimPromessa:function(t){return "E lembra a boa ação prometida: "+t+". Fica guardada em «As minhas promessas».";}},
es:{nenhuma:"Hoy solo la oración, sin buena acción",escolhePrimeiro:"Elige primero una buena acción en el menú, o deja «hoy solo la oración».",
 cartaoTitulo:"Tu promesa",guardada:"Guardada solo en este aparato. Que Dios te ayude a cumplirla con alegría.",
 jaGuardada:"Ya tenías esta promesa guardada: aquí está otra vez, sin duplicar.",
 prometidaEm:function(d){return "Prometida el "+d+".";},
 cumpridaEm:function(d){return "Cumplida el "+d+". Gracias a Dios.";},
 aindaATempo:"Todavía a tiempo: empezar de nuevo también es misericordia.",
 cumpridaBtn:"Cumplida ✓",renovarBtn:"Renovar para hoy",apagarBtn:"borrar",
 vazia:"Aún no hay promesas guardadas. Cuando prometas una buena acción, quedará aquí, solo en este aparato.",
 obrigado:"Qué bonito. Una buena acción cumplida es una oración con manos.",
 contador:function(n){return n===1?"Ya has cumplido 1 buena acción prometida en este aparato.":"Ya has cumplido "+n+" buenas acciones prometidas en este aparato.";},
 fimPromessa:function(t){return "Y recuerda la buena acción prometida: "+t+". Queda guardada en «Mis promesas».";}},
en:{nenhuma:"Just the prayer today, no good deed",escolhePrimeiro:"First choose a good deed from the menu — or leave “just the prayer today”.",
 cartaoTitulo:"Your promise",guardada:"Saved only on this device. May God help you keep it with joy.",
 jaGuardada:"You already had this promise saved — here it is again, not duplicated.",
 prometidaEm:function(d){return "Promised on "+d+".";},
 cumpridaEm:function(d){return "Kept on "+d+". Thanks be to God.";},
 aindaATempo:"Still in time — beginning again is also mercy.",
 cumpridaBtn:"Done ✓",renovarBtn:"Renew for today",apagarBtn:"delete",
 vazia:"No promises saved yet. When you promise a good deed, it will stay here, only on this device.",
 obrigado:"How lovely. A good deed kept is a prayer with hands.",
 contador:function(n){return n===1?"You have kept 1 promised good deed on this device.":"You have kept "+n+" promised good deeds on this device.";},
 fimPromessa:function(t){return "And remember the promised good deed: "+t+". It is saved under “My promises”.";}},
it:{nenhuma:"Oggi solo la preghiera, senza buona azione",escolhePrimeiro:"Scegli prima una buona azione dal menu, oppure lascia «oggi solo la preghiera».",
 cartaoTitulo:"La tua promessa",guardada:"Salvata solo su questo apparecchio. Dio ti aiuti a mantenerla con gioia.",
 jaGuardada:"Avevi già questa promessa salvata: eccola di nuovo, senza duplicarla.",
 prometidaEm:function(d){return "Promessa il "+d+".";},
 cumpridaEm:function(d){return "Mantenuta il "+d+". Grazie a Dio.";},
 aindaATempo:"Ancora in tempo: ricominciare è anche misericordia.",
 cumpridaBtn:"Fatta ✓",renovarBtn:"Rinnovare per oggi",apagarBtn:"cancellare",
 vazia:"Non ci sono ancora promesse salvate. Quando prometterai una buona azione, resterà qui, solo su questo apparecchio.",
 obrigado:"Che bello. Una buona azione mantenuta è una preghiera con le mani.",
 contador:function(n){return n===1?"Hai già mantenuto 1 buona azione promessa su questo apparecchio.":"Hai già mantenuto "+n+" buone azioni promesse su questo apparecchio.";},
 fimPromessa:function(t){return "E ricorda la buona azione promessa: "+t+". È salvata in «Le mie promesse».";}},
fr:{nenhuma:"Aujourd'hui seulement la prière, sans bonne action",escolhePrimeiro:"Choisis d'abord une bonne action dans le menu, ou laisse « aujourd'hui seulement la prière ».",
 cartaoTitulo:"Ta promesse",guardada:"Enregistrée seulement sur cet appareil. Que Dieu t'aide à la tenir avec joie.",
 jaGuardada:"Tu avais déjà cette promesse enregistrée : la voici de nouveau, sans doublon.",
 prometidaEm:function(d){return "Promise le "+d+".";},
 cumpridaEm:function(d){return "Tenue le "+d+". Grâce à Dieu.";},
 aindaATempo:"Encore à temps : recommencer est aussi miséricorde.",
 cumpridaBtn:"Tenue ✓",renovarBtn:"Renouveler pour aujourd'hui",apagarBtn:"effacer",
 vazia:"Pas encore de promesses enregistrées. Quand tu promettras une bonne action, elle restera ici, seulement sur cet appareil.",
 obrigado:"Comme c'est beau. Une bonne action tenue est une prière avec des mains.",
 contador:function(n){return n===1?"Tu as déjà tenu 1 bonne action promise sur cet appareil.":"Tu as déjà tenu "+n+" bonnes actions promises sur cet appareil.";},
 fimPromessa:function(t){return "Et souviens-toi de la bonne action promise : "+t+". Elle est enregistrée dans « Mes promesses ».";}}
};

/* ---------- Orações (textos tradicionais; frase a frase) ---------- */
var ORACOES = [
{id:"pai-nosso",
 nome:{pt:"Pai Nosso",es:"Padre nuestro",en:"Our Father",it:"Padre nostro",fr:"Notre Père",la:"Pater noster"},
 frases:{
 pt:["Pai nosso, que estais nos céus,","santificado seja o vosso nome;","venha a nós o vosso Reino;","seja feita a vossa vontade,","assim na terra como no céu.","O pão nosso de cada dia nos dai hoje;","perdoai-nos as nossas ofensas,","assim como nós perdoamos a quem nos tem ofendido;","e não nos deixeis cair em tentação,","mas livrai-nos do mal. Amém."],
 es:["Padre nuestro, que estás en el cielo,","santificado sea tu Nombre;","venga a nosotros tu reino;","hágase tu voluntad","en la tierra como en el cielo.","Danos hoy nuestro pan de cada día;","perdona nuestras ofensas,","como también nosotros perdonamos a los que nos ofenden;","no nos dejes caer en la tentación,","y líbranos del mal. Amén."],
 en:["Our Father, who art in heaven,","hallowed be thy name;","thy kingdom come;","thy will be done","on earth as it is in heaven.","Give us this day our daily bread;","and forgive us our trespasses,","as we forgive those who trespass against us;","and lead us not into temptation,","but deliver us from evil. Amen."],
 it:["Padre nostro, che sei nei cieli,","sia santificato il tuo nome,","venga il tuo regno,","sia fatta la tua volontà,","come in cielo così in terra.","Dacci oggi il nostro pane quotidiano,","e rimetti a noi i nostri debiti","come anche noi li rimettiamo ai nostri debitori,","e non abbandonarci alla tentazione,","ma liberaci dal male. Amen."],
 fr:["Notre Père, qui es aux cieux,","que ton nom soit sanctifié,","que ton règne vienne,","que ta volonté soit faite","sur la terre comme au ciel.","Donne-nous aujourd'hui notre pain de ce jour.","Pardonne-nous nos offenses,","comme nous pardonnons aussi à ceux qui nous ont offensés.","Et ne nous laisse pas entrer en tentation,","mais délivre-nous du Mal. Amen."],
 la:["Pater noster, qui es in caelis,","sanctificetur nomen tuum;","adveniat regnum tuum;","fiat voluntas tua,","sicut in caelo, et in terra.","Panem nostrum quotidianum da nobis hodie;","et dimitte nobis debita nostra,","sicut et nos dimittimus debitoribus nostris;","et ne nos inducas in tentationem;","sed libera nos a malo. Amen."]}},
{id:"ave-maria",
 nome:{pt:"Ave Maria",es:"Ave María",en:"Hail Mary",it:"Ave Maria",fr:"Je vous salue, Marie",la:"Ave Maria"},
 frases:{
 pt:["Ave Maria, cheia de graça,","o Senhor é convosco;","bendita sois vós entre as mulheres","e bendito é o fruto do vosso ventre, Jesus.","Santa Maria, Mãe de Deus,","rogai por nós, pecadores,","agora e na hora da nossa morte. Amém."],
 es:["Dios te salve, María, llena eres de gracia;","el Señor es contigo.","Bendita tú eres entre todas las mujeres,","y bendito es el fruto de tu vientre, Jesús.","Santa María, Madre de Dios,","ruega por nosotros, pecadores,","ahora y en la hora de nuestra muerte. Amén."],
 en:["Hail Mary, full of grace,","the Lord is with thee;","blessed art thou among women,","and blessed is the fruit of thy womb, Jesus.","Holy Mary, Mother of God,","pray for us sinners,","now and at the hour of our death. Amen."],
 it:["Ave, o Maria, piena di grazia,","il Signore è con te.","Tu sei benedetta fra le donne","e benedetto è il frutto del tuo seno, Gesù.","Santa Maria, Madre di Dio,","prega per noi peccatori,","adesso e nell'ora della nostra morte. Amen."],
 fr:["Je vous salue, Marie, pleine de grâce ;","le Seigneur est avec vous.","Vous êtes bénie entre toutes les femmes,","et Jésus, le fruit de vos entrailles, est béni.","Sainte Marie, Mère de Dieu,","priez pour nous, pauvres pécheurs,","maintenant et à l'heure de notre mort. Amen."],
 la:["Ave Maria, gratia plena,","Dominus tecum;","benedicta tu in mulieribus,","et benedictus fructus ventris tui, Iesus.","Sancta Maria, Mater Dei,","ora pro nobis peccatoribus,","nunc et in hora mortis nostrae. Amen."]}},
{id:"gloria",
 nome:{pt:"Glória",es:"Gloria",en:"Glory Be",it:"Gloria",fr:"Gloire au Père",la:"Gloria Patri"},
 frases:{
 pt:["Glória ao Pai, e ao Filho, e ao Espírito Santo.","Como era no princípio, agora e sempre. Amém."],
 es:["Gloria al Padre, y al Hijo, y al Espíritu Santo.","Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."],
 en:["Glory be to the Father, and to the Son, and to the Holy Spirit.","As it was in the beginning, is now, and ever shall be, world without end. Amen."],
 it:["Gloria al Padre e al Figlio e allo Spirito Santo.","Come era nel principio, e ora e sempre, nei secoli dei secoli. Amen."],
 fr:["Gloire au Père, et au Fils, et au Saint-Esprit.","Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Amen."],
 la:["Gloria Patri, et Filio, et Spiritui Sancto.","Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen."]}},
{id:"credo",
 nome:{pt:"Credo",es:"Credo",en:"Creed",it:"Credo",fr:"Je crois en Dieu",la:"Credo"},
 frases:{
 pt:["Creio em Deus Pai todo-poderoso,","Criador do céu e da terra;","e em Jesus Cristo, seu único Filho, nosso Senhor,","que foi concebido pelo poder do Espírito Santo;","nasceu da Virgem Maria,","padeceu sob Pôncio Pilatos,","foi crucificado, morto e sepultado;","desceu à mansão dos mortos;","ressuscitou ao terceiro dia;","subiu aos céus,","está sentado à direita de Deus Pai todo-poderoso,","donde há de vir a julgar os vivos e os mortos.","Creio no Espírito Santo,","na santa Igreja católica,","na comunhão dos santos,","na remissão dos pecados,","na ressurreição da carne,","na vida eterna. Amém."],
 es:["Creo en Dios, Padre todopoderoso,","Creador del cielo y de la tierra.","Creo en Jesucristo, su único Hijo, nuestro Señor,","que fue concebido por obra y gracia del Espíritu Santo,","nació de santa María Virgen,","padeció bajo el poder de Poncio Pilato,","fue crucificado, muerto y sepultado,","descendió a los infiernos,","al tercer día resucitó de entre los muertos,","subió a los cielos","y está sentado a la derecha de Dios, Padre todopoderoso.","Desde allí ha de venir a juzgar a vivos y muertos.","Creo en el Espíritu Santo,","la santa Iglesia católica,","la comunión de los santos,","el perdón de los pecados,","la resurrección de la carne","y la vida eterna. Amén."],
 en:["I believe in God, the Father almighty,","Creator of heaven and earth,","and in Jesus Christ, his only Son, our Lord,","who was conceived by the Holy Spirit,","born of the Virgin Mary,","suffered under Pontius Pilate,","was crucified, died and was buried;","he descended into hell;","on the third day he rose again from the dead;","he ascended into heaven,","and is seated at the right hand of God the Father almighty;","from there he will come to judge the living and the dead.","I believe in the Holy Spirit,","the holy catholic Church,","the communion of saints,","the forgiveness of sins,","the resurrection of the body,","and life everlasting. Amen."],
 it:["Io credo in Dio, Padre onnipotente,","Creatore del cielo e della terra.","E in Gesù Cristo, suo unico Figlio, nostro Signore,","il quale fu concepito di Spirito Santo,","nacque da Maria Vergine,","patì sotto Ponzio Pilato,","fu crocifisso, morì e fu sepolto;","discese agli inferi;","il terzo giorno risuscitò da morte;","salì al cielo,","siede alla destra di Dio Padre onnipotente:","di là verrà a giudicare i vivi e i morti.","Credo nello Spirito Santo,","la santa Chiesa cattolica,","la comunione dei santi,","la remissione dei peccati,","la risurrezione della carne,","la vita eterna. Amen."],
 fr:["Je crois en Dieu, le Père tout-puissant,","Créateur du ciel et de la terre.","Et en Jésus-Christ, son Fils unique, notre Seigneur,","qui a été conçu du Saint-Esprit,","est né de la Vierge Marie,","a souffert sous Ponce Pilate,","a été crucifié, est mort et a été enseveli,","est descendu aux enfers,","le troisième jour est ressuscité des morts,","est monté aux cieux,","est assis à la droite de Dieu le Père tout-puissant,","d'où il viendra juger les vivants et les morts.","Je crois en l'Esprit Saint,","à la sainte Église catholique,","à la communion des saints,","à la rémission des péchés,","à la résurrection de la chair,","à la vie éternelle. Amen."],
 la:["Credo in Deum Patrem omnipotentem,","Creatorem caeli et terrae.","Et in Iesum Christum, Filium eius unicum, Dominum nostrum,","qui conceptus est de Spiritu Sancto,","natus ex Maria Virgine,","passus sub Pontio Pilato,","crucifixus, mortuus, et sepultus,","descendit ad inferos,","tertia die resurrexit a mortuis,","ascendit ad caelos,","sedet ad dexteram Dei Patris omnipotentis,","inde venturus est iudicare vivos et mortuos.","Credo in Spiritum Sanctum,","sanctam Ecclesiam catholicam,","sanctorum communionem,","remissionem peccatorum,","carnis resurrectionem,","vitam aeternam. Amen."]}},
{id:"salve-rainha",
 nome:{pt:"Salve Rainha",es:"Salve",en:"Hail, Holy Queen",it:"Salve Regina",fr:"Salve Regina",la:"Salve Regina"},
 frases:{
 pt:["Salve, Rainha, Mãe de misericórdia,","vida, doçura e esperança nossa, salve!","A vós bradamos, os degredados filhos de Eva;","a vós suspiramos, gemendo e chorando neste vale de lágrimas.","Eia, pois, advogada nossa,","esses vossos olhos misericordiosos a nós volvei;","e depois deste desterro, mostrai-nos Jesus,","bendito fruto do vosso ventre.","Ó clemente, ó piedosa, ó doce Virgem Maria.","Rogai por nós, santa Mãe de Deus,","para que sejamos dignos das promessas de Cristo. Amém."],
 es:["Dios te salve, Reina y Madre de misericordia,","vida, dulzura y esperanza nuestra; Dios te salve.","A ti llamamos los desterrados hijos de Eva;","a ti suspiramos, gimiendo y llorando en este valle de lágrimas.","Ea, pues, Señora, abogada nuestra,","vuelve a nosotros esos tus ojos misericordiosos;","y después de este destierro muéstranos a Jesús,","fruto bendito de tu vientre.","¡Oh clementísima, oh piadosa, oh dulce Virgen María!","Ruega por nosotros, santa Madre de Dios,","para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén."],
 en:["Hail, holy Queen, Mother of mercy,","our life, our sweetness and our hope.","To thee do we cry, poor banished children of Eve;","to thee do we send up our sighs, mourning and weeping in this valley of tears.","Turn then, most gracious advocate,","thine eyes of mercy toward us;","and after this our exile, show unto us the blessed fruit of thy womb, Jesus.","O clement, O loving, O sweet Virgin Mary.","Pray for us, O holy Mother of God,","that we may be made worthy of the promises of Christ. Amen."],
 it:["Salve, Regina, Madre di misericordia,","vita, dolcezza e speranza nostra, salve.","A te ricorriamo, esuli figli di Eva;","a te sospiriamo, gementi e piangenti in questa valle di lacrime.","Orsù dunque, avvocata nostra,","rivolgi a noi gli occhi tuoi misericordiosi.","E mostraci, dopo questo esilio, Gesù,","il frutto benedetto del tuo seno.","O clemente, o pia, o dolce Vergine Maria.","Prega per noi, santa Madre di Dio,","perché siamo resi degni delle promesse di Cristo. Amen."],
 fr:["Salut, ô Reine, Mère de miséricorde,","notre vie, notre douceur et notre espérance, salut !","Enfants d'Ève exilés, nous crions vers vous ;","vers vous nous soupirons, gémissant et pleurant dans cette vallée de larmes.","Ô vous, notre avocate,","tournez vers nous vos yeux miséricordieux.","Et, après cet exil, montrez-nous Jésus,","le fruit béni de vos entrailles.","Ô clémente, ô miséricordieuse, ô douce Vierge Marie.","Priez pour nous, sainte Mère de Dieu,","afin que nous soyons rendus dignes des promesses du Christ. Amen."],
 la:["Salve, Regina, Mater misericordiae,","vita, dulcedo et spes nostra, salve.","Ad te clamamus, exsules filii Hevae.","Ad te suspiramus, gementes et flentes in hac lacrimarum valle.","Eia ergo, advocata nostra,","illos tuos misericordes oculos ad nos converte.","Et Iesum, benedictum fructum ventris tui,","nobis post hoc exsilium ostende.","O clemens, o pia, o dulcis Virgo Maria.","Ora pro nobis, sancta Dei Genetrix,","ut digni efficiamur promissionibus Christi. Amen."]}},
{id:"almas",
 nome:{pt:"Oração pelas almas",es:"Oración por las almas",en:"Prayer for the souls",it:"Preghiera per le anime",fr:"Prière pour les âmes",la:"Requiem aeternam"},
 frases:{
 pt:["Dai-lhes, Senhor, o descanso eterno,","e a luz perpétua os ilumine.","Descansem em paz. Amém.","Pelas almas dos fiéis defuntos,","pela misericórdia de Deus, descansem em paz. Amém."],
 es:["Dales, Señor, el descanso eterno,","y brille para ellos la luz perpetua.","Descansen en paz. Amén.","Por las almas de los fieles difuntos,","por la misericordia de Dios, descansen en paz. Amén."],
 en:["Eternal rest grant unto them, O Lord,","and let perpetual light shine upon them.","May they rest in peace. Amen.","May the souls of the faithful departed,","through the mercy of God, rest in peace. Amen."],
 it:["L'eterno riposo dona loro, o Signore,","e splenda ad essi la luce perpetua.","Riposino in pace. Amen.","Le anime dei fedeli defunti,","per la misericordia di Dio, riposino in pace. Amen."],
 fr:["Donnez-leur, Seigneur, le repos éternel,","et que la lumière perpétuelle les éclaire.","Qu'ils reposent en paix. Amen.","Que les âmes des fidèles défunts,","par la miséricorde de Dieu, reposent en paix. Amen."],
 la:["Requiem aeternam dona eis, Domine,","et lux perpetua luceat eis.","Requiescant in pace. Amen.","Fidelium animae, per misericordiam Dei,","requiescant in pace. Amen."]}},
{id:"angelus",
 nome:{pt:"Angelus",es:"Ángelus",en:"Angelus",it:"Angelus",fr:"Angélus",la:"Angelus"},
 frases:{
 pt:["O Anjo do Senhor anunciou a Maria.","E ela concebeu do Espírito Santo.","{AVE}","Eis aqui a escrava do Senhor.","Faça-se em mim segundo a vossa palavra.","{AVE}","E o Verbo se fez carne.","E habitou entre nós.","{AVE}","Rogai por nós, santa Mãe de Deus.","Para que sejamos dignos das promessas de Cristo.","Oremos: infundi, Senhor, em nossos corações a vossa graça,","para que, conhecendo pela anunciação do Anjo a encarnação de Jesus Cristo, vosso Filho,","pela sua paixão e cruz cheguemos à glória da ressurreição.","Pelo mesmo Cristo, nosso Senhor. Amém."],
 es:["El Ángel del Señor anunció a María.","Y concibió por obra del Espíritu Santo.","{AVE}","He aquí la esclava del Señor.","Hágase en mí según tu palabra.","{AVE}","Y el Verbo se hizo carne.","Y habitó entre nosotros.","{AVE}","Ruega por nosotros, santa Madre de Dios.","Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.","Oremos: derrama, Señor, tu gracia en nuestros corazones,","para que, habiendo conocido por el anuncio del ángel la encarnación de tu Hijo Jesucristo,","por su pasión y su cruz lleguemos a la gloria de la resurrección.","Por Jesucristo nuestro Señor. Amén."],
 en:["The Angel of the Lord declared unto Mary.","And she conceived of the Holy Spirit.","{AVE}","Behold the handmaid of the Lord.","Be it done unto me according to thy word.","{AVE}","And the Word was made flesh.","And dwelt among us.","{AVE}","Pray for us, O holy Mother of God.","That we may be made worthy of the promises of Christ.","Let us pray: pour forth, we beseech thee, O Lord, thy grace into our hearts,","that we, to whom the incarnation of Christ thy Son was made known by the message of an angel,","may by his passion and cross be brought to the glory of his resurrection.","Through the same Christ our Lord. Amen."],
 it:["L'Angelo del Signore portò l'annuncio a Maria.","Ed ella concepì per opera dello Spirito Santo.","{AVE}","Ecco l'ancella del Signore.","Si compia in me la tua parola.","{AVE}","E il Verbo si fece carne.","E venne ad abitare in mezzo a noi.","{AVE}","Prega per noi, santa Madre di Dio.","Perché siamo resi degni delle promesse di Cristo.","Preghiamo: infondi nel nostro spirito la tua grazia, o Padre,","tu che nell'annuncio dell'Angelo ci hai rivelato l'incarnazione del tuo Figlio:","conducici, per la sua passione e la sua croce, alla gloria della risurrezione.","Per Cristo nostro Signore. Amen."],
 fr:["L'Ange du Seigneur apporta l'annonce à Marie.","Et elle conçut du Saint-Esprit.","{AVE}","Voici la servante du Seigneur.","Qu'il me soit fait selon ta parole.","{AVE}","Et le Verbe s'est fait chair.","Et il a habité parmi nous.","{AVE}","Priez pour nous, sainte Mère de Dieu.","Afin que nous soyons rendus dignes des promesses du Christ.","Prions : répandez, Seigneur, votre grâce en nos âmes,","afin qu'ayant connu par la voix de l'Ange l'incarnation de Jésus-Christ, votre Fils,","nous arrivions, par sa passion et par sa croix, à la gloire de la résurrection.","Par le même Jésus-Christ, notre Seigneur. Amen."],
 la:["Angelus Domini nuntiavit Mariae.","Et concepit de Spiritu Sancto.","{AVE}","Ecce ancilla Domini.","Fiat mihi secundum verbum tuum.","{AVE}","Et Verbum caro factum est.","Et habitavit in nobis.","{AVE}","Ora pro nobis, sancta Dei Genetrix.","Ut digni efficiamur promissionibus Christi.","Oremus: gratiam tuam, quaesumus, Domine, mentibus nostris infunde,","ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus,","per passionem eius et crucem ad resurrectionis gloriam perducamur.","Per eundem Christum Dominum nostrum. Amen."]}},
{id:"ladainha",
 nome:{pt:"Ladainha de Nossa Senhora (curta)",es:"Letanías de la Virgen (breves)",en:"Litany of Our Lady (short)",it:"Litanie della Madonna (brevi)",fr:"Litanies de Notre-Dame (courtes)",la:"Litaniae Lauretanae (breves)"},
 abertura:{pt:["Senhor, tende piedade de nós.","Cristo, tende piedade de nós.","Senhor, tende piedade de nós."],
  es:["Señor, ten piedad.","Cristo, ten piedad.","Señor, ten piedad."],
  en:["Lord, have mercy.","Christ, have mercy.","Lord, have mercy."],
  it:["Signore, pietà.","Cristo, pietà.","Signore, pietà."],
  fr:["Seigneur, prends pitié.","Ô Christ, prends pitié.","Seigneur, prends pitié."],
  la:["Kyrie, eleison.","Christe, eleison.","Kyrie, eleison."]},
 resposta:{pt:", rogai por nós.",es:", ruega por nosotros.",en:", pray for us.",it:", prega per noi.",fr:", priez pour nous.",la:", ora pro nobis."},
 invocacoes:{
 pt:["Santa Maria","Santa Mãe de Deus","Santa Virgem das virgens","Mãe de Cristo","Mãe da Igreja","Mãe da misericórdia","Virgem prudentíssima","Virgem poderosa","Virgem clemente","Virgem fiel","Espelho de justiça","Sede da sabedoria","Causa da nossa alegria","Rosa mística","Arca da aliança","Porta do céu","Estrela da manhã","Saúde dos enfermos","Refúgio dos pecadores","Consoladora dos aflitos","Auxílio dos cristãos","Rainha dos anjos","Rainha de todos os santos","Rainha da paz"],
 es:["Santa María","Santa Madre de Dios","Santa Virgen de las vírgenes","Madre de Cristo","Madre de la Iglesia","Madre de la misericordia","Virgen prudentísima","Virgen poderosa","Virgen clemente","Virgen fiel","Espejo de justicia","Trono de la sabiduría","Causa de nuestra alegría","Rosa mística","Arca de la alianza","Puerta del cielo","Estrella de la mañana","Salud de los enfermos","Refugio de los pecadores","Consoladora de los afligidos","Auxilio de los cristianos","Reina de los ángeles","Reina de todos los santos","Reina de la paz"],
 en:["Holy Mary","Holy Mother of God","Holy Virgin of virgins","Mother of Christ","Mother of the Church","Mother of mercy","Virgin most prudent","Virgin most powerful","Virgin most merciful","Virgin most faithful","Mirror of justice","Seat of wisdom","Cause of our joy","Mystical rose","Ark of the covenant","Gate of heaven","Morning star","Health of the sick","Refuge of sinners","Comforter of the afflicted","Help of Christians","Queen of angels","Queen of all saints","Queen of peace"],
 it:["Santa Maria","Santa Madre di Dio","Santa Vergine delle vergini","Madre di Cristo","Madre della Chiesa","Madre della misericordia","Vergine prudentissima","Vergine potente","Vergine clemente","Vergine fedele","Specchio di giustizia","Sede della sapienza","Causa della nostra letizia","Rosa mistica","Arca dell'alleanza","Porta del cielo","Stella del mattino","Salute degli infermi","Rifugio dei peccatori","Consolatrice degli afflitti","Aiuto dei cristiani","Regina degli angeli","Regina di tutti i santi","Regina della pace"],
 fr:["Sainte Marie","Sainte Mère de Dieu","Sainte Vierge des vierges","Mère du Christ","Mère de l'Église","Mère de miséricorde","Vierge très prudente","Vierge puissante","Vierge clémente","Vierge fidèle","Miroir de justice","Siège de la sagesse","Cause de notre joie","Rose mystique","Arche d'alliance","Porte du ciel","Étoile du matin","Santé des malades","Refuge des pécheurs","Consolatrice des affligés","Secours des chrétiens","Reine des anges","Reine de tous les saints","Reine de la paix"],
 la:["Sancta Maria","Sancta Dei Genetrix","Sancta Virgo virginum","Mater Christi","Mater Ecclesiae","Mater misericordiae","Virgo prudentissima","Virgo potens","Virgo clemens","Virgo fidelis","Speculum iustitiae","Sedes sapientiae","Causa nostrae laetitiae","Rosa mystica","Foederis arca","Ianua caeli","Stella matutina","Salus infirmorum","Refugium peccatorum","Consolatrix afflictorum","Auxilium christianorum","Regina angelorum","Regina sanctorum omnium","Regina pacis"]},
 fecho:{pt:["Cordeiro de Deus, que tirais os pecados do mundo, perdoai-nos, Senhor.","Cordeiro de Deus, que tirais os pecados do mundo, ouvi-nos, Senhor.","Cordeiro de Deus, que tirais os pecados do mundo, tende piedade de nós.","Rogai por nós, santa Mãe de Deus,","para que sejamos dignos das promessas de Cristo. Amém."],
  es:["Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.","Cordero de Dios, que quitas el pecado del mundo, escúchanos, Señor.","Cordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.","Ruega por nosotros, santa Madre de Dios,","para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén."],
  en:["Lamb of God, who takes away the sins of the world, spare us, O Lord.","Lamb of God, who takes away the sins of the world, graciously hear us, O Lord.","Lamb of God, who takes away the sins of the world, have mercy on us.","Pray for us, O holy Mother of God,","that we may be made worthy of the promises of Christ. Amen."],
  it:["Agnello di Dio, che togli i peccati del mondo, perdonaci, o Signore.","Agnello di Dio, che togli i peccati del mondo, ascoltaci, o Signore.","Agnello di Dio, che togli i peccati del mondo, abbi pietà di noi.","Prega per noi, santa Madre di Dio,","perché siamo resi degni delle promesse di Cristo. Amen."],
  fr:["Agneau de Dieu, qui enlevez les péchés du monde, pardonnez-nous, Seigneur.","Agneau de Dieu, qui enlevez les péchés du monde, exaucez-nous, Seigneur.","Agneau de Dieu, qui enlevez les péchés du monde, ayez pitié de nous.","Priez pour nous, sainte Mère de Dieu,","afin que nous soyons rendus dignes des promesses du Christ. Amen."],
  la:["Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.","Agnus Dei, qui tollis peccata mundi, exaudi nos, Domine.","Agnus Dei, qui tollis peccata mundi, miserere nobis.","Ora pro nobis, sancta Dei Genetrix,","ut digni efficiamur promissionibus Christi. Amen."]}},
{id:"terco",
 nome:{pt:"Terço (mistérios do dia)",es:"Rosario (misterios del día)",en:"Rosary (mysteries of the day)",it:"Rosario (misteri del giorno)",fr:"Chapelet (mystères du jour)",la:"Rosarium (mysteria diei)"}}
];

/* ---------- Mistérios do Terço ----------
   dia: 0=domingo … 6=sábado (Date.getDay) */
var MISTERIOS = {
 gozosos:{dias:[1,6],
  tipo:{pt:"gozoso",es:"gozoso",en:"joyful",it:"gaudioso",fr:"joyeux",la:"gaudiosum"},
  tipoPlural:{pt:"gozosos",es:"gozosos",en:"joyful",it:"gaudiosi",fr:"joyeux",la:"gaudiosa"},
  nomes:{pt:["a Anunciação","a Visitação","o Nascimento de Jesus","a Apresentação no Templo","a Perda e o Encontro no Templo"],
   es:["la Anunciación","la Visitación","el Nacimiento de Jesús","la Presentación en el Templo","la Pérdida y el Encuentro en el Templo"],
   en:["the Annunciation","the Visitation","the Nativity","the Presentation in the Temple","the Finding in the Temple"],
   it:["l'Annunciazione","la Visitazione","la Nascita di Gesù","la Presentazione al Tempio","lo Smarrimento e il Ritrovamento al Tempio"],
   fr:["l'Annonciation","la Visitation","la Nativité","la Présentation au Temple","le Recouvrement au Temple"],
   la:["Annuntiatio","Visitatio","Nativitas Domini","Praesentatio in Templo","Inventio in Templo"]}},
 luminosos:{dias:[4],
  tipo:{pt:"luminoso",es:"luminoso",en:"luminous",it:"luminoso",fr:"lumineux",la:"luminosum"},
  tipoPlural:{pt:"luminosos",es:"luminosos",en:"luminous",it:"luminosi",fr:"lumineux",la:"luminosa"},
  nomes:{pt:["o Batismo no Jordão","as Bodas de Caná","o Anúncio do Reino","a Transfiguração","a Instituição da Eucaristia"],
   es:["el Bautismo en el Jordán","las Bodas de Caná","el Anuncio del Reino","la Transfiguración","la Institución de la Eucaristía"],
   en:["the Baptism in the Jordan","the Wedding at Cana","the Proclamation of the Kingdom","the Transfiguration","the Institution of the Eucharist"],
   it:["il Battesimo nel Giordano","le Nozze di Cana","l'Annuncio del Regno","la Trasfigurazione","l'Istituzione dell'Eucaristia"],
   fr:["le Baptême dans le Jourdain","les Noces de Cana","l'Annonce du Royaume","la Transfiguration","l'Institution de l'Eucharistie"],
   la:["Baptisma in Iordane","Nuptiae in Cana","Proclamatio Regni","Transfiguratio","Institutio Eucharistiae"]}},
 dolorosos:{dias:[2,5],
  tipo:{pt:"doloroso",es:"doloroso",en:"sorrowful",it:"doloroso",fr:"douloureux",la:"dolorosum"},
  tipoPlural:{pt:"dolorosos",es:"dolorosos",en:"sorrowful",it:"dolorosi",fr:"douloureux",la:"dolorosa"},
  nomes:{pt:["a Agonia no Horto","a Flagelação","a Coroação de espinhos","o Caminho do Calvário","a Crucifixão e Morte de Jesus"],
   es:["la Oración en el Huerto","la Flagelación","la Coronación de espinas","el Camino del Calvario","la Crucifixión y Muerte de Jesús"],
   en:["the Agony in the Garden","the Scourging at the Pillar","the Crowning with Thorns","the Carrying of the Cross","the Crucifixion"],
   it:["l'Agonia nell'Orto","la Flagellazione","l'Incoronazione di spine","la Salita al Calvario","la Crocifissione e Morte di Gesù"],
   fr:["l'Agonie au Jardin","la Flagellation","le Couronnement d'épines","le Portement de la Croix","la Crucifixion"],
   la:["Agonia in Horto","Flagellatio","Coronatio spinarum","Baiulatio Crucis","Crucifixio"]}},
 gloriosos:{dias:[0,3],
  tipo:{pt:"glorioso",es:"glorioso",en:"glorious",it:"glorioso",fr:"glorieux",la:"gloriosum"},
  tipoPlural:{pt:"gloriosos",es:"gloriosos",en:"glorious",it:"gloriosi",fr:"glorieux",la:"gloriosa"},
  nomes:{pt:["a Ressurreição","a Ascensão","a Vinda do Espírito Santo","a Assunção de Maria","a Coroação de Maria"],
   es:["la Resurrección","la Ascensión","la Venida del Espíritu Santo","la Asunción de María","la Coronación de María"],
   en:["the Resurrection","the Ascension","the Descent of the Holy Spirit","the Assumption","the Coronation of Mary"],
   it:["la Risurrezione","l'Ascensione","la Discesa dello Spirito Santo","l'Assunzione di Maria","l'Incoronazione di Maria"],
   fr:["la Résurrection","l'Ascension","la Descente du Saint-Esprit","l'Assomption","le Couronnement de Marie"],
   la:["Resurrectio","Ascensio","Descensus Spiritus Sancti","Assumptio Mariae","Coronatio Mariae"]}}
};
var ORDINAIS = {
 pt:["Primeiro","Segundo","Terceiro","Quarto","Quinto"],
 es:["Primer","Segundo","Tercer","Cuarto","Quinto"],
 en:["First","Second","Third","Fourth","Fifth"],
 it:["Primo","Secondo","Terzo","Quarto","Quinto"],
 fr:["Premier","Deuxième","Troisième","Quatrième","Cinquième"],
 la:["Primum","Secundum","Tertium","Quartum","Quintum"]};

/* ---------- Construção da sequência (funções puras, testáveis) ---------- */
var SINAL_CRUZ_LA = "In nomine Patris, et Filii, et Spiritus Sancti. Amen.";
function oracaoPorId(id){for(var i=0;i<ORACOES.length;i++)if(ORACOES[i].id===id)return ORACOES[i];return null;}
function intencaoPorId(id){for(var i=0;i<INTENCOES.length;i++)if(INTENCOES[i].id===id)return INTENCOES[i];return null;}
function frasesDe(oracao,lingua){
  if(oracao.id==="ladainha"){
    var out=oracao.abertura[lingua].slice();
    oracao.invocacoes[lingua].forEach(function(inv){out.push(inv+oracao.resposta[lingua]);});
    return out.concat(oracao.fecho[lingua]);
  }
  var ave=oracaoPorId("ave-maria").frases[lingua],res=[];
  (oracao.frases[lingua]||[]).forEach(function(f){
    if(f==="{AVE}"){ave.forEach(function(a){res.push(a);});}else res.push(f);
  });
  return res;
}
function textoInteiro(oracao,lingua){
  var f=oracao.frases[lingua],meio=Math.ceil(f.length/2);
  return f.slice(0,meio).join(" ")+"\n"+f.slice(meio).join(" ");
}
function misteriosDoDia(data){
  var dia=data.getDay();
  for(var k in MISTERIOS)if(MISTERIOS[k].dias.indexOf(dia)>=0)return {chave:k,dados:MISTERIOS[k]};
  return {chave:"gloriosos",dados:MISTERIOS.gloriosos};
}
/* passo: {texto, voz, legenda, conta:{misterio,pos}|null, misterio:0-4|null} */
function construirSequencia(oracaoId,linguaPagina,linguaOracao,data){
  var oracao=oracaoPorId(oracaoId),passos=[],i,m;
  if(oracaoId!=="terco"){
    frasesDe(oracao,linguaOracao).forEach(function(f){
      passos.push({texto:f,voz:f,legenda:oracao.nome[linguaOracao],conta:null,misterio:null});
    });
    return passos;
  }
  var ui=I18N[linguaPagina],mis=misteriosDoDia(data||new Date());
  var sinal=linguaOracao==="la"?SINAL_CRUZ_LA:I18N[linguaOracao].sinalCruz;
  var pai=oracaoPorId("pai-nosso"),ave=oracaoPorId("ave-maria"),
      gloria=oracaoPorId("gloria"),credo=oracaoPorId("credo"),salve=oracaoPorId("salve-rainha");
  passos.push({texto:sinal,voz:sinal,legenda:ui.abertura,conta:null,misterio:null});
  credo.frases[linguaOracao].forEach(function(f){
    passos.push({texto:f,voz:f,legenda:ui.abertura+" · "+credo.nome[linguaOracao],conta:null,misterio:null});});
  passos.push({texto:textoInteiro(pai,linguaOracao),voz:pai.frases[linguaOracao].join(" "),
    legenda:ui.abertura+" · "+pai.nome[linguaOracao],conta:null,misterio:null});
  for(i=0;i<3;i++)passos.push({texto:textoInteiro(ave,linguaOracao),voz:ave.frases[linguaOracao].join(" "),
    legenda:ui.abertura+" · "+ave.nome[linguaOracao],conta:null,misterio:null});
  passos.push({texto:textoInteiro(gloria,linguaOracao),voz:gloria.frases[linguaOracao].join(" "),
    legenda:ui.abertura+" · "+gloria.nome[linguaOracao],conta:null,misterio:null});
  for(m=0;m<5;m++){
    var tipo=mis.dados.tipo[linguaOracao],nome=mis.dados.nomes[linguaOracao][m];
    var legenda=(linguaOracao==="la")
      ? ORDINAIS.la[m]+" mysterium "+tipo+": "+nome
      : ui.misterio(ORDINAIS[linguaOracao][m],tipo,nome);
    var vozAnuncio=(linguaOracao==="la")
      ? "Mysterium "+tipo+": "+nome+"."
      : I18N[linguaOracao].misterioVoz(tipo,nome);
    passos.push({texto:legenda+".",voz:vozAnuncio,legenda:legenda,
      conta:{misterio:m,pos:-1},misterio:m});
    passos.push({texto:textoInteiro(pai,linguaOracao),voz:pai.frases[linguaOracao].join(" "),
      legenda:legenda+" · "+pai.nome[linguaOracao],conta:{misterio:m,pos:0},misterio:m});
    for(i=1;i<=10;i++)passos.push({texto:textoInteiro(ave,linguaOracao),voz:ave.frases[linguaOracao].join(" "),
      legenda:legenda+" · "+ave.nome[linguaOracao],conta:{misterio:m,pos:i},misterio:m});
    passos.push({texto:textoInteiro(gloria,linguaOracao),voz:gloria.frases[linguaOracao].join(" "),
      legenda:legenda+" · "+gloria.nome[linguaOracao],conta:{misterio:m,pos:11},misterio:m});
  }
  salve.frases[linguaOracao].forEach(function(f){
    passos.push({texto:f,voz:f,legenda:ui.fecho+" · "+salve.nome[linguaOracao],conta:null,misterio:null});});
  passos.push({texto:sinal,voz:sinal,legenda:ui.fecho,conta:null,misterio:null});
  return passos;
}
function duracaoPasso(texto,ritmo){
  var base=1600+texto.replace(/\n/g," ").length*45;
  var fator=ritmo==="calmo"?1.3:(ritmo==="rapido"?0.75:1);
  return Math.round(base*fator);
}
function acaoPorId(id){for(var i=0;i<ACOES.length;i++)if(ACOES[i].id===id)return ACOES[i];return null;}
function minusculaInicial(s){return s.charAt(0).toLowerCase()+s.slice(1);}
/* «Prometo, por [intenção], [boa ação].» nas 5 línguas */
function promessaTexto(intencaoId,nome,texto,acaoId,lingua){
  var por=(POR_INTENCAO[intencaoId]||{})[lingua]||"";
  por=por.replace("{nome}",(nome||"").trim()||"—").replace("{texto}",(texto||"").trim()||"—");
  var acao=acaoPorId(acaoId);if(!acao)return "";
  var titulo=minusculaInicial(acao.titulo[lingua]);
  if(lingua==="en")return "I promise, "+por+", to "+titulo+".";
  if(lingua==="it")return "Prometto, "+por+", di "+titulo+".";
  if(lingua==="fr")return "Je promets, "+por+", de "+titulo+".";
  if(lingua==="es")return "Prometo, "+por+", "+titulo+".";
  return "Prometo, "+por+", "+titulo+".";
}
function novaPromessa(intencaoId,nome,texto,acaoId,hojeISO){
  return {id:hojeISO+"-"+acaoId+"-"+Math.random().toString(36).slice(2,8),
    intencaoId:intencaoId,nome:(nome||"").trim(),texto:(texto||"").trim(),
    acaoId:acaoId,data:hojeISO,estado:"pendente",dataCumprida:null,renovacoes:0};
}
function mesmaPromessa(a,b){
  return a.intencaoId===b.intencaoId&&a.nome===b.nome&&a.texto===b.texto&&a.acaoId===b.acaoId;
}
function diasEntre(isoA,isoB){
  var a=Date.parse(isoA+"T12:00:00"),b=Date.parse(isoB+"T12:00:00");
  if(isNaN(a)||isNaN(b))return 0;
  return Math.round((b-a)/86400000);
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={I18N:I18N,INTENCOES:INTENCOES,ORACOES:ORACOES,MISTERIOS:MISTERIOS,
    frasesDe:frasesDe,misteriosDoDia:misteriosDoDia,construirSequencia:construirSequencia,
    duracaoPasso:duracaoPasso,oracaoPorId:oracaoPorId,intencaoPorId:intencaoPorId,
    POR_INTENCAO:POR_INTENCAO,GRUPOS_ACOES:GRUPOS_ACOES,ACOES:ACOES,UI_ACOES:UI_ACOES,
    acaoPorId:acaoPorId,promessaTexto:promessaTexto,novaPromessa:novaPromessa,
    mesmaPromessa:mesmaPromessa,diasEntre:diasEntre};
}

/* ---------- Interface no navegador ---------- */
if(typeof document!=="undefined"){
document.addEventListener("DOMContentLoaded",function(){
  var lingua=document.documentElement.lang.slice(0,2).toLowerCase();
  if(!I18N[lingua])lingua="pt";
  var ui=I18N[lingua];
  var $=function(id){return document.getElementById(id);};
  var caixaIntencoes=$("rezar-intencoes"),caixaOracoes=$("rezar-oracoes");
  if(!caixaIntencoes||!caixaOracoes)return;

  function radio(nome,valor,rotulo,marcado){
    var l=document.createElement("label");
    var i=document.createElement("input");
    i.type="radio";i.name=nome;i.value=valor;i.checked=!!marcado;
    l.appendChild(i);l.appendChild(document.createTextNode(rotulo));
    return l;
  }
  INTENCOES.forEach(function(it,idx){
    caixaIntencoes.appendChild(radio("intencao",it.id,it.rotulo[lingua],idx===0));
  });
  ORACOES.forEach(function(or,idx){
    caixaOracoes.appendChild(radio("oracao",or.id,or.nome[lingua],idx===0));
  });
  var notaTerco=$("rezar-terco-hoje");
  if(notaTerco){
    var mis=misteriosDoDia(new Date());
    notaTerco.textContent=ui.tercoHoje(mis.dados.tipoPlural[lingua]);
  }
  /* campos condicionais */
  function atualizarCampos(){
    var sel=document.querySelector('input[name=intencao]:checked');
    var it=sel?intencaoPorId(sel.value):null;
    $("rezar-campo-nome").style.display=(it&&it.campo==="nome")?"":"none";
    $("rezar-campo-texto").style.display=(it&&it.campo==="texto")?"":"none";
  }
  caixaIntencoes.addEventListener("change",atualizarCampos);atualizarCampos();

  /* contador local */
  function lerContador(){try{return parseInt(localStorage.getItem("pio-rezar-total")||"0",10)||0;}catch(e){return 0;}}
  function mostrarContador(){
    var n=lerContador(),el=$("rezar-contador");
    if(el)el.textContent=n>0?ui.contador(n):"";
  }
  mostrarContador();

  /* voz */
  var vozLigada=false,vozDisponivel=("speechSynthesis" in window);
  var chkVoz=$("rezar-voz");
  if(chkVoz&&!vozDisponivel){chkVoz.disabled=true;}
  var LANG_VOZ={pt:"pt-BR",es:"es-ES",en:"en-US",it:"it-IT",fr:"fr-FR",la:"la"};
  /* boas ações prometidas */
  var uiA=UI_ACOES[lingua],caixaAcoes=$("rezar-acoes");
  var promessaDestaSessao=null;
  function hojeISO(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
  function dataBonita(iso){
    var d=new Date(iso+"T12:00:00");
    if(isNaN(d))return iso;
    try{return d.toLocaleDateString(LANG_VOZ[lingua]||lingua,{day:"numeric",month:"long",year:"numeric"});}
    catch(e){return iso;}
  }
  function lerPromessas(){
    try{var p=JSON.parse(localStorage.getItem("pio-promessas")||"[]");return Array.isArray(p)?p:[];}
    catch(e){return [];}
  }
  function guardarPromessas(p){try{localStorage.setItem("pio-promessas",JSON.stringify(p));}catch(e){}}
  function intencaoEscolhida(){
    var sel=document.querySelector('input[name=intencao]:checked');
    return {
      id:sel?sel.value:"purgatorio",
      nome:($("rezar-nome")?$("rezar-nome").value:"")||"",
      texto:($("rezar-texto")?$("rezar-texto").value:"")||""
    };
  }
  function acaoEscolhida(){
    var sel=document.querySelector('input[name=acao]:checked');
    return sel&&sel.value?sel.value:null;
  }
  function mostrarCartao(promessa,jaExistia){
    var cartao=$("rezar-promessa-cartao");if(!cartao)return;
    $("rezar-promessa-titulo").textContent=uiA.cartaoTitulo;
    $("rezar-promessa-texto").textContent="«"+promessaTexto(promessa.intencaoId,promessa.nome,promessa.texto,promessa.acaoId,lingua)+"»";
    $("rezar-promessa-data").textContent=uiA.prometidaEm(dataBonita(promessa.data))+" "+(jaExistia?uiA.jaGuardada:uiA.guardada);
    cartao.style.display="";
    cartao.scrollIntoView({behavior:"smooth",block:"nearest"});
  }
  function desenharPromessas(){
    var lista=$("rezar-promessas-lista");if(!lista)return;
    var promessas=lerPromessas(),hoje=hojeISO();
    lista.innerHTML="";
    var vazia=$("rezar-promessas-vazia");
    if(vazia){vazia.textContent=uiA.vazia;vazia.style.display=promessas.length?"none":"";}
    var cumpridas=0;
    promessas.slice().reverse().forEach(function(p){
      if(p.estado==="cumprida")cumpridas++;
      var li=document.createElement("li");
      li.className="rezar-promessa-item"+(p.estado==="cumprida"?" cumprida":"");
      var txt=document.createElement("p");
      txt.className="rezar-promessa-frase";
      txt.textContent="«"+promessaTexto(p.intencaoId,p.nome,p.texto,p.acaoId,lingua)+"»";
      li.appendChild(txt);
      var meta=document.createElement("p");meta.className="meta";
      meta.textContent=(p.estado==="cumprida"&&p.dataCumprida)
        ? uiA.cumpridaEm(dataBonita(p.dataCumprida))
        : uiA.prometidaEm(dataBonita(p.data))+(diasEntre(p.data,hoje)>=7?" "+uiA.aindaATempo:"");
      li.appendChild(meta);
      var botoes=document.createElement("div");botoes.className="rezar-promessa-botoes";
      if(p.estado!=="cumprida"){
        var bCumprida=document.createElement("button");
        bCumprida.type="button";bCumprida.className="rezar-btn rezar-btn-cumprida";
        bCumprida.textContent=uiA.cumpridaBtn;
        bCumprida.addEventListener("click",function(){
          var todas=lerPromessas();
          todas.forEach(function(q){if(q.id===p.id){q.estado="cumprida";q.dataCumprida=hojeISO();}});
          guardarPromessas(todas);desenharPromessas();
          if(window.PioTesouro)PioTesouro.atualizar("acao");
          var ob=$("rezar-promessas-obrigado");if(ob)ob.textContent=uiA.obrigado;
        });
        botoes.appendChild(bCumprida);
        var bRenovar=document.createElement("button");
        bRenovar.type="button";bRenovar.className="rezar-btn";
        bRenovar.textContent=uiA.renovarBtn;
        bRenovar.addEventListener("click",function(){
          var todas=lerPromessas();
          todas.forEach(function(q){if(q.id===p.id){q.data=hojeISO();q.renovacoes=(q.renovacoes||0)+1;}});
          guardarPromessas(todas);desenharPromessas();
          var ob=$("rezar-promessas-obrigado");if(ob)ob.textContent=uiA.aindaATempo;
        });
        botoes.appendChild(bRenovar);
      }
      var bApagar=document.createElement("button");
      bApagar.type="button";bApagar.className="rezar-btn rezar-btn-apagar";
      bApagar.textContent=uiA.apagarBtn;
      bApagar.addEventListener("click",function(){
        guardarPromessas(lerPromessas().filter(function(q){return q.id!==p.id;}));
        desenharPromessas();
      });
      botoes.appendChild(bApagar);
      li.appendChild(botoes);
      lista.appendChild(li);
    });
    var contador=$("rezar-promessas-contador");
    if(contador)contador.textContent=cumpridas>0?uiA.contador(cumpridas):"";
  }
  function registarPromessa(mostrar){
    var acaoId=acaoEscolhida();if(!acaoId)return null;
    var it=intencaoEscolhida();
    var candidata=novaPromessa(it.id,it.nome,it.texto,acaoId,hojeISO());
    var promessas=lerPromessas(),existente=null;
    promessas.forEach(function(p){
      if(p.estado==="pendente"&&mesmaPromessa(p,candidata))existente=p;
    });
    if(existente){
      promessaDestaSessao=existente;
      if(mostrar)mostrarCartao(existente,true);
      return existente;
    }
    promessas.push(candidata);guardarPromessas(promessas);
    promessaDestaSessao=candidata;
    desenharPromessas();
    if(mostrar)mostrarCartao(candidata,false);
    return candidata;
  }
  if(caixaAcoes){
    var rotuloNenhuma=document.createElement("label");
    rotuloNenhuma.className="rezar-acao-nenhuma";
    var radioNenhuma=document.createElement("input");
    radioNenhuma.type="radio";radioNenhuma.name="acao";radioNenhuma.value="";radioNenhuma.checked=true;
    rotuloNenhuma.appendChild(radioNenhuma);
    rotuloNenhuma.appendChild(document.createTextNode(uiA.nenhuma));
    caixaAcoes.appendChild(rotuloNenhuma);
    GRUPOS_ACOES.forEach(function(grupo){
      var h=document.createElement("h4");h.className="rezar-acoes-grupo";
      h.textContent=grupo.nome[lingua];caixaAcoes.appendChild(h);
      var grelha=document.createElement("div");grelha.className="rezar-acoes-grelha";
      ACOES.filter(function(a){return a.grupo===grupo.id;}).forEach(function(a){
        var l=document.createElement("label");l.className="rezar-acao";
        var i=document.createElement("input");
        i.type="radio";i.name="acao";i.value=a.id;
        var corpo=document.createElement("span");
        var titulo=document.createElement("strong");titulo.textContent=a.titulo[lingua];
        var porque=document.createElement("span");porque.className="rezar-acao-porque";
        porque.textContent=a.porque[lingua];
        corpo.appendChild(titulo);corpo.appendChild(porque);
        l.appendChild(i);l.appendChild(corpo);
        grelha.appendChild(l);
      });
      caixaAcoes.appendChild(grelha);
    });
    var btnPrometer=$("rezar-btn-prometer");
    if(btnPrometer)btnPrometer.addEventListener("click",function(){
      if(!acaoEscolhida()){
        var nota=$("rezar-prometer-nota");
        if(nota)nota.textContent=uiA.escolhePrimeiro;
        caixaAcoes.scrollIntoView({behavior:"smooth",block:"nearest"});
        return;
      }
      registarPromessa(true);
    });
    desenharPromessas();
  }
  function falar(texto,linguaOracao,aoTerminar){
    if(!vozLigada||!vozDisponivel){aoTerminar&&aoTerminar(false);return;}
    try{
      speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(texto.replace(/\n/g," "));
      u.lang=LANG_VOZ[linguaOracao]||linguaOracao;u.rate=0.92;
      var vozes=speechSynthesis.getVoices(),pref=u.lang.slice(0,2),escolhida=null;
      for(var i=0;i<vozes.length;i++){
        if(vozes[i].lang&&vozes[i].lang.toLowerCase().indexOf(pref)===0){escolhida=vozes[i];break;}
      }
      if(escolhida)u.voice=escolhida;
      var feito=false;
      u.onend=u.onerror=function(){if(!feito){feito=true;aoTerminar&&aoTerminar(true);}};
      speechSynthesis.speak(u);
    }catch(e){aoTerminar&&aoTerminar(false);}
  }
  function calarVoz(){if(vozDisponivel)try{speechSynthesis.cancel();}catch(e){}}

  /* palco */
  var passos=[],indice=0,temporizador=null,pausado=false,concluido=false,linguaOracaoAtual=lingua,ritmoAtual="normal";
  var palco=$("rezar-palco"),fim=$("rezar-fim");
  function limparTemporizador(){if(temporizador){clearTimeout(temporizador);temporizador=null;}}
  function desenharContas(passo){
    var caixa=$("rezar-contas"),misterios=$("rezar-misterios");
    caixa.innerHTML="";misterios.innerHTML="";
    if(!passo||!passo.conta)return;
    for(var m=0;m<5;m++){
      var d=document.createElement("span");
      if(m<=passo.conta.misterio)d.className="aceso";
      misterios.appendChild(d);
    }
    for(var pos=0;pos<=10;pos++){
      var c=document.createElement("span");
      c.className="rezar-conta"+(pos===0?" grande":"");
      if(pos<=passo.conta.pos)c.className+=" acesa";
      if(pos===passo.conta.pos)c.className+=" atual";
      caixa.appendChild(c);
    }
  }
  function mostrarPasso(){
    var passo=passos[indice];if(!passo)return;
    $("rezar-legenda").textContent=passo.legenda||"";
    var el=$("rezar-frase");el.innerHTML="";
    passo.texto.split("\n").forEach(function(parte,i){
      if(i>0)el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(parte));
    });
    $("rezar-anterior-frase").textContent=indice>0?passos[indice-1].texto.replace(/\n/g," "):"";
    $("rezar-seguinte-frase").textContent=indice<passos.length-1?passos[indice+1].texto.replace(/\n/g," "):"";
    $("rezar-barra").style.width=Math.round((indice+1)/passos.length*100)+"%";
    desenharContas(passo);
    $("rezar-btn-anterior").disabled=indice===0;
  }
  function agendarAvanco(){
    limparTemporizador();
    if(pausado)return;
    var passo=passos[indice],dur=duracaoPasso(passo.texto,ritmoAtual),meuIndice=indice;
    var avancou=false;
    function avancar(){
      if(avancou||pausado||indice!==meuIndice)return;avancou=true;limparTemporizador();
      if(indice<passos.length-1){indice++;mostrarPasso();agendarAvanco();}
      else concluir();
    }
    if(vozLigada&&vozDisponivel){
      falar(passo.voz,linguaOracaoAtual,function(){temporizador=setTimeout(avancar,450);});
      temporizador=setTimeout(avancar,dur*2.2+4000); /* rede de segurança se a voz falhar */
    }else{
      temporizador=setTimeout(avancar,dur);
    }
  }
  function concluir(){
    if(concluido)return;concluido=true;
    limparTemporizador();calarVoz();
    palco.style.display="none";fim.style.display="";
    try{
      localStorage.setItem("pio-rezar-total",String(lerContador()+1));
      localStorage.setItem("pio-rezar-ultimo",new Date().toISOString().slice(0,10));
    }catch(e){}
    mostrarContador();
    if(window.PioTesouro)PioTesouro.atualizar("oracao");
    var fimPromessa=$("rezar-fim-promessa");
    if(fimPromessa){
      var acaoFim=promessaDestaSessao?acaoPorId(promessaDestaSessao.acaoId):null;
      fimPromessa.textContent=acaoFim?uiA.fimPromessa(minusculaInicial(acaoFim.titulo[lingua])):"";
    }
    $("rezar-btn-outra").focus();
  }
  function comecar(){
    var selInt=document.querySelector('input[name=intencao]:checked');
    var selOr=document.querySelector('input[name=oracao]:checked');
    if(!selInt||!selOr)return;
    var it=intencaoPorId(selInt.value);
    var oferecimento=it.oferecimento[lingua];
    if(it.campo==="nome"){
      var nome=($("rezar-nome").value||"").trim();
      oferecimento=oferecimento.replace("{nome}",nome||"—");
    }
    if(it.campo==="texto"){
      var texto=($("rezar-texto").value||"").trim();
      oferecimento=oferecimento.replace("{texto}",texto||"—");
    }
    linguaOracaoAtual=($("rezar-lingua-oracao").value==="la")?"la":lingua;
    ritmoAtual=$("rezar-ritmo").value;
    vozLigada=!!(chkVoz&&chkVoz.checked&&vozDisponivel);
    registarPromessa(false);
    passos=construirSequencia(selOr.value,lingua,linguaOracaoAtual,new Date());
    indice=0;pausado=false;concluido=false;
    $("rezar-oferecimento").textContent=oferecimento;
    $("rezar-btn-pausa").textContent=ui.pausa;
    fim.style.display="none";palco.style.display="";
    mostrarPasso();agendarAvanco();
    palco.scrollIntoView({behavior:"smooth",block:"start"});
    $("rezar-btn-pausa").focus();
  }
  $("rezar-btn-rezar").addEventListener("click",comecar);
  $("rezar-btn-pausa").addEventListener("click",function(){
    pausado=!pausado;
    this.textContent=pausado?ui.continuar:ui.pausa;
    if(pausado){limparTemporizador();calarVoz();}
    else agendarAvanco();
  });
  $("rezar-btn-seguinte").addEventListener("click",function(){
    limparTemporizador();calarVoz();
    if(indice<passos.length-1){indice++;mostrarPasso();agendarAvanco();}
    else concluir();
  });
  $("rezar-btn-anterior").addEventListener("click",function(){
    limparTemporizador();calarVoz();
    if(indice>0){indice--;mostrarPasso();agendarAvanco();}
  });
  $("rezar-btn-recomecar").addEventListener("click",function(){
    limparTemporizador();calarVoz();indice=0;pausado=false;
    $("rezar-btn-pausa").textContent=ui.pausa;mostrarPasso();agendarAvanco();
  });
  $("rezar-btn-terminar").addEventListener("click",function(){
    limparTemporizador();calarVoz();palco.style.display="none";
    document.querySelector(".rezar-grupo").scrollIntoView({behavior:"smooth"});
  });
  $("rezar-btn-outra").addEventListener("click",function(){
    fim.style.display="none";
    document.querySelector(".rezar-grupo").scrollIntoView({behavior:"smooth"});
    $("rezar-btn-rezar").focus();
  });
  if(chkVoz)chkVoz.addEventListener("change",function(){
    vozLigada=!!(chkVoz.checked&&vozDisponivel);
    if(!vozLigada)calarVoz();
    else if(palco.style.display!=="none"&&!pausado)agendarAvanco();
  });
});
}
