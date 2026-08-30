export type Stage = 0 | 1 | 2 | 3 | 4 | 5;

export interface StageInfo {
  stage: Stage;
  headline: string;
  subhead: string;
  popupMessage?: string;
  kittyMood: 'sad_sign' | 'drooping' | 'crying_cupcake' | 'dark_corner' | 'pleading_desperate' | 'happy_giant_heart';
  noButtonLabel: string;
  yesButtonLabel: string;
  bgAtmosphere: 'warm_pink' | 'gentle_sad' | 'gloomy_rain' | 'stormy_clouds' | 'intense_pleading' | 'radiant_celebration';
}

export const STAGE_DATA: Record<Stage, StageInfo> = {
  0: {
    stage: 0,
    headline: "I am so sorry, Minahil... my Gulabo, my jaan, my cupcake! 🎀🥺",
    subhead: "My world is missing its sparkle without you. Please forgive me?",
    kittyMood: 'sad_sign',
    noButtonLabel: "No 💔",
    yesButtonLabel: "Yes, I forgive you! 💖",
    bgAtmosphere: 'warm_pink',
  },
  1: {
    stage: 1,
    headline: "I am so sorry, Minahil... my Gulabo, my jaan, my cupcake! 🎀🥺",
    subhead: "My world is missing its sparkle without you. Please forgive me?",
    popupMessage: "Are you really sure, my Gulabo? My heart is breaking into a million little pieces... 💔",
    kittyMood: 'drooping',
    noButtonLabel: "Still No... 🥺",
    yesButtonLabel: "Okay, I forgive you! 💖",
    bgAtmosphere: 'gentle_sad',
  },
  2: {
    stage: 2,
    headline: "I am so sorry, Minahil... my Gulabo, my jaan, my cupcake! 🎀🥺",
    subhead: "My world is missing its sparkle without you. Please forgive me?",
    popupMessage: "Please don't be cold, my jaan... I'm so, so sorry. Give your cupcake one more chance? 🌧️",
    kittyMood: 'crying_cupcake',
    noButtonLabel: "Nope, still mad! 😤",
    yesButtonLabel: "Fine, I forgive you! 🧁💖",
    bgAtmosphere: 'gloomy_rain',
  },
  3: {
    stage: 3,
    headline: "I am so sorry, Minahil... my Gulabo, my jaan, my cupcake! 🎀🥺",
    subhead: "My world is missing its sparkle without you. Please forgive me?",
    popupMessage: "Even Hello Kitty is crying now... I can't imagine my days without you. Please, Minahil? 🥺",
    kittyMood: 'dark_corner',
    noButtonLabel: "I'm still thinking... 🙅‍♀️",
    yesButtonLabel: "Aww come here, I forgive you! 🥺💗",
    bgAtmosphere: 'stormy_clouds',
  },
  4: {
    stage: 4,
    headline: "I am so sorry, Minahil... my Gulabo, my jaan, my cupcake! 🎀🥺",
    subhead: "My world is missing its sparkle without you. Please forgive me?",
    popupMessage: "Nice try, but you can't stay mad forever! The universe only accepts 'YES'! 💖",
    kittyMood: 'pleading_desperate',
    noButtonLabel: "No...",
    yesButtonLabel: "YES! 100% Forgiven! 🎀✨💖",
    bgAtmosphere: 'intense_pleading',
  },
  5: {
    stage: 5,
    headline: "Yay! Thank you for forgiving me, my Gulabo! I love you endlessly! 🍓✨",
    subhead: "The sparkle is back in my world because of you! You are my everything, Minahil 💖",
    kittyMood: 'happy_giant_heart',
    noButtonLabel: "",
    yesButtonLabel: "",
    bgAtmosphere: 'radiant_celebration',
  },
};
