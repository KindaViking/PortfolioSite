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
    "I'm a proud first-year student of Immersive Software Engineering at UL. As a software engineer, I like building highly efficient systems close to the metal and shipping them with the care and attention they deserve. Through my Doom Emacs workflow, I prioritise speed, ergonomics and direct, ultra-secure CI/CD pipelines between my local work and the shipped product. I also believe in the original open-source ethos: that programmers and users should have control over their software, not the other way around, and that it should be for the many, not the few. This is one of the reasons I believe so much in the GNU Project, Linux and the craft of programming by hand.",
  quote: {
    text: "When we speak of free software, we are referring to freedom, not price.",
    by: "Richard M. Stallman",
  },
  careerInterests:
    "In my career, I would love the opportunity to work with large multinational technology companies such as Stripe, Intel or Openchip, but I would also love to take the ISE opportunity to work with some startups too. Startups align closely with my ethos: the direct ownership, responsibility and control you get at a smaller company would motivate me in my work. My dream one day, however, would be to work on a major open-source project such as the Linux kernel, Bitcoin Core, or maybe even the Go language or the GNU Project.",
  photo: { src: "/images/callum.jpg", alt: "Callum Bourke" },
};

// ---------- 2. Learn more ----------
export type Value = { name: string; why: Text; example: Text; withOthers: Text };

export const learnMore = {
  whoIWantToBe: "Someone creative, driven and very knowledgeable",
  strengths:
    "I am a highly driven, loyal and knowledgeable worker. I don't come from a wealthy background; the men in my family are all builders on the west coast of Ireland, so I know what real work looks like. I understand what it takes to make a good worker: not just talent in their craft, but strength of character and pride in their work. Coming from this kind of background, I also understand what it means to work tirelessly to provide a better life for yourself and your loved ones. This is ultimately what drives me. As a software engineer, I strive to push myself to be a better programmer and a better man every day, not necessarily to reach a specific end goal, but to work as hard as I can for what I believe in. In my working life, I always strive to deliver my very best work. That is one thing my father always told me: take pride in your work and never do anything in half measures.",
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
    {
      name: "Curiosity",
      why: "In the world of AI, I believe the unique thought of the human mind is more important than ever. As a software engineer, at a time when a program can write better boilerplate code than most developers in less time, what sets us apart from any LLM or other developer is our own unique perspective. In life, we should be open to experience and willing to learn, because it is this curiosity that gives us our own unique outlook on the problems we encounter.",
      example:
        "I became interested in Bitcoin because of a story I heard about my cousin from around 2010, when he begged his parents to spend all of his Communion money on a new digital currency called Bitcoin. That story stuck with me, and it made me want to understand what Bitcoin actually was. I began reading about how the network works and kept digging deeper: how transactions are verified, why it has no central authority, and how people around the world maintain it together. That exploration deepened my interest in free software and the open-source community, and it led me to build Bitcoin-adjacent projects of my own, such as snareWallet.",
      withOthers:
        "This curiosity, and the ethos I have developed through it, helps me to be more open-minded to new ideas and concepts, and to approach the way I build with a more communal mindset: software should not try to maliciously profit from its users.",
    },
    {
      name: "Gratitude",
      why: "Nothing I've done so far has been done alone. My family worked hard so I could have the chances I have now, and every team I've been part of, from the coffee bar to the hackathon, has carried me as much as I've carried it. Remembering that keeps me humble and makes me want to give back.",
      example:
        "During my gap year I worked at Krem Gelateria as a senior staff member specialising in barista work. One Saturday we were badly short-staffed, and I kept the coffee bar running through a rush we'd normally need five people for. My boss was so grateful that he gave me an extra day off and stepped in himself the next week to say thank you. That small gesture meant more to me than any pay rise, and it showed me how much real thanks can do for a team.",
      withOthers:
        "I make a point of thanking the people I work with, by name and for something specific, whether it's a bandmate who covered a set or a teammate who fixed a bug. People work harder for a team that notices them.",
    },
  ] satisfies Value[],
};

// ---------- 3. What I learned from others ----------
export type Talk = {
  speaker: string;
  when: string;
  notes: string[] | null; // your notes from the talk; **bold** marks a lead-in
  keyMessage: Text;
  surprised: Text;
  challenged: Text;
  careerImpact: Text;
  photo?: { src: string; alt: string; caption: string };
};

// A shorter talk: a brief summary and a photo, with no full reflection
export type BriefTalk = {
  speaker: string;
  when: string;
  brief: string[]; // **bold** marks a lead-in
  photo: { src: string; alt: string; caption: string };
};

export const talks: (Talk | BriefTalk)[] = [
  {
    speaker: "Dr George Dierberger",
    when: "Entrepreneurship talk",
    notes: [
      "Dr Dierberger spoke to us less about the actual programming side of our careers and more about the business side of it. After all, if you want to create a startup, you must have a good idea and a way to go about working on it, not just be able to write lots of solid code. George gave us lots of thought-provoking insights into entrepreneurship and fostering creative ideas in business.",
    ],
    keyMessage:
      "With so many different things to cloud our minds as entrepreneurs, I took from this talk the true importance of giving our minds space to let ideas bloom.",
    surprised:
      "The most surprising part of Dr Dierberger's talk was his anecdote about the Disney film The Emperor's New Groove. He spoke about the success Disney had in the prior years with their blockbuster hits, but when it came time to replicate that with this movie, the focus was less on making the best film they could and more on hitting box office goals. As a result, they made a lacklustre film that flopped and didn't meet those goals at all. One shouldn't let monetary gain be the motivation; you should seek to make the best work you can, and only then will the success follow.",
    challenged:
      "That a good idea needs room as much as it needs effort. I tend to measure progress by how much I'm building, but the talk made the case that creative ideas come from giving your mind space, not from filling every hour.",
    careerImpact:
      "If I start a company one day, I want it driven by making the best product I can, not by revenue targets, and I'll protect time to step back and think rather than only execute.",
    photo: {
      src: "/images/george-dierberger.jpg",
      alt: "Dr George Dierberger presenting “How to do Everything right and still fail”",
      caption: "“How to do Everything right and still fail”, 18 Nov",
    },
  },
  {
    speaker: "Eoin O'Brien",
    when: "Wed 18 Nov 2026",
    brief: [
      "In “Problems, Pivots, Profits: 10 Years of Starting Things”, Eoin O'Brien talked about his journey through college and his work with startups such as Stokka and Tracworx.",
    ],
    photo: {
      src: "/images/eoin-obrien.jpg",
      alt: "Eoin O'Brien presenting “Problems, Pivots, Profits: 10 Years of Starting Things”",
      caption: "“Problems, Pivots, Profits”, 18 Nov",
    },
  },
  {
    speaker: "Roisin Lyons",
    when: "Values workshop",
    notes: [
      "Hofstede's Onion model of culture",
      "People's actions versus what they say",
      "Who you are outside work, who you are at work, and who you see yourself becoming as a software engineer",
      "Every time you write code, post on LinkedIn or attend an event, you represent ISE",
      "Networking opportunities through ISE: residency, Career Connect, hackathons, open days and outreach, LinkedIn and guest speakers",
      "Leadership starts with behaviour",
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
      "**The time is now:** take risks and travel while you have fewer responsibilities, such as bills or dependants",
      "Make sure your employer supports you when you face a major life decision",
      "**Combine your interests:** work for a company in a field you genuinely care about, since every industry needs software",
      "Treat residency as a chance to experiment by trying a wide range of companies",
      "**Project management:** balance scope, cost and time",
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
      "**Interview advice:** build your professional brand and control what you can, such as your professional presence",
      "**Network** within ISE and beyond it: someone in the years above you could one day sit on the board of a company you apply to",
      "**LinkedIn:** use it in moderation. Constant activity there can suggest you aren't busy with real projects and work",
    ],
    keyMessage:
      "Control what you can by building a professional brand and a network inside and outside ISE, without letting time on LinkedIn replace real project work.",
    surprised:
      "His warning about LinkedIn. I expected to be told to post more, but he said being on it constantly can suggest you're not actually building anything.",
    challenged:
      "One of my own goals is a bigger LinkedIn presence, so it made me rethink how I go about it: posting about real work rather than posting for the sake of it.",
    careerImpact:
      "I'll put my effort into projects first and let LinkedIn reflect them. I'll also treat networking inside and outside ISE as long-term, since people in the years above me could end up on the boards of companies I apply to.",
    photo: {
      src: "/images/phillip-clarke.jpg",
      alt: "Phillip Clarke",
      caption: "Phillip Clarke",
    },
  },
  {
    speaker: "Sinead English, HILT",
    when: "Interview skills · Mon 30 Nov 2026",
    notes: [
      "Never learn answers off by heart",
      "**Building block approach** to “Tell me about yourself” (about two minutes): education, work experience, skill set, and a strong finish",
      "**Structure is the key to success.** The STARR method: Situation, Task, Action, Result, Reflection",
      "Be direct about what you did rather than over-describing the scene, keep the interviewer engaged, make your practice match the real task, and slow down: don't be afraid of silence",
      "**Do:** use the past tense, vary your examples, put yourself at the centre of the story, quantify results where possible, and practise out loud",
      "**Don't:** invent examples or have AI invent them, reach too far into the past, or learn answers off by heart",
    ],
    keyMessage:
      "Structure is what makes an interview answer work: build it from blocks and the STARR method, practise out loud, and never learn answers off by heart.",
    surprised:
      "Being told never to learn answers off by heart, which goes against how I'd usually prepare for anything.",
    challenged:
      "Keeping my examples direct. My instinct is to build the scene, but STARR puts the focus on what I actually did and what came of it, with a number where possible.",
    careerImpact:
      "I'm using the building block approach and STARR to prepare for my mock interview on the 9th of December, practising out loud with real examples from my work and projects.",
    photo: {
      src: "/images/sinead-english.jpg",
      alt: "Sinead English presenting to ISE students",
      caption: "Sinead English with ISE students",
    },
  },
];

// Other sessions I attended, shown as a photo strip
export const otherSessions: { src: string; alt: string; caption: string }[] = [
  {
    src: "/images/ise-week-one.jpg",
    alt: "ISE third-year students speaking at the Week 1 CareersLab introduction",
    caption: "ISE third years at the Week 1 introduction",
  },
  {
    src: "/images/ise-insights.jpg",
    alt: "Older ISE students sharing their residency experience at ISE Insights",
    caption: "ISE Insights: older students on residency",
  },
];

// ---------- 4. Professional & industry ----------
export const industry = {
  mockInterviews: {
    slots: ["Slot 1 · Wed 9 Dec", "Slot 2 · Wed 16 Dec"],
    note: "I'm preparing with the building block approach and STARR method from Sinead English's session, practising my answers out loud rather than learning them off by heart." as Text,
  },
};

// Hackathons and industry talks shown on the Professional & industry page
export const tinesHackathon: { event: Activity; talk: Talk } = {
  event: {
    title: "Tines hackathon: headCount",
    summary:
      "Our team entry, headCount: themed private-event invites that collect payments, built on Tines. It won the **Most technically impressive** prize.",
    contribution: "Organiser and team member: I helped pull the team together and keep us on track through the build and our pitch and demo.",
    impactOnOthers:
      "Keeping the team organised meant everyone could focus on their part of the build, and together we produced something that won Most technically impressive.",
    impactOnMe:
      "Winning gave me real confidence in what I can build under pressure, and it has made me far more motivated to compete at events like this.",
    skills: "Teamwork, organising a team under time pressure, building automated workflows in Tines, and pitching a product with a live demo.",
    photo: {
      src: "/images/tines-prize.jpg",
      alt: "Callum and his team holding the Most technically impressive certificate",
      caption: "Most technically impressive, Tines × ISE Innovation Challenge",
    },
  },
  talk: {
    speaker: "Tines hackathon Q&A",
    when: "Tines × ISE Innovation Challenge",
    notes: [
      "**How important is it for new graduates to read and write code?** Less important day to day, as AI now handles much of the routine work, but still very valuable",
      "**Remote or on site?** Flexible: whichever works best for you",
      "**Tips for ISE students:** take projects seriously, and attend hackathons, events and talks. They strengthen both your LinkedIn profile and your network",
    ],
    keyMessage:
      "Reading and writing code matters less day to day now that AI handles much of the routine work, but taking projects seriously and going to hackathons, events and talks is still how you build a network.",
    surprised:
      "Hearing a fast-growing engineering company say that reading and writing code matters less day to day for graduates, now that AI takes on much of the routine work.",
    challenged:
      "I value programming done by hand, so this pushed me to think about where my value lies: understanding systems deeply enough to guide and check the tools, not just typing code.",
    careerImpact:
      "I'll keep taking projects seriously and going to hackathons and events like this one, where our team won “Most technically impressive”, because that's where I meet people and show what I can do. Especially after this victory, I feel far more motivated to compete and try my hardest at events like this.",
    photo: {
      src: "/images/tines-talk.jpg",
      alt: "The Tines team presenting to ISE students during the hackathon",
      caption: "The Tines talk at the hackathon",
    },
  },
};

export const whopathon: Activity = {
  title: "Whop hackathon: HashedBlock",
  summary: "My Whopathon entry: a crypto education platform, built for the Whop hackathon.",
  contribution:
    "HashedBlock is an experimental project, now shelved, that I built with Whop's AI tools during John Hill's visit to ISE on behalf of Whop. The Whopathon had us building businesses and software at the same time, and I felt compelled to make this crypto education platform because of a problem I've faced myself: Bitcoin and crypto are quite verbose in their whitepapers, and as a free software advocate, I believe they should be accessible to anyone. HashedBlock seeks to solve that. I found Whop's tools very intuitive and quick to start with, which let me focus on the idea itself.",
  impactOnOthers:
    "It's aimed at anyone put off by how dense Bitcoin and crypto writing can be, giving them a plain-language way into the subject.",
  impactOnMe:
    "It was my first time building a business and its software at the same time, and it showed me that an idea doesn't need a huge build to be tested.",
  skills: "Product thinking, rapid prototyping with no-code tools, and explaining technical subjects simply.",
  photo: {
    src: "/images/whopathon.jpg",
    alt: "ISE students cheering at the Whopathon",
    caption: "The Whopathon at ISE",
  },
};

export const industryTalks: BriefTalk[] = [
  {
    speaker: "Brian Flynn, Shannonside Capital",
    when: "Investment capital",
    brief: [
      "Brian Flynn's talk was about investment capital: how a firm like Shannonside Capital works with software companies, and how companies such as Zooplus grow over time.",
      "**Barriers to entry:** demand-driven (switching cost, search cost and habit) and supply-driven (access to low-cost supplies, economies of scale and patents)",
    ],
    photo: {
      src: "/images/shannonside-capital.jpg",
      alt: "Brian Flynn of Shannonside Capital presenting a slide on barriers to entry",
      caption: "Brian Flynn on barriers to entry",
    },
  },
];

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
    contribution:
      "I've played many different instruments for a long time, but my first was the mandolin, at around age 10. It became my life's passion outside the programming world, and it's still the thing that grounds me in the busy world of ISE. I don't get to play as much as I'd like any more, but I'm still heavily involved with the Music Society here at UL. I've played many styles: bass in a blues rock trio, guitar in a trad folk group and lead guitar in a groove metal band. Now I mainly play the styles I've loved the longest, bluegrass and trad, and I play regular gigs on the five-string banjo in venues like Pharmacia with a fellow society member. I also help organise and manage the trad side of the society: I gather tune lists and sets for the weekly trad session we host in Stables, and I help register attendance at the weekly open mic with another ISE student who is also a Music Society member.",
    impactOnOthers:
      "The tune lists and sets I put together give everyone at the weekly trad session something to play from, so newer players can join in instead of sitting out. Running attendance at the open mic helps it run smoothly, so more people get a turn on stage.",
    impactOnMe:
      "Helping plan these events has certainly improved my multitasking and organisation, but more than anything, learning how to network has been my biggest takeaway. Finding new people to play music with means meeting strangers and negotiating, which is a hugely useful skill in ISE. I love playing experimental and innovative music, and finding like-minded people who are on the same page about what we should write and play is reflected directly in software development. Recruiting members for a new band with a particular vision is exactly like embarking on a new startup.",
    skills: "Multitasking, organisation, networking and negotiating.",
    photo: {
      src: "/images/music-society.jpg",
      alt: "Two musicians playing an acoustic set, one singing and one on guitar, in a dimly lit venue",
      caption: "Live music with the Music Society",
    },
  },
];

// ---------- 6. How I developed: technical projects ----------
export type Development = { project: string; slug: string; situation: string; learning: Text; application: Text; nextStep: Text };

export const development: Development[] = [
  {
    project: "SystemFetch",
    slug: "systemfetch",
    situation: "A Linux system fetch tool in Java, reading /proc and /sys directly.",
    learning:
      "A better understanding of building a standalone system, and of how Linux treats and stores data about its devices: exactly what it knows about the system it runs on.",
    application:
      "Knowing where Linux keeps its system information means I can find and debug problems on my own machines much faster, and it gave me the confidence to build other standalone tools like snareWallet.",
    nextStep: "Adding the SVG graphs we have planned, so the tool can show system usage visually rather than just as text.",
  },
  {
    project: "Space Blog",
    slug: "space-blog",
    situation: "A space-themed Astro blog with a full CI/CD pipeline on AWS.",
    learning:
      "The power of CI/CD pipelines. This was my formal introduction to this kind of workflow through GitHub, and the range of tools available opened my eyes to what automation can do.",
    application:
      "I'll use this kind of workflow in every project I work on from now on. It's a highly customisable, intuitive way to build and ship code from your own system.",
    nextStep: "The blog itself is finished. Its pipeline is now the template I start new projects from.",
  },
  {
    project: "snareWallet",
    slug: "snarewallet",
    situation: "A Bitcoin wallet in Java, built on bitcoinj with a terminal UI.",
    learning:
      "How public and private key cryptography works in practice, and how to develop securely on my own machine against a network as powerful as Bitcoin Core.",
    application:
      "I've built a working terminal UI that generates a wallet seed phrase and uses the wallet's public and private keys to send and receive coins on Bitcoin's Signet test network, funded from faucets.",
    nextStep:
      "Ultimately, I want to strengthen the project's security, build a GUI and a cleaner build to make it easier to use, and then connect it to Mainnet to send and receive real bitcoin for the first time.",
  },
];

// ---------- 7. Where am I going next ----------
export type Goal = { goal: Text; why: Text; actions: Text; target: Text };

export const goals: Goal[] = [
  {
    goal: "Build a stronger LinkedIn presence through regular posts and comments",
    why: "Employers and people in the years above me will look me up, so my real work should be visible, without LinkedIn replacing the work itself.",
    actions: "Post once for every project I finish or event I take part in, and connect with every speaker and teammate I meet.",
    target: "One post a month, from January 2027",
  },
  {
    goal: "Identify a real problem and develop a startup idea around it",
    why: "Startups match my ethos of ownership and responsibility, and Dr Dierberger's talk showed me good ideas need space to grow.",
    actions: "Keep a running list of problems I run into, talk to five people affected by the best one, and build a small prototype.",
    target: "September 2027",
  },
  {
    goal: "Work with as many different companies as I can through residency",
    why: "Gillian Place's advice: residency is the time to experiment and find where I actually fit, from startups to multinationals.",
    actions: "Apply to a mix of company sizes, and write a short reflection after each residency on what suited me and what didn't.",
    target: "By the end of my first residency",
  },
  {
    goal: "Take snareWallet to Mainnet",
    why: "Sending real bitcoin with software I wrote myself is the best test of everything I've learned about security and cryptography.",
    actions: "Harden the wallet's security, add a GUI and a cleaner build, then make a first small Mainnet transaction.",
    target: "December 2027",
  },
];

export type Resource = { title: Text; why: Text; href?: string };

export const readingList: Resource[] = [
  { title: "Kitchen Confidential – Anthony Bourdain", why: "An honest account of hard work and kitchen culture that reminds me what real graft and a strong team look like." },
  { title: "Refactoring – Martin Fowler, with Kent Beck", why: "The standard guide to improving existing code safely, one small step at a time." },
  { title: "CoRecursive (podcast)", why: "Interviews with the people behind real software, showing how good engineers think and what they learned the hard way." },
  { title: "The Creative Act – Rick Rubin", why: "On creativity and giving ideas space to grow, which ties in with what Dr Dierberger said about entrepreneurship." },
  { title: "Free as in Freedom – Sam Williams", why: "The story of Richard Stallman and the free software movement that shaped my own beliefs about software." },
];

export const lookingBack = {
  identity:
    "I started the module thinking of myself as someone who just writes code. The talks and the hackathon showed me that a software engineer is also a teammate, a communicator and someone who represents ISE, and that my values, like free software, are part of my professional identity, not separate from it.",
  impression:
    "Someone driven, honest and dependable who takes real pride in their work, cares about building software that serves its users, and brings a team together rather than going it alone.",
  stillDeveloping:
    "Networking and making my work visible, getting more comfortable in interviews through practice, and learning to give my ideas space instead of only measuring progress by how much I build.",
} as { identity: Text; impression: Text; stillDeveloping: Text };

export const aiDeclaration: Text =
  "I used Claude while preparing this portfolio. All thoughts, opinions and observations are my own but I made use of the LLM to help me design the front end of the site and to code it. All notes on talks etc are my own as taken on the day of each talk through Doom Emacs Org Mode";

// Plagiarism declaration, as worded in the Careers Lab brief
export const plagiarismDeclaration = {
  text: "I declare that this material, which I now submit for assessment, is entirely my own work and has not been taken from the work of others, save and to the extent that such work has been cited and acknowledged within the text. I understand that plagiarism, collusion, and copying are grave and serious offences in the university and accept the penalties that would be imposed should I engage in plagiarism, collusion or copying. I understand that any use of AI or AI-assisted tools must be declared fully. I have read and understood the Assignment Regulations set out in the module documentation. This assignment, or any part of it, has not been previously submitted by me or any other person for assessment on this or any other course of study.",
  signed: "Callum Bourke",
  id: todo("26438704") as Text,
};
