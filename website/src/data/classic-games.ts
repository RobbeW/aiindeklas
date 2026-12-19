import type { Language } from "./tracks.ts";

export const gameIds = ["rota", "latin", "greek"] as const;
export type GameId = typeof gameIds[number];
export const gamePath = (lang: Language, id: GameId) => {
  const slugs = {
    nl: { rota: "rota", latin: "latijnse-wordle", greek: "griekse-wordle" },
    en: { rota: "rota", latin: "latin-wordle", greek: "greek-wordle" }
  };
  return (lang === "nl" ? "/klassieke-talen/" : "/classics/") + slugs[lang][id];
};

export function classicGames(lang: Language) {
  const t = (nl: string, en: string) => lang === "en" ? en : nl;
  return [
    {
      id: "rota", title: "Rota", subject: t("Latijn · 2 spelers", "Latin · 2 players"),
      play: "https://robbew.github.io/rota/", repo: "rota",
      intro: t("Twee leerlingen, zes stenen en een rond speelbord. Meer heb je niet nodig voor een partijtje Rota. Al moet je in deze versie eerst nog even aan je tegenspeler vragen hoe het gaat. In het Latijn, uiteraard!",
        "Two pupils, six pieces and a round board. That’s all you need for a game of Rota. In this version, though, you’ll first have to ask your opponent how they’re doing. In Latin, of course!"),
      alt: t("Vijf stenen op het ronde speelbord van Rota. Het midden is nog vrij.", "Five pieces on the circular Rota board. The centre is still open."),
      heading: t("Vinco! Of was het vincis?", "Vinco! Or was it vincis?"),
      example: t("Het verschil tussen de eerste en de tweede persoon enkelvoud? Wel, ik vermoed dat je na een partijtje Rota liever ‘Vinco!’ (ik win) zegt dan ‘Vincis!’ (jij wint).", "‘I win!’ is probably what you’d like to say. In Latin that’s ‘Vinco!’ If the pupil opposite you got there first, you’ll need a different ending. ‘Vincis!’ means ‘You win!’"),
      steps: [
        [t("Salve!", "Salve!"),
          t("‘Salve! Mihi nomen est …’ Vul je naam aan. En hoe gaat het met je tegenspeler? ‘Quid agis?’", "‘Salve! Mihi nomen est …’ Fill in your name. And how’s your opponent doing? ‘Quid agis?’")],
        [t("Drie op een rij", "Three in a row"),
          t("Je krijgt elk drie stenen. Leg om de beurt een steen op een vrij punt. Wie als eerste drie stenen op een rij heeft, wint. Je moet wel door het midden van het bord!", "You each have three pieces. Take turns placing one on an empty spot. The first player to get three in a row wins. Your line does have to go through the centre!")],
        [t("Alle stenen op het bord en nog geen winnaar?", "All six pieces down and no winner?"),
          t("Dan spelen we gewoon verder. Schuif om de beurt één steen langs een lijn naar een vrij punt vlak ernaast. Na de partij krijg je nog een korte oefening Latijn.", "Keep playing! On your turn, slide one piece along a line to an empty neighbouring spot. There’s one more short Latin exercise after the game.")]
      ]
    },
    {
      id: "latin", title: t("Latijnse VVordle", "Latin Wordle"), subject: t("Latijn · woordenschat", "Latin · vocabulary"),
      play: "https://latijnwordle.netlify.app/", repo: "latijn_wordle",
      intro: t("Nog vijf minuten les en de boekentassen zijn al ingepakt? Tijd voor een spelletje Wordle! Alleen bestaat de woordenlijst van deze versie uit Latijnse woorden. Ook verbogen en vervoegde vormen tellen mee.", "Five minutes of class left and everyone’s already packed up? Time for a game of Wordle! In this version the words are Latin, and you’ll come across inflected forms too."),
      alt: t("De pogingen AMARE en FILIA. De tweede I in FILIA staat op de juiste plaats.", "The guesses AMARE and FILIA. The second I in FILIA is correctly placed."),
      heading: t("Een woord van vijf letters …", "A five-letter word …"),
      example: t("AMARE en FILIA, tot daar aan toe. Maar zou je ook meteen aan OCULI denken? Vind je het woord van de dag wat te moeilijk voor je leerlingen? Kies dan zelf een woord uit de woordenlijst van de voorbije les.", "AMARE and FILIA might spring to mind. But would you have thought of OCULI? If today’s word is a bit much for your class, pick one from the vocabulary you covered last lesson."),
      steps: [
        [t("Welk woord zoeken we?", "What’s today’s word?"),
          t("Tik een Latijns woord van vijf letters in en druk op Enter. Je krijgt zes pogingen om het woord van de dag te raden.", "Type a five-letter Latin word and press Enter. You have six guesses to find the word of the day.")],
        [t("Twee keer een I?", "Two of the same letter?"),
          t("Kijk even naar FILIA op het speelbord. De tweede I staat goed en kleurt paars. De eerste kleurt geel. We zoeken dus nog een plaatsje voor die I.", "Have a look at FILIA on the board. The second I is purple, so it’s in the right place. The first is yellow. We still need to find a home for that one.")],
        [t("En wat betekent dat nu?", "So what does it mean?"),
          t("Na afloop kan je het woord meteen opzoeken in Perseus. Wil je zelf een opgave maken? Klik op ‘Eigen woord’, vul vijf letters in en bezorg de link aan je leerlingen.", "When the game ends, you can look the word up in Perseus. To set a puzzle for your class, click ‘Eigen woord’, enter five letters and share the link.")]
      ]
    },
    {
      id: "greek", title: t("Griekse Wordle", "Greek Wordle"), subject: t("Oudgrieks · woordenschat", "Ancient Greek · vocabulary"),
      play: "https://griekswordle.netlify.app/", repo: "grieks_wordle",
      intro: t("Χαῖρε! Na de Latijnse Wordle kon een Griekse versie moeilijk uitblijven. En voor je het vraagt, je hoeft de toetsenborden van het computerlokaal niet te vervangen. Het Griekse alfabet staat onder het speelbord.", "Χαῖρε! After Latin Wordle, we really had to make a Greek version too. And before you ask, you can keep the keyboards in the computer room. The Greek alphabet is right there below the board."),
      alt: t("De Griekse woorden ΛΟΓΟΣ en ΚΑΛΟΣ. De gele alfa hoort elders in het woord.", "The Greek guesses ΛΟΓΟΣ and ΚΑΛΟΣ. The yellow alpha belongs in another position."),
      heading: t("ΛΟΓΟΣ. En nu?", "ΛΟΓΟΣ. What next?"),
      example: t("Ik begon met ΛΟΓΟΣ. Vijf vakjes en geen enkele gele of paarse letter! Met ΚΑΛΟΣ heb ik alvast één letter beet. De alfa staat wel nog op de verkeerde plaats.", "I tried ΛΟΓΟΣ first. Not a single letter in the word I’m looking for! With ΚΑΛΟΣ I’ve at least found one. The alpha is still in the wrong place, though."),
      steps: [
        [t("Hoe typ ik dat in?", "How do I type in Greek?"),
          t("Klik op de Griekse letters onderaan of gebruik je eigen Griekse toetsenbord. Over de accenten hoef je je voor dit spelletje geen zorgen te maken.", "Click the letters below the board or use your own Greek keyboard. You can leave the accents out for this game.")],
        [t("Zes pogingen", "Six guesses"),
          t("Vul vijf letters in en druk op Enter. Een paarse letter mag blijven staan. Een gele letter komt ook voor in het woord, maar hoort ergens anders thuis.", "Enter five letters and press Enter. Keep the purple letters where they are. Yellow letters belong in the word too, but somewhere else.")],
        [t("Liever zelf een woord kiezen?", "Want to choose the word yourself?"),
          t("Via ‘Eigen woord’ maak je een link aan voor je leerlingen. Zo krijgt iedereen hetzelfde woord voorgeschoteld. Na het spel kan je de Griekse woordvorm opzoeken in Perseus.", "Click ‘Eigen woord’ to make a link for your pupils. That way everyone gets the same puzzle. Afterwards you can look up the Greek word form in Perseus.")]
      ]
    }
  ] as const;
}
