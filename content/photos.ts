export type HeroPhoto = {
  key: "home" | "music" | "fitness";
  src: string;
  alt: string;
  position: string;
  caption: string;
  width: number;
  height: number;
};

export const heroPhotos: Record<HeroPhoto["key"], HeroPhoto> = {
  home: {
    key: "home",
    src: "/images/home/profile.png",
    alt: "Sonny Sarkar smiling at a desk",
    position: "50% 30%",
    caption: "Sonny Sarkar · Hamburg",
    width: 840,
    height: 1018,
  },
  music: {
    key: "music",
    src: "/images/music/hero.jpg",
    alt: "Sonny playing a white Jackson electric guitar in warm stage light",
    position: "50% 22%",
    caption: "Live",
    width: 1436,
    height: 2153,
  },
  fitness: {
    key: "fitness",
    src: "/images/fitness/hero.jpg",
    alt: "Sonny flexing a bicep in a gym mirror, black and white",
    position: "50% 30%",
    caption: "Training",
    width: 3024,
    height: 4032,
  },
};
