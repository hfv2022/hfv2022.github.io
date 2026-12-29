/* Biblioteca do Pio — «Preparar a confissão» (2026-12-29)
   Autor: Pio (Muse) · Projeto: Biblioteca do Pio
   PRIVACIDADE: tudo corre no navegador do visitante. As respostas do exame
   NUNCA são enviadas para fora: sem servidor, sem conta, sem cookies novos.
   Por omissão vivem só na memória da página e morrem ao fechar; só ficam
   neste aparelho (localStorage) se o visitante marcar «guardar».
   Base doutrinal: «Guia de confissão dos pecados modernos» (106 unidades). */
"use strict";

var LANGS = ["pt","es","en","it","fr"];
function linguaPagina(){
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

/* ---------- Estado (só memória; localStorage apenas se guardar) ---------- */
var CHAVE = "pio-confissao";
var estado = { tempo:"", respostas:{}, proposito:"", propositoLivre:"" };
var fraseAtual = 0;

function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function totalPerguntas(){ return GRUPOS.reduce(function(a,g){return a+g.q.length;},0); }

function mostrarPasso(n){
  [1,2,3,4].forEach(function(i){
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
  GRUPOS.forEach(function(g,gi){
    html += '<div class="conf-grupo"><h4>'+esc(g.t[LI])+'</h4>';
    g.q.forEach(function(q,qi){
      var id = gi+"-"+qi, nome = "conf-q-"+id;
      html += '<div class="conf-pergunta"><p>'+esc(q[LI])+'</p><div class="conf-respostas">'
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
}

function atualizarProgresso(){
  var ids = Object.keys(estado.respostas).filter(function(k){return estado.respostas[k].v;});
  var marcadas = ids.filter(function(k){return estado.respostas[k].v==="sim";}).length;
  var tot = totalPerguntas();
  var p = $("conf-progresso-texto"); if(p) p.textContent = T.progresso(ids.length,tot,marcadas);
  var b = $("conf-barra"); if(b) b.style.width = (tot? Math.round(ids.length*100/tot):0)+"%";
}

function construirPropositos(){
  var caixa = $("conf-propositos"); if(!caixa) return;
  var html = "";
  PROPOSITOS.forEach(function(p,i){
    html += '<label><input type="radio" name="conf-proposito" value="'+i+'"><span>'+esc(p[LI])+'</span></label>';
  });
  caixa.innerHTML = html;
  caixa.querySelectorAll('input[type=radio]').forEach(function(r){
    r.addEventListener("change",function(){ estado.proposito = r.value; guardarSePedido(); });
  });
}

function mostrarFrase(){
  var frases = CONTRICAO[L] || CONTRICAO.pt;
  fraseAtual = Math.max(0, Math.min(fraseAtual, frases.length-1));
  var f = $("conf-frase"); if(f) f.textContent = frases[fraseAtual];
  var c = $("conf-frase-conta"); if(c) c.textContent = T.frase(fraseAtual+1, frases.length);
  var b = $("conf-barra-cont"); if(b) b.style.width = Math.round((fraseAtual+1)*100/frases.length)+"%";
}

function marcadas(){
  var lista = [];
  GRUPOS.forEach(function(g,gi){
    g.q.forEach(function(q,qi){
      var r = estado.respostas[gi+"-"+qi];
      if(r && r.v==="sim") lista.push({grupo:g.t[LI], pergunta:q[LI], numero:(r.n||"").trim()});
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
  var prop = livre || (estado.proposito!=="" && PROPOSITOS[+estado.proposito] ? PROPOSITOS[+estado.proposito][LI] : "");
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
  html += '<p class="conf-nota">'+esc(T.resumoNota)+"</p>";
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
               propositoLivre:dados.propositoLivre||"" };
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
  estado = { tempo:"", respostas:{}, proposito:"", propositoLivre:"" };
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
  atualizarProgresso(); mostrarFrase(); montarResumo();
  var fim = $("conf-apagado");
  if(fim){ fim.textContent = T.apagado; fim.style.display = ""; }
  mostrarPasso(1);
}

function ligar(id, fn){ var el = $(id); if(el) el.addEventListener("click", fn); }

document.addEventListener("DOMContentLoaded", function(){
  construirExame();
  construirPropositos();
  mostrarFrase();
  atualizarProgresso();
  restaurar();
  [1,2,3,4].forEach(function(n){ ligar("conf-tab-"+n, function(){ mostrarPasso(n); }); });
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
  mostrarPasso(1);
});
