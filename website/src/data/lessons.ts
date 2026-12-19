import tablets from "../assets/migrated/0b/0bd594993c3283101df138cf02b90fd5479748311c7ff44c6657eba61fb10dd7-w1600.webp";
import cast from "../assets/migrated/e4/e4e7353afa3a53de1243503e11dabf75228074aa522ea6857a5f0b3ea26acf71-w1417.webp";
import faces from "../assets/migrated/01/01c72af4a46fc9bd6fb187e47da0b329473578156f43dce5eb1a3230b025b018-w1600.webp";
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
        step(t("En nu de deepfake",
            "And now for the deepfake"),
          t("In de notebook kies je het portret dat bij je personage hoort. Naast je eigen opname en het portret verschijnt het resultaat. Daarin zie je hoe LivePortrait jouw mimiek op het gezicht van je personage overbrengt.",
            "Choose your character’s portrait in the notebook. Alongside your recording and the portrait you’ll see the result. LivePortrait has given your character your very own facial expressions."))
      ],
      note: t("Welke fragmenten je leest, hangt af van het personage dat je kiest. Zet je de filmpjes van je leerlingen achteraf in de juiste volgorde, dan vertellen ze samen het verhaal van de moord op Agrippina.",
        "There are ten characters to choose from, each with a selection of passages. Put the clips in chronological order afterwards and you get to hear your pupils tell the story, one character at a time.")
    },
    emperors: {
      cover: faces,
      alt: t("Digitale keizerportretten naast de persoon die de mimiek voordoet.", "Digital imperial portraits alongside the person performing the expressions."),
      article: t("/onderwijs/ai-klassieke-talen-breng-de-romeinse-keizers-tot-leven", "/education/ai-klassieke-talen-breng-de-romeinse-keizers-tot-leven-xyfsa"),
      heading: t("Even keizer van Rome",
        "A brief reign as emperor"),
      steps: [
        step(t("Van wie is die glimlach?",
            "Whose smile is it?"),
          t("In de notebook vind je een filmpje van Heliogabalus. Kijk even naar de mond en de ogen van de persoon in de stuurvideo. Herken je die bewegingen bij de keizer?",
            "There’s a clip of Heliogabalus in the notebook. Watch the eyes and mouth of the person in the original recording. Can you spot the same movements on the emperor’s face?")),
        step(t("Zelf voor de webcam",
            "Your turn in front of the webcam"),
          t("Neem een filmpje op en kies een keizer uit de lijst. Hou je gezicht goed in beeld. Liever eerst even uitproberen? Er staat ook een voorbeeldvideo klaar. Je kan ook een eigen filmpje en portret opladen.",
            "Record a clip and choose an emperor from the list. Keep your face clearly in view. Want to try it out first? There’s a sample video in the notebook. You can also upload your own clip and portrait.")),
        step(t("Wat krijg je te zien?",
            "What do you see on screen?"),
          t("Links zie je je opname, in het midden het portret en rechts het resultaat. Tevreden met je keizerlijke optreden? Kies dan nog een achtergrond en download je filmpje.",
            "Your recording is on the left, the portrait is in the middle and the animation is on the right. Happy with your imperial performance? Choose a background and download your clip."))
      ],
      note: t("Of Heliogabalus ook zo met zijn ogen knipperde? Geen idee. Wat je in het filmpje ziet, is de mimiek van de persoon voor de webcam. Het AI-model LivePortrait neemt die over en past ze toe op het portret.",
        "Did Heliogabalus really blink like that? I haven’t a clue. The expressions belong to the person in the recording. LivePortrait picks up those movements and applies them to the portrait.")
    }
  };
  return lessons[id];
}
