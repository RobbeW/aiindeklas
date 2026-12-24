// The learning pathways as a transit map. tracks.ts owns titles, texts, order and links; this file adds the position of
// each stop and what a class needs there. Needs and skills come from the projects' own pages and notebooks.
import { catalogue, type Language, type Resource } from "./tracks.ts";

type Text = readonly [nl: string, en: string];
type Stop = { needs?: Text; skills?: Text; at: readonly [x: number, y: number]; label?: "above" | "right" };

const browser: Text = ["Enkel een browser", "Just a browser"];
const colab: Text = ["Een browser en Google Colab", "A browser and Google Colab"];
const webcam: Text = ["Google Colab en een webcam", "Google Colab and a webcam"];

/** Coordinates in the 1180 × 392 drawing below. */
export const stops: Record<string, Stop> = {
  Blockly: { at: [70, 92], needs: browser, skills: ["Sequentie, selectie en herhaling", "Sequence, selection and repetition"] },
  arduino: { at: [270, 92] },
  jsindeklas: { at: [470, 92], needs: browser, skills: ["Code schrijven, uitvoeren en bijsturen", "Writing, running and correcting code"] },
  delphi: { at: [690, 92], needs: ["Enkel een browser, zonder account", "Just a browser, no account"], skills: ["Variabelen, voorwaarden en lussen in Python", "Variables, conditions and loops in Python"] },
  dodona: { at: [910, 92], needs: ["Een browser en Dodona", "A browser and Dodona"], skills: ["Python oefenen met opvolging door de leerkracht", "Practising Python while the teacher follows progress"] },
  htmlindeklas: { at: [690, 34], label: "right", needs: ["Enkel een browser, zonder account", "Just a browser, no account"], skills: ["Webpagina’s structureren met tekst, lijsten en media", "Structuring web pages with text, lists and media"] },
  smartplants: { at: [70, 212], needs: ["Arduino Uno, bodemvochtsensor en een plant", "Arduino Uno, a soil moisture sensor and a plant"], skills: ["Een sensor kalibreren en meetdata verzamelen", "Calibrating a sensor and collecting data"] },
  robothand: { at: [230, 212], needs: ["Arduino, flexsensoren en vijf servomotoren", "Arduino, flex sensors and five servo motors"], skills: ["Sensorwaarden omzetten in beweging", "Turning sensor values into movement"] },
  projectwind: { at: [390, 212], needs: ["Een micro:bit en een zelfgebouwde windmolen. Er is ook een demomodus zonder hardware.", "A micro:bit and a home-made turbine. There’s also a demo mode without hardware."], skills: ["Elektrische grootheden meten en proeven vergelijken", "Measuring electrical quantities and comparing tests"] },
  slimme_vuilnisbak: { at: [560, 212], label: "above", needs: ["Een camera en een Arduino of micro:bit", "A camera and an Arduino or micro:bit"], skills: ["Data labelen en een model testen", "Labelling data and testing a model"] },
  projectfijnstof: { at: [770, 212], needs: ["Arduino en een fijnstofsensor", "Arduino and a particulate matter sensor"], skills: ["Meetreeksen vergelijken en onderzoek presenteren", "Comparing measurements and presenting research"] },
  projectsocialmedia: { at: [265, 332], needs: ["Enkel een browser voor de demo. Met een hele klas heb je een schoolserver nodig.", "Just a browser for the demo. For a whole class you need a school server."], skills: ["Profielen vergelijken en een aanbeveling berekenen", "Comparing profiles and calculating a recommendation"] },
  games: { at: [400, 332], needs: browser, skills: ["Beloningen instellen en het effect testen", "Setting rewards and testing their effect"] },
  sentiment: { at: [655, 332], needs: colab, skills: ["Woorden scoren en een woordenlijst aanpassen", "Scoring words and editing a word list"] },
  voice: { at: [797, 332], needs: ["Google Colab en een microfoon", "Google Colab and a microphone"], skills: ["Een stemkloon maken en kritisch beluisteren", "Making a voice clone and listening critically"] },
  emperors: { at: [928, 332], needs: webcam, skills: ["Een keizerlijk citaat onderzoeken en in het Latijn uitspreken", "Researching an emperor’s quote and speaking it in Latin"] },
  tacitus: { at: [1034, 332], needs: webcam, skills: ["Tacitus lezen en navertellen in de directe rede", "Reading Tacitus and retelling it in direct speech"] },
  aeneas: { at: [1108, 332], needs: colab, skills: ["Een inscriptie aanvullen, dateren en situeren", "Restoring, dating and placing an inscription"] }
};
export const size = [1180, 392] as const;
export const routes = [
  ["M70 92H910", "M470 92L524 34H690"],
  ["M70 212H770"],
  ["M265 332H474L560 212L646 332H1108"]
];

export type MapStop = Resource & Omit<Stop, "needs" | "skills"> & { needs?: string; skills?: string; also: string[] };
export function learningMap(lang: Language) {
  const tracks = catalogue(lang);
  const pick = (text?: Text) => text?.[lang === "en" ? 1 : 0];
  return tracks.map(track => ({
    ...track,
    stops: track.items.map((item): MapStop => {
      const stop = stops[item.id];
      if (!stop) throw Error("Place " + item.id + " on the learning map");
      return { ...item, ...stop, needs: pick(stop.needs), skills: pick(stop.skills),
        also: tracks.filter(other => other !== track && other.items.some(({ id }) => id === item.id)).map(other => other.title) };
    })
  }));
}
