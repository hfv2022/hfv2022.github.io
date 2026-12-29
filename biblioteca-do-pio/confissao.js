/* Biblioteca do Pio — «Preparar a confissão» (2026-12-29)
   Autor: Pio (Muse) · Projeto: Biblioteca do Pio
   PRIVACIDADE: tudo corre no navegador do visitante. As respostas do exame
   NUNCA são enviadas para fora: sem servidor, sem conta, sem cookies novos.
   Por omissão vivem só na memória da página e morrem ao fechar; só ficam
   neste aparelho (localStorage) se o visitante marcar «guardar».
   Base doutrinal: «Guia de confissão dos pecados modernos» (106 unidades).
   Perfil opcional (idade/sexo/estado de vida) adapta as perguntas; criança
   vê só o banco infantil — salvaguarda absoluta de menores. */
"use strict";

var LANGS = ["pt","es","en","it","fr"];
function linguaPagina(){
  if(typeof document === "undefined") return "pt";
  var l = (document.documentElement.lang || "pt").slice(0,2).toLowerCase();
  return LANGS.indexOf(l) >= 0 ? l : "pt";
}
var L = linguaPagina();
var LI = LANGS.indexOf(L);

/* ---------- Interface dinâmica ---------- */
var I18N = {
pt:{sim:"Sim",nao:"Não",na:"Não se aplica",quantas:"quantas vezes, aprox.?",
 progresso:function(r,t,m){return "Respondidas "+r+" de "+t+" perguntas · marcadas "+m+". Sem pressa: verdade e misericórdia.";},
 frase:function(i,t){return "Frase "+i+" de "+t;},
 resumoTitulo:"O meu resumo — só para mim",
 resumoTempo:function(t){return "Tempo desde a última confissão: "+t+" (diz isto ao padre).";},
 resumoProposito:function(p){return "Propósito de emenda: "+p;},
 resumoNenhuma:"Não marcaste nenhuma pergunta. Se é verdade, dá graças a Deus; se fugiste de alguma, volta atrás com calma — o padre está lá para perdoar, não para condenar.",
 resumoNota:"Leva isto na memória (ou imprime só para ti) e confessa com simplicidade: espécie, número aproximado e circunstância que agrava. Depois da confissão, apaga tudo aqui.",
 guardado:"Resumo guardado só neste aparelho. Podes apagá-lo quando quiseres com «Apagar tudo».",
 restaurado:"Encontrámos um exame guardado neste aparelho e repusemo-lo. Se não é teu ou já te confessaste, carrega em «Apagar tudo».",
 apagado:"Tudo apagado: respostas, resumo e memória desta página. Que Deus te guarde.",
 confirmarApagar:"Apagar mesmo tudo — respostas e resumo guardado neste aparelho?",
 propositoLivre:"Outro propósito, nas minhas palavras"},
es:{sim:"Sí",nao:"No",na:"No se aplica",quantas:"¿cuántas veces, aprox.?",
 progresso:function(r,t,m){return "Respondidas "+r+" de "+t+" preguntas · marcadas "+m+". Sin prisa: verdad y misericordia.";},
 frase:function(i,t){return "Frase "+i+" de "+t;},
 resumoTitulo:"Mi resumen — solo para mí",
 resumoTempo:function(t){return "Tiempo desde la última confesión: "+t+" (dilo al sacerdote).";},
 resumoProposito:function(p){return "Propósito de enmienda: "+p;},
 resumoNenhuma:"No marcaste ninguna pregunta. Si es verdad, da gracias a Dios; si huiste de alguna, vuelve atrás con calma: el sacerdote está para perdonar, no para condenar.",
 resumoNota:"Lleva esto en la memoria (o imprímelo solo para ti) y confiesa con sencillez: especie, número aproximado y circunstancia que agrava. Después de confesarte, borra todo aquí.",
 guardado:"Resumen guardado solo en este aparato. Puedes borrarlo cuando quieras con «Borrar todo».",
 restaurado:"Encontramos un examen guardado en este aparato y lo repusimos. Si no es tuyo o ya te confesaste, pulsa «Borrar todo».",
 apagado:"Todo borrado: respuestas, resumen y memoria de esta página. Que Dios te guarde.",
 confirmarApagar:"¿Borrar de verdad todo: respuestas y resumen guardado en este aparato?",
 propositoLivre:"Otro propósito, con mis palabras"},
en:{sim:"Yes",nao:"No",na:"Does not apply",quantas:"how many times, approx.?",
 progresso:function(r,t,m){return "Answered "+r+" of "+t+" questions · marked "+m+". No hurry: truth and mercy.";},
 frase:function(i,t){return "Phrase "+i+" of "+t;},
 resumoTitulo:"My summary — for me alone",
 resumoTempo:function(t){return "Time since my last confession: "+t+" (tell the priest this).";},
 resumoProposito:function(p){return "Purpose of amendment: "+p;},
 resumoNenhuma:"You marked no question. If that is true, thank God; if you avoided one, go back calmly — the priest is there to forgive, not to condemn.",
 resumoNota:"Carry this in your memory (or print it for yourself alone) and confess simply: kind, approximate number, and any circumstance that makes it graver. After confession, erase everything here.",
 guardado:"Summary saved only on this device. You can erase it any time with “Erase everything”.",
 restaurado:"We found an examination saved on this device and restored it. If it is not yours, or you have already confessed, press “Erase everything”.",
 apagado:"Everything erased: answers, summary and this page's memory. May God keep you.",
 confirmarApagar:"Really erase everything — answers and the summary saved on this device?",
 propositoLivre:"Another purpose, in my own words"},
it:{sim:"Sì",nao:"No",na:"Non si applica",quantas:"quante volte, circa?",
 progresso:function(r,t,m){return "Risposte "+r+" di "+t+" domande · segnate "+m+". Senza fretta: verità e misericordia.";},
 frase:function(i,t){return "Frase "+i+" di "+t;},
 resumoTitulo:"Il mio riassunto — solo per me",
 resumoTempo:function(t){return "Tempo dall'ultima confessione: "+t+" (dillo al sacerdote).";},
 resumoProposito:function(p){return "Proposito di emendamento: "+p;},
 resumoNenhuma:"Non hai segnato nessuna domanda. Se è vero, ringrazia Dio; se ne hai evitata qualcuna, torna indietro con calma: il sacerdote è lì per perdonare, non per condannare.",
 resumoNota:"Porta questo nella memoria (o stampalo solo per te) e confessa con semplicità: specie, numero approssimativo e circostanza che aggrava. Dopo la confessione, cancella tutto qui.",
 guardado:"Riassunto salvato solo su questo apparecchio. Puoi cancellarlo quando vuoi con «Cancella tutto».",
 restaurado:"Abbiamo trovato un esame salvato su questo apparecchio e lo abbiamo ripristinato. Se non è tuo o ti sei già confessato, premi «Cancella tutto».",
 apagado:"Tutto cancellato: risposte, riassunto e memoria di questa pagina. Dio ti custodisca.",
 confirmarApagar:"Cancellare davvero tutto: risposte e riassunto salvato su questo apparecchio?",
 propositoLivre:"Un altro proposito, con le mie parole"},
fr:{sim:"Oui",nao:"Non",na:"Ne s'applique pas",quantas:"combien de fois, environ ?",
 progresso:function(r,t,m){return "Répondu à "+r+" questions sur "+t+" · marquées "+m+". Sans hâte : vérité et miséricorde.";},
 frase:function(i,t){return "Phrase "+i+" sur "+t;},
 resumoTitulo:"Mon résumé — pour moi seul",
 resumoTempo:function(t){return "Temps depuis la dernière confession : "+t+" (dis-le au prêtre).";},
 resumoProposito:function(p){return "Propos de amendement : "+p;},
 resumoNenhuma:"Tu n'as marqué aucune question. Si c'est vrai, rends grâce à Dieu ; si tu en as évité une, reviens en arrière calmement — le prêtre est là pour pardonner, non pour condamner.",
 resumoNota:"Garde cela en mémoire (ou imprime-le pour toi seul) et confesse avec simplicité : espèce, nombre approximatif et circonstance aggravante. Après la confession, efface tout ici.",
 guardado:"Résumé enregistré seulement sur cet appareil. Tu peux l'effacer quand tu veux avec « Tout effacer ».",
 restaurado:"Nous avons trouvé un examen enregistré sur cet appareil et nous l'avons restauré. S'il n'est pas à toi ou si tu t'es déjà confessé, appuie sur « Tout effacer ».",
 apagado:"Tout est effacé : réponses, résumé et mémoire de cette page. Que Dieu te garde.",
 confirmarApagar:"Effacer vraiment tout — réponses et résumé enregistré sur cet appareil ?",
 propositoLivre:"Un autre propos, avec mes mots"}
};
var T = I18N[L];

/* ---------- Exame: grupos e perguntas [pt, es, en, it, fr] ----------
   Adaptadas do «Guia de confissão dos pecados modernos», unidades 21–100.
   «Sim» = fiz/omiti isto. Doutrina sem amenizar, linguagem simples. */
var GRUPOS = [
{t:["1.º mandamento — Deus em primeiro lugar","1.º mandamiento — Dios en primer lugar","1st commandment — God first","1º comandamento — Dio al primo posto","1er commandement — Dieu en premier"],q:[
["Vivi como se Deus não contasse, deixando-O para segundo plano?","¿Viví como si Dios no contara, dejándolo en segundo plano?","Did I live as if God did not matter, putting Him in second place?","Ho vissuto come se Dio non contasse, mettendolo in secondo piano?","Ai-je vécu comme si Dieu ne comptait pas, Le laissant au second plan ?"],
["Recorri a horóscopo, tarot, búzios, «energias» ou médiuns?","¿Recurrí a horóscopo, tarot, «energías» o médiums?","Did I turn to horoscopes, tarot, “energies” or mediums?","Sono ricorso a oroscopo, tarocchi, «energie» o medium?","Ai-je recouru à l'horoscope, au tarot, aux « énergies » ou à des médiums ?"],
["Neguei a fé ou envergonhei-me de Cristo diante dos outros?","¿Negué la fe o me avergoncé de Cristo ante los demás?","Did I deny the faith or feel ashamed of Christ before others?","Ho negato la fede o mi sono vergognato di Cristo davanti agli altri?","Ai-je nié la foi ou eu honte du Christ devant les autres ?"],
["Desesperei da misericórdia de Deus, ou presumi dela para continuar no pecado?","¿Desesperé de la misericordia de Dios, o presumí de ella para seguir en el pecado?","Did I despair of God's mercy, or presume on it to keep sinning?","Ho disperato della misericordia di Dio, o ne ho abusato per continuare nel peccato?","Ai-je désespéré de la miséricorde de Dieu, ou présumé d'elle pour continuer à pécher ?"],
["Deixei de rezar, vivendo sem falar com Deus?","¿Dejé de rezar, viviendo sin hablar con Dios?","Did I stop praying, living without speaking to God?","Ho smesso di pregare, vivendo senza parlare con Dio?","Ai-je cessé de prier, vivant sans parler à Dieu ?"],
["Fiz do telemóvel, do jogo, do dinheiro ou do sucesso um deus?","¿Hice del móvil, el juego, el dinero o el éxito un dios?","Did I make my phone, gaming, money or success into a god?","Ho fatto del telefono, del gioco, del denaro o del successo un dio?","Ai-je fait du téléphone, du jeu, de l'argent ou du succès un dieu ?"],
["Tratei coisas sagradas com desprezo ou sacrilégio?","¿Traté las cosas sagradas con desprecio o sacrilegio?","Did I treat sacred things with contempt or sacrilege?","Ho trattato le cose sacre con disprezzo o sacrilegio?","Ai-je traité les choses sacrées avec mépris ou sacrilège ?"]]},
{t:["2.º mandamento — o nome de Deus","2.º mandamiento — el nombre de Dios","2nd commandment — God's name","2º comandamento — il nome di Dio","2e commandement — le nom de Dieu"],q:[
["Blasfemei ou usei o nome de Deus e dos santos com desprezo?","¿Blasfemé o usé el nombre de Dios y de los santos con desprecio?","Did I blaspheme or use God's and the saints' names with contempt?","Ho bestemmiato o usato il nome di Dio e dei santi con disprezzo?","Ai-je blasphémé ou utilisé le nom de Dieu et des saints avec mépris ?"],
["Jurei falso, ou jurei por tudo e por nada?","¿Juré en falso, o juré por todo y por nada?","Did I swear falsely, or swear by everything and nothing?","Ho giurato il falso, o giurato per tutto e per niente?","Ai-je juré faussement, ou juré pour tout et pour rien ?"],
["Fiz promessas a Deus e não as cumpri?","¿Hice promesas a Dios y no las cumplí?","Did I make promises to God and not keep them?","Ho fatto promesse a Dio e non le ho mantenute?","Ai-je fait des promesses à Dieu sans les tenir ?"],
["Falei de Deus, da Igreja ou dos padres com escárnio habitual?","¿Hablé de Dios, de la Iglesia o de los sacerdotes con escarnio habitual?","Did I habitually speak of God, the Church or priests with scorn?","Ho parlato di Dio, della Chiesa o dei sacerdoti con scherno abituale?","Ai-je parlé de Dieu, de l'Église ou des prêtres avec un mépris habituel ?"]]},
{t:["3.º mandamento — o domingo","3.º mandamiento — el domingo","3rd commandment — Sunday","3º comandamento — la domenica","3e commandement — le dimanche"],q:[
["Faltei à Missa de domingo ou dia santo sem razão grave?","¿Falté a la Misa del domingo o día santo sin razón grave?","Did I miss Sunday or holy-day Mass without a grave reason?","Ho mancato la Messa della domenica o di festa senza motivo grave?","Ai-je manqué la Messe du dimanche ou d'un jour saint sans raison grave ?"],
["Cheguei atrasado ou saí cedo da Missa por descuido?","¿Llegué tarde o salí pronto de la Misa por descuido?","Did I arrive late or leave Mass early through carelessness?","Sono arrivato tardi o uscito presto dalla Messa per trascuratezza?","Suis-je arrivé en retard ou parti tôt de la Messe par négligence ?"],
["Trabalhei ou fiz trabalhar ao domingo sem necessidade?","¿Trabajé o hice trabajar el domingo sin necesidad?","Did I work, or make others work, on Sunday without necessity?","Ho lavorato o fatto lavorare la domenica senza necessità?","Ai-je travaillé ou fait travailler le dimanche sans nécessité ?"],
["Comunguei em pecado mortal, sem confissão, ou sem o jejum eucarístico?","¿Comulgué en pecado mortal, sin confesión, o sin el ayuno eucarístico?","Did I receive Communion in mortal sin, without confession, or without the Eucharistic fast?","Ho fatto la Comunione in peccato mortale, senza confessione, o senza il digiuno eucaristico?","Ai-je communié en péché mortel, sans confession, ou sans le jeûne eucharistique ?"],
["Fiz do domingo só fim de semana, sem tempo para Deus e a família?","¿Hice del domingo solo fin de semana, sin tiempo para Dios y la familia?","Did I make Sunday just a weekend, with no time for God and family?","Ho fatto della domenica solo un fine settimana, senza tempo per Dio e la famiglia?","Ai-je fait du dimanche un simple week-end, sans temps pour Dieu et la famille ?"]]},
{t:["4.º mandamento — família e deveres de estado","4.º mandamiento — familia y deberes de estado","4th commandment — family and duties of state","4º comandamento — famiglia e doveri di stato","4e commandement — famille et devoirs d'état"],q:[
["Desprezei, insultei ou abandonei os meus pais?","¿Desprecié, insulté o abandoné a mis padres?","Did I despise, insult or abandon my parents?","Ho disprezzato, insultato o abbandonato i miei genitori?","Ai-je méprisé, insulté ou abandonné mes parents ?"],
["Como pai ou mãe, descuidei a educação e a fé dos filhos?","Como padre o madre, ¿descuidé la educación y la fe de los hijos?","As a father or mother, did I neglect my children's upbringing and faith?","Come padre o madre, ho trascurato l'educazione e la fede dei figli?","Comme père ou mère, ai-je négligé l'éducation et la foi des enfants ?"],
["Fui injusto, violento ou ausente com filhos ou cônjuge?","¿Fui injusto, violento o ausente con los hijos o el cónyuge?","Was I unjust, violent or absent with my children or spouse?","Sono stato ingiusto, violento o assente con figli o coniuge?","Ai-je été injuste, violent ou absent envers enfants ou conjoint ?"],
["Como filho, desobedeci ou menti aos pais em matéria séria?","Como hijo, ¿desobedecí o mentí a mis padres en materia seria?","As a son or daughter, did I disobey or lie to my parents in serious matters?","Come figlio, ho disobbedito o mentito ai genitori in materia seria?","Comme fils ou fille, ai-je désobéi ou menti à mes parents en matière sérieuse ?"],
["Descuidei cônjuge, irmãos ou velhos da família que dependem de mim?","¿Descuidé al cónyuge, hermanos o ancianos de la familia que dependen de mí?","Did I neglect spouse, siblings or elderly relatives who depend on me?","Ho trascurato coniuge, fratelli o anziani di famiglia che dipendono da me?","Ai-je négligé conjoint, frères et sœurs ou vieillards de la famille qui dépendent de moi ?"],
["Faltei aos deveres do meu estado: trabalho, estudos, responsabilidades?","¿Falté a los deberes de mi estado: trabajo, estudios, responsabilidades?","Did I fail in the duties of my state: work, studies, responsibilities?","Ho mancato ai doveri del mio stato: lavoro, studi, responsabilità?","Ai-je manqué aux devoirs de mon état : travail, études, responsabilités ?"],
["Usei a família como desculpa para nunca servir ninguém?","¿Usé la familia como excusa para no servir a nadie?","Did I use my family as an excuse never to serve anyone?","Ho usato la famiglia come scusa per non servire nessuno?","Ai-je utilisé la famille comme excuse pour ne servir personne ?"]]},
{t:["5.º mandamento — a vida e o próximo","5.º mandamiento — la vida y el prójimo","5th commandment — life and neighbour","5º comandamento — la vita e il prossimo","5e commandement — la vie et le prochain"],q:[
["Tirei ou ajudei a tirar uma vida (aborto, eutanásia, suicídio assistido)?","¿Quité o ayudé a quitar una vida (aborto, eutanasia, suicidio asistido)?","Did I take or help take a life (abortion, euthanasia, assisted suicide)?","Ho tolto o aiutato a togliere una vita (aborto, eutanasia, suicidio assistito)?","Ai-je ôté ou aidé à ôter une vie (avortement, euthanasie, suicide assisté) ?"],
["Alimentei ódio, desejo de vingança ou desejei a morte de alguém?","¿Alimenté odio, deseo de venganza o deseé la muerte de alguien?","Did I feed hatred or desire for revenge, or wish someone dead?","Ho alimentato odio, desiderio di vendetta o desiderato la morte di qualcuno?","Ai-je nourri la haine, le désir de vengeance, ou souhaité la mort de quelqu'un ?"],
["Feri com palavras: insulto, humilhação, bullying, cancelamento?","¿Herí con palabras: insulto, humillación, acoso, cancelación?","Did I wound with words: insults, humiliation, bullying, cancelling?","Ho ferito con le parole: insulti, umiliazioni, bullismo, cancellazione?","Ai-je blessé par les paroles : insultes, humiliation, harcèlement, annulation ?"],
["Pus vidas em risco (condução, álcool, armas, negligência)?","¿Puse vidas en riesgo (conducción, alcohol, armas, negligencia)?","Did I put lives at risk (driving, alcohol, weapons, negligence)?","Ho messo vite a rischio (guida, alcol, armi, negligenza)?","Ai-je mis des vies en danger (conduite, alcool, armes, négligence) ?"],
["Destruí a minha saúde com droga, álcool em excesso ou descuido grave?","¿Destruí mi salud con droga, alcohol en exceso o descuido grave?","Did I destroy my health with drugs, excess alcohol or grave neglect?","Ho distrutto la mia salute con droga, alcol in eccesso o grave trascuratezza?","Ai-je détruit ma santé par la drogue, l'excès d'alcool ou une grave négligence ?"],
["Fui violento em casa, no namoro ou no trabalho?","¿Fui violento en casa, en el noviazgo o en el trabajo?","Was I violent at home, in dating or at work?","Sono stato violento in casa, nel fidanzamento o al lavoro?","Ai-je été violent à la maison, en couple ou au travail ?"],
["Deixei de socorrer quem eu podia socorrer?","¿Dejé de socorrer a quien podía socorrer?","Did I fail to help someone I could have helped?","Ho mancato di soccorrere chi potevo soccorrere?","Ai-je manqué de secourir quelqu'un que je pouvais secourir ?"],
["Tratei animais ou a criação com crueldade?","¿Traté a los animales o la creación con crueldad?","Did I treat animals or creation with cruelty?","Ho trattato animali o il creato con crudeltà?","Ai-je traité les animaux ou la création avec cruauté ?"]]},
{t:["6.º mandamento — a castidade","6.º mandamiento — la castidad","6th commandment — chastity","6º comandamento — la castità","6e commandement — la chasteté"],q:[
["Cometi adultério ou atos sexuais fora do matrimónio?","¿Cometí adulterio o actos sexuales fuera del matrimonio?","Did I commit adultery or sexual acts outside marriage?","Ho commesso adulterio o atti sessuali fuori del matrimonio?","Ai-je commis l'adultère ou des actes sexuels hors mariage ?"],
["Usei pornografia?","¿Usé pornografía?","Did I use pornography?","Ho usato pornografia?","Ai-je utilisé la pornographie ?"],
["Masturbei-me ou alimentei fantasias e desejos consentidos?","¿Me masturbé o alimenté fantasías y deseos consentidos?","Did I masturbate or feed consented fantasies and desires?","Mi sono masturbato o ho alimentato fantasie e desideri consentiti?","Me suis-je masturbé ou ai-je nourri des fantasmes et désirs consentis ?"],
["No matrimónio, usei contraceção ou tratei o cônjuge como objeto?","En el matrimonio, ¿usé anticoncepción o traté al cónyuge como objeto?","In marriage, did I use contraception or treat my spouse as an object?","Nel matrimonio, ho usato contraccezione o trattato il coniuge come oggetto?","Dans le mariage, ai-je utilisé la contraception ou traité mon conjoint comme un objet ?"],
["Paguei por sexo, prostituição ou encontros só para sexo?","¿Pagué por sexo, prostitución o encuentros solo para sexo?","Did I pay for sex, use prostitution or hook-ups just for sex?","Ho pagato per sesso, prostituzione o incontri solo per sesso?","Ai-je payé pour du sexe, la prostitution ou des rencontres seulement pour le sexe ?"],
["Cometi atos homossexuais, ou desprezei e violentei pessoas homossexuais?","¿Cometí actos homosexuales, o desprecié y violenté a personas homosexuales?","Did I commit homosexual acts, or despise and do violence to homosexual persons?","Ho commesso atti omosessuali, o disprezzato e violentato persone omosessuali?","Ai-je commis des actes homosexuels, ou méprisé et violenté des personnes homosexuelles ?"],
["Abusei, assediei ou expus menores ou pessoas vulneráveis?","¿Abusé, acosé o expuse a menores o personas vulnerables?","Did I abuse, harass or expose minors or vulnerable people?","Ho abusato, molestato o esposto minori o persone vulnerabili?","Ai-je abusé, harcelé ou exposé des mineurs ou des personnes vulnérables ?"],
["Provoquei desejo nos outros (roupa, fotos, publicações) ou guardei ocasiões próximas de pecado?","¿Provoqué deseo en otros (ropa, fotos, publicaciones) o guardé ocasiones próximas de pecado?","Did I provoke desire in others (clothing, photos, posts) or keep near occasions of sin?","Ho provocato desiderio negli altri (vestiti, foto, pubblicazioni) o conservato occasioni prossime di peccato?","Ai-je provoqué le désir chez les autres (vêtements, photos, publications) ou gardé des occasions prochaines de péché ?"],
["No namoro ou noivado, faltei à castidade ou à liberdade do outro?","En el noviazgo, ¿falté a la castidad o a la libertad del otro?","In dating or engagement, did I fail in chastity or respect for the other's freedom?","Nel fidanzamento, ho mancato alla castità o alla libertà dell'altro?","Dans les fréquentations ou les fiançailles, ai-je manqué à la chasteté ou à la liberté de l'autre ?"]]},
{t:["7.º mandamento — bens, trabalho e justiça","7.º mandamiento — bienes, trabajo y justicia","7th commandment — goods, work and justice","7º comandamento — beni, lavoro e giustizia","7e commandement — biens, travail et justice"],q:[
["Roubei ou fiquei com o que não era meu?","¿Robé o me quedé con lo que no era mío?","Did I steal or keep what was not mine?","Ho rubato o tenuto ciò che non era mio?","Ai-je volé ou gardé ce qui n'était pas à moi ?"],
["Fraudei impostos, subsídios, seguros, exames ou currículo?","¿Defraudé impuestos, subsidios, seguros, exámenes o currículum?","Did I cheat on taxes, benefits, insurance, exams or my CV?","Ho frodato tasse, sussidi, assicurazioni, esami o curriculum?","Ai-je fraudé impôts, aides, assurances, examens ou CV ?"],
["Paguei salários injustos ou atrasados, ou explorei quem trabalha para mim?","¿Pagué salarios injustos o atrasados, o exploté a quien trabaja para mí?","Did I pay unjust or late wages, or exploit those who work for me?","Ho pagato salari ingiusti o in ritardo, o sfruttato chi lavora per me?","Ai-je payé des salaires injustes ou en retard, ou exploité ceux qui travaillent pour moi ?"],
["Trabalhei com preguiça, roubei tempo ao patrão ou sabotei o trabalho?","¿Trabajé con pereza, robé tiempo al patrón o saboteé el trabajo?","Did I work lazily, steal time from my employer or sabotage work?","Ho lavorato con pigrizia, rubato tempo al datore o sabotato il lavoro?","Ai-je travaillé avec paresse, volé du temps à mon employeur ou saboté le travail ?"],
["Joguei ou apostei de modo a prejudicar a família?","¿Jugué o aposté de modo que perjudiqué a la familia?","Did I gamble or bet in a way that harmed my family?","Ho giocato o scommesso in modo da danneggiare la famiglia?","Ai-je joué ou parié au point de nuire à la famille ?"],
["Deixei dívidas por pagar podendo pagá-las?","¿Dejé deudas sin pagar pudiendo pagarlas?","Did I leave debts unpaid when I could pay them?","Ho lasciato debiti non pagati potendo pagarli?","Ai-je laissé des dettes impayées alors que je pouvais les payer ?"],
["Usei pirataria, cópias ou conteúdos roubados?","¿Usé piratería, copias o contenidos robados?","Did I use pirated copies or stolen content?","Ho usato pirateria, copie o contenuti rubati?","Ai-je utilisé piratage, copies ou contenus volés ?"],
["Fui avarento: não partilhei o supérfluo diante da pobreza?","¿Fui avaro: no compartí lo superfluo ante la pobreza?","Was I greedy: not sharing my surplus in face of poverty?","Sono stato avaro: non ho condiviso il superfluo davanti alla povertà?","Ai-je été avare : ne pas partager mon superflu devant la pauvreté ?"],
["Aceitei ou ofereci suborno, favores ou «comissões» corruptas?","¿Acepté u ofrecí soborno, favores o «comisiones» corruptas?","Did I accept or offer bribes, favours or corrupt “commissions”?","Ho accettato o offerto tangenti, favori o «commissioni» corrotte?","Ai-je accepté ou offert pots-de-vin, faveurs ou « commissions » corrompues ?"]]},
{t:["8.º mandamento — verdade e língua","8.º mandamiento — verdad y lengua","8th commandment — truth and speech","8º comandamento — verità e lingua","8e commandement — vérité et parole"],q:[
["Menti, em matéria grave ou leve?","¿Mentí, en materia grave o leve?","Did I lie, in grave or light matter?","Ho mentito, in materia grave o lieve?","Ai-je menti, en matière grave ou légère ?"],
["Difamei, caluniei ou espalhei boatos, também na rede?","¿Difamé, calumnié o esparcí rumores, también en la red?","Did I defame, slander or spread rumours, including online?","Ho diffamato, calunniato o sparso voci, anche in rete?","Ai-je diffamé, calomnié ou répandu des rumeurs, aussi en ligne ?"],
["Julguei temerariamente, interpretando tudo pelo pior?","¿Juzgué temerariamente, interpretándolo todo por lo peor?","Did I judge rashly, interpreting everything in the worst way?","Ho giudicato temerariamente, interpretando tutto in peggio?","Ai-je jugé témérairement, interprétant tout au pire ?"],
["Revelei segredos ou violei confidências?","¿Revelé secretos o violé confidencias?","Did I reveal secrets or break confidences?","Ho rivelato segreti o violato confidenze?","Ai-je révélé des secrets ou violé des confidences ?"],
["Vivi em hipocrisia: pareço uma coisa e vivo outra?","¿Viví en hipocresía: parezco una cosa y vivo otra?","Did I live in hypocrisy: seeming one thing and living another?","Ho vissuto nell'ipocrisia: sembro una cosa e ne vivo un'altra?","Ai-je vécu dans l'hypocrisie : paraître une chose et en vivre une autre ?"],
["Calei a verdade por medo ou proveito (silêncio cúmplice)?","¿Callé la verdad por miedo o provecho (silencio cómplice)?","Did I keep silent about the truth from fear or profit (complicit silence)?","Ho taciuto la verità per paura o profitto (silenzio complice)?","Ai-je tu la vérité par peur ou par profit (silence complice) ?"],
["Espalhei notícias falsas ou usei IA e imagens falsas para enganar?","¿Esparcí noticias falsas o usé IA e imágenes falsas para engañar?","Did I spread fake news or use AI and false images to deceive?","Ho sparso notizie false o usato IA e immagini false per ingannare?","Ai-je répandu de fausses nouvelles ou utilisé l'IA et de fausses images pour tromper ?"],
["Falei demais e ouvi mexericos com gosto?","¿Hablé demasiado y escuché chismes con gusto?","Did I talk too much and listen to gossip with pleasure?","Ho parlato troppo e ascoltato pettegolezzi con gusto?","Ai-je trop parlé et écouté les commérages avec plaisir ?"]]},
{t:["9.º e 10.º mandamentos — os desejos","9.º y 10.º mandamientos — los deseos","9th and 10th commandments — desires","9º e 10º comandamento — i desideri","9e et 10e commandements — les désirs"],q:[
["Desejei consentidamente o cônjuge ou o corpo de outra pessoa?","¿Deseé consentidamente al cónyuge o el cuerpo de otra persona?","Did I consentingly desire another's spouse or body?","Ho desiderato con consenso il coniuge o il corpo di un'altra persona?","Ai-je désiré avec consentement le conjoint ou le corps d'une autre personne ?"],
["Invejei bens, sucesso, família ou dons dos outros?","¿Envidié bienes, éxito, familia o dones de otros?","Did I envy others' goods, success, family or gifts?","Ho invidiato beni, successo, famiglia o doni degli altri?","Ai-je envié les biens, le succès, la famille ou les dons des autres ?"],
["Cobicei riquezas sem medida, sempre insatisfeito?","¿Codicié riquezas sin medida, siempre insatisfecho?","Did I covet riches without measure, always dissatisfied?","Ho bramato ricchezze senza misura, sempre insoddisfatto?","Ai-je convoité les richesses sans mesure, toujours insatisfait ?"],
["Não sei dizer «basta»: vivo escravo de querer sempre mais?","¿No sé decir «basta»: vivo esclavo de querer siempre más?","Can I not say “enough”: am I a slave to always wanting more?","Non so dire «basta»: vivo schiavo del volere sempre di più?","Je ne sais pas dire « assez » : suis-je esclave de vouloir toujours plus ?"]]},
{t:["Mandamentos da Igreja, pecados capitais e omissões","Mandamientos de la Iglesia, pecados capitales y omisiones","Precepts of the Church, capital sins and omissions","Precetti della Chiesa, peccati capitali e omissioni","Commandements de l'Église, péchés capitaux et omissions"],q:[
["Faltei ao jejum e à abstinência nos dias mandados?","¿Falté al ayuno y la abstinencia en los días mandados?","Did I fail in fasting and abstinence on the appointed days?","Ho mancato al digiuno e all'astinenza nei giorni comandati?","Ai-je manqué au jeûne et à l'abstinence les jours commandés ?"],
["Passei mais de um ano sem me confessar ou sem comungar na Páscoa?","¿Pasé más de un año sin confesarme o sin comulgar en Pascua?","Did I go more than a year without confession or Easter Communion?","Ho passato più di un anno senza confessarmi o senza Comunione pasquale?","Ai-je passé plus d'un an sans me confesser ou sans communier à Pâques ?"],
["Deixei de ajudar a Igreja nas suas necessidades, podendo?","¿Dejé de ayudar a la Iglesia en sus necesidades, pudiendo?","Did I fail to help the Church in her needs when I could?","Ho mancato di aiutare la Chiesa nelle sue necessità, potendo?","Ai-je manqué d'aider l'Église dans ses besoins alors que je le pouvais ?"],
["Soberba: preciso de ter razão, aparecer e ser louvado?","Soberbia: ¿necesito tener razón, aparecer y ser alabado?","Pride: do I need to be right, to show off and be praised?","Superbia: ho bisogno di avere ragione, apparire ed essere lodato?","Orgueil : ai-je besoin d'avoir raison, de paraître et d'être loué ?"],
["Preguiça espiritual: adio Deus, a confissão e a mudança?","Pereza espiritual: ¿aplazo a Dios, la confesión y el cambio?","Spiritual sloth: do I put off God, confession and change?","Accidia spirituale: rimando Dio, la confessione e il cambiamento?","Paresse spirituelle : est-ce que je remets Dieu, la confession et le changement à plus tard ?"],
["Gula e excesso sem freio: comida, bebida, ecrã, compras?","Gula y exceso sin freno: ¿comida, bebida, pantalla, compras?","Gluttony and excess without restraint: food, drink, screens, shopping?","Gola ed eccesso senza freno: cibo, bevande, schermo, acquisti?","Gourmandise et excès sans frein : nourriture, boisson, écran, achats ?"],
["Ira: explodo, guardo rancor ou vingo-me com frieza?","Ira: ¿exploto, guardo rencor o me vengo con frialdad?","Anger: do I explode, hold grudges or take cold revenge?","Ira: esplodo, serbo rancore o mi vendico con freddezza?","Colère : est-ce que j'explose, garde rancune ou me venge froidement ?"],
["Omiti o bem que devia fazer (obras de misericórdia esquecidas)?","¿Omití el bien que debía hacer (obras de misericordia olvidadas)?","Did I omit the good I should have done (forgotten works of mercy)?","Ho omesso il bene che dovevo fare (opere di misericordia dimenticate)?","Ai-je omis le bien que je devais faire (œuvres de miséricorde oubliées) ?"],
["Dei escândalo: o meu exemplo arrasta outros ao pecado?","¿Di escándalo: mi ejemplo arrastra a otros al pecado?","Did I give scandal: does my example drag others into sin?","Ho dato scandalo: il mio esempio trascina altri al peccato?","Ai-je donné scandale : mon exemple entraîne-t-il les autres au péché ?"],
["Cooperei com o mal: financiei, facilitei ou calei podendo impedir?","¿Cooperé con el mal: financié, facilité o callé pudiendo impedirlo?","Did I cooperate with evil: financing, facilitating or keeping silent when I could prevent it?","Ho cooperato con il male: finanziato, facilitato o taciuto potendo impedirlo?","Ai-je coopéré au mal : financé, facilité ou tu alors que je pouvais l'empêcher ?"]]}
];

/* ---------- Perfil e bancos adaptados (2026-12-29) ----------
   Pedido de HF: primeiro perguntas básicas (idade, sexo, estado de vida…)
   para guiar o exame; criança de 10 anos vê perguntas da sua idade.
   SALVAGUARDA ABSOLUTA: perfil de criança (7–12 anos ou estado «criança»)
   vê SÓ o banco infantil — nunca perguntas de adulto. Adolescente (13–17)
   vê perguntas permitidas do banco geral + banco próprio, com pudor e sem
   detalhe gráfico. Sem perfil: exame geral de adulto, como antes (71).
   O sexo é recolhido só como guia opcional; nenhuma pergunta é escondida
   só pelo sexo. Tudo opcional e só neste aparelho. */
var PERFIL_T = {
pt:{geral:"Exame geral de adulto. Se responderes ao passo 0, as perguntas adaptam-se à tua idade e estado de vida.",
 crianca:"Perguntas para a tua idade, com palavras simples. Se alguém te fez mal ou te tocou de um modo que te deixou triste ou com medo, isso não é pecado teu: conta a um adulto de confiança — pais, catequista ou padre.",
 adolescente:"Perguntas para a tua idade, com pudor. Se alguém te pressionou, te fez mal ou te pediu fotos, isso não é culpa tua: fala com um adulto de confiança.",
 adaptado:function(n){return "Exame adaptado ao teu perfil: "+n+" perguntas que se aplicam a ti. As outras ficaram de fora — não é fugir, é olhar para a tua vida real.";},
 resumoCrianca:"Leva isto na memória e confessa com simplicidade ao padre. Se tiveres medo ou vergonha, fala primeiro com os teus pais, catequista ou padre: eles estão lá para te ajudar, não para te castigar."},
es:{geral:"Examen general de adulto. Si respondes al paso 0, las preguntas se adaptan a tu edad y estado de vida.",
 crianca:"Preguntas para tu edad, con palabras sencillas. Si alguien te hizo daño o te tocó de un modo que te dejó triste o con miedo, eso no es pecado tuyo: cuéntaselo a un adulto de confianza: padres, catequista o sacerdote.",
 adolescente:"Preguntas para tu edad, con pudor. Si alguien te presionó, te hizo daño o te pidió fotos, eso no es culpa tuya: habla con un adulto de confianza.",
 adaptado:function(n){return "Examen adaptado a tu perfil: "+n+" preguntas que se aplican a ti. Las demás quedaron fuera: no es huir, es mirar tu vida real.";},
 resumoCrianca:"Lleva esto en la memoria y confiésalo con sencillez al sacerdote. Si tienes miedo o vergüenza, habla primero con tus padres, catequista o sacerdote: están para ayudarte, no para castigarte."},
en:{geral:"General adult examination. If you answer step 0, the questions adapt to your age and state of life.",
 crianca:"Questions for your age, in simple words. If someone hurt you or touched you in a way that left you sad or afraid, that is not your sin: tell a trusted adult — your parents, catechist or priest.",
 adolescente:"Questions for your age, with modesty. If someone pressured you, hurt you or asked you for photos, that is not your fault: speak to a trusted adult.",
 adaptado:function(n){return "Examination adapted to your profile: "+n+" questions that apply to you. The others were left out — not running away, but looking at your real life.";},
 resumoCrianca:"Carry this in your memory and confess it simply to the priest. If you feel afraid or ashamed, speak first with your parents, catechist or priest: they are there to help you, not to punish you."},
it:{geral:"Esame generale da adulto. Se rispondi al passo 0, le domande si adattano alla tua età e stato di vita.",
 crianca:"Domande per la tua età, con parole semplici. Se qualcuno ti ha fatto male o ti ha toccato in un modo che ti ha lasciato triste o impaurito, non è un tuo peccato: raccontalo a un adulto di fiducia — genitori, catechista o sacerdote.",
 adolescente:"Domande per la tua età, con pudore. Se qualcuno ti ha pressato, fatto male o chiesto foto, non è colpa tua: parla con un adulto di fiducia.",
 adaptado:function(n){return "Esame adattato al tuo profilo: "+n+" domande che si applicano a te. Le altre sono rimaste fuori: non è fuggire, è guardare la tua vita reale.";},
 resumoCrianca:"Porta questo nella memoria e confessalo con semplicità al sacerdote. Se hai paura o vergogna, parla prima con i tuoi genitori, catechista o sacerdote: sono lì per aiutarti, non per punirti."},
fr:{geral:"Examen général d'adulte. Si tu réponds à l'étape 0, les questions s'adaptent à ton âge et à ton état de vie.",
 crianca:"Des questions pour ton âge, en mots simples. Si quelqu'un t'a fait du mal ou t'a touché d'une manière qui t'a laissé triste ou effrayé, ce n'est pas ton péché : dis-le à un adulte de confiance — parents, catéchiste ou prêtre.",
 adolescente:"Des questions pour ton âge, avec pudeur. Si quelqu'un t'a mis la pression, t'a fait du mal ou t'a demandé des photos, ce n'est pas ta faute : parle à un adulte de confiance.",
 adaptado:function(n){return "Examen adapté à ton profil : "+n+" questions qui s'appliquent à toi. Les autres sont restées dehors — ce n'est pas fuir, c'est regarder ta vie réelle.";},
 resumoCrianca:"Garde cela en mémoire et confesse-le simplement au prêtre. Si tu as peur ou honte, parle d'abord à tes parents, à ton catéchiste ou au prêtre : ils sont là pour t'aider, non pour te punir."}
};
var PT_ = PERFIL_T[L];

/* Banco infantil: [idade mínima da faixa (7 ou 10), pergunta × 5 línguas] */
var GRUPOS_CRIANCA = [
{t:["Deus, a oração e a Missa","Dios, la oración y la Misa","God, prayer and Mass","Dio, la preghiera e la Messa","Dieu, la prière et la Messe"],q:[
[7,["Deixei de rezar, ou rezei só à pressa sem pensar em Deus?","¿Dejé de rezar, o recé solo con prisa sin pensar en Dios?","Did I stop praying, or pray only in a hurry without thinking of God?","Ho smesso di pregare, o pregato solo in fretta senza pensare a Dio?","Ai-je cessé de prier, ou prié seulement en hâte sans penser à Dieu ?"]],
[7,["Na Missa de domingo, brinquei, falei ou distraí os outros de propósito?","En la Misa del domingo, ¿jugué, hablé o distraje a otros a propósito?","At Sunday Mass, did I play, talk or distract others on purpose?","Alla Messa della domenica, ho giocato, parlato o distratto gli altri di proposito?","À la Messe du dimanche, ai-je joué, parlé ou distrait les autres exprès ?"]],
[7,["Disse palavras feias com o nome de Deus, de Jesus, de Nossa Senhora ou dos santos?","¿Dije palabras feas con el nombre de Dios, de Jesús, de la Virgen o de los santos?","Did I say bad words using the name of God, Jesus, Our Lady or the saints?","Ho detto parolacce con il nome di Dio, di Gesù, della Madonna o dei santi?","Ai-je dit de vilains mots avec le nom de Dieu, de Jésus, de Notre-Dame ou des saints ?"]],
[7,["Tive vergonha de fazer o sinal da cruz ou de dizer que sou católico?","¿Tuve vergüenza de hacer la señal de la cruz o de decir que soy católico?","Was I ashamed to make the sign of the cross or to say I am Catholic?","Mi sono vergognato di fare il segno della croce o di dire che sono cattolico?","Ai-je eu honte de faire le signe de croix ou de dire que je suis catholique ?"]]]},
{t:["Pais, família e casa","Padres, familia y casa","Parents, family and home","Genitori, famiglia e casa","Parents, famille et maison"],q:[
[7,["Desobedeci aos meus pais ou respondi-lhes mal?","¿Desobedecí a mis padres o les respondí mal?","Did I disobey my parents or answer them rudely?","Ho disobbedito ai miei genitori o risposto male?","Ai-je désobéi à mes parents ou mal répondu ?"]],
[7,["Menti aos meus pais ou escondi deles o que fiz?","¿Mentí a mis padres o les escondí lo que hice?","Did I lie to my parents or hide what I did from them?","Ho mentito ai miei genitori o nascosto loro ciò che ho fatto?","Ai-je menti à mes parents ou caché ce que j'ai fait ?"]],
[7,["Briguei com irmãos ou primos, bati ou disse palavras feias?","¿Me peleé con hermanos o primos, pegué o dije palabras feas?","Did I fight with brothers, sisters or cousins, hit them or say bad words?","Ho litigato con fratelli o cugini, picchiato o detto parolacce?","Me suis-je disputé avec frères, sœurs ou cousins, ai-je frappé ou dit de vilains mots ?"]],
[7,["Não ajudei em casa quando me pediram?","¿No ayudé en casa cuando me lo pidieron?","Did I fail to help at home when I was asked?","Non ho aiutato in casa quando me l'hanno chiesto?","Ai-je refusé d'aider à la maison quand on me l'a demandé ?"]],
[7,["Fui mal-educado com avós ou pessoas mais velhas?","¿Fui maleducado con los abuelos o personas mayores?","Was I rude to grandparents or older people?","Sono stato maleducato con i nonni o le persone anziane?","Ai-je été impoli envers grands-parents ou personnes âgées ?"]]]},
{t:["Escola e amigos","Escuela y amigos","School and friends","Scuola e amici","École et amis"],q:[
[7,["Menti à professora ou aos amigos?","¿Mentí a la profesora o a los amigos?","Did I lie to my teacher or friends?","Ho mentito alla maestra o agli amici?","Ai-je menti à la maîtresse ou aux amis ?"]],
[7,["Copiei nos trabalhos ou testes, ou deixei copiar para enganar?","¿Copié en los trabajos o exámenes, o dejé copiar para engañar?","Did I copy homework or tests, or let others copy to cheat?","Ho copiato compiti o verifiche, o lasciato copiare per ingannare?","Ai-je copié devoirs ou contrôles, ou laissé copier pour tromper ?"]],
[7,["Gozei com um colega, excluí-o das brincadeiras ou fiz bullying?","¿Me burlé de un compañero, lo excluí de los juegos o le hice acoso?","Did I mock a classmate, exclude them from games or bully them?","Ho preso in giro un compagno, escluso dai giochi o fatto bullismo?","Me suis-je moqué d'un camarade, l'ai-je exclu des jeux ou harcelé ?"]],
[7,["Tirei coisas que não eram minhas?","¿Tomé cosas que no eran mías?","Did I take things that were not mine?","Ho preso cose che non erano mie?","Ai-je pris des choses qui n'étaient pas à moi ?"]],
[7,["Estraguei de propósito coisas dos outros ou da escola?","¿Estropeé a propósito cosas de otros o de la escuela?","Did I spoil other people's or the school's things on purpose?","Ho rovinato di proposito cose degli altri o della scuola?","Ai-je abîmé exprès les affaires des autres ou de l'école ?"]],
[7,["Não fiz os trabalhos de casa por preguiça?","¿No hice los deberes por pereza?","Did I skip homework out of laziness?","Non ho fatto i compiti per pigrizia?","N'ai-je pas fait mes devoirs par paresse ?"]]]},
{t:["Verdade, palavras e coração","Verdad, palabras y corazón","Truth, words and heart","Verità, parole e cuore","Vérité, paroles et cœur"],q:[
[7,["Disse palavrões ou palavras feias?","¿Dije palabrotas o palabras feas?","Did I swear or say bad words?","Ho detto parolacce o parole brutte?","Ai-je dit des gros mots ou de vilains mots ?"]],
[7,["Contei segredos ou espalhei coisas más de alguém?","¿Conté secretos o esparcí cosas malas de alguien?","Did I tell secrets or spread bad things about someone?","Ho raccontato segreti o sparso cose cattive su qualcuno?","Ai-je raconté des secrets ou répandu de mauvaises choses sur quelqu'un ?"]],
[7,["Fiz promessas e não as cumpri de propósito?","¿Hice promesas y no las cumplí a propósito?","Did I make promises and break them on purpose?","Ho fatto promesse e non le ho mantenute di proposito?","Ai-je fait des promesses sans les tenir exprès ?"]],
[7,["Guardei raiva e quis vingar-me?","¿Guardé rabia y quise vengarme?","Did I hold on to anger and want revenge?","Ho tenuto rabbia e voluto vendicarmi?","Ai-je gardé ma colère et voulu me venger ?"]],
[7,["Não perdoei quem me pediu desculpa?","¿No perdoné a quien me pidió perdón?","Did I refuse to forgive someone who said sorry?","Non ho perdonato chi mi ha chiesto scusa?","N'ai-je pas pardonné à qui m'a demandé pardon ?"]],
[7,["Tive inveja do que os outros têm?","¿Tuve envidia de lo que tienen otros?","Was I envious of what others have?","Ho avuto invidia di ciò che hanno gli altri?","Ai-je envié ce que les autres ont ?"]]]},
{t:["Ecrãs, partilha e cuidado","Pantallas, compartir y cuidado","Screens, sharing and care","Schermi, condivisione e cura","Écrans, partage et soin"],q:[
[10,["Vi vídeos ou imagens que sei que não devia ver?","¿Vi vídeos o imágenes que sé que no debía ver?","Did I watch videos or images I know I should not see?","Ho guardato video o immagini che so di non dover vedere?","Ai-je regardé des vidéos ou images que je sais ne pas devoir voir ?"]],
[10,["Passei tempo demais em jogos ou ecrã e desobedeci aos limites?","¿Pasé demasiado tiempo en juegos o pantalla y desobedecí los límites?","Did I spend too much time on games or screens and disobey the limits?","Ho passato troppo tempo in giochi o schermo e disobbedito ai limiti?","Ai-je passé trop de temps sur jeux ou écran et désobéi aux limites ?"]],
[7,["Não partilhei brinquedos, comida ou tempo com quem precisava?","¿No compartí juguetes, comida o tiempo con quien lo necesitaba?","Did I fail to share toys, food or time with someone in need?","Non ho condiviso giochi, cibo o tempo con chi ne aveva bisogno?","N'ai-je pas partagé jouets, nourriture ou temps avec qui en avait besoin ?"]],
[7,["Deixei de ajudar um colega sozinho ou triste?","¿Dejé de ayudar a un compañero solo o triste?","Did I fail to help a classmate who was alone or sad?","Ho mancato di aiutare un compagno solo o triste?","Ai-je manqué d'aider un camarade seul ou triste ?"]],
[7,["Tratei mal um animal ou estraguei a natureza?","¿Traté mal a un animal o estropeé la naturaleza?","Did I treat an animal badly or spoil nature?","Ho trattato male un animale o rovinato la natura?","Ai-je mal traité un animal ou abîmé la nature ?"]],
[7,["Fui guloso ou preguiçoso: não quis arrumar, estudar ou esperar a minha vez?","¿Fui goloso o perezoso: no quise ordenar, estudiar o esperar mi turno?","Was I greedy or lazy: refusing to tidy up, study or wait my turn?","Sono stato goloso o pigro: non ho voluto riordinare, studiare o aspettare il mio turno?","Ai-je été gourmand ou paresseux : refusé de ranger, d'étudier ou d'attendre mon tour ?"]]]}
];

/* Banco do adolescente: junta-se às perguntas permitidas do banco geral. */
var GRUPOS_ADOLESCENTE = [
{t:["Adolescência — corpo, redes e amigos","Adolescencia — cuerpo, redes y amigos","Adolescence — body, social media and friends","Adolescenza — corpo, social e amici","Adolescence — corps, réseaux et amis"],q:[
["Vi imagens ou vídeos impuros, ou procurei coisas que sei que me afastam de Deus?","¿Vi imágenes o vídeos impuros, o busqué cosas que sé que me alejan de Dios?","Did I look at impure images or videos, or seek things I know draw me away from God?","Ho guardato immagini o video impuri, o cercato cose che so che mi allontanano da Dio?","Ai-je regardé des images ou vidéos impures, ou cherché des choses qui m'éloignent de Dieu ?"],
["Alimentei de propósito pensamentos ou desejos contra a castidade?","¿Alimenté a propósito pensamientos o deseos contra la castidad?","Did I deliberately feed thoughts or desires against chastity?","Ho alimentato di proposito pensieri o desideri contro la castità?","Ai-je nourri exprès des pensées ou désirs contraires à la chasteté ?"],
["Enviei ou pedi fotos íntimas, ou tive conversas impróprias na rede?","¿Envié o pedí fotos íntimas, o tuve conversaciones impropias en la red?","Did I send or ask for intimate photos, or have improper conversations online?","Ho inviato o chiesto foto intime, o avuto conversazioni improprie in rete?","Ai-je envoyé ou demandé des photos intimes, ou eu des conversations inconvenantes en ligne ?"],
["No namoro, faltei ao respeito, à castidade ou aos limites combinados?","En el noviazgo, ¿falté al respeto, a la castidad o a los límites acordados?","In dating, did I fail in respect, chastity or agreed limits?","Nel fidanzamento, ho mancato al rispetto, alla castità o ai limiti concordati?","Dans les fréquentations, ai-je manqué au respect, à la chasteté ou aux limites convenues ?"],
["Passei noites no ecrã, fiquei escravo das redes ou comparei-me com inveja?","¿Pasé noches en la pantalla, quedé esclavo de las redes o me comparé con envidia?","Did I spend nights on screens, become a slave to social media or compare myself enviously?","Ho passato notti sullo schermo, sono diventato schiavo dei social o mi sono confrontato con invidia?","Ai-je passé des nuits sur l'écran, devenu esclave des réseaux ou me suis-je comparé avec envie ?"],
["Participei em bullying na rede: memes, humilhações, exclusões?","¿Participé en acoso en la red: memes, humillaciones, exclusiones?","Did I join in online bullying: memes, humiliation, exclusion?","Ho partecipato a bullismo in rete: meme, umiliazioni, esclusioni?","Ai-je participé au harcèlement en ligne : mèmes, humiliations, exclusions ?"],
["Copiei em testes ou usei IA para enganar nos trabalhos?","¿Copié en exámenes o usé IA para engañar en los trabajos?","Did I cheat in tests or use AI to deceive in schoolwork?","Ho copiato nelle verifiche o usato l'IA per ingannare nei compiti?","Ai-je copié aux contrôles ou utilisé l'IA pour tromper dans les devoirs ?"],
["Bebi álcool, fumei ou vapei para parecer mais velho ou aceite?","¿Bebí alcohol, fumé o vapeé para parecer mayor o aceptado?","Did I drink alcohol, smoke or vape to seem older or accepted?","Ho bevuto alcol, fumato o svapato per sembrare più grande o accettato?","Ai-je bu de l'alcool, fumé ou vapoté pour paraître plus grand ou accepté ?"],
["Desobedeci aos pais em coisas sérias ou saí escondido?","¿Desobedecí a mis padres en cosas serias o salí a escondidas?","Did I disobey my parents in serious things or sneak out?","Ho disobbedito ai genitori in cose serie o sono uscito di nascosto?","Ai-je désobéi à mes parents en choses sérieuses ou suis-je sorti en cachette ?"],
["Tirei dinheiro ou coisas pequenas sem pedir?","¿Tomé dinero o cosas pequeñas sin pedir?","Did I take money or small things without asking?","Ho preso denaro o piccole cose senza chiedere?","Ai-je pris de l'argent ou de petites choses sans demander ?"],
["Disse blasfémias ou palavrões para impressionar os amigos?","¿Dije blasfemias o palabrotas para impresionar a los amigos?","Did I blaspheme or swear to impress my friends?","Ho detto bestemmie o parolacce per impressionare gli amici?","Ai-je blasphémé ou dit des gros mots pour impressionner mes amis ?"],
["Deixei de defender um colega gozado ou excluído?","¿Dejé de defender a un compañero burlado o excluido?","Did I fail to defend a classmate who was mocked or excluded?","Ho mancato di difendere un compagno deriso o escluso?","Ai-je manqué de défendre un camarade moqué ou exclu ?"]]}
];

/* Perguntas extra por estado de vida / idade (só com perfil correspondente). */
var GRUPOS_EXTRA = {
casado:{t:["Matrimónio e família","Matrimonio y familia","Marriage and family","Matrimonio e famiglia","Mariage et famille"],q:[
["Fechei o coração ao cônjuge: silêncio como castigo, frieza, não perdoar no dia a dia?","¿Cerré el corazón al cónyuge: silencio como castigo, frialdad, no perdonar en el día a día?","Did I close my heart to my spouse: silence as punishment, coldness, not forgiving day by day?","Ho chiuso il cuore al coniuge: silenzio come castigo, freddezza, non perdonare nel quotidiano?","Ai-je fermé mon cœur à mon conjoint : silence comme punition, froideur, ne pas pardonner au quotidien ?"],
["Descuidei a oração e a vida de fé do casal e da família?","¿Descuidé la oración y la vida de fe de la pareja y la familia?","Did I neglect prayer and the faith life of our marriage and family?","Ho trascurato la preghiera e la vita di fede della coppia e della famiglia?","Ai-je négligé la prière et la vie de foi du couple et de la famille ?"],
["Recusei a abertura à vida e aos filhos por egoísmo?","¿Rechacé la apertura a la vida y a los hijos por egoísmo?","Did I refuse openness to life and children out of selfishness?","Ho rifiutato l'apertura alla vita e ai figli per egoismo?","Ai-je refusé l'ouverture à la vie et aux enfants par égoïsme ?"],
["Pus trabalho, ecrã ou passatempos habitualmente antes do cônjuge e dos filhos?","¿Puse trabajo, pantalla o aficiones habitualmente antes que el cónyuge y los hijos?","Did I habitually put work, screens or hobbies before spouse and children?","Ho messo abitualmente lavoro, schermo o hobby prima del coniuge e dei figli?","Ai-je mis habituellement travail, écran ou loisirs avant conjoint et enfants ?"]]},
consagrado:{t:["Vida consagrada e ministério","Vida consagrada y ministerio","Consecrated life and ministry","Vita consacrata e ministero","Vie consacrée et ministère"],q:[
["Descuidei a oração, o Ofício, a Missa ou os deveres do meu estado?","¿Descuidé la oración, el Oficio, la Misa o los deberes de mi estado?","Did I neglect prayer, the Office, Mass or the duties of my state?","Ho trascurato la preghiera, l'Ufficio, la Messa o i doveri del mio stato?","Ai-je négligé la prière, l'Office, la Messe ou les devoirs de mon état ?"],
["Faltei aos votos ou promessas: pobreza, castidade, obediência?","¿Falté a los votos o promesas: pobreza, castidad, obediencia?","Did I fail in my vows or promises: poverty, chastity, obedience?","Ho mancato ai voti o promesse: povertà, castità, obbedienza?","Ai-je manqué à mes vœux ou promesses : pauvreté, chasteté, obéissance ?"],
["Usei bens da comunidade ou da paróquia como se fossem meus, sem transparência?","¿Usé bienes de la comunidad o la parroquia como si fueran míos, sin transparencia?","Did I use community or parish goods as if they were mine, without transparency?","Ho usato beni della comunità o della parrocchia come fossero miei, senza trasparenza?","Ai-je utilisé les biens de la communauté ou de la paroisse comme miens, sans transparence ?"],
["Fui duro, ausente ou dei escândalo a fiéis, alunos ou irmãos de comunidade?","¿Fui duro, ausente o di escándalo a fieles, alumnos o hermanos de comunidad?","Was I harsh, absent or a scandal to the faithful, students or community brothers/sisters?","Sono stato duro, assente o ho dato scandalo a fedeli, alunni o fratelli di comunità?","Ai-je été dur, absent ou scandale pour fidèles, élèves ou frères de communauté ?"],
["Recusei obediência legítima ou murmurei contra superiores e a Igreja?","¿Rechacé la obediencia legítima o murmuré contra superiores y la Iglesia?","Did I refuse legitimate obedience or murmur against superiors and the Church?","Ho rifiutato l'obbedienza legittima o mormorato contro superiori e Chiesa?","Ai-je refusé l'obéissance légitime ou murmuré contre supérieurs et Église ?"],
["Descuidei formação, confissão frequente e direção espiritual?","¿Descuidé formación, confesión frecuente y dirección espiritual?","Did I neglect formation, frequent confession and spiritual direction?","Ho trascurato formazione, confessione frequente e direzione spirituale?","Ai-je négligé formation, confession fréquente et direction spirituelle ?"]]},
idoso:{t:["Anos serenos — perdão e gratidão","Años serenos — perdón y gratitud","Serene years — forgiveness and gratitude","Anni sereni — perdono e gratitudine","Années sereines — pardon et gratitude"],q:[
["Guardei rancores antigos sem perdoar?","¿Guardé rencores antiguos sin perdonar?","Did I keep old grudges without forgiving?","Ho tenuto rancori antichi senza perdonare?","Ai-je gardé de vieilles rancunes sans pardonner ?"],
["Fui impaciente ou áspero com quem cuida de mim ou com a família?","¿Fui impaciente o áspero con quien me cuida o con la familia?","Was I impatient or harsh with those who care for me or with family?","Sono stato impaziente o aspro con chi si prende cura di me o con la famiglia?","Ai-je été impatient ou dur envers ceux qui prennent soin de moi ou ma famille ?"],
["Deixei de rezar ou de ir à Missa podendo, por preguiça e não por saúde?","¿Dejé de rezar o de ir a Misa pudiendo, por pereza y no por salud?","Did I stop praying or going to Mass when I could, from laziness not health?","Ho smesso di pregare o andare a Messa potendo, per pigrizia e non per salute?","Ai-je cessé de prier ou d'aller à la Messe alors que je pouvais, par paresse et non pour la santé ?"],
["Recusei reconciliar-me com filhos, irmãos ou velhos amigos?","¿Rechacé reconciliarme con hijos, hermanos o viejos amigos?","Did I refuse to be reconciled with children, siblings or old friends?","Ho rifiutato di riconciliarmi con figli, fratelli o vecchi amici?","Ai-je refusé de me réconcilier avec enfants, frères et sœurs ou vieux amis ?"],
["Tratei bens ou testamento com injustiça ou apego, sem pensar nos outros?","¿Traté bienes o testamento con injusticia o apego, sin pensar en otros?","Did I treat property or my will unjustly or with attachment, without thinking of others?","Ho trattato beni o testamento con ingiustizia o attaccamento, senza pensare agli altri?","Ai-je traité biens ou testament avec injustice ou attachement, sans penser aux autres ?"],
["Deixei de agradecer e de dar bom exemplo, vivendo só a queixar-me?","¿Dejé de agradecer y de dar buen ejemplo, viviendo solo quejándome?","Did I stop giving thanks and good example, living only complaining?","Ho smesso di ringraziare e dare buon esempio, vivendo solo a lamentarmi?","Ai-je cessé de remercier et de donner le bon exemple, vivant seulement à me plaindre ?"]]}
};

/* Ato de contrição simples para crianças e propósitos infantis. */
var CONTRICAO_CRIANCA = {
pt:["Meu Deus, eu Te amo muito.","Estou arrependido das coisas más que fiz.","Perdoa-me, por favor.","Com a Tua ajuda, vou tentar não fazer outra vez. Amém."],
es:["Dios mío, te quiero mucho.","Estoy arrepentido de las cosas malas que hice.","Perdóname, por favor.","Con tu ayuda, intentaré no hacerlo otra vez. Amén."],
en:["My God, I love You very much.","I am sorry for the bad things I did.","Please forgive me.","With Your help, I will try not to do them again. Amen."],
it:["Mio Dio, Ti voglio molto bene.","Mi dispiace per le cose cattive che ho fatto.","Perdonami, per favore.","Con il Tuo aiuto, cercherò di non farle più. Amen."],
fr:["Mon Dieu, je T'aime beaucoup.","Je regrette les mauvaises choses que j'ai faites.","Pardonne-moi, s'il Te plaît.","Avec Ton aide, j'essaierai de ne plus les faire. Amen."]};
var PROPOSITOS_CRIANCA = [
["Obedecer aos pais e responder com respeito.","Obedecer a mis padres y responder con respeto.","Obey my parents and answer with respect.","Obbedire ai genitori e rispondere con rispetto.","Obéir à mes parents et répondre avec respect."],
["Rezar todos os dias e ir à Missa ao domingo com atenção.","Rezar todos los días e ir a Misa el domingo con atención.","Pray every day and go to Sunday Mass attentively.","Pregare ogni giorno e andare a Messa la domenica con attenzione.","Prier chaque jour et aller à la Messe le dimanche avec attention."],
["Pedir desculpa a quem magoei e perdoar quem me magoou.","Pedir perdón a quien herí y perdonar a quien me hirió.","Say sorry to those I hurt and forgive those who hurt me.","Chiedere scusa a chi ho ferito e perdonare chi mi ha ferito.","Demander pardon à qui j'ai blessé et pardonner à qui m'a blessé."],
["Dizer a verdade e não dizer palavrões.","Decir la verdad y no decir palabrotas.","Tell the truth and not swear.","Dire la verità e non dire parolacce.","Dire la vérité et ne pas dire de gros mots."],
["Partilhar e ajudar um colega sozinho.","Compartir y ayudar a un compañero solo.","Share and help a classmate who is alone.","Condividere e aiutare un compagno solo.","Partager et aider un camarade seul."],
["Obedecer aos limites do ecrã e dos jogos.","Obedecer los límites de pantalla y juegos.","Obey screen and game limits.","Obbedire ai limiti di schermo e giochi.","Obéir aux limites d'écran et de jeux."]];

/* ---------- Ato de contrição, frase a frase ---------- */
var CONTRICAO = {
pt:["Meu Deus, porque sois infinitamente bom e Vos amo de todo o coração,","pesa-me ter-Vos ofendido","e, com o auxílio da vossa graça,","proponho firmemente emendar-me e nunca mais Vos tornar a ofender.","Peço e espero o perdão das minhas culpas","pela vossa infinita misericórdia. Amém."],
es:["Señor mío Jesucristo, Dios y hombre verdadero, Creador, Padre y Redentor mío,","por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas,","me pesa de todo corazón haberos ofendido;","también me pesa porque podéis castigarme con las penas del infierno.","Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar,","confesarme y cumplir la penitencia que me fuere impuesta. Amén."],
en:["O my God, I am heartily sorry for having offended You,","and I detest all my sins because of Your just punishments,","but most of all because they offend You, my God, who are all good and deserving of all my love.","I firmly resolve, with the help of Your grace,","to sin no more and to avoid the near occasions of sin. Amen."],
it:["Mio Dio, mi pento e mi dolgo con tutto il cuore dei miei peccati,","perché peccando ho meritato i tuoi castighi,","e molto più perché ho offeso Te, infinitamente buono e degno di essere amato sopra ogni cosa.","Propongo con il tuo santo aiuto di non offenderti mai più","e di fuggire le occasioni prossime di peccato. Signore, misericordia, perdonami."],
fr:["Mon Dieu, j'ai un très grand regret de Vous avoir offensé,","parce que Vous êtes infiniment bon, infiniment aimable,","et que le péché Vous déplaît.","Je prends la ferme résolution, moyennant Votre sainte grâce,","de ne plus Vous offenser et de faire pénitence. Amen."]};

/* ---------- Propósitos de emenda ---------- */
var PROPOSITOS = [
["Cortar a ocasião próxima que me faz cair (ecrã, lugar, companhia, hora).","Cortar la ocasión próxima que me hace caer (pantalla, lugar, compañía, hora).","Cut off the near occasion that makes me fall (screen, place, company, hour).","Tagliare l'occasione prossima che mi fa cadere (schermo, luogo, compagnia, ora).","Couper l'occasion prochaine qui me fait tomber (écran, lieu, compagnie, heure)."],
["Rezar todos os dias, nem que seja pouco, e ir à Missa ao domingo sem falta.","Rezar todos los días, aunque sea poco, e ir a Misa el domingo sin falta.","Pray every day, even briefly, and go to Sunday Mass without fail.","Pregare ogni giorno, anche poco, e andare a Messa la domenica senza mancare.","Prier chaque jour, même peu, et aller à la Messe le dimanche sans faute."],
["Confessar-me com frequência, sem esperar cair outra vez.","Confesarme con frecuencia, sin esperar a caer otra vez.","Go to confession frequently, without waiting to fall again.","Confessarmi spesso, senza aspettare di cadere di nuovo.","Me confesser souvent, sans attendre de retomber."],
["Restituir o que devo e reparar o dano que fiz.","Restituir lo que debo y reparar el daño que hice.","Restore what I owe and repair the harm I did.","Restituire ciò che devo e riparare il danno fatto.","Restituer ce que je dois et réparer le tort fait."],
["Pedir perdão a quem magoei e perdoar a quem me magoou.","Pedir perdón a quien herí y perdonar a quien me hirió.","Ask forgiveness of those I hurt and forgive those who hurt me.","Chiedere perdono a chi ho ferito e perdonare chi mi ha ferito.","Demander pardon à qui j'ai blessé et pardonner à qui m'a blessé."],
["Limitar o ecrã e as redes, com hora certa para desligar.","Limitar la pantalla y las redes, con hora fija para apagar.","Limit screens and social media, with a set time to switch off.","Limitare schermo e social, con un'ora fissa per spegnere.","Limiter écran et réseaux, avec une heure fixe pour éteindre."],
["Fazer uma obra de misericórdia por semana, em segredo.","Hacer una obra de misericordia por semana, en secreto.","Do one work of mercy a week, in secret.","Fare un'opera di misericordia a settimana, in segreto.","Faire une œuvre de miséricorde par semaine, en secret."],
["Procurar um confessor estável e direção espiritual.","Buscar un confesor estable y dirección espiritual.","Seek a regular confessor and spiritual direction.","Cercare un confessore stabile e direzione spirituale.","Chercher un confesseur stable et une direction spirituelle."]];

/* ---------- Filtro por perfil ----------
   perfil = {idade, sexo, estado, atividade, filhos} — tudo opcional.
   Devolve grupos [{t:[5 línguas], q:[{id, texto:[5]}]}] só com perguntas
   aplicáveis. IDs do banco geral mantêm o formato antigo "grupo-pergunta"
   para compatibilidade com exames guardados. */
function ehCrianca(p){ return p && (p.idade==="7-9" || p.idade==="10-12" || p.estado==="crianca"); }
function ehAdolescente(p){ return p && !ehCrianca(p) && p.idade==="13-17"; }
function temPerfil(p){
  return !!(p && (p.idade || p.estado || p.atividade || p.filhos));
}
/* Perguntas do banco geral permitidas a adolescentes (ids "grupo-pergunta").
   Fora: todo o 6.º mandamento adulto (substituído pelo banco próprio com
   pudor), aborto/eutanásia, salários/patrão/dívidas/suborno/apostas,
   desejo do cônjuge, deveres de pai/mãe/cônjuge. */
var ADOLESCENTE_PERMITIDAS = {};
["0-0","0-1","0-2","0-3","0-4","0-5","0-6",
 "1-0","1-1","1-2","1-3",
 "2-0","2-1","2-2","2-3","2-4",
 "3-0","3-3","3-5",
 "4-1","4-2","4-3","4-5","4-6","4-7",
 "6-0","6-1","6-6","6-7",
 "7-0","7-1","7-2","7-3","7-4","7-5","7-6","7-7",
 "8-1","8-2","8-3",
 "9-0","9-1","9-2","9-3","9-4","9-5","9-6","9-7","9-8","9-9"
].forEach(function(id){ ADOLESCENTE_PERMITIDAS[id]=true; });

function aplicavelAdulto(id, p){
  if(!temPerfil(p)) return true;
  var estado=p.estado||"", atividade=p.atividade||"", filhos=p.filhos||"", idade=p.idade||"";
  switch(id){
    case "3-1": /* pai/mãe: educação dos filhos */
      return filhos!=="nao" && !(estado==="consagrado" && filhos!=="sim");
    case "3-2": /* injusto/violento/ausente com filhos ou cônjuge */
      if(filhos==="sim" || estado==="casado") return true;
      return !(estado==="solteiro"||estado==="namoro"||estado==="viuvo"||estado==="consagrado");
    case "3-3": /* como filho desobedeci aos pais */
      return idade!=="60+";
    case "5-3": /* contraceção / cônjuge objeto: só matrimónio ou desconhecido */
      return estado==="" || estado==="casado";
    case "5-8": /* namoro/noivado */
      return estado==="" || estado==="namoro" || estado==="solteiro" || estado==="viuvo";
    case "6-2": /* salários injustos (empregador) */
      return atividade==="" || atividade==="trabalha" || atividade==="ambos";
    case "6-3": /* roubei tempo ao patrão */
      return atividade==="" || atividade==="trabalha" || atividade==="ambos";
    default:
      return true;
  }
}

function perguntasAplicaveis(p){
  p = p || {};
  var grupos = [];
  if(ehCrianca(p)){
    var minIdade = (p.idade==="10-12") ? 10 : 7;
    GRUPOS_CRIANCA.forEach(function(g,gi){
      var qs=[];
      g.q.forEach(function(item,qi){
        if(item[0]<=minIdade) qs.push({id:"c"+gi+"-"+qi, texto:item[1]});
      });
      if(qs.length) grupos.push({t:g.t, q:qs});
    });
    return grupos;
  }
  var adolescente = ehAdolescente(p);
  GRUPOS.forEach(function(g,gi){
    var qs=[];
    g.q.forEach(function(q,qi){
      var id=gi+"-"+qi;
      if(adolescente ? ADOLESCENTE_PERMITIDAS[id] : aplicavelAdulto(id,p))
        qs.push({id:id, texto:q});
    });
    if(qs.length) grupos.push({t:g.t, q:qs});
  });
  if(adolescente){
    GRUPOS_ADOLESCENTE.forEach(function(g,gi){
      grupos.push({t:g.t, q:g.q.map(function(q,qi){return {id:"t"+gi+"-"+qi, texto:q};})});
    });
  }
  if(temPerfil(p) && !adolescente){
    var extras=[];
    if(p.estado==="casado") extras.push(["m",GRUPOS_EXTRA.casado]);
    if(p.estado==="consagrado") extras.push(["v",GRUPOS_EXTRA.consagrado]);
    if(p.idade==="60+") extras.push(["i",GRUPOS_EXTRA.idoso]);
    extras.forEach(function(par){
      grupos.push({t:par[1].t, q:par[1].q.map(function(q,qi){
        return {id:par[0]+"0-"+qi, texto:q}; })});
    });
  }
  return grupos;
}
function totalAplicaveis(p){
  return perguntasAplicaveis(p).reduce(function(a,g){return a+g.q.length;},0);
}
function propositosAplicaveis(p){
  return ehCrianca(p) ? PROPOSITOS_CRIANCA : PROPOSITOS;
}
function contricaoAplicavel(p, lang){
  var banco = ehCrianca(p) ? CONTRICAO_CRIANCA : CONTRICAO;
  return banco[lang] || banco.pt;
}

/* ---------- Estado (só memória; localStorage apenas se guardar) ---------- */
var CHAVE = "pio-confissao";
var estado = { tempo:"", respostas:{}, proposito:"", propositoLivre:"", perfil:{} };
var fraseAtual = 0;

function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function totalPerguntas(){ return totalAplicaveis(estado.perfil); }

function mostrarPasso(n){
  [0,1,2,3,4].forEach(function(i){
    var s = $("conf-passo-"+i); if(s) s.style.display = (i===n ? "" : "none");
    var b = $("conf-tab-"+i); if(b) b.className = (i===n ? "atual" : "");
  });
  if(n===4) montarResumo();
  var el = $("conf-passo-"+n);
  if(el && el.scrollIntoView) el.scrollIntoView({behavior:"smooth",block:"start"});
}

function construirExame(){
  var caixa = $("conf-exame"); if(!caixa) return;
  var html = "";
  perguntasAplicaveis(estado.perfil).forEach(function(g){
    html += '<div class="conf-grupo"><h4>'+esc(g.t[LI])+'</h4>';
    g.q.forEach(function(item){
      var id = item.id, nome = "conf-q-"+id;
      html += '<div class="conf-pergunta"><p>'+esc(item.texto[LI])+'</p><div class="conf-respostas">'
        + '<label class="sim"><input type="radio" name="'+nome+'" value="sim" data-q="'+id+'"> '+esc(T.sim)+'</label>'
        + '<label><input type="radio" name="'+nome+'" value="nao" data-q="'+id+'"> '+esc(T.nao)+'</label>'
        + '<label><input type="radio" name="'+nome+'" value="na" data-q="'+id+'"> '+esc(T.na)+'</label>'
        + '<span class="conf-numero" id="conf-num-'+id+'"><label for="conf-n-'+id+'">'+esc(T.quantas)+'</label>'
        + '<input type="text" id="conf-n-'+id+'" data-num="'+id+'" maxlength="40" autocomplete="off"></span>'
        + '</div></div>';
    });
    html += '</div>';
  });
  caixa.innerHTML = html;
  caixa.querySelectorAll('input[type=radio]').forEach(function(r){
    r.addEventListener("change",function(){
      var id = r.getAttribute("data-q");
      estado.respostas[id] = estado.respostas[id] || {};
      estado.respostas[id].v = r.value;
      var num = $("conf-num-"+id);
      if(num) num.style.display = (r.value==="sim" ? "inline-flex" : "none");
      atualizarProgresso(); guardarSePedido();
    });
  });
  caixa.querySelectorAll('input[data-num]').forEach(function(inp){
    inp.addEventListener("input",function(){
      var id = inp.getAttribute("data-num");
      estado.respostas[id] = estado.respostas[id] || {};
      estado.respostas[id].n = inp.value;
      guardarSePedido();
    });
  });
  /* repõe respostas já dadas (perfil mudou ou exame guardado) */
  Object.keys(estado.respostas).forEach(function(id){
    var r = estado.respostas[id];
    if(!r || !r.v) return;
    var radio = caixa.querySelector('input[name="conf-q-'+id+'"][value="'+r.v+'"]');
    if(radio) radio.checked = true;
    var num = $("conf-num-"+id);
    if(num && r.v==="sim") num.style.display = "inline-flex";
    var inp = $("conf-n-"+id);
    if(inp && r.n) inp.value = r.n;
  });
  atualizarNotaPerfil();
}

function atualizarNotaPerfil(){
  var nota = $("conf-perfil-nota");
  if(nota){
    nota.textContent = ehCrianca(estado.perfil) ? PT_.crianca
      : ehAdolescente(estado.perfil) ? PT_.adolescente
      : temPerfil(estado.perfil) ? PT_.adaptado(totalPerguntas())
      : PT_.geral;
  }
  var conselho = $("conf-crianca-conselho");
  if(conselho) conselho.style.display = ehCrianca(estado.perfil) ? "" : "none";
}

function lerPerfil(){
  var p = {};
  ["idade","sexo","estado","atividade","filhos"].forEach(function(campo){
    var sel = document.querySelector('input[name="conf-perfil-'+campo+'"]:checked');
    if(sel && sel.value) p[campo] = sel.value;
  });
  return p;
}
function aplicarPerfilNosControlos(){
  ["idade","sexo","estado","atividade","filhos"].forEach(function(campo){
    var valor = (estado.perfil||{})[campo] || "";
    document.querySelectorAll('input[name="conf-perfil-'+campo+'"]').forEach(function(r){
      r.checked = (valor !== "" && r.value === valor);
    });
  });
}
function perfilMudou(){
  estado.perfil = lerPerfil();
  fraseAtual = 0;
  construirExame();
  construirPropositos();
  mostrarFrase();
  atualizarProgresso();
  guardarSePedido();
}

function atualizarProgresso(){
  var aplicaveis = {};
  perguntasAplicaveis(estado.perfil).forEach(function(g){
    g.q.forEach(function(item){ aplicaveis[item.id]=true; }); });
  var ids = Object.keys(estado.respostas).filter(function(k){
    return aplicaveis[k] && estado.respostas[k].v; });
  var marcadas = ids.filter(function(k){return estado.respostas[k].v==="sim";}).length;
  var tot = totalPerguntas();
  var p = $("conf-progresso-texto"); if(p) p.textContent = T.progresso(ids.length,tot,marcadas);
  var b = $("conf-barra"); if(b) b.style.width = (tot? Math.round(ids.length*100/tot):0)+"%";
}

function construirPropositos(){
  var caixa = $("conf-propositos"); if(!caixa) return;
  var html = "";
  propositosAplicaveis(estado.perfil).forEach(function(p,i){
    html += '<label><input type="radio" name="conf-proposito" value="'+i+'"><span>'+esc(p[LI])+'</span></label>';
  });
  caixa.innerHTML = html;
  caixa.querySelectorAll('input[type=radio]').forEach(function(r){
    r.addEventListener("change",function(){ estado.proposito = r.value; guardarSePedido(); });
    if(String(estado.proposito) === r.value) r.checked = true;
  });
}

function mostrarFrase(){
  var frases = contricaoAplicavel(estado.perfil, L);
  fraseAtual = Math.max(0, Math.min(fraseAtual, frases.length-1));
  var f = $("conf-frase"); if(f) f.textContent = frases[fraseAtual];
  var c = $("conf-frase-conta"); if(c) c.textContent = T.frase(fraseAtual+1, frases.length);
  var b = $("conf-barra-cont"); if(b) b.style.width = Math.round((fraseAtual+1)*100/frases.length)+"%";
}

function marcadas(){
  var lista = [];
  perguntasAplicaveis(estado.perfil).forEach(function(g){
    g.q.forEach(function(item){
      var r = estado.respostas[item.id];
      if(r && r.v==="sim") lista.push({grupo:g.t[LI], pergunta:item.texto[LI], numero:(r.n||"").trim()});
    });
  });
  return lista;
}

function montarResumo(){
  var caixa = $("conf-resumo"); if(!caixa) return;
  var tempo = ($("conf-tempo") ? $("conf-tempo").value : estado.tempo || "").trim();
  estado.tempo = tempo;
  var livre = ($("conf-proposito-livre") ? $("conf-proposito-livre").value : "").trim();
  estado.propositoLivre = livre;
  var bancoProp = propositosAplicaveis(estado.perfil);
  var prop = livre || (estado.proposito!=="" && bancoProp[+estado.proposito] ? bancoProp[+estado.proposito][LI] : "");
  var lista = marcadas();
  var html = "<h4>"+esc(T.resumoTitulo)+"</h4>";
  if(tempo) html += "<p>"+esc(T.resumoTempo(tempo))+"</p>";
  if(lista.length){
    html += "<ul>";
    lista.forEach(function(m){
      html += "<li><strong>"+esc(m.grupo)+":</strong> "+esc(m.pergunta)
            + (m.numero ? " — "+esc(m.numero) : "") + "</li>";
    });
    html += "</ul>";
  } else {
    html += "<p>"+esc(T.resumoNenhuma)+"</p>";
  }
  if(prop) html += "<p>"+esc(T.resumoProposito(prop))+"</p>";
  html += '<p class="conf-nota">'+esc(ehCrianca(estado.perfil) ? PT_.resumoCrianca : T.resumoNota)+"</p>";
  caixa.innerHTML = html;
}

function guardarSePedido(){
  var g = $("conf-guardar");
  try{
    if(g && g.checked){
      estado.tempo = $("conf-tempo") ? $("conf-tempo").value : estado.tempo;
      estado.propositoLivre = $("conf-proposito-livre") ? $("conf-proposito-livre").value : estado.propositoLivre;
      localStorage.setItem(CHAVE, JSON.stringify(estado));
      var nota = $("conf-guardado-nota"); if(nota) nota.textContent = T.guardado;
    }
  }catch(e){}
}

function restaurar(){
  var bruto = null;
  try{ bruto = localStorage.getItem(CHAVE); }catch(e){}
  if(!bruto) return;
  try{
    var dados = JSON.parse(bruto);
    if(!dados || typeof dados !== "object") return;
    estado = { tempo:dados.tempo||"", respostas:dados.respostas||{},
               proposito:(dados.proposito==null?"":String(dados.proposito)),
               propositoLivre:dados.propositoLivre||"",
               perfil:(dados.perfil && typeof dados.perfil==="object") ? dados.perfil : {} };
    aplicarPerfilNosControlos();
    construirExame();
    construirPropositos();
    mostrarFrase();
    if($("conf-tempo")) $("conf-tempo").value = estado.tempo;
    if($("conf-proposito-livre")) $("conf-proposito-livre").value = estado.propositoLivre;
    Object.keys(estado.respostas).forEach(function(id){
      var r = estado.respostas[id];
      var radio = document.querySelector('input[name="conf-q-'+id+'"][value="'+r.v+'"]');
      if(radio) radio.checked = true;
      var num = $("conf-num-"+id);
      if(num && r.v==="sim") num.style.display = "inline-flex";
      var inp = $("conf-n-"+id);
      if(inp && r.n) inp.value = r.n;
    });
    if(estado.proposito!==""){
      var pr = document.querySelector('input[name="conf-proposito"][value="'+estado.proposito+'"]');
      if(pr) pr.checked = true;
    }
    var g = $("conf-guardar"); if(g) g.checked = true;
    var aviso = $("conf-restaurado");
    if(aviso){ aviso.textContent = T.restaurado; aviso.style.display = ""; }
    atualizarProgresso();
  }catch(e){}
}

function apagarTudo(){
  if(!window.confirm(T.confirmarApagar)) return;
  try{ localStorage.removeItem(CHAVE); }catch(e){}
  estado = { tempo:"", respostas:{}, proposito:"", propositoLivre:"", perfil:{} };
  fraseAtual = 0;
  document.querySelectorAll('#conf-exame input[type=radio], #conf-propositos input[type=radio]')
    .forEach(function(r){ r.checked = false; });
  document.querySelectorAll('#conf-exame input[data-num]').forEach(function(i){ i.value=""; });
  document.querySelectorAll('.conf-numero').forEach(function(n){ n.style.display="none"; });
  if($("conf-tempo")) $("conf-tempo").value = "";
  if($("conf-proposito-livre")) $("conf-proposito-livre").value = "";
  var g = $("conf-guardar"); if(g) g.checked = false;
  var aviso = $("conf-restaurado"); if(aviso) aviso.style.display = "none";
  var nota = $("conf-guardado-nota"); if(nota) nota.textContent = "";
  aplicarPerfilNosControlos();
  construirExame(); construirPropositos();
  atualizarProgresso(); mostrarFrase(); montarResumo();
  var fim = $("conf-apagado");
  if(fim){ fim.textContent = T.apagado; fim.style.display = ""; }
  mostrarPasso(0);
}

function ligar(id, fn){ var el = $(id); if(el) el.addEventListener("click", fn); }

if(typeof document !== "undefined") document.addEventListener("DOMContentLoaded", function(){
  construirExame();
  construirPropositos();
  mostrarFrase();
  atualizarProgresso();
  restaurar();
  [0,1,2,3,4].forEach(function(n){ ligar("conf-tab-"+n, function(){ mostrarPasso(n); }); });
  document.querySelectorAll('input[name^="conf-perfil-"]').forEach(function(r){
    r.addEventListener("change", perfilMudou);
  });
  ligar("conf-ir-1", function(){ mostrarPasso(1); });
  ligar("conf-saltar-perfil", function(){
    estado.perfil = {};
    aplicarPerfilNosControlos();
    construirExame(); construirPropositos(); mostrarFrase(); atualizarProgresso();
    guardarSePedido();
    mostrarPasso(1);
  });
  ligar("conf-voltar-0", function(){ mostrarPasso(0); });
  ligar("conf-ir-2", function(){ mostrarPasso(2); });
  ligar("conf-ir-3", function(){ mostrarPasso(3); });
  ligar("conf-ir-4", function(){ mostrarPasso(4); });
  ligar("conf-voltar-1", function(){ mostrarPasso(1); });
  ligar("conf-voltar-2", function(){ mostrarPasso(2); });
  ligar("conf-voltar-3", function(){ mostrarPasso(3); });
  ligar("conf-frase-seguinte", function(){ fraseAtual++; mostrarFrase(); });
  ligar("conf-frase-anterior", function(){ fraseAtual--; mostrarFrase(); });
  ligar("conf-frase-recomecar", function(){ fraseAtual=0; mostrarFrase(); });
  ligar("conf-apagar-topo", apagarTudo);
  ligar("conf-apagar-fim", apagarTudo);
  ligar("conf-imprimir", function(){ montarResumo(); window.print(); });
  var g = $("conf-guardar");
  if(g) g.addEventListener("change", function(){
    if(g.checked){ guardarSePedido(); }
    else { try{ localStorage.removeItem(CHAVE); }catch(e){}
           var nota=$("conf-guardado-nota"); if(nota) nota.textContent=""; }
  });
  ["conf-tempo","conf-proposito-livre"].forEach(function(id){
    var el = $(id); if(el) el.addEventListener("input", guardarSePedido);
  });
  mostrarPasso(0);
});

/* Exportação só para testes automáticos (Node); no navegador não faz nada. */
if(typeof module !== "undefined" && module.exports){
  module.exports = { GRUPOS:GRUPOS, GRUPOS_CRIANCA:GRUPOS_CRIANCA,
    GRUPOS_ADOLESCENTE:GRUPOS_ADOLESCENTE, GRUPOS_EXTRA:GRUPOS_EXTRA,
    perguntasAplicaveis:perguntasAplicaveis, totalAplicaveis:totalAplicaveis,
    ehCrianca:ehCrianca, ehAdolescente:ehAdolescente,
    propositosAplicaveis:propositosAplicaveis, contricaoAplicavel:contricaoAplicavel };
}
