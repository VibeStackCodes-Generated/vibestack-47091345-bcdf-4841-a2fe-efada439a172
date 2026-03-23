export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  unit: string;
  muscleGroup: string;
  completed: boolean;
}

export interface PersonalRecord {
  exercise: string;
  weight: number;
  unit: string;
  date: string;
  icon: string;
}

export interface WorkoutDay {
  date: Date;
  hasWorkout: boolean;
  workoutType?: string;
}

export const todaysExercises: Exercise[] = [
  {
    id: "1",
    name: "Barbell Bench Press",
    sets: 4,
    reps: 8,
    weight: 185,
    unit: "lbs",
    muscleGroup: "Chest",
    completed: false,
  },
  {
    id: "2",
    name: "Incline Dumbbell Press",
    sets: 3,
    reps: 10,
    weight: 65,
    unit: "lbs",
    muscleGroup: "Upper Chest",
    completed: false,
  },
  {
    id: "3",
    name: "Cable Flyes",
    sets: 3,
    reps: 12,
    weight: 30,
    unit: "lbs",
    muscleGroup: "Chest",
    completed: false,
  },
  {
    id: "4",
    name: "Overhead Tricep Extension",
    sets: 3,
    reps: 12,
    weight: 45,
    unit: "lbs",
    muscleGroup: "Triceps",
    completed: false,
  },
  {
    id: "5",
    name: "Tricep Rope Pushdown",
    sets: 3,
    reps: 15,
    weight: 40,
    unit: "lbs",
    muscleGroup: "Triceps",
    completed: false,
  },
];

export const personalRecords: PersonalRecord[] = [
  {
    exercise: "Bench Press",
    weight: 275,
    unit: "lbs",
    date: "Feb 14, 2026",
    icon: "trophy",
  },
  {
    exercise: "Squat",
    weight: 365,
    unit: "lbs",
    date: "Mar 2, 2026",
    icon: "flame",
  },
  {
    exercise: "Deadlift",
    weight: 425,
    unit: "lbs",
    date: "Jan 28, 2026",
    icon: "zap",
  },
  {
    exercise: "OHP",
    weight: 165,
    unit: "lbs",
    date: "Mar 10, 2026",
    icon: "award",
  },
];

export function getWeekDays(): WorkoutDay[] {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  const workoutDays = [0, 1, 2, 4, 5]; // Mon, Tue, Wed, Fri, Sat

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return {
      date,
      hasWorkout: workoutDays.includes(i),
      workoutType: workoutDays.includes(i)
        ? ["Push", "Pull", "Legs", "Upper", "Lower"][workoutDays.indexOf(i)]
        : undefined,
    };
  });
}
