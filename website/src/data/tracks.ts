export const hubs = { nl: "/leerlijn", en: "/projects" };
export type Language = keyof typeof hubs;
export type Resource = { id: string; title: string; detail: string; href: string; group: string; pending?: boolean };

export const aiSlugs = {
  aeneas: { nl: "aeneas", en: "aeneas" },
  tacitus: { nl: "tacitus", en: "tacitus" },
  emperors: { nl: "romeinse-keizers", en: "roman-emperors" },
  sentiment: { nl: "sentimentanalyse", en: "sentiment-analysis" },
  voice: { nl: "stemklonen", en: "voice-cloning" }
} as const;
// Existing /projects fragment links keep working after the catalogue migration.
const anchors: Record<string, string> = { Blockly: "blockly", jsindeklas: "javascript-in-de-klas",
  htmlindeklas: "html-in-de-klas", slimme_vuilnisbak: "slimme-vuilnisbak", games: "zelflerende-games" };
export const resourceAnchor = (id: string) => anchors[id] ?? id;

export type AiTopic = keyof typeof aiSlugs;
export const aiTopics = Object.keys(aiSlugs) as AiTopic[];
export const aiPath = (lang: Language) => lang === "en" ? "/ai-literacy" : "/ai-geletterdheid";
export const topicPath = (lang: Language, id: AiTopic) => aiPath(lang) + "/" + aiSlugs[id][lang];

export function catalogue(lang: Language) {
  const en = lang === "en";
  const t = (nl: string, english: string) => en ? english : nl;
  function platform(id: string, title: string, detail: string, group = ""): Resource {
    const path = id === "games" ? "aiindeklas/zelflerende-games" : id;
    return { id, title, detail, group, href: "https://robbew.github.io/" + path + "/" + (en ? "en.html" : "") };
  }
  function project(id: AiTopic, title: string, group: string): Resource {
    const descriptions = {
      sentiment: t("Lekkere drankjes, maar niets voor de chauffeur. Is de klant nu tevreden of niet? In drie notebooks laten we de computer recensies, motivatiebrieven en reacties op sociale media beoordelen.",
        "Lovely drinks, but nothing for the designated driver. Would you call that a positive review? In three notebooks we let a computer try its hand at rating reviews, cover letters and comments on social media."),
      voice: t("Hoe lang zou je mij moeten laten voorlezen om mijn stem te klonen? Een hoofdstuk uit mijn boek? Een bladzijde? Voor de uitspraakopdracht in deze notebook volstaan een vijftiental seconden.",
        "How much of my book would I have to read aloud for you to clone my voice? A chapter? A page? For the reading exercise in this notebook, about fifteen seconds will do."),
      aeneas: t("‘Kan dat ook in het Latijn?’ Die vraag kreeg ik tijdens mijn nascholingen over Ithaca, ons AI-model voor Griekse inscripties. Intussen kan ik daar volmondig ‘ja’ op antwoorden. Maak kennis met Aeneas!",
        "‘Can we do this in Latin too?’ Teachers kept asking me that during workshops on Ithaca, our AI model for Greek inscriptions. I can finally give them a very definite yes. Meet Aeneas!"),
      tacitus: t("De moord op Agrippina kennen we uit de Annalen van Tacitus. Maar wat zou haar zoon Nero daar zelf over vertellen? En zou Seneca hetzelfde verhaal brengen? In dit lesproject laten we de personages zelf aan het woord.",
        "Tacitus tells us about Agrippina’s murder in his Annals. What would her son Nero have to say about it? And would Seneca tell the same story? This time we’ll let the characters do the talking."),
      emperors: t("Stel dat Caligula vandaag je klas binnenstapt. Wat zou hij zeggen? Je leerlingen zoeken een citaat van een Romeinse keizer op, oefenen het in het Latijn en geven daarna de keizer zelf het woord.",
        "Imagine Caligula walking into your classroom today. What would he say? Your pupils look up a quote from a Roman emperor, practise it in Latin and then let the emperor speak for himself.")
    };
    return { id, title, detail: descriptions[id], group, href: topicPath(lang, id) };
  }
  const bin = platform("slimme_vuilnisbak", t("Slimme Vuilnisbak", "Smart Bin"),
    t("Train een beeldherkenner met gelabelde foto’s en stuur een Arduino aan met supervised learning.",
      "Use supervised learning to classify labelled photos and control an Arduino."));
  const language = t("Taaltechnologie", "Language technology");
  const classics = t("Klassieke talen", "Classics");
  return [
    { path: t("/computationeel-denken", "/computational-thinking"),
      title: t("Computationeel denken", "Computational thinking"),
      intro: t("Begin met blokken, stuur elektronica aan en schrijf je eerste programma’s in JavaScript en Python.",
        "Start with blocks, control electronics and write your first programs in JavaScript and Python."),
      items: [
        platform("Blockly", "Blockly", t("Los doolhoven op met stappen, keuzes en herhalingen.", "Solve mazes with sequences, decisions and loops.")),
        { id: "arduino", title: "Arduino in de Klas", group: "", href: "", detail: t("In ontwikkeling · Leer elektronische schakelingen programmeren.", "In development · Learn to program electronic circuits.") },
        platform("jsindeklas", "JavaScript", t("Zet de logica van je blokken om in code en test de uitvoer.", "Turn block logic into code and test the output.")),
        platform("delphi", "Project Delphi", t("Oefen Python stap voor stap in je browser.", "Practise Python step by step in your browser.")),
        { id: "dodona", title: en ? "Dodona (NL)" : "Dodona", group: "", href: "https://dodona.be/nl/courses/2641/", detail: t("Werk aan Python-oefeningen met opvolging.", "Work through Python exercises with progress tracking.") },
        platform("htmlindeklas", "HTML", t("Zijtraject · Geef een webpagina structuur met HTML.", "Optional path · Structure a web page with HTML."))
      ] },
    { path: t("/steam-projecten", "/steam-projects"), title: t("STEaM-projecten", "STEaM projects"),
      intro: t("Bouw een prototype, leg metingen vast en verdedig je conclusies met gegevens uit je eigen experiment.",
        "Build a prototype, record measurements and support your conclusions with evidence from your own experiment."),
      items: [
        platform("smartplants", "Smart Plants", t("Kalibreer een bodemvochtsensor met Arduino.", "Calibrate a soil moisture sensor with Arduino.")),
        platform("robothand", t("Robothand", "Robotic Hand"), t("Laat servomotoren de beweging van je vingers volgen.", "Make servo motors follow your finger movements.")),
        platform("projectwind", t("Project Wind", "Wind Project"), t("Bouw een windmolen en meet spanning en stroom met een micro:bit.", "Build a turbine and measure voltage and current with a micro:bit.")),
        bin,
        platform("projectfijnstof", t("Project Fijnstof", "Particulate Matter Project"), t("Meet de luchtkwaliteit en presenteer je onderzoek op een poster.", "Measure air quality and present your research on a poster."))
      ] },
    { path: aiPath(lang), title: t("AI-geletterdheid", "AI literacy"),
      intro: t("Onderzoek hoe AI leert, taal verwerkt en historische teksten en portretten tot leven brengt.",
        "Explore how AI learns, processes language and brings historical texts and portraits to life."),
      items: [
        platform("games", t("Zelflerende Games", "Self-learning Games"), t("Ontdek reinforcement learning door een spel te spelen en het effect van beloningen te testen.", "Explore reinforcement learning by playing a game and testing how rewards influence behaviour."), "Machine learning"),
        { ...bin, group: "Machine learning" },
        project("sentiment", t("Sentimentanalyse", "Sentiment analysis"), language),
        project("voice", t("Stemklonen", "Voice cloning"), language),
        project("emperors", t("Romeinse keizers", "Roman emperors"), classics),
        project("tacitus", "Tacitus", classics),
        project("aeneas", "Aeneas", classics)
      ] }
  ];
}
