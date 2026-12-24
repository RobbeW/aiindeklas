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
  htmlindeklas: "html-in-de-klas", slimme_vuilnisbak: "slimme-vuilnisbak", projectsocialmedia: "sociale-media", games: "zelflerende-games" };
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
    t("Plastic of papier? Leer een vuilnisbak afval herkennen aan de hand van foto’s. Zo ontdek je meteen hoe supervised learning werkt.",
      "Plastic or paper? Teach a bin to recognise rubbish from photos. It’s a good way to find out how supervised learning works."));
  const language = t("Taaltechnologie", "Language technology");
  const classics = t("Klassieke talen", "Classics");
  return [
    { path: t("/computationeel-denken", "/computational-thinking"),
      title: t("Computationeel denken", "Computational thinking"),
      intro: t("Begin met blokken, stuur elektronica aan en schrijf je eerste programma’s in JavaScript en Python.",
        "Start with blocks, control electronics and write your first programs in JavaScript and Python."),
      items: [
        platform("Blockly", "Blockly", t("Raakt je figuurtje uit het doolhof? Klik de blokken in elkaar en je ziet meteen waar je redenering spaak loopt.", "Can you get your character out of the maze? Snap the blocks together and you’ll soon see where your reasoning goes off track.")),
        { id: "arduino", title: "Arduino in de Klas", group: "", href: "", detail: t("In ontwikkeling · Nog even geduld! Straks programmeer je hier je eerste elektronische schakelingen.", "In development · Bear with me! Soon you’ll be programming your first electronic circuits here.") },
        platform("jsindeklas", "JavaScript", t("Dezelfde logica als bij je blokken, maar nu typ je alles zelf. Haakje vergeten? De foutmelding zet je weer op weg.", "The same logic as your blocks, only now you type everything yourself. Forgot a bracket? The error message gets you back on track.")),
        platform("htmlindeklas", "HTML", t("Bouw je eerste webpagina en zie ze verschijnen terwijl je typt.", "Build your first web page and watch it appear as you type.")),
        { id: "gamesindeklas", title: "Games in de Klas", group: "", href: "", detail: t("In ontwikkeling · Nog even laden! Straks bouw je hier je eigen game én de website die erbij hoort.", "In development · Still loading! Soon you’ll be building your own game here, and the website to go with it.") },
        platform("delphi", "Project Delphi", t("Python leer je door het te doen. Hier wachten meer dan 200 oefeningen die je meteen laten weten of je code klopt.", "You learn Python by doing it. More than 200 exercises are waiting here, and each one tells you straight away whether your code works.")),
        { id: "dodona", title: en ? "Dodona (NL)" : "Dodona", group: "", href: "https://dodona.be/nl/courses/2641/", detail: t("Klaar voor het echte werk? Op Dodona los je Python-oefeningen op, terwijl je leerkracht over je schouder meekijkt.", "Ready for the real thing? Solve Python exercises on Dodona while your teacher looks over your shoulder.") }
      ] },
    { path: t("/steam-projecten", "/steam-projects"), title: t("STEaM-projecten", "STEaM projects"),
      intro: t("Bouw een prototype, leg metingen vast en verdedig je conclusies met gegevens uit je eigen experiment.",
        "Build a prototype, record measurements and support your conclusions with evidence from your own experiment."),
      items: [
        platform("smartplants", "Smart Plants", t("Hoe weet je of een plant dorst heeft? Meten is weten! Steek een sensor in de potgrond en bouw je eigen plantmeter met Arduino.", "How do you know when a plant is thirsty? You measure it! Stick a sensor in the soil and build your own plant meter with Arduino.")),
        platform("robothand", t("Robothand", "Robotic Hand"), t("Buig je vinger en de robothand buigt mee. Daarvoor bouw je eerst zelf een handschoen vol sensoren.", "Bend your finger and the robotic hand bends along. But first you’ll have to build a glove full of sensors.")),
        platform("projectwind", t("Project Wind", "Wind Project"), t("Welke windmolen wekt de meeste energie op? Bouw er zelf een, zet hem in de wind en reken het na met een micro:bit.", "Which wind turbine generates the most energy? Build one yourself, put it in the wind and work it out with a micro:bit.")),
        bin,
        platform("projectfijnstof", t("Project Fijnstof", "Particulate Matter Project"), t("Hoe gezond is de lucht aan de schoolpoort? Ga zelf op onderzoek met een fijnstofsensor en verdedig je resultaten met een poster.", "How clean is the air at the school gate? Find out for yourself with a particulate matter sensor and defend your results with a poster."))
      ] },
    { path: aiPath(lang), title: t("AI-geletterdheid", "AI literacy"),
      intro: t("Onderzoek hoe AI leert, taal verwerkt en historische teksten en portretten tot leven brengt.",
        "Explore how AI learns, processes language and brings historical texts and portraits to life."),
      items: [
        // The site is in Dutch only, so both languages open the same page.
        { id: "projectsocialmedia", title: t("Sociale media", "Social Media (NL)"), group: "Machine learning", href: "https://robbew.github.io/projectsocialmedia/",
          detail: t("Waarom krijg jij net die post te zien? Scrol door een feed, bekijk je dataspoor en reken het zelf na.", "Why did you get to see that particular post? Scroll through a feed, look at your data trail and do the maths yourself.") },
        platform("games", t("Zelflerende Games", "Self-learning Games"), t("Kan jij een computer Flappy Bird leren spelen? Doe het eerst zelf voor. Daarna oefent hij verder met beloningen en straffen. Dat heet reinforcement learning.", "Can you teach a computer to play Flappy Bird? Show it how it’s done first. Then it practises on its own with rewards and penalties. That’s called reinforcement learning."), "Machine learning"),
        { ...bin, group: "Machine learning" },
        project("sentiment", t("Sentimentanalyse", "Sentiment analysis"), language),
        project("voice", t("Stemklonen", "Voice cloning"), language),
        project("emperors", t("Romeinse keizers", "Roman emperors"), classics),
        project("tacitus", "Tacitus", classics),
        project("aeneas", "Aeneas", classics)
      ] }
  ];
}
