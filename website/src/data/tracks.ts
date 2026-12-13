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
    return { id, title, detail: t("Wordt verwacht", "Coming soon"), group, pending: true, href: topicPath(lang, id) };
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
      intro: t("Vergelijk leren uit beloningen met leren uit voorbeelden.",
        "Compare learning from rewards with learning from examples."),
      items: [
        platform("games", t("Zelflerende Games", "Self-learning Games"), t("Ontdek reinforcement learning door een spel te spelen en het effect van beloningen te testen.", "Explore reinforcement learning by playing a game and testing how rewards influence behaviour."), "Machine learning"),
        { ...bin, group: "Machine learning" },
        { id: "generative", title: "ChatGPT", detail: t("Test hoe je vraag het antwoord beïnvloedt.", "Test how changing a prompt affects the answer."), group: t("Generatieve AI", "Generative AI"), href: t("/onderwijs/chatgpt-in-de-klas", "/education/chatgpt-in-the-classroom") },
        project("sentiment", t("Sentimentanalyse", "Sentiment analysis"), language),
        project("voice", t("Stemklonen", "Voice cloning"), language),
        project("aeneas", "Aeneas", classics),
        project("tacitus", "Tacitus", classics),
        project("emperors", t("Romeinse keizers", "Roman emperors"), classics)
      ] }
  ];
}
