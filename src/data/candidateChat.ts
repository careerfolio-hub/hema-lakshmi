/** SAMPLE messages: edit these to match how you really write to candidates. No real candidate details. */
export const chat = [
  { stage: "First message", from: "Hi! I'm Hema, a recruiter. Your frontend work looks relevant to a role I'm hiring for. Would you like to hear about it?",
    replies: ["Yes, tell me more", "I'm not actively looking"],
    answers: ["Great. I'll share what the role involves first, so you can decide whether it's worth your time.", "That's completely fine. May I share the details anyway, in case they're useful later?"] },
  { stage: "Screening call", from: "Before we talk: the call covers your recent projects, what you want next, and your notice period. Any questions come first.",
    replies: ["What's the tech stack?", "What times work?"],
    answers: ["Good question to ask early. I'll confirm the exact stack with the hiring manager rather than guess.", "Pick what suits you. I can work around your current job hours."] },
  { stage: "Interview", from: "Your interview is being set up. I'll send who you're meeting and what each round looks at, so there are no surprises.",
    replies: ["How should I prepare?", "I need to reschedule"],
    answers: ["Be ready to walk through something you built: the problem, your part, and what you'd change now.", "No problem. Send me two times that work and I'll arrange it with the panel."] },
  { stage: "Feedback", from: "Following up after your interview. I'll update you as soon as the panel decides, whichever way it goes.",
    replies: ["Thanks, when should I hear?", "I have another offer"],
    answers: ["I'll check with the panel and give you a date. If it slips, I'll tell you that too.", "Thank you for telling me. What's your deadline? I'll take it to the hiring team."] },
  { stage: "Joining", from: "Congratulations! Between now and your first day, I'll stay in touch about documents and anything you're unsure of.",
    replies: ["What do I need to send?", "Looking forward to it"],
    answers: ["I'll send a single checklist, so you only have to gather things once.", "So are we. See you on day one."] },
];
