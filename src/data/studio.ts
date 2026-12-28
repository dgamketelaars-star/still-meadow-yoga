export const STUDIO = "Still Meadow Yoga";
export const TEACHER = "Mira";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Book", href: "#book" },
];

export const classTypes = [
  {
    title: "Hatha Yoga",
    level: "All levels",
    length: "75 min",
    description:
      "A gentle, grounding practice focused on holding poses and conscious breathing. Perfect for beginners and anyone looking for a slower, more intentional practice.",
  },
  {
    title: "Vinyasa Flow",
    level: "Intermediate",
    length: "75 min",
    description:
      "A dynamic, breath-led practice that links movement and breath in a flowing sequence. Builds strength, flexibility and presence on the mat.",
  },
  {
    title: "Yin Yoga",
    level: "All levels",
    length: "60–90 min",
    description:
      "A deeply restorative practice of long-held, passive poses. Release tension, cultivate patience and find stillness.",
  },
] as const;

export type ClassTitle = (typeof classTypes)[number]["title"];

export const schedule: { day: string; time: string; title: ClassTitle }[] = [
  { day: "Monday", time: "07:00 – 08:15", title: "Hatha Yoga" },
  { day: "Tuesday", time: "18:00 – 19:15", title: "Vinyasa Flow" },
  { day: "Wednesday", time: "10:00 – 11:00", title: "Yin Yoga" },
  { day: "Thursday", time: "07:00 – 08:15", title: "Hatha Yoga" },
  { day: "Friday", time: "18:00 – 19:15", title: "Vinyasa Flow" },
  { day: "Saturday", time: "09:00 – 10:30", title: "Yin Yoga" },
];
