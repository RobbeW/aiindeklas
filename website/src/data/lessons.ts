import tablets from "../assets/migrated/0b/0bd594993c3283101df138cf02b90fd5479748311c7ff44c6657eba61fb10dd7-w1600.webp";
import cast from "../assets/migrated/e4/e4e7353afa3a53de1243503e11dabf75228074aa522ea6857a5f0b3ea26acf71-w1417.webp";
import emperor from "../assets/lessons/marcus-aurelius.webp";
import opinion from "../assets/migrated/73/7388023221688a618642e1576147b1c1d81afebca889ab4ea1cd6442b2956b71-w1600.webp";
import mic from "../assets/migrated/b5/b5c9a04928ce98e4700511977d59fe4ea9155f31c28dfdabf6567f1b198564ec-w1600.webp";
import type { AiTopic, Language } from "./tracks";

export function lesson(lang: Language, id: AiTopic) {
  const t = (nl: string, en: string) => lang === "en" ? en : nl;
  const step = (title: string, body: string) => ({ title, body });
  const lessons = {
    sentiment: {
      cover: opinion,
      alt: t("Een glimlach in het melkschuim van een kop koffie.", "A smile in the foam of a cup of coffee."),
      article: "/onderwijs/taalalgoritmes-en-sentimentsanalyse",
      heading: t("En hoeveel punten geef je daarvoor?",
        "What score would you give it?"),
      steps: [
        step(t("Recensies en jongerentaal",
            "Reviews and slang"),
          t("We beginnen met een voorbeeldrecensie. Daarna is het aan jou. Schrijf zelf een recensie en kijk welke woorden de score doen stijgen of dalen. En hoe goed is onze computer mee met de taal van je leerlingen? Je kan de woordenlijst gelukkig zelf aanpassen.",
            "We start with a sample review. Then it’s your turn. Write one yourself and see which words push the score up or down. How well does the computer understand the slang your pupils use? Luckily, you can edit the word list yourself.")),
        step(t("Motivatiebrieven",
            "Cover letters"),
          t("Zou je op die manier ook beslissen wie je uitnodigt voor een sollicitatiegesprek? We zetten de scores van een voorbeeldbrief, je eigen brief en brieven van GPT in een grafiek. Pas de woordenlijst aan en laat de brieven nog eens beoordelen.",
            "Would you use those scores to decide whom to invite for a job interview? We plot the scores for a sample letter, your own letter and letters written by GPT. Edit the word list and see what happens to the scores.")),
        step(t("Reacties op sociale media",
            "Social media comments"),
          t("Voor drie reacties op sociale media stel je zelf een woordenlijst samen. Je krijgt er deze keer een assistent bij. AI helpt je de lijst aan te vullen. Zijn jullie het ook eens over de reacties?",
            "This time you put together a word list for three social media comments. You get a little help from AI to fill in the gaps. Now compare your verdicts on the comments. Do you agree?"))
      ],
      note: t("Een klant van TropicalTwist waant zich bij elke slok in de Caraïben. Alleen had die ook graag iets zonder alcohol op de kaart gezien. Veel succes om dat in één cijfer te vatten!",
        "Our reviewer at TropicalTwist is transported to the Caribbean with every sip. There’s just one snag. A few alcohol-free options on the menu would have been nice. Good luck putting a single number on that!")
    },
    voice: {
      cover: mic,
      alt: t("Een microfoon voor een stemopname.", "A microphone for recording speech."),
      article: t("/onderwijs/hey-siri-kloon-mijn-stem-2025", "/education/hey-siri-clone-my-voice"),
      heading: t("Mag ik jouw stem even lenen?",
        "May I borrow your voice?"),
      steps: [
        step(t("Even voorlezen",
            "A short reading"),
          t("In de notebook staat een korte tekst voor je klaar. Lees die rustig voor en neem je stem op. Heb je de tekst al ingesproken? Dan kan je de opname ook opladen.",
            "You’ll find a short passage in the notebook. Read it aloud at your usual pace and record yourself. Already have a recording of the passage? You can upload it too.")),
        step(t("Een dialoogje met twee stemmen",
            "A dialogue for two"),
          t("Voor een dialoog heb je uiteraard een tweede stem nodig. Laad voor elke spreker een opname op. Tik je dialoog in, kies bij elke repliek wie aan het woord is en beluister het resultaat.",
            "For a dialogue you’ll need a second voice, of course. Upload a recording for each speaker, type in the lines and choose who says what. Then have a listen.")),
        step(t("Klink ik echt zo?",
            "Do I really sound like that?"),
          t("Misschien herken je je stem meteen. Maar waar legt je digitale evenbeeld de klemtoon? En wat doet het met getallen, afkortingen en anderstalige woorden? Noteer in de notebook waar het misliep en hoe je dat verklaart.",
            "You might recognise your voice straight away. But which syllables does your double stress? How does it cope with numbers, abbreviations and words in other languages? Note what went wrong in the notebook and why you think it happened."))
      ],
      note: t("Die vraag stel je dus vóór je op de opnameknop drukt. Gebruik je eigen stem of die van iemand die je uitdrukkelijk toestemming gaf om de stem te klonen.",
        "Ask that question before you press record. Use your own voice or get the speaker’s explicit permission to clone theirs.")
    },
    aeneas: {
      cover: tablets,
      alt: t("Lesbundels over Aeneas met een houten schrijftafeltje.", "Aeneas workbooks and a wooden writing tablet."),
      article: t("/onderwijs/voorspel-het-verleden-aeneas", "/education/predicting-the-past-aeneas"),
      heading: t("Hoe zeker is Aeneas?",
        "How sure is Aeneas?"),
      steps: [
        step(t("Aan de slag met een inscriptie",
            "Working with an inscription"),
          t("Neem de Latijnse tekst over in de notebook, spaties inbegrepen. Voor elke ontbrekende letter vul je een vraagteken in. Ken je de lengte van de lacune niet, dan volstaat één hekje.",
            "Enter the Latin text in the notebook, spaces and all. Type a question mark for each missing letter. If you don’t know the length of a gap, a single # will do.")),
        step(t("Waar en wanneer?",
            "Where and when?"),
          t("Waar zou die tekst vandaan komen? En hoe oud is die? Aeneas stelt een aantal regio’s en periodes voor. Aan de markeringen in de tekst zie je welke tekens meewegen bij het dateren van de inscriptie.",
            "Where might the text come from? And how old is it? Aeneas suggests possible regions and dates. The highlighted characters show you which parts of the text influenced the dating.")),
        step(t("Hoe zou je de tekst aanvullen?",
            "How might the text have read?"),
          t("Aeneas geeft je verschillende voorstellen om de tekst aan te vullen. Welke formuleringen komen ook elders voor? In het laatste deel van de notebook zoek je naar gelijkaardige passages in andere inscripties.",
            "Aeneas suggests several ways to fill the gaps. Do any of those turns of phrase crop up elsewhere? The last part of the notebook lets you look for similar passages in other inscriptions."))
      ],
      note: t("Wie al eens een Latijnse inscriptie probeerde te ontcijferen, weet dat er wel eens een letter ontbreekt. Of een hele regel. Wat stond er dan? Aeneas doet een aantal voorstellen. Welke aanvulling het meest aannemelijk is, blijft voer voor discussie.",
        "If you’ve ever tried to decipher a Latin inscription, you’ll know that the occasional letter can go missing. Sometimes a whole line. What did it say? Aeneas suggests several readings. Which one makes the most sense is still up for debate.")
    },
    tacitus: {
      cover: cast,
      alt: t("De personages uit het verhaal over Agrippina, onder wie Nero en Poppaea.", "Characters in Agrippina’s story, including Nero and Poppaea."),
      article: t("/onderwijs/ai-en-latijn-breng-tacitus-tot-leven", "/education/ai-latin-bring-tacitus-to-life"),
      heading: t("Wie leest welk stukje?",
        "Who reads which passage?"),
      steps: [
        step(t("Nero, Poppaea of toch Seneca?",
            "Nero, Poppaea or perhaps Seneca?"),
          t("Kies een personage. In boek XIV van de Annalen lees je welke rol jouw personage speelde in de gebeurtenissen rond de moord op Agrippina. Je krijgt de fragmenten in het Latijn en in het Nederlands.",
            "Pick a character. The passages from Book 14 of the Annals tell you what part your character played in the events surrounding Agrippina’s murder. You’ll have the Latin text and a Dutch translation.")),
        step(t("Wat zou je zelf zeggen?",
            "What would you say?"),
          t("Vat je fragmenten samen in de directe rede. Jij bent nu even Nero, Poppaea of Seneca. Verwerk Latijnse woorden in je tekst en neem je vertolking op met de webcam. Verzorg je uitspraak, ook die van het Latijn!",
            "Retell your passages in direct speech. For now, you’re Nero, Poppaea or Seneca. Work Latin words into your script and record yourself on the webcam. Mind your pronunciation, Latin included!")),
        step(t("Tien personages, één verhaal",
            "Ten characters, one story"),
          t("In de notebook kies je het portret van je personage. AI zorgt ervoor dat Nero, Poppaea of Seneca jouw tekst brengt, met jouw stem. Elk personage vertelt het verhaal vanuit het eigen perspectief. Voor wie krijg je sympathie? En wie geloof je voor geen haar?",
            "Choose your character’s portrait in the notebook. AI lets Nero, Poppaea or Seneca deliver your text, in your voice. Each of them tells the story from their own point of view. Who wins your sympathy? And who don’t you believe for a second?"))
      ],
      note: t("Welke fragmenten je leest, hangt af van het personage dat je kiest. Zet je de filmpjes van je leerlingen achteraf in de juiste volgorde, dan vertellen ze samen het verhaal van de moord op Agrippina.",
        "There are ten characters to choose from, each with a selection of passages. Put the clips in chronological order afterwards and you get to hear your pupils tell the story, one character at a time.")
    },
    emperors: {
      cover: emperor,
      alt: t("Marmeren beeld van keizer Marcus Aurelius tegen een donkere achtergrond.", "Marble statue of the emperor Marcus Aurelius against a dark background."),
      article: t("/onderwijs/ai-klassieke-talen-breng-de-romeinse-keizers-tot-leven", "/education/ai-klassieke-talen-breng-de-romeinse-keizers-tot-leven-xyfsa"),
      heading: "Oderint, dum metuant",
      steps: [
        step(t("Kies een keizer en zijn citaat",
            "Choose an emperor and his words"),
          t("Augustus, Nero of toch Caligula? Kies een keizer en ga op zoek naar iets wat hij gezegd zou hebben. Wat betekent het citaat? In welke situatie sprak hij die woorden? En van welke auteur weten we dat eigenlijk?",
            "Augustus, Nero or perhaps Caligula? Choose an emperor and look for something he is supposed to have said. What does the quote mean? What was going on at the time? And which author do we have to thank for it?")),
        step(t("Verzorg je Latijn",
            "Work on your Latin"),
          t("Lees het citaat luidop tot het vlot klinkt. Let op je uitspraak en denk ook na over de toon. Een keizer die dreigt, klinkt nu eenmaal anders dan een keizer die grapt. Klaar? Dan neem je jezelf op met de webcam.",
            "Read the quote aloud until it flows. Mind your pronunciation and think about the tone as well. An emperor making a threat doesn’t sound like an emperor making a joke. Ready? Record yourself on the webcam.")),
        step(t("De keizer heeft het woord",
            "The emperor has the floor"),
          t("In de notebook kies je het portret van je keizer. Met wat hulp van AI spreekt hij jouw Latijn uit. Praat er daarna samen over in de klas. Als je een keizer zo makkelijk woorden in de mond legt, hoe zit dat dan met de filmpjes op je sociale media?",
            "Choose your emperor’s portrait in the notebook. With a little help from AI, he speaks your Latin. Then talk about it in class. If it’s that easy to put words in an emperor’s mouth, what about the videos in your social media feed?"))
      ],
      note: t("‘Laat ze me haten, als ze me maar vrezen.’ Volgens Suetonius nam Caligula die woorden graag in de mond. Hij had ze niet eens zelf bedacht, want ze komen uit een oude tragedie. Zo schuilt er achter een kort citaat al snel een heel verhaal.",
        "‘Let them hate me, so long as they fear me.’ According to Suetonius, Caligula was fond of saying so. The line wasn’t even his own. It comes from an old tragedy. Even a short quote can have quite a story behind it.")
    }
  };
  return lessons[id];
}
