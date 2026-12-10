
export const difficulties = ["All", "Beginner", "Intermediate", "Advanced", "Elite"];

export const exercises = [
  {
    id: 1,
    name: "Push-Ups",
    body: "Chest",
    difficulty: "Beginner",
    xp: 30,
    sets: "3 sets",
    reps: "8-12 reps",
    description: "A foundational pushing movement.",
    instructions: [
      "Start in a high plank position.",
      "Place your hands slightly wider than shoulder width.",
      "Lower your chest toward the floor.",
      "Keep your core tight and body straight.",
      "Push back to the starting position."
    ],
    tips: ["Keep elbows at roughly 30-45 degrees.", "Avoid letting your hips sag."],
    mistakes: ["Flaring elbows excessively.", "Half repetitions.", "Dropping your hips."]
  },
  {
    id: 2,
    name: "Diamond Push-Ups",
    body: "Triceps",
    difficulty: "Intermediate",
    xp: 45,
    sets: "3 sets",
    reps: "6-10 reps",
    description: "A close-grip push-up variation emphasizing the triceps.",
    instructions: [
      "Begin in a high plank.",
      "Bring your hands close together beneath your chest.",
      "Lower your chest under control.",
      "Keep your elbows controlled.",
      "Push back up."
    ],
    tips: ["Use a comfortable hand position.", "Keep your core engaged."],
    mistakes: ["Forcing an uncomfortable wrist position.", "Allowing your elbows to flare."]
  },
  {
    id: 3,
    name: "Pike Push-Ups",
    body: "Shoulders",
    difficulty: "Intermediate",
    xp: 50,
    sets: "3 sets",
    reps: "6-10 reps",
    description: "A bodyweight vertical pushing progression.",
    instructions: [
      "Start in a downward-dog position.",
      "Keep your hips elevated.",
      "Bend your elbows to lower your head toward the floor.",
      "Push through your hands to return."
    ],
    tips: ["Keep your hips high.", "Use a controlled range of motion."],
    mistakes: ["Turning it into a regular push-up.", "Dropping your hips."]
  },
  {
    id: 4,
    name: "Bodyweight Squats",
    body: "Legs",
    difficulty: "Beginner",
    xp: 30,
    sets: "3 sets",
    reps: "12-15 reps",
    description: "A fundamental lower-body exercise.",
    instructions: [
      "Stand with feet around shoulder width.",
      "Brace your core.",
      "Bend your hips and knees.",
      "Lower as far as comfortable while maintaining control.",
      "Drive through your feet to stand."
    ],
    tips: ["Keep your feet grounded.", "Let your knees track in line with your toes."],
    mistakes: ["Losing balance.", "Rushing repetitions."]
  },
  {
    id: 5,
    name: "Reverse Lunges",
    body: "Legs",
    difficulty: "Beginner",
    xp: 35,
    sets: "3 sets",
    reps: "8 each leg",
    description: "Builds unilateral leg strength and balance.",
    instructions: [
      "Stand tall.",
      "Step one foot backward.",
      "Lower under control.",
      "Push through the front foot.",
      "Return to standing and alternate."
    ],
    tips: ["Keep your torso stable.", "Use a comfortable stride."],
    mistakes: ["Losing balance.", "Letting the front knee collapse inward."]
  },
  {
    id: 6,
    name: "Plank",
    body: "Core",
    difficulty: "Beginner",
    xp: 25,
    sets: "3 sets",
    reps: "20-40 seconds",
    description: "An isometric core stability exercise.",
    instructions: [
      "Place your forearms on the ground.",
      "Extend your legs behind you.",
      "Align your shoulders, hips, and ankles.",
      "Brace your core and breathe steadily.",
      "Hold for the selected duration."
    ],
    tips: ["Squeeze your glutes.", "Keep breathing."],
    mistakes: ["Holding your breath.", "Allowing your lower back to sag."]
  },
  {
    id: 7,
    name: "Hanging Knee Raises",
    body: "Core",
    difficulty: "Intermediate",
    xp: 45,
    sets: "3 sets",
    reps: "8-12 reps",
    description: "A hanging abdominal exercise.",
    instructions: [
      "Hang from a secure pull-up bar.",
      "Stabilize your shoulders.",
      "Raise your knees toward your chest.",
      "Lower slowly without swinging."
    ],
    tips: ["Control the movement.", "Avoid momentum."],
    mistakes: ["Swinging excessively.", "Dropping too quickly."]
  },
  {
    id: 8,
    name: "Pull-Ups",
    body: "Back",
    difficulty: "Advanced",
    xp: 65,
    sets: "3 sets",
    reps: "3-8 reps",
    description: "A foundational vertical pulling movement.",
    instructions: [
      "Grip a secure pull-up bar.",
      "Start from a controlled hang.",
      "Engage your shoulders.",
      "Pull until your chin clears the bar.",
      "Lower with control."
    ],
    tips: ["Avoid swinging.", "Use a full comfortable range."],
    mistakes: ["Kipping unintentionally.", "Shrugging excessively."]
  },
  {
    id: 9,
    name: "Chin-Ups",
    body: "Biceps",
    difficulty: "Advanced",
    xp: 65,
    sets: "3 sets",
    reps: "3-8 reps",
    description: "An underhand vertical pulling exercise.",
    instructions: [
      "Grip the bar with palms facing you.",
      "Begin from a controlled hang.",
      "Pull your chest upward.",
      "Lower slowly."
    ],
    tips: ["Keep your body stable.", "Do not rush the lowering phase."],
    mistakes: ["Swinging.", "Using partial repetitions."]
  },
  {
    id: 10,
    name: "Pistol Squat Progression",
    body: "Legs",
    difficulty: "Elite",
    xp: 100,
    sets: "3 sets",
    reps: "3-5 each leg",
    description: "A demanding single-leg squat skill.",
    instructions: [
      "Begin with a supported single-leg squat variation.",
      "Extend the non-working leg forward.",
      "Lower only through a range you can control.",
      "Keep your working foot grounded.",
      "Return to standing with control."
    ],
    tips: ["Master assisted variations first.", "Use a stable support if needed."],
    mistakes: ["Forcing depth.", "Losing balance.", "Allowing the knee to collapse inward."]
  },
  {
    id: 11,
    name: "Wall Handstand Hold",
    body: "Shoulders",
    difficulty: "Advanced",
    xp: 80,
    sets: "3 sets",
    reps: "10-30 seconds",
    description: "A wall-supported handstand balance progression.",
    instructions: [
      "Use a clear, safe wall space.",
      "Enter the position using a method you can control.",
      "Keep your hands shoulder width apart.",
      "Brace your core.",
      "Hold briefly, then exit safely."
    ],
    tips: ["Practice against a clear wall.", "Stop when shoulder control fades."],
    mistakes: ["Overarching the lower back.", "Holding through pain."]
  },
  {
    id: 12,
    name: "Glute Bridge",
    body: "Glutes",
    difficulty: "Beginner",
    xp: 25,
    sets: "3 sets",
    reps: "12-15 reps",
    description: "A bodyweight hip extension exercise.",
    instructions: [
      "Lie on your back with knees bent.",
      "Place feet flat on the floor.",
      "Brace your abdomen.",
      "Lift your hips by squeezing your glutes.",
      "Lower slowly."
    ],
    tips: ["Avoid overextending your back.", "Pause briefly at the top."],
    mistakes: ["Using lower-back extension instead of hip movement."]
  },
  {
    id: 13,
    name: "Superman Hold",
    body: "Back",
    difficulty: "Beginner",
    xp: 25,
    sets: "3 sets",
    reps: "10-20 seconds",
    description: "A floor-based posterior-chain exercise.",
    instructions: [
      "Lie face down.",
      "Extend your arms comfortably.",
      "Gently raise your arms and legs.",
      "Hold briefly.",
      "Lower under control."
    ],
    tips: ["Use a small controlled lift.", "Keep your neck neutral."],
    mistakes: ["Forcing excessive back extension."]
  },
  {
    id: 14,
    name: "Side Plank",
    body: "Core",
    difficulty: "Intermediate",
    xp: 40,
    sets: "3 sets",
    reps: "15-30 seconds each side",
    description: "An anti-lateral-flexion core exercise.",
    instructions: [
      "Lie on one side.",
      "Place your elbow beneath your shoulder.",
      "Lift your hips.",
      "Keep your body aligned.",
      "Hold and switch sides."
    ],
    tips: ["Keep your hips lifted.", "Breathe normally."],
    mistakes: ["Rotating your torso.", "Letting your hips drop."]
  },
  {
    id: 15,
    name: "Archer Push-Up Progression",
    body: "Chest",
    difficulty: "Elite",
    xp: 100,
    sets: "3 sets",
    reps: "3-5 each side",
    description: "An advanced unilateral pushing progression.",
    instructions: [
      "Start with a wide push-up position.",
      "Shift your weight toward one arm.",
      "Bend the working arm while the other stays more extended.",
      "Push back to the starting position.",
      "Alternate sides."
    ],
    tips: ["Build up with wide push-ups first.", "Keep the movement controlled."],
    mistakes: ["Forcing a deep range too early.", "Allowing the torso to twist."]
  }
];

export const quests = [
  {
    id: 1,
    name: "Awakening",
    category: "Daily",
    difficulty: "Beginner",
    xp: 100,
    description: "Begin your journey.",
    exercises: [
      { name: "Push-Ups", sets: "2 sets", reps: "8 reps" },
      { name: "Bodyweight Squats", sets: "2 sets", reps: "10 reps" },
      { name: "Plank", sets: "2 sets", reps: "20 seconds" }
    ]
  },
  {
    id: 2,
    name: "Iron Foundation",
    category: "Strength",
    difficulty: "Beginner",
    xp: 150,
    description: "Build a foundation of strength.",
    exercises: [
      { name: "Push-Ups", sets: "3 sets", reps: "8 reps" },
      { name: "Glute Bridge", sets: "3 sets", reps: "12 reps" },
      { name: "Reverse Lunges", sets: "2 sets", reps: "8 each leg" }
    ]
  },
  {
    id: 3,
    name: "Core Awakening",
    category: "Core",
    difficulty: "Intermediate",
    xp: 180,
    description: "Develop core stability.",
    exercises: [
      { name: "Plank", sets: "3 sets", reps: "30 seconds" },
      { name: "Side Plank", sets: "2 sets", reps: "20 seconds each side" },
      { name: "Hanging Knee Raises", sets: "2 sets", reps: "8 reps" }
    ]
  },
  {
    id: 4,
    name: "Upper Body Trial",
    category: "Strength",
    difficulty: "Intermediate",
    xp: 220,
    description: "Challenge your upper body.",
    exercises: [
      { name: "Push-Ups", sets: "3 sets", reps: "12 reps" },
      { name: "Pike Push-Ups", sets: "3 sets", reps: "6 reps" },
      { name: "Superman Hold", sets: "3 sets", reps: "15 seconds" }
    ]
  },
  {
    id: 5,
    name: "Shadow Warrior",
    category: "Strength",
    difficulty: "Advanced",
    xp: 300,
    description: "Test your pulling strength.",
    exercises: [
      { name: "Pull-Ups", sets: "3 sets", reps: "3 reps" },
      { name: "Chin-Ups", sets: "2 sets", reps: "3 reps" },
      { name: "Plank", sets: "3 sets", reps: "30 seconds" }
    ]
  },
  {
    id: 6,
    name: "Limit Breaker",
    category: "Elite",
    difficulty: "Elite",
    xp: 500,
    description: "An advanced skill challenge. Use regressions where necessary.",
    exercises: [
      { name: "Pistol Squat Progression", sets: "2 sets", reps: "3 each leg" },
      { name: "Archer Push-Up Progression", sets: "2 sets", reps: "3 each side" },
      { name: "Wall Handstand Hold", sets: "3 sets", reps: "15 seconds" }
    ]
  }
];

export const skills = [
  {
    id: 1,
    name: "Push-Up Mastery",
    body: "Chest",
    difficulty: "Beginner",
    duration: "2-4 weeks",
    description: "Progress toward strong, controlled push-ups.",
    steps: ["Wall Push-Ups", "Incline Push-Ups", "Knee Push-Ups", "Standard Push-Ups", "Diamond Push-Ups"]
  },
  {
    id: 2,
    name: "Handstand Path",
    body: "Shoulders",
    difficulty: "Advanced",
    duration: "3-12+ months",
    description: "Build shoulder strength, balance, and control.",
    steps: ["Pike Holds", "Wall Walk Practice", "Wall Handstand", "Freestanding Balance", "Handstand Control"]
  },
  {
    id: 3,
    name: "Pull-Up Path",
    body: "Back",
    difficulty: "Intermediate",
    duration: "1-6+ months",
    description: "Develop the strength for strict pull-ups.",
    steps: ["Dead Hang", "Scapular Pulls", "Assisted Pull-Ups", "Negative Pull-Ups", "Strict Pull-Ups"]
  },
  {
    id: 4,
    name: "Front Lever Path",
    body: "Back",
    difficulty: "Elite",
    duration: "6-24+ months",
    description: "Develop advanced straight-arm pulling strength.",
    steps: ["Hollow Body Hold", "Tuck Lever", "Advanced Tuck", "One-Leg Lever", "Full Front Lever"]
  },
  {
    id: 5,
    name: "Core Control",
    body: "Core",
    difficulty: "Beginner",
    duration: "2-8 weeks",
    description: "Build foundational abdominal stability.",
    steps: ["Dead Bug", "Plank", "Side Plank", "Hollow Hold", "Hanging Knee Raises"]
  },
  {
    id: 6,
    name: "Pistol Squat Path",
    body: "Legs",
    difficulty: "Advanced",
    duration: "2-6+ months",
    description: "Develop single-leg strength and mobility.",
    steps: ["Supported Squat", "Split Squat", "Box Pistol Squat", "Assisted Pistol", "Pistol Squat"]
  },
  {
    id: 7,
    name: "L-Sit Path",
    body: "Core",
    difficulty: "Advanced",
    duration: "2-8+ months",
    description: "Build compression strength and support control.",
    steps: ["Seated Leg Raises", "Tuck Support Hold", "One-Leg L-Sit", "Tuck L-Sit", "Full L-Sit"]
  },
  {
    id: 8,
    name: "Dip Mastery",
    body: "Triceps",
    difficulty: "Intermediate",
    duration: "1-4+ months",
    description: "Progress toward controlled bodyweight dips.",
    steps: ["Support Hold", "Assisted Dips", "Negative Dips", "Partial Dips", "Full Dips"]
  }
];

export const achievements = [
  { id: 1, name: "First Blood", description: "Complete your first quest.", icon: "⚔️", xp: 50 },
  { id: 2, name: "Rising Warrior", description: "Reach level 5.", icon: "🔥", xp: 100 },
  { id: 3, name: "Relentless", description: "Complete 10 quests.", icon: "🏆", xp: 150 },
  { id: 4, name: "Skill Hunter", description: "Complete a skill progression.", icon: "🌟", xp: 200 },
  { id: 5, name: "Dedicated", description: "Complete 7 daily quests.", icon: "🩸", xp: 150 },
  { id: 6, name: "Ascended", description: "Reach level 10.", icon: "👑", xp: 300 }
];

export const ranks = [
  { name: "F", level: 1 },
  { name: "E", level: 3 },
  { name: "D", level: 5 },
  { name: "C", level: 8 },
  { name: "B", level: 12 },
  { name: "A", level: 16 },
  { name: "S", level: 20 },
  { name: "SS", level: 30 },
  { name: "SSS", level: 50 }
];

export const bodyParts = [
  "All", "Chest", "Back", "Shoulders", "Arms", "Biceps",
  "Triceps", "Core", "Legs", "Glutes"
];
