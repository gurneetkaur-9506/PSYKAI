import {
  DiscoveryPillar,
  DiscoveryQuestion,
  GrowthTrendPoint,
  GuidanceArticle,
  MasteryHabit,
  MindsetNode,
  ReflectionEntry,
  UserProfile,
  WeeklyCadencePoint,
} from '../types/synapse';

/**
 * TEMPORARY MOCK DATA
 * All values below represent illustrative self-reported personal growth entries
 * for frontend prototyping. No backend, database, or AI service is connected.
 */

export const MOCK_USER_PROFILE: UserProfile = {
  name: 'Elena Vance',
  roleLabel: 'Personal Growth Workspace',
  primaryIntention: 'Cultivate steady emotional clarity under pressure and align daily choices with core values.',
  focusWindow: 'Morning',
  dailyReminderTime: '08:00',
  weeklyReflectionGoal: 5,
};

export const MOCK_REFLECTIONS: ReflectionEntry[] = [
  {
    id: 'ref-01',
    title: 'Separating Urgency from Importance Before Commitments',
    theme: 'Boundaries',
    emotion: 'Focused',
    clarityScore: 8,
    date: '2026-11-26',
    durationMinutes: 12,
    prompt: 'Where did external urgency pull your attention away from what truly matters today?',
    response:
      'Two unscheduled requests arrived mid-morning. Instead of reacting immediately, I paused for ninety seconds, checked my top priorities, and proposed tomorrow afternoon for one of them.',
    reframe: 'Responsiveness does not require instant availability. Protecting deep focus honors my commitments.',
  },
  {
    id: 'ref-02',
    title: 'Recognizing All-or-Nothing Thinking in Creative Work',
    theme: 'Cognitive Reframing',
    emotion: 'Reflective',
    clarityScore: 7,
    date: '2026-11-25',
    durationMinutes: 15,
    prompt: 'What rigid assumption shaped your internal dialogue when facing friction?',
    response:
      'I caught myself assuming that an imperfect first draft meant the entire direction was flawed. Naming that pattern immediately softened the tension.',
    reframe: 'Rough iterations are raw material for clarity, not evidence of inadequacy.',
  },
  {
    id: 'ref-03',
    title: 'Grounding After a High-Friction Conversation',
    theme: 'Emotional Awareness',
    emotion: 'Calm',
    clarityScore: 9,
    date: '2026-11-24',
    durationMinutes: 10,
    prompt: 'What somatic or emotional signal appeared first, and how did you respond to it?',
    response:
      'Noticed tight shoulders and a rush to defend my point. Slowed my breathing, asked one clarifying question instead of countering, and left the conversation feeling grounded.',
    reframe: 'Curiosity interrupts defensiveness faster than trying to prove I am right.',
  },
  {
    id: 'ref-04',
    title: 'Reconnecting Daily Routine with Autonomy & Craft',
    theme: 'Values & Purpose',
    emotion: 'Energized',
    clarityScore: 8,
    date: '2026-11-22',
    durationMinutes: 14,
    prompt: 'Which action today felt most aligned with the person you are intentionally becoming?',
    response:
      'Spent 45 uninterrupted minutes refining a personal project without checking messages. Felt genuine intrinsic momentum rather than obligation.',
  },
  {
    id: 'ref-05',
    title: 'Evening Decompression & Letting Go of Unfinished Loops',
    theme: 'Evening Synthesis',
    emotion: 'Overwhelmed',
    clarityScore: 6,
    date: '2026-11-20',
    durationMinutes: 8,
    prompt: 'What unresolved thoughts are still asking for closure before rest?',
    response:
      'Too many open tabs and half-finished messages created ambient mental clutter. Writing down tomorrow’s three concrete steps allowed my mind to settle.',
    reframe: 'Captured tasks do not need to be rehearsed in memory overnight.',
  },
];

export const MOCK_HABITS: MasteryHabit[] = [
  {
    id: 'hab-01',
    title: 'Morning Intention Check-In',
    category: 'Mindset',
    cue: 'Before opening messages or feeds',
    streakDays: 14,
    targetPerWeek: 7,
    completedThisWeek: 6,
    completedToday: true,
    lastCompletedDate: '2026-11-26',
  },
  {
    id: 'hab-02',
    title: '90-Second Pause & Emotion Labeling',
    category: 'Emotional Regulation',
    cue: 'When feeling reactive or rushed',
    streakDays: 9,
    targetPerWeek: 5,
    completedThisWeek: 4,
    completedToday: true,
    lastCompletedDate: '2026-11-26',
  },
  {
    id: 'hab-03',
    title: 'Protected Deep Focus Block',
    category: 'Deep Focus',
    cue: '09:30 AM daily anchor',
    streakDays: 6,
    targetPerWeek: 5,
    completedThisWeek: 4,
    completedToday: false,
    lastCompletedDate: '2026-11-25',
  },
  {
    id: 'hab-04',
    title: 'Digital Sunset & Closure Note',
    category: 'Boundaries',
    cue: 'At 20:30 before winding down',
    streakDays: 11,
    targetPerWeek: 6,
    completedThisWeek: 5,
    completedToday: false,
    lastCompletedDate: '2026-11-25',
  },
  {
    id: 'hab-05',
    title: 'Cognitive Reframe Journaling',
    category: 'Mindset',
    cue: 'After challenging interactions',
    streakDays: 5,
    targetPerWeek: 4,
    completedThisWeek: 3,
    completedToday: false,
    lastCompletedDate: '2026-11-24',
  },
];

export const MOCK_DISCOVERY_PILLARS: DiscoveryPillar[] = [
  {
    pillar: 'Self-Awareness',
    score: 82,
    baseline: 68,
    summary: 'Strong ability to notice emotional shifts before acting impulsively.',
  },
  {
    pillar: 'Emotional Balance',
    score: 76,
    baseline: 64,
    summary: 'Consistent recovery after stressors using intentional pauses and grounding.',
  },
  {
    pillar: 'Values Alignment',
    score: 85,
    baseline: 72,
    summary: 'Daily schedule reflects core priorities of autonomy, depth, and clarity.',
  },
  {
    pillar: 'Focus & Presence',
    score: 74,
    baseline: 60,
    summary: 'Improving sustained attention; afternoon context-switching remains a growth edge.',
  },
  {
    pillar: 'Resilience',
    score: 79,
    baseline: 70,
    summary: 'Healthy cognitive reframing of setbacks as informational feedback.',
  },
  {
    pillar: 'Healthy Boundaries',
    score: 71,
    baseline: 55,
    summary: 'Building confidence saying no to low-alignment commitments without guilt.',
  },
];

export const MOCK_DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  {
    id: 'dq-1',
    pillar: 'Self-Awareness',
    prompt: 'I notice subtle shifts in my mood or stress before they drive my behavior.',
    scaleLow: 'Rarely notice in time',
    scaleHigh: 'Consistently aware',
    value: 8,
  },
  {
    id: 'dq-2',
    pillar: 'Emotional Balance',
    prompt: 'When an unexpected setback occurs, I can regulate my response within minutes.',
    scaleLow: 'Lingers for hours',
    scaleHigh: 'Steady & grounded',
    value: 7,
  },
  {
    id: 'dq-3',
    pillar: 'Values Alignment',
    prompt: 'My calendar and daily habits reflect what I genuinely care about most.',
    scaleLow: 'Driven by obligations',
    scaleHigh: 'Deeply aligned',
    value: 9,
  },
  {
    id: 'dq-4',
    pillar: 'Focus & Presence',
    prompt: 'I stay present in single conversations or tasks without mental fragmentation.',
    scaleLow: 'Frequently scattered',
    scaleHigh: 'Deeply present',
    value: 7,
  },
  {
    id: 'dq-5',
    pillar: 'Resilience',
    prompt: 'I can question harsh self-talk and reframe mistakes constructively.',
    scaleLow: 'Self-critical spiral',
    scaleHigh: 'Constructive clarity',
    value: 8,
  },
  {
    id: 'dq-6',
    pillar: 'Healthy Boundaries',
    prompt: 'I communicate limits clearly without over-explaining or feeling lingering guilt.',
    scaleLow: 'Say yes out of guilt',
    scaleHigh: 'Clear & respectful',
    value: 7,
  },
];

export const MOCK_MINDSET_NODES: MindsetNode[] = [
  {
    id: 'node-values',
    label: 'Core Values',
    domain: 'Core Values',
    x: 50,
    y: 22,
    strength: 88,
    connections: ['node-clarity', 'node-boundaries', 'node-purpose'],
    description: 'Autonomy, intellectual honesty, and calm presence act as your primary decision compass.',
    guidingQuestion: 'Which decision this week deserves to be filtered directly through your top value?',
  },
  {
    id: 'node-clarity',
    label: 'Cognitive Reframing',
    domain: 'Cognitive Patterns',
    x: 24,
    y: 48,
    strength: 80,
    connections: ['node-values', 'node-triggers', 'node-evening'],
    description: 'Catching black-and-white assumptions early restores choice and reduces unnecessary friction.',
    guidingQuestion: 'What is a gentler, more accurate interpretation of a stressful thought today?',
  },
  {
    id: 'node-boundaries',
    label: 'Boundary Clarity',
    domain: 'Daily Practices',
    x: 76,
    y: 48,
    strength: 72,
    connections: ['node-values', 'node-focus', 'node-evening'],
    description: 'Protecting unhurried focus requires clear communication around availability and energy.',
    guidingQuestion: 'Where would a clear, kind "not right now" protect your energy this week?',
  },
  {
    id: 'node-triggers',
    label: 'Emotional Grounding',
    domain: 'Emotional Anchors',
    x: 28,
    y: 78,
    strength: 77,
    connections: ['node-clarity', 'node-evening'],
    description: 'Naming tension in the body before responding shifts reactions into intentional choices.',
    guidingQuestion: 'What physical cue reliably tells you that you need a 90-second pause?',
  },
  {
    id: 'node-focus',
    label: 'Deep Presence',
    domain: 'Daily Practices',
    x: 72,
    y: 78,
    strength: 75,
    connections: ['node-boundaries', 'node-purpose'],
    description: 'Single-tasking creates calm momentum and reduces end-of-day cognitive fatigue.',
    guidingQuestion: 'What single distraction can you remove from your first 90 minutes tomorrow?',
  },
  {
    id: 'node-purpose',
    label: 'Intrinsic Momentum',
    domain: 'Core Values',
    x: 50,
    y: 54,
    strength: 84,
    connections: ['node-values', 'node-focus', 'node-clarity'],
    description: 'Actions rooted in personal curiosity sustain consistency without relying on willpower.',
    guidingQuestion: 'What part of your routine feels energized rather than forced?',
  },
  {
    id: 'node-evening',
    label: 'Evening Closure',
    domain: 'Emotional Anchors',
    x: 50,
    y: 86,
    strength: 79,
    connections: ['node-triggers', 'node-boundaries', 'node-clarity'],
    description: 'Writing down unfinished thoughts before rest prevents rumination and improves recovery.',
    guidingQuestion: 'What open loop can you write down and release before tonight?',
  },
];

export const MOCK_GUIDANCE_ARTICLES: GuidanceArticle[] = [
  {
    id: 'guide-01',
    title: 'Deconstructing Cognitive Distortions in Everyday Decisions',
    category: 'Cognitive Clarity',
    readTimeMinutes: 6,
    subtitle: 'How subtle mental shortcuts—like catastrophizing or all-or-nothing framing—quietly shape your mood and choices.',
    bookmarked: true,
    keyTakeaways: [
      'Notice absolute words ("always", "never", "ruined") as early indicators of distorted framing.',
      'Separate observable facts from the narrative your mind attaches to them.',
      'Replace forced optimism with grounded, evidence-based reframing.',
    ],
    sections: [
      {
        heading: 'Why Automatic Narratives Feel Like Facts',
        body: 'Under time pressure or emotional fatigue, the mind defaults to fast heuristics. These rapid interpretations often exaggerate threat or finality, turning a temporary setback into a perceived verdict on capability.',
      },
      {
        heading: 'The Three-Column Reframe Practice',
        body: 'Write down the immediate automatic thought, identify the pattern (such as mind-reading, perfectionism, or overgeneralization), and compose a balanced alternative you would offer a trusted friend in the same situation.',
      },
    ],
    practicePrompt: 'Recall one frustrating moment from the past 48 hours. Write the literal facts first, then list two alternative explanations you had not considered.',
  },
  {
    id: 'guide-02',
    title: 'Affect Labeling: Naming Emotions to Restore Agency',
    category: 'Emotional Mastery',
    readTimeMinutes: 5,
    subtitle: 'Moving beyond vague labels like "stressed" toward precise emotional vocabulary that calms reactivity.',
    bookmarked: false,
    keyTakeaways: [
      'Granular emotional labels reduce ambiguity and soften defensive impulses.',
      'Distinguish primary feelings (disappointment, uncertainty) from secondary reactions (anger, withdrawal).',
      'Treat emotions as directional signals rather than commands to act.',
    ],
    sections: [
      {
        heading: 'The Cost of Emotional Vagueness',
        body: 'When every uncomfortable state gets filed under "stressed" or "busy", it becomes difficult to choose a helpful response. Overwhelm asks for subtraction; loneliness asks for connection; frustration often signals an unspoken boundary.',
      },
      {
        heading: 'From Feeling to Needs',
        body: 'Pause for three slow breaths and pair the specific emotion with what it is pointing toward. Precision creates breathing room between impulse and action.',
      },
    ],
    practicePrompt: 'Next time you feel tense, replace "I feel stressed" with two more accurate words—for example, "overextended and unclear about priorities."',
  },
  {
    id: 'guide-03',
    title: 'Boundary Architecture Without Over-Explaining',
    category: 'Relational Boundaries',
    readTimeMinutes: 7,
    subtitle: 'Designing clear personal limits that protect energy while preserving warmth and mutual respect.',
    bookmarked: true,
    keyTakeaways: [
      'A boundary describes what you will do, not an attempt to control someone else.',
      'Brief, calm clarity is kinder than delayed resentment or vague excuses.',
      'Guilt often accompanies new boundaries simply because the habit is unfamiliar.',
    ],
    sections: [
      {
        heading: 'Why We Over-Explain',
        body: 'Elaborate justifications invite negotiation and often stem from seeking permission to take care of your own bandwidth. A concise, appreciative statement respects both parties.',
      },
      {
        heading: 'Three-Part Boundary Script',
        body: 'Acknowledge the request, state your capacity clearly, and offer an honest alternative if appropriate—for example: "I cannot take that on this week, though I can revisit it on Tuesday morning."',
      },
    ],
    practicePrompt: 'Draft one boundary statement you have been postponing, keeping it under two sentences.',
  },
  {
    id: 'guide-04',
    title: 'Values-Driven Habits vs. Willpower Reliance',
    category: 'Habit Architecture',
    readTimeMinutes: 6,
    subtitle: 'Why sustainable self-mastery grows from identity alignment and friction design rather than relentless discipline.',
    bookmarked: false,
    keyTakeaways: [
      'Anchor new practices to existing daily transitions rather than abstract motivation.',
      'Make the smallest viable version of a habit effortless to begin on low-energy days.',
      'Track consistency over weeks, not perfection on isolated days.',
    ],
    sections: [
      {
        heading: 'Designing the Path of Least Resistance',
        body: 'Willpower fluctuates daily with sleep, context, and emotional load. Sustainable personal growth relies on shaping your environment and pairing habits with clear, reliable cues.',
      },
      {
        heading: 'Never Miss Twice as a Compassionate Rule',
        body: 'Missing a day is normal variance; turning a single skip into self-criticism is what breaks momentum. Simply resume at the next scheduled cue.',
      },
    ],
    practicePrompt: 'Choose one habit you want to strengthen and shrink its "low-energy day" version to take less than two minutes.',
  },
  {
    id: 'guide-05',
    title: 'Narrative Identity & Rewriting Limiting Self-Stories',
    category: 'Identity & Values',
    readTimeMinutes: 8,
    subtitle: 'Examining the implicit stories you tell about who you are, and updating chapters that no longer fit.',
    bookmarked: false,
    keyTakeaways: [
      'Self-narratives filter which opportunities you notice and which risks you avoid.',
      'Distinguish inherited expectations from values you have consciously chosen.',
      'Small daily actions serve as concrete evidence for an updated self-concept.',
    ],
    sections: [
      {
        heading: 'Auditing Inherited Scripts',
        body: 'Many internal rules ("I must always be the reliable fixer" or "resting means falling behind") formed in earlier seasons where they served a protective purpose. Outgrowing them begins with noticing them.',
      },
      {
        heading: 'Evidence-Based Identity Shifts',
        body: 'Rather than repeating empty affirmations, collect small behavioral receipts each week that confirm your chosen direction.',
      },
    ],
    practicePrompt: 'Write down one old belief about yourself that feels outdated, and one small action today that demonstrates your current values.',
  },
];

export const MOCK_GROWTH_TRENDS: Record<'7D' | '30D' | '90D', GrowthTrendPoint[]> = {
  '7D': [
    { date: '2026-11-20', label: 'Nov 20', emotionalClarity: 64, habitConsistency: 70, reflectiveDepth: 60 },
    { date: '2026-11-21', label: 'Nov 21', emotionalClarity: 69, habitConsistency: 74, reflectiveDepth: 66 },
    { date: '2026-11-22', label: 'Nov 22', emotionalClarity: 75, habitConsistency: 78, reflectiveDepth: 74 },
    { date: '2026-11-23', label: 'Nov 23', emotionalClarity: 73, habitConsistency: 76, reflectiveDepth: 72 },
    { date: '2026-11-24', label: 'Nov 24', emotionalClarity: 81, habitConsistency: 82, reflectiveDepth: 80 },
    { date: '2026-11-25', label: 'Nov 25', emotionalClarity: 79, habitConsistency: 84, reflectiveDepth: 78 },
    { date: '2026-11-26', label: 'Nov 26', emotionalClarity: 85, habitConsistency: 88, reflectiveDepth: 84 },
  ],
  '30D': [
    { date: '2026-10-28', label: 'Oct 28', emotionalClarity: 58, habitConsistency: 60, reflectiveDepth: 55 },
    { date: '2026-11-02', label: 'Nov 02', emotionalClarity: 63, habitConsistency: 65, reflectiveDepth: 61 },
    { date: '2026-11-07', label: 'Nov 07', emotionalClarity: 67, habitConsistency: 68, reflectiveDepth: 64 },
    { date: '2026-11-12', label: 'Nov 12', emotionalClarity: 72, habitConsistency: 75, reflectiveDepth: 70 },
    { date: '2026-11-17', label: 'Nov 17', emotionalClarity: 70, habitConsistency: 74, reflectiveDepth: 69 },
    { date: '2026-11-22', label: 'Nov 22', emotionalClarity: 78, habitConsistency: 81, reflectiveDepth: 77 },
    { date: '2026-11-26', label: 'Nov 26', emotionalClarity: 85, habitConsistency: 88, reflectiveDepth: 84 },
  ],
  '90D': [
    { date: '2026-09-01', label: 'Sep 01', emotionalClarity: 52, habitConsistency: 48, reflectiveDepth: 50 },
    { date: '2026-09-15', label: 'Sep 15', emotionalClarity: 56, habitConsistency: 54, reflectiveDepth: 55 },
    { date: '2026-10-01', label: 'Oct 01', emotionalClarity: 61, habitConsistency: 60, reflectiveDepth: 59 },
    { date: '2026-10-15', label: 'Oct 15', emotionalClarity: 66, habitConsistency: 67, reflectiveDepth: 65 },
    { date: '2026-11-01', label: 'Nov 01', emotionalClarity: 71, habitConsistency: 73, reflectiveDepth: 70 },
    { date: '2026-11-15', label: 'Nov 15', emotionalClarity: 77, habitConsistency: 80, reflectiveDepth: 76 },
    { date: '2026-11-26', label: 'Nov 26', emotionalClarity: 85, habitConsistency: 88, reflectiveDepth: 84 },
  ],
};

export const MOCK_WEEKLY_CADENCE: WeeklyCadencePoint[] = [
  { day: 'Mon', completed: 4, planned: 5, reflectionMinutes: 14 },
  { day: 'Tue', completed: 5, planned: 5, reflectionMinutes: 18 },
  { day: 'Wed', completed: 3, planned: 5, reflectionMinutes: 10 },
  { day: 'Thu', completed: 4, planned: 5, reflectionMinutes: 15 },
  { day: 'Fri', completed: 5, planned: 5, reflectionMinutes: 16 },
  { day: 'Sat', completed: 4, planned: 4, reflectionMinutes: 20 },
  { day: 'Sun', completed: 3, planned: 4, reflectionMinutes: 12 },
];
