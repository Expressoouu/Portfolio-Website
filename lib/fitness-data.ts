export const stats = {
  trainingDaysPerWeek: "5",
  coreLiftsLabel: "3",
  bodyweightKg: "72.6",
  yearsTraining: "3",
};

export type SplitDay = {
  day: string;
  label: string;
  anchor?: string;
  rest?: boolean;
};

export const split: SplitDay[] = [
  { day: "Day 1", label: "Push", anchor: "Bench press" },
  { day: "Day 2", label: "Pull", anchor: "Deadlift" },
  { day: "Day 3", label: "Legs", anchor: "Squat" },
  { day: "Day 4", label: "Rest", rest: true },
  { day: "Day 5", label: "Upper", anchor: "Incline barbell press" },
  { day: "Day 6", label: "Lower", anchor: "Romanian deadlift" },
  { day: "Day 7", label: "Rest", rest: true },
];

export type BigThreeLift = {
  dayLabel: string;
  name: string;
  bestWeightKg: number;
  bestSet: string;
};

export const bigThree: BigThreeLift[] = [
  {
    dayLabel: "Push day",
    name: "Bench press",
    bestWeightKg: 95,
    bestSet: "95 kg × 1",
  },
  {
    dayLabel: "Legs day",
    name: "Squat",
    bestWeightKg: 160,
    bestSet: "160 kg × 12",
  },
  {
    dayLabel: "Pull day",
    name: "Deadlift",
    bestWeightKg: 205,
    bestSet: "205 kg × 1",
  },
];

export const goals = [
  {
    numeral: "i",
    title: "Wide back and shoulders",
    description: "The V-taper: lats and delts carry the silhouette.",
  },
  {
    numeral: "ii",
    title: "Strong legs",
    description:
      "Quads on one side, hamstrings and glutes on the other. Both chains, every cycle.",
  },
  {
    numeral: "iii",
    title: "Big arms and forearms",
    description: "Built from heavy compounds first, accessories second.",
  },
  {
    numeral: "iv",
    title: "A developed core",
    description: "Trained as part of the split, not left to chance.",
  },
];


export type PlanDay = {
  name: string;
  exercises: { name: string; sets: string }[];
};

const ex = (names: string[], sets = "3×10") => names.map((name) => ({ name, sets }));

// The training plan I follow. Sets × reps is 3×10 for every exercise.
export const trainingPlan: PlanDay[] = [
  {
    name: "Push 1 (Chest + Shoulder)",
    exercises: ex([
      "Barbell Bench Press",
      "Iso-Lateral Bench Press",
      "Dumbbell Fly",
      "Dumbbell Lateral Raise",
      "Face Pull",
      "Hanging Leg Raise",
    ]),
  },
  {
    name: "Pull 1 (Back + Triceps)",
    exercises: ex([
      "Deadlift",
      "Close-Grip Row",
      "Single-Arm DB Pull",
      "Tricep Pushdown",
      "Cross-Body Tricep Extension",
    ]),
  },
  {
    name: "Leg (Quads + Calves)",
    exercises: ex(["Back Squat", "Hack Squat", "Leg Curl", "Standing Calf Raise"]),
  },
  {
    name: "Arms (Bicep + Core + Tri)",
    exercises: ex([
      "Barbell Curl",
      "Isolated DB Curl",
      "Sup/Pro EZ-Bar Curl",
      "Dragon Flag",
      "Hanging Leg Raise",
      "Russian Twist",
      "Overhead Tricep Extension",
    ]),
  },
  {
    name: "Push + Pull (Shelf + Thiccc)",
    exercises: ex([
      "Incline Dumbbell Press",
      "Dumbbell Row",
      "Chest Dip",
      "Captain's Chair Leg Raise",
      "Bench-Supported Shrug",
      "Overhead Press",
    ]),
  },
  {
    name: "Posterior Chain (Hams + Abs)",
    exercises: ex([
      "Romanian Deadlift",
      "Leg Press",
      "Goblet Squat",
      "Muscle-Up",
      "Cable Crunch",
    ]),
  },
];
