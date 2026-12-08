// All the written content of the Careers Lab portfolio lives here, so you can fill in
// or change any section in one place. A `todo(...)` value shows on the site as a red
// dashed [PLACEHOLDER] until you replace it with your own words.

export type Todo = { todo: string };
export type Text = string | Todo;

export const todo = (label: string): Todo => ({ todo: label });
export const isTodo = (t: unknown): t is Todo => typeof t === "object" && t !== null && "todo" in t;

// ---------- 1. About me (home) ----------
export const about = {
  bio:
    "I'm a proud first-year student of Immersive Software Engineering at UL. As a software engineer, I like building highly efficient systems close to the metal and shipping them with the care and attention they deserve. Through my Doom Emacs lifestyle, I prioritise speed, ergonomics and direct, ultra-secure CI/CD pipelines between my local work and the shipped product. One more thing about me: I believe in the old-school open-source ethos, that programmers and users should have control over their software, not the other way around, and that it should be for the many, not the few. This is one of the reasons I believe so much in the GNU Project, Linux and the talent of real programming done by hand.",
  quote: {
    text: "When we speak of free software, we are referring to freedom, not price.",
    by: "Richard M. Stallman",
  },
  careerInterests:
    "In my career, I would love the opportunity to work with colossal multinational software giants such as Stripe, Intel or Openchip, but I would also love to take the ISE opportunity to work with some startups too. Startups align so much with my ethos: direct ownership, responsibility and control would inspire me while working on tasks, and you really get a sense of that at a smaller company. My dream one day, however, would be to work on a really important open-source titan like the Linux kernel, Bitcoin Core, or maybe even the Go language or the GNU Project.",
  photo: todo("YOUR PROFESSIONAL PHOTOGRAPH"),
};

// ---------- 2. Learn more ----------
export type Value = { name: string; why: Text; example: Text; withOthers: Text };

export const learnMore = {
  whoIWantToBe: "Someone creative, and driven but very knowledgable",
  strengths:
    "I am a highly driven, loyal and knowledgeable worker. Personally, I don't come from a wealthy family; in fact, the men in my family are all builders on the west coast of Ireland, so I know what real work looks like. I understand what it takes to make a good worker: not just talent in their craft, but strength of character and pride in their work. Coming from this kind of background, I also understand what it means to work tirelessly to provide a better life for yourself and your loved ones. This is ultimately what drives me. As a software engineer, I strive to push myself to be a better programmer and a better man every day, not necessarily to reach a specific end goal, but to work as hard as I can for what I believe in. In my work life, I will stop at nothing to provide what I know is my best work, always. That is one thing my father always told me: take pride in your work and never do anything in half measures.",
  aspirations:
    "Ultimately, to work on a big open-source project. I don't believe in chasing a specific career solely for monetary gain; rather, when I'm at a comfortable stage in my career, I would like to transition into a senior software development role in an open-source project, because of how it aligns with my values. I believe that software should be for everyone, and everyone should be able to use the same high-quality software that doesn't seek to control them or gain from them. Personally, this type of work would fulfil me and give me more meaning than any other.",
  values: [
    {
      name: "Accountability",
      why: "I believe in only doing your best, and I seek to hold my teammates and myself to the same high standard of work. I think accountability and honesty help a team, or a single person on a project, put ego aside and see the true issues in a task, creating a better overall project from a healthier team.",
      example:
        "Through our Computer Organisation project in ISE, I learned a lot from working in a team through Git for the first time, mainly that you can't make people want to work as hard as you. I worked to my own high standards of speed and efficiency, and what came of that was a four-person project where I did 70% of the work. To me, this wasn't a good reflection on myself or the group. It's all about instilling pride and accountability throughout the team through proper communication. When a team can review and take accountability for what they did well and what they didn't, it makes for a far better overall project.",
      withOthers:
        "I believe it helps instil a certain attitude amongst the team, which makes for a more productive environment to work and innovate in.",
    },
    { name: "Diligence", why: todo("YOUR WORDS"), example: todo("A TIME YOU SHOWED IT"), withOthers: todo("YOUR WORDS") },
    { name: "Gratitude", why: todo("YOUR WORDS"), example: todo("A TIME YOU SHOWED IT"), withOthers: todo("YOUR WORDS") },
  ] satisfies Value[],
};

// ---------- 3. What I learned from others ----------
export type Talk = {
  speaker: string;
  when: string;
  notes: string[] | null; // your notes, word for word; HTML-free, **bold** marks a lead-in
  keyMessage: Text;
  surprised: Text;
  challenged: Text;
  careerImpact: Text;
  photo?: { src: string; alt: string; caption: string };
};

export const talks: Talk[] = [
  {
    speaker: "George Dierberger",
    when: "Talk",
    notes: null,
    keyMessage: todo("THE MAIN TAKEAWAY"),
    surprised: todo("YOUR WORDS"),
    challenged: todo("YOUR WORDS"),
    careerImpact: todo("YOUR WORDS"),
  },
  {
    speaker: "Roisin Lyons",
    when: "Values workshop",
    notes: [
      "Hofstede's Onion",
      "People's actions VS what they say",
      "Who are you outside of work vs who are you and who do you see yourself becoming as a software engineer",
      "Every time you write code, post on LinkedIn or show up to anything you represent ISE",
      "Where to meet people and network through ISE: Residency, Career Connect, Hackathons, Open Days and Outreach, LinkedIn, Guest Speakers",
      "Leadership starts in behaviour",
    ],
    keyMessage:
      "Your values show in what you do more than in what you say, and every time you write code, post on LinkedIn or show up to something, you represent ISE.",
    surprised:
      "How much of a person's culture sits below the surface. Hofstede's Onion showed me that the behaviour people see is only the outer layer, and the values at the core drive everything else.",
    challenged:
      "That I represent ISE every time I write code or post online. I'd thought of my projects as my own, but they reflect on the programme and the people around me too.",
    careerImpact:
      "I want to work somewhere whose values match mine, like the open-source ethos I care about, and to lead through how I behave rather than what I say.",
  },
  {
    speaker: "Gillian Place",
    when: "Wed 25 Nov 2026",
    notes: [
      "**The time is now:** Go off and try shit and travel now when you have less responsibilities (no bills, no kids, etc)",
      "Make sure you have the support of your company when going through a big life decision",
      "**Combine your interests:** Work for a company in a vein you're actually interested in (Everyone needs software)",
      "When it comes to residency, try a full range of different companies, this is an opportunity to experiment",
      "**Project management:** Scope/Cost/Time",
    ],
    keyMessage:
      "Now is the time to experiment, while you have fewer responsibilities: use residency to try a full range of companies, and work somewhere whose field genuinely interests you.",
    surprised:
      "How strongly she argued for taking risks now, while I have no bills or dependants, rather than waiting until I feel ready.",
    challenged:
      "Seeing residency as an experiment rather than a straight route to one dream company. Trying a full range of companies, from startups to multinationals, is how I'll find out where I actually fit.",
    careerImpact:
      "I'll use residency to try both startups, where I'd get direct ownership of my work, and large companies, and look for roles in fields I'm genuinely interested in, since every field needs software.",
  },
  {
    speaker: "Phillip Clarke",
    when: "Wed 25 Nov 2026",
    notes: [
      "**Interview advice:** Work on your professional brand => Control what you can going in, ie professional presence",
      "NETWORK: Both within ISE and outside (You don't know if one of the people in the years above will be on the board of the company you want to work for)",
      "**LinkedIn:** DON'T BE ON IT LOADS => Being active on LinkedIn shows that you're not being active on projects and actually working => LARP",
    ],
    keyMessage:
      "Control what you can by building a professional brand and a network inside and outside ISE, without letting time on LinkedIn replace real project work.",
    surprised:
      "His warning about LinkedIn. I expected to be told to post more, but he said being on it constantly can suggest you're not actually building anything.",
    challenged:
      "One of my own goals is a bigger LinkedIn presence, so it made me rethink how I go about it: posting about real work rather than posting for the sake of it.",
    careerImpact:
      "I'll put my effort into projects first and let LinkedIn reflect them. I'll also treat networking inside and outside ISE as long-term, since people in the years above me could end up on the boards of companies I apply to.",
  },
  {
    speaker: "Sinead English, HILT",
    when: "Interview skills · Mon 30 Nov 2026",
    notes: [
      "NEVER LEARN ANYTHING OFF BY HEART",
      "**Building block approach**, tell me about yourself in ~2 mins: Education, Work Experience, Skillset, Strong finish at the end",
      "**Key element to success => STRUCTURE.** STAR (R) method: Situation, Task, Action, Result, Reflection",
      "Try not to keep building the scene, be direct and say what you did. Don't bore the interviewer. Make the practice match the task. Slow down and don't be afraid of the silence",
      "**Do:** use the past tense, vary the scenarios, put yourself at the centre of the story, quantify the result where possible, practice out loud",
      "**Don't:** make them up or get AI to make them up for you, go too far back into the past, learn them off by heart",
    ],
    keyMessage:
      "Structure is what makes an interview answer work: build it from blocks and the STAR (R) method, practise out loud, and never learn answers off by heart.",
    surprised:
      "Being told never to learn answers off by heart, which goes against how I'd usually prepare for anything.",
    challenged:
      "Keeping my examples direct. My instinct is to build the scene, but STAR (R) puts the focus on what I actually did and what came of it, with a number where possible.",
    careerImpact:
      "I'm using the building block approach and STAR (R) to prepare for my mock interviews on 9 and 16 December, practising out loud with real examples from my work and projects.",
  },
  {
    speaker: "Tines hackathon Q&A",
    when: "Tines × ISE Innovation Challenge",
    notes: [
      "**\"How important is it for a new graduate to be able to write nad read code\"**: Less important day to day, still very valuable to know but the AI takes the dog work out of it",
      "**\"Work from home or on site?\"**: Kind of up to you, what ever works, can start off",
      "**Tips to ISE students:** Take projects seriously. Go to hackathons, events and talks. Good for linked in and helps networking",
    ],
    keyMessage:
      "Reading and writing code matters less day to day now that AI takes the grunt work out of it, but taking projects seriously and going to hackathons, events and talks is still how you build a network.",
    surprised:
      "Hearing a fast-growing engineering company say that reading and writing code matters less day to day for graduates, now that AI takes on much of the routine work.",
    challenged:
      "I value programming done by hand, so this pushed me to think about where my value lies: understanding systems deeply enough to guide and check the tools, not just typing code.",
    careerImpact:
      "I'll keep taking projects seriously and going to hackathons and events like this one, where our team won “Most technically impressive”, because that's where I meet people and show what I can do.",
    photo: {
      src: "/images/tines-talk.jpg",
      alt: "The Tines team presenting to ISE students during the hackathon",
      caption: "The Tines talk at the hackathon",
    },
  },
];

// ---------- 4. Professional & industry ----------
export const industry = {
  careerConnect: {
    expectations: todo("YOUR WORDS") as Text,
    learned: todo("YOUR WORDS") as Text,
    standout: todo("WHO YOU TALKED TO AND WHAT STUCK WITH YOU") as Text,
    actions: todo("YOUR NEXT STEPS") as Text,
    photo: todo("PHOTO FROM CAREER CONNECT"),
  },
  mockInterviews: {
    slots: ["Slot 1 · Wed 9 Dec", "Slot 2 · Wed 16 Dec"],
    note: todo("HOW YOU PREPARED, OR WHAT YOU TOOK FROM THEM") as Text,
  },
};

// ---------- 5. Beyond the classroom ----------
export type Activity = {
  title: string;
  summary: string; // **bold** allowed
  contribution: Text;
  impactOnOthers: Text;
  impactOnMe: Text;
  skills: Text;
  photo: { src: string; alt: string; caption: string } | Todo;
};

export const activities: Activity[] = [
  {
    title: "Music Society",
    summary:
      "I play the society's weekly traditional Irish sessions and its open mic, and help organise gigs with other members, both on campus and in town.",
    contribution: todo("YOUR WORDS"),
    impactOnOthers: todo("YOUR WORDS"),
    impactOnMe: todo("YOUR WORDS"),
    skills: todo("YOUR WORDS"),
    photo: todo("PHOTO FROM A SESSION, OPEN MIC OR GIG"),
  },
  {
    title: "Tines hackathon: headCount",
    summary:
      "Our team entry, headCount: themed private-event invites that collect payments, built on Tines. It won the **Most technically impressive** prize.",
    contribution: todo("YOUR WORDS"),
    impactOnOthers: todo("YOUR WORDS"),
    impactOnMe: todo("YOUR WORDS"),
    skills: todo("YOUR WORDS"),
    photo: {
      src: "/images/tines-prize.jpg",
      alt: "Callum and his team holding the Most technically impressive certificate",
      caption: "Most technically impressive, Tines × ISE Innovation Challenge",
    },
  },
  {
    title: "Whop hackathon: HashedBlock",
    summary: "My Whopathon entry: a crypto education platform, built for the Whop hackathon.",
    contribution: todo("YOUR WORDS"),
    impactOnOthers: todo("YOUR WORDS"),
    impactOnMe: todo("YOUR WORDS"),
    skills: todo("YOUR WORDS"),
    photo: todo("PHOTO OR SCREENSHOT"),
  },
];

// ---------- 6. How I developed: technical projects ----------
export type Development = { project: string; slug: string; situation: string; learning: Text; application: Text; nextStep: Text };

export const development: Development[] = [
  {
    project: "SystemFetch",
    slug: "systemfetch",
    situation: "A Linux system fetch tool in Java, reading /proc and /sys directly.",
    learning: todo("WHAT YOU LEARNED"),
    application: todo("HOW YOU'VE APPLIED IT, OR WILL"),
    nextStep: todo("WHAT DEVELOPMENT REMAINS"),
  },
  {
    project: "Space Blog",
    slug: "space-blog",
    situation: "A space-themed Astro blog with a full CI/CD pipeline on AWS.",
    learning: todo("WHAT YOU LEARNED"),
    application: todo("HOW YOU'VE APPLIED IT, OR WILL"),
    nextStep: todo("WHAT DEVELOPMENT REMAINS"),
  },
  {
    project: "snareWallet",
    slug: "snarewallet",
    situation: "A Bitcoin wallet in Java, built on bitcoinj with a terminal UI.",
    learning: todo("WHAT YOU LEARNED"),
    application: todo("HOW YOU'VE APPLIED IT, OR WILL"),
    nextStep: todo("WHAT DEVELOPMENT REMAINS"),
  },
];

// ---------- 7. Where am I going next ----------
export type Goal = { goal: Text; why: Text; actions: Text; target: Text };

export const goals: Goal[] = [
  { goal: "Bigger LinkedIn presence: posts, comments etc", why: todo("YOUR WORDS"), actions: todo("MEASURABLE STEPS"), target: todo("DATE") },
  { goal: "Find a problem and try to come up with an idea for a startup", why: todo("YOUR WORDS"), actions: todo("MEASURABLE STEPS"), target: todo("DATE") },
  { goal: "Work with as many different companies as I can through residency", why: todo("YOUR WORDS"), actions: todo("MEASURABLE STEPS"), target: todo("DATE") },
  { goal: todo("A FOURTH GOAL, OR DELETE"), why: todo("YOUR WORDS"), actions: todo("MEASURABLE STEPS"), target: todo("DATE") },
];

export type Resource = { title: Text; why: Text; href?: string };

export const readingList: Resource[] = Array.from({ length: 5 }, () => ({
  title: todo("TITLE, AUTHOR OR LINK"),
  why: todo("ONE-LINE NOTE ON WHY"),
}));

export const lookingBack = {
  identity: todo("YOUR WORDS") as Text,
  impression: todo("YOUR WORDS") as Text,
  stillDeveloping: todo("YOUR WORDS") as Text,
};

export const aiDeclaration: Text = todo("WHICH AI TOOLS YOU USED AND WHY, AS THE BRIEF REQUIRES");
