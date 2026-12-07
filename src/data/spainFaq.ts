/**
 * Questions about the Spain programme. Shown on the page and emitted as
 * FAQPage schema from the route, so both always say the same thing.
 *
 * Every answer only restates facts already on the Spain page: change them
 * together.
 */
export type SpainFaq = { q: string; a: string };

export const SPAIN_FAQ: Record<"es" | "en" | "it" | "de", SpainFaq[]> = {
  es: [
    {
      q: "¿Qué es el programa de temporada en el fútbol español?",
      a: "Es una temporada completa dentro de un club real de España o Portugal, en alianza con Prime Play. Entrenas cada día con el cuerpo técnico del club, compites en liga federada y vives en una residencia deportiva. No es un campus ni una prueba de una semana.",
    },
    {
      q: "¿Quién puede participar?",
      a: "Jugadores de entre 16 y 23 años que quieran competir en Europa, ganar exposición ante ojeadores y entrenadores profesionales y comprometerse con una temporada de desarrollo intensivo.",
    },
    {
      q: "¿En qué clubes se juega?",
      a: "El programa principal está en el CF Talavera de la Reina, a una hora de Madrid. Los clubes de destino y competición incluyen también el C.E. Sabadell, el Sport Extremadura (Badajoz) y el C.F. Os Marialvas en Portugal.",
    },
    {
      q: "¿Qué incluye el programa?",
      a: "Residencia deportiva durante toda la temporada, alimentación completa supervisada por nutricionistas, entrenamiento diario, seguro médico, seguimiento individual con informes de rendimiento y apoyo completo con el visado y la documentación.",
    },
    {
      q: "¿Me ayudáis con el visado para jugar en España?",
      a: "Sí. La gestión de visados está incluida: te acompañamos en los trámites y la documentación necesarios para tu temporada.",
    },
    {
      q: "¿Cómo puedo aplicar?",
      a: "Rellena la solicitud del programa. El proceso empieza con una evaluación gratuita de tu perfil y las plazas son limitadas cada temporada.",
    },
  ],
  en: [
    {
      q: "What is the season in Spanish football programme?",
      a: "It is a full season inside a real club in Spain or Portugal, in partnership with Prime Play. You train every day with the club's coaching staff, play in a federated league and live in a sports residence. It is not a camp or a one-week trial.",
    },
    {
      q: "Who can take part?",
      a: "Players aged 16 to 23 who want to compete in Europe, get exposure to professional scouts and coaches, and commit to a season of intensive development.",
    },
    {
      q: "Which clubs will I play for?",
      a: "The main programme is based at CF Talavera de la Reina, an hour from Madrid. Destination and competition clubs also include C.E. Sabadell, Sport Extremadura (Badajoz) and C.F. Os Marialvas in Portugal.",
    },
    {
      q: "What is included?",
      a: "A sports residence for the whole season, a full meal plan supervised by nutritionists, daily training, medical insurance, individual follow-up with performance reports, and full support with visas and paperwork.",
    },
    {
      q: "Do you help with the visa to play in Spain?",
      a: "Yes. Visa management is included: we support you through the paperwork and documents your season requires.",
    },
    {
      q: "How do I apply?",
      a: "Fill in the programme application. It all starts with a free evaluation of your profile, and places are limited each season.",
    },
  ],
  it: [
    {
      q: "Che cos'è il programma di una stagione nel calcio spagnolo?",
      a: "È una stagione completa all'interno di un club vero in Spagna o Portogallo, in collaborazione con Prime Play. Ti alleni ogni giorno con lo staff tecnico del club, giochi in un campionato federale e vivi in una residenza sportiva. Non è un camp né un provino di una settimana.",
    },
    {
      q: "Chi può partecipare?",
      a: "Giocatori tra i 16 e i 23 anni che vogliono competere in Europa, farsi vedere da osservatori e allenatori professionisti e impegnarsi in una stagione di sviluppo intensivo.",
    },
    {
      q: "In quali club si gioca?",
      a: "Il programma principale ha sede al CF Talavera de la Reina, a un'ora da Madrid. Tra i club di destinazione ci sono anche il C.E. Sabadell, lo Sport Extremadura (Badajoz) e il C.F. Os Marialvas in Portogallo.",
    },
    {
      q: "Che cosa è incluso?",
      a: "Residenza sportiva per tutta la stagione, vitto completo seguito da nutrizionisti, allenamento quotidiano, assicurazione medica, monitoraggio individuale con report di rendimento e pieno supporto per visto e documenti.",
    },
    {
      q: "Mi aiutate con il visto per giocare in Spagna?",
      a: "Sì. La gestione del visto è inclusa: ti seguiamo nelle pratiche e nei documenti necessari per la tua stagione.",
    },
    {
      q: "Come posso candidarmi?",
      a: "Compila la candidatura al programma. Tutto parte da una valutazione gratuita del tuo profilo e i posti sono limitati ogni stagione.",
    },
  ],
  de: [
    {
      q: "Was ist das Programm „Eine Saison im spanischen Fußball“?",
      a: "Eine ganze Saison in einem echten Verein in Spanien oder Portugal, in Partnerschaft mit Prime Play. Du trainierst täglich mit dem Trainerstab des Vereins, spielst in einer Verbandsliga und wohnst in einer Sportresidenz. Es ist kein Camp und kein einwöchiges Probetraining.",
    },
    {
      q: "Wer kann teilnehmen?",
      a: "Spieler zwischen 16 und 23 Jahren, die in Europa spielen, von Profi-Scouts und -Trainern gesehen werden und sich auf eine Saison intensiver Entwicklung einlassen wollen.",
    },
    {
      q: "Bei welchen Vereinen spiele ich?",
      a: "Das Hauptprogramm ist beim CF Talavera de la Reina, eine Stunde von Madrid. Zu den Ziel- und Wettbewerbsvereinen gehören auch C.E. Sabadell, Sport Extremadura (Badajoz) und C.F. Os Marialvas in Portugal.",
    },
    {
      q: "Was ist inbegriffen?",
      a: "Eine Sportresidenz für die ganze Saison, volle Verpflegung unter Aufsicht von Ernährungsberatern, tägliches Training, Krankenversicherung, individuelle Betreuung mit Leistungsberichten und volle Unterstützung bei Visum und Unterlagen.",
    },
    {
      q: "Helft ihr mir beim Visum, um in Spanien zu spielen?",
      a: "Ja. Die Visumsabwicklung ist inbegriffen: Wir begleiten dich bei allen Formalitäten und Unterlagen für deine Saison.",
    },
    {
      q: "Wie bewerbe ich mich?",
      a: "Fülle die Programmbewerbung aus. Alles beginnt mit einer kostenlosen Bewertung deines Profils, und die Plätze sind jede Saison begrenzt.",
    },
  ],
};
