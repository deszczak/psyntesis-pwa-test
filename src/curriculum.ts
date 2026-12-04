export interface PracticeStep {
  title: string
  prompt: string
  duration: number
}

export interface Exercise {
  id: string
  title: string
  intro: string
  steps: PracticeStep[]
}

export interface Module {
  id: string
  title: string
  summary: string
  gated?: boolean
  exercises: Exercise[]
}

// Fixed bookends every session starts and ends with.
export const SESSION_BOOKENDS: PracticeStep[] = [
  {
    title: 'Settle',
    prompt:
      'Sit comfortably, feet on the floor. Let the shoulders drop. Three slow breaths — in through the nose, out through the mouth. These minutes belong to no one. You are taking them for yourself.',
    duration: 60,
  },
  {
    title: 'Return',
    prompt:
      'Slowly bring attention back to the room. Notice your hands, your feet, the air around you. Carry the observer with you — it travels light.',
    duration: 60,
  },
]

export const MODULES: Module[] = [
  {
    id: 'observation',
    title: 'Observation',
    summary:
      'The foundation. Learning to be the witness of experience rather than lost in it.',
    exercises: [
      {
        id: 'obs-witness',
        title: 'The Witness',
        intro:
          'Observe without judging or commenting. You are the one who is watching — not what is being watched.',
        steps: [
          {
            title: 'Body',
            prompt:
              'From a slight distance, observe the body: posture, sensations, tensions. See it as an observer would. Nothing needs to change.',
            duration: 300,
          },
          {
            title: 'Emotions',
            prompt:
              'Observe the flow of emotion. Name each one silently as it appears — "there is irritation". You are not the emotion; the emotion is something you have.',
            duration: 240,
          },
          {
            title: 'Thoughts',
            prompt:
              'Watch thoughts pass without following or pushing them away. Each thought is a cloud crossing the sky of awareness.',
            duration: 240,
          },
          {
            title: 'Activity',
            prompt:
              'Notice the activity of body and mind at this moment: impulses, desires, restlessness. Watch them without obeying.',
            duration: 180,
          },
        ],
      },
      {
        id: 'obs-pauses',
        title: 'Centred Pauses',
        intro:
          'Three short returns to observation. Use the same drills anytime during the day — a minute is enough.',
        steps: [
          {
            title: 'Pause 1 — body',
            prompt:
              'Close your eyes for a moment. Ask: what is happening in the body right now? Answer with a single word. Return to watching.',
            duration: 90,
          },
          {
            title: 'Pause 2 — emotion',
            prompt:
              'Ask: what is happening in the emotional body right now? One word. If there is nothing, "nothing" is also an answer.',
            duration: 90,
          },
          {
            title: 'Pause 3 — mind',
            prompt:
              'Ask: what is the mind doing right now? One word. Then rest as the witness of all three answers.',
            duration: 90,
          },
        ],
      },
    ],
  },
  {
    id: 'disidentification',
    title: 'Disidentification',
    summary:
      'Loosening the grip of "I am this" — body, emotions, roles — to make room for the observing I.',
    exercises: [
      {
        id: 'dis-not-this',
        title: 'I Am Not This',
        intro:
          'Repeat each formulation slowly, several times, feeling the space it creates. Do not rush.',
        steps: [
          {
            title: 'Body',
            prompt: 'Say it slowly: "I have a body, but I am not my body."',
            duration: 90,
          },
          {
            title: 'Emotions',
            prompt: 'Say it slowly: "I have emotions, but I am not my emotions."',
            duration: 90,
          },
          {
            title: 'Roles',
            prompt: 'Say it slowly: "I have roles and opinions, but I am not my roles."',
            duration: 90,
          },
          {
            title: 'The I',
            prompt:
              'Now rest in the opposite: "I am the I — the witness at the centre of all of this." Just rest there.',
            duration: 120,
          },
        ],
      },
      {
        id: 'dis-inventory',
        title: 'Identity Inventory',
        intro:
          'A writing practice — you can continue it in your journal after the session.',
        steps: [
          {
            title: 'List',
            prompt:
              'Write down ten identities you carry: roles, labels, self-images. "Professional", "the anxious one", "the responsible one". Ten, honestly.',
            duration: 180,
          },
          {
            title: 'The heaviest',
            prompt:
              'Pick the heaviest identity on the list. Ask: who is the one that notices this identity? The noticing is not the identity. It is you.',
            duration: 120,
          },
          {
            title: 'Reversal',
            prompt:
              'Take the heaviest identity and reverse it aloud or in writing: "I have X, but I am not X." Notice what changes.',
            duration: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'centers',
    title: 'Centers of Consciousness',
    summary: 'Moving the centre of attention with the will. Gentler pacing matters more than results.',
    gated: true,
    exercises: [
      {
        id: 'cen-sequence',
        title: 'The Centers Sequence',
        intro:
          'Shift the centre of attention slowly, never forcing. If tension appears, stay at the current centre and breathe until it softens.',
        steps: [
          {
            title: 'Hands',
            prompt:
              'Place attention in the hands. Feel them — warmth, pressure, life. Live from the hands for a moment.',
            duration: 120,
          },
          {
            title: 'Heart and throat',
            prompt:
              'Move attention to the centre of chest and throat. Feel feeling and expression living here. Breathe into it.',
            duration: 120,
          },
          {
            title: 'Head',
            prompt:
              'Move attention to the head — thought and will as a centre. Notice how it feels to live mostly from here.',
            duration: 120,
          },
          {
            title: 'Abdominal centre',
            prompt:
              'Move attention slightly below the navel — the motor centre. Feel will and equilibrium gathering here. Rest here; this is the home base.',
            duration: 180,
          },
          {
            title: 'Spacious awareness',
            prompt:
              'Let the centre expand until awareness is quiet and spacious, including the whole body. Rest as the observer of everything.',
            duration: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'will',
    title: 'Will Training',
    summary: 'The will grows on small, kept promises — not on heroic efforts.',
    exercises: [
      {
        id: 'will-promise',
        title: 'A Small Promise',
        intro:
          'Today: decide one small, concrete promise and keep it by tonight. Log it on the Today screen and tick it when done.',
        steps: [
          {
            title: 'Choose',
            prompt:
              'Decide on one small action you can complete today. It must be tiny enough to be certain — a call made, a walk taken, a form sent.',
            duration: 90,
          },
          {
            title: 'Plan',
            prompt:
              'Decide exactly when, where, and how you will do it. Vague promises are broken promises.',
            duration: 90,
          },
          {
            title: 'Commit',
            prompt:
              'Commit silently: "This I will do." Then add it on the Today screen and let the day prove it.',
            duration: 60,
          },
        ],
      },
    ],
  },
  {
    id: 'subpersonalities',
    title: 'Subpersonality Dialogue',
    summary:
      'Meeting one inner pattern with curiosity. Approach it as an ally, never an enemy.',
    gated: true,
    exercises: [
      {
        id: 'sub-meet',
        title: 'Name It and Meet It',
        intro:
          'Choose one recurring inner pattern — the inner critic, the worrier, the people-pleaser. You may stop at any point.',
        steps: [
          {
            title: 'Choose',
            prompt:
              'Name one recurring inner pattern you notice often. Just name it. It is a part of you, not all of you.',
            duration: 60,
          },
          {
            title: 'Image',
            prompt:
              'Let it take a form — figure, age, posture, expression. Do not force the image; let it arrive. Notice where it stands in relation to you.',
            duration: 150,
          },
          {
            title: 'Dialogue',
            prompt:
              'Ask it: "What do you want? What are you protecting?" Write or speak the answers as if it is speaking. Listen without arguing.',
            duration: 300,
          },
          {
            title: 'Cooperation',
            prompt:
              'Ask what would help you two work together. Thank it for its service — it has been trying to protect you. Bow inwardly, and let it settle.',
            duration: 120,
          },
        ],
      },
    ],
  },
]

export interface ExerciseLocation {
  module: Module
  exercise: Exercise
}

export function allExercises(): ExerciseLocation[] {
  return MODULES.flatMap((module) =>
    module.exercises.map((exercise) => ({ module, exercise })),
  )
}

export function findExercise(id: string): ExerciseLocation | null {
  return allExercises().find((entry) => entry.exercise.id === id) ?? null
}

export function nextExercise(completed: string[]): ExerciseLocation | null {
  return allExercises().find((entry) => !completed.includes(entry.exercise.id)) ?? null
}

export function sessionDuration(steps: PracticeStep[]): number {
  return steps.reduce((sum, step) => sum + step.duration, 0)
}
