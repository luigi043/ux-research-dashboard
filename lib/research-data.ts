export type Annotation = {
  id: string;
  timestamp: string;
  tag: "confusion" | "friction" | "positive" | "question";
  note: string;
};

export type ClickPoint = {
  id: string;
  x: number;
  y: number;
  intensity: number;
};

export type Session = {
  id: string;
  participant: string;
  segment: string;
  task: string;
  recordedAt: string;
  duration: string;
  completion: "completed" | "partial" | "failed";
  annotations: Annotation[];
  clicks: ClickPoint[];
  insight: {
    score: number;
    summary: string;
    painPoints: string[];
    positives: string[];
  };
};

export const project = {
  name: "Checkout Redesign Study",
  description: "Usability review for a redesigned checkout flow before release.",
  owner: "Research Ops",
  sessions: 6,
  completionRate: 72,
  topPainPoint: "Shipping method selection",
};

export const sessions: Session[] = [
  {
    id: "s-001",
    participant: "Participant A",
    segment: "Returning customer",
    task: "Buy a subscription plan",
    recordedAt: "2026-05-04",
    duration: "12m 40s",
    completion: "partial",
    annotations: [
      {
        id: "a-001",
        timestamp: "01:18",
        tag: "positive",
        note: "Recognized the plan comparison quickly.",
      },
      {
        id: "a-002",
        timestamp: "05:42",
        tag: "friction",
        note: "Paused on shipping options and reread labels twice.",
      },
      {
        id: "a-003",
        timestamp: "09:10",
        tag: "confusion",
        note: "Expected order summary to update after coupon entry.",
      },
    ],
    clicks: [
      { id: "c-001", x: 28, y: 34, intensity: 0.35 },
      { id: "c-002", x: 52, y: 49, intensity: 0.88 },
      { id: "c-003", x: 57, y: 52, intensity: 1 },
      { id: "c-004", x: 74, y: 68, intensity: 0.62 },
      { id: "c-005", x: 44, y: 72, intensity: 0.5 },
    ],
    insight: {
      score: 68,
      summary:
        "The participant understood the pricing screen but lost confidence when shipping and coupon feedback did not update clearly.",
      painPoints: ["Shipping labels were too similar", "Coupon feedback felt delayed", "Summary panel was easy to miss"],
      positives: ["Plan comparison was easy to scan", "Primary checkout action was visible"],
    },
  },
  {
    id: "s-002",
    participant: "Participant B",
    segment: "New customer",
    task: "Complete checkout with coupon",
    recordedAt: "2026-05-05",
    duration: "09m 25s",
    completion: "completed",
    annotations: [
      {
        id: "a-004",
        timestamp: "02:11",
        tag: "question",
        note: "Asked whether billing address was required for digital purchase.",
      },
      {
        id: "a-005",
        timestamp: "07:03",
        tag: "positive",
        note: "Completed payment details without hesitation.",
      },
    ],
    clicks: [
      { id: "c-006", x: 31, y: 38, intensity: 0.44 },
      { id: "c-007", x: 50, y: 45, intensity: 0.72 },
      { id: "c-008", x: 67, y: 61, intensity: 0.91 },
      { id: "c-009", x: 72, y: 77, intensity: 0.8 },
    ],
    insight: {
      score: 81,
      summary:
        "The participant completed checkout with only one uncertainty around address requirements for a digital product.",
      painPoints: ["Billing address requirement was unclear"],
      positives: ["Payment form felt familiar", "Coupon interaction was successful"],
    },
  },
  {
    id: "s-003",
    participant: "Participant C",
    segment: "Mobile-first buyer",
    task: "Change plan during checkout",
    recordedAt: "2026-05-06",
    duration: "14m 05s",
    completion: "failed",
    annotations: [
      {
        id: "a-006",
        timestamp: "03:40",
        tag: "confusion",
        note: "Could not find the plan edit action inside the checkout page.",
      },
      {
        id: "a-007",
        timestamp: "11:22",
        tag: "friction",
        note: "Back navigation caused uncertainty about whether progress was saved.",
      },
    ],
    clicks: [
      { id: "c-010", x: 22, y: 29, intensity: 0.3 },
      { id: "c-011", x: 42, y: 56, intensity: 0.78 },
      { id: "c-012", x: 45, y: 57, intensity: 0.86 },
      { id: "c-013", x: 48, y: 58, intensity: 1 },
      { id: "c-014", x: 16, y: 12, intensity: 0.69 },
    ],
    insight: {
      score: 54,
      summary:
        "The participant failed the task because plan editing was hidden and browser back behavior felt risky.",
      painPoints: ["Plan edit action was not discoverable", "Saved progress was unclear"],
      positives: ["Form field labels were understood"],
    },
  },
];

export const activeSession = sessions[0];

