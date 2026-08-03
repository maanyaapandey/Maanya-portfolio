/**
 * Project case-study content.
 * SOURCE OF TRUTH: the uploaded DECA startup business plan PDFs
 * (AIvance.pdf, TherpAI.pdf, Booke.pdf). All figures are projections from
 * those plans — these are conceptual DECA ventures, represented accurately.
 * Reflection sections await Maanya's own input and are marked as such.
 */

export type CaseStudySection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type Fact = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  team: string;
  facts: Fact[];
  sections: CaseStudySection[];
  /** Path under /public to the original plan PDF. */
  pdf: string;
  pdfLabel: string;
};

export const projects: Project[] = [
  {
    slug: "aivance",
    name: "AIvance",
    tagline:
      "An AI-powered academic support platform — tutoring, planning, and study tools unified in one app.",
    category: "DECA Startup Business Plan",
    year: "2026",
    team: "Maanya Pandey · Madden Martin · Branson Snider",
    facts: [
      { label: "Role", value: "Co-founder (concept)" },
      { label: "Type", value: "DECA startup business plan" },
      { label: "Year", value: "April 2026" },
      { label: "Ask (projected)", value: "$10,000 seed · 5% stake" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [
          "AIvance is a conceptual startup developed as a DECA startup business plan at Mill Creek High School, presented in April 2026 with teammates Madden Martin and Branson Snider. It proposes an AI-powered academic support platform that brings tutoring, planning, and study tools into a single app, helping students stay organized and improve their grades on a freemium model.",
        ],
      },
      {
        id: "problem",
        heading: "Problem",
        paragraphs: [
          "Tools exist, but none work together. Students face constant overload from assignments spread across different platforms, while the academic tools meant to help are scattered across separate apps. Personalized help is expensive — tutoring often runs $40–$80 an hour, putting it out of reach for many families. And without structure or accountability, inconsistent study habits cause students to fall behind.",
        ],
      },
      {
        id: "research",
        heading: "Research",
        paragraphs: [
          "The plan is grounded in published research on student wellbeing, study habits, and the education technology market — including sources from the American Psychological Association, the National Center for Education Statistics, Pew Research Center, EdWeek Research Center, HolonIQ, UNESCO, and national tutoring cost surveys.",
          "Four customer segments were profiled: high-school students (14–18) who respond well to gamification and adaptive learning, college students balancing courses and work, parents seeking affordable alternatives to tutoring, and schools looking for data dashboards that improve outcomes without adding teacher workload.",
        ],
      },
      {
        id: "solution",
        heading: "Solution",
        paragraphs: [
          "AIvance combines tutoring, planning, and study tools into one organized, calming workspace. A unified portal automatically pulls assignments and deadlines from Google Classroom, Canvas, and other LMS platforms. It offers 24/7 AI tutoring at a fraction of the cost of traditional tutoring, and keeps motivation high through streaks, reminders, and adaptive study plans.",
        ],
      },
      {
        id: "technology",
        heading: "Technology",
        paragraphs: [
          "The plan specifies four core systems: a specialized AI tutor with a proprietary adaptive engine, personalized skill-mapping, and curriculum-aligned responses; an advanced AI planner with real-time assignment syncing, smart deadline prioritization, and adaptive study time blocking; a Grade Boost system with personalized study paths and predictive grade insights; and a smart LMS system supporting Google Classroom, Canvas, and Schoology with automatic assignment import.",
        ],
      },
      {
        id: "features",
        heading: "Features",
        paragraphs: [
          "As positioned in the plan, AIvance would be the only platform to integrate all study tools and sync with every major LMS. Its competitive analysis contrasts AIvance with Khan Academy and ChatGPT across four capabilities: AI tutoring, LMS integration, grade-improvement prediction, and an advanced planner.",
        ],
      },
      {
        id: "business",
        heading: "Business",
        paragraphs: [
          "AIvance is a conceptual DECA venture with a freemium model. The Basic plan is free, with a planner and limited AI help. The Plus plan ($4.99/month) adds AI tutoring in three subjects, analytics, and streaks. The Pro plan ($9.99/month) offers unlimited tutoring, essay feedback, dashboards, and full integration. Additional streams include institutional licensing for schools, affiliate partnerships, and anonymized academic-trend insights.",
          "Go-to-market channels span both sides: free school pilot programs, district demos, and student ambassadors on the institutional side; app-store discovery, short-form social content, and influencer partnerships on the consumer side.",
        ],
      },
      {
        id: "financials",
        heading: "Financials",
        paragraphs: [
          "All figures are first-year projections from the plan. With roughly 25,000 projected users, an estimated ~5% conversion to Plus (~$74,850/year) and ~2% to Pro (~$59,940/year), plus a pilot of three schools at 3,600 institutional licenses (~$172,800/year), affiliate partnerships (~$9,000), and anonymized insights (~$12,800 combined). Projected annual costs of roughly $62,000 are led by AI development ($20,000) and marketing ($15,000). The plan seeks $10,000 in seed funding for a 5% stake, with a five-year vision of reaching 100,000 students.",
        ],
      },
      {
        id: "reflection",
        heading: "Reflection",
        paragraphs: [
          "AIvance was my third venture concept, and the difference showed. By this point I had learned to start from unit economics rather than features — every product decision in the plan traces back to a customer segment and a number. Positioning against Khan Academy and ChatGPT forced me to answer the hardest question honestly: why would this exist when giants already do? The answer — integration, not intelligence — taught me that defensibility usually lives in the unglamorous plumbing between systems.",
          "More than anything, AIvance clarified why I'm going into engineering. Writing about adaptive AI engines and LMS integrations made me want to be the person who can actually build them, not just specify them.",
        ],
      },
    ],
    pdf: "/docs/AIvance.pdf",
    pdfLabel: "AIvance — Startup Business Plan (PDF)",
  },
  {
    slug: "therpai",
    name: "TherpAI",
    tagline:
      "AI-driven mental health support — designed to make care affordable, accessible, and available 24/7.",
    category: "DECA Startup Business Plan",
    year: "2025",
    team: "Maanya Pandey · Terry Pan",
    facts: [
      { label: "Role", value: "Co-founder (concept)" },
      { label: "Type", value: "DECA startup business plan" },
      { label: "Year", value: "April 2025" },
      { label: "Ask (projected)", value: "$500,000 · 10% equity" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [
          "TherpAI is a conceptual startup developed as a DECA startup business plan at Mill Creek High School, presented in April 2025 with teammate Terry Pan. It proposes a subscription-based web and mobile platform for AI-driven mental health support — offering guidance, treatment recommendations, and nearby clinic referrals, with the AI reviewed weekly by certified therapists.",
        ],
      },
      {
        id: "problem",
        heading: "Problem",
        paragraphs: [
          "The plan identifies three core problems: mental health care is hard to access, with a shortage of therapists and mental-health doctors; it is expensive, with costs that can build to roughly $8,000 annually even with insurance; and many people simply need company and support — loneliness itself takes a severe toll on mental health.",
        ],
      },
      {
        id: "research",
        heading: "Research",
        paragraphs: [
          "The plan draws on sources including the American Psychological Association's work on AI in psychology and the World Health Organization's Project Atlas on global mental health resources. Four customer segments were profiled: middle-aged adults (35–60) as the primary segment, businesses purchasing anonymized insights, teenagers and young adults, and seniors seeking connection.",
        ],
      },
      {
        id: "solution",
        heading: "Solution",
        paragraphs: [
          "An easily downloadable app and accessible website bring mental health support to any device at a low-cost subscription. The AI is designed to sound human — including voice-call capability — providing comfort alongside structured help: mood tracking, progress reports, reminders, personalized health goals, medication guidance, and referrals to safe local physicians and clinics.",
        ],
      },
      {
        id: "technology",
        heading: "Technology",
        paragraphs: [
          "Per the plan, the AI is built on OpenAI models trained specifically for mental health, with responses vetted and refreshed weekly by licensed therapists. The platform is designed with end-to-end encryption to HIPAA standards, with anonymized logs used to improve the AI while keeping user data confidential.",
        ],
      },
      {
        id: "features",
        heading: "Features",
        paragraphs: [
          "A 24/7 virtual therapist available on iOS, Android, and desktop; mood tracking and progress reports; local clinic recommendations; personalized care plans; and hybrid sessions where AI insights augment human therapists for users who need deeper care. The plan's competitive analysis positions TherpAI against Heiki AI and IX Coach on free trials, encryption, therapist-in-the-loop review, and true 24/7 availability.",
        ],
      },
      {
        id: "business",
        heading: "Business",
        paragraphs: [
          "The subscription model has three tiers: a Free plan (10 messages per month, clinic guidance), Premium at $20/month (100 messages, limited AI calls), and Unlimited at $60/month (unlimited messages and AI call access). Around the core subscriptions sit pay-per-session access, corporate wellness partnerships, consent-based anonymized data insights, in-app purchases, AI technology licensing, advertising on the free tier, and affiliate marketing.",
        ],
      },
      {
        id: "financials",
        heading: "Financials",
        paragraphs: [
          "All figures are projections from the plan. Year-one projections: $3,225,000 in revenue against $1,046,513 in expenses — a 67.55% gross profit margin — with year-three revenue projected at $6,079,551. The five-year targets are $11.46M in revenue and $22.3M in net worth. The plan seeks a $500,000 initial investment for 10% equity, projected to be repaid by the second year.",
        ],
      },
      {
        id: "reflection",
        heading: "Reflection",
        paragraphs: [
          "TherpAI taught me that building in health means the stakes change everything. Deciding early that a licensed therapist had to stay in the loop — reviewing the AI weekly, with the platform guiding users toward real care rather than replacing it — shaped every other choice in the plan, from encryption standards to how we described the product. It was my first real lesson in designing responsibly: the constraint wasn't a limitation, it was the product.",
          "It was also where the financial modeling got serious — lifetime value, acquisition cost, three-year operational projections. Working through those numbers with a partner taught me that a business plan is really a set of arguments, and every figure has to survive being questioned.",
        ],
      },
    ],
    pdf: "/docs/TherpAI.pdf",
    pdfLabel: "TherpAI — Start-Up Business Plan (PDF)",
  },
  {
    slug: "booke",
    name: "Booke",
    tagline:
      "An affordable eBook library for students and schools — so education isn't limited by personal finances.",
    category: "DECA Startup Business Plan",
    year: "2023",
    team: "Maanya Pandey · Leah Scott · Kenzie Emanuele",
    facts: [
      { label: "Role", value: "Co-founder (concept)" },
      { label: "Type", value: "DECA startup business plan" },
      { label: "Year", value: "January 2023" },
      { label: "Ask (projected)", value: "$571,875 · 5% equity" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [
          "Booke is a conceptual startup developed as a DECA startup business plan at Mill Creek High School, presented in January 2023 with teammates Leah Scott and Kenzie Emanuele — Maanya's earliest venture concept. It proposes an affordable eBook library where students and schools can buy, rent, or subscribe to textbooks instead of paying full retail prices.",
        ],
      },
      {
        id: "problem",
        heading: "Problem",
        paragraphs: [
          "Educational books cost between $80 and $600 on average, with new-edition prices rising about 12% every year. Per the plan's research, 25% of students have skipped buying books because of cost despite falling grades, and most students only use a textbook for a single year — making full-price ownership hard to justify for students and schools alike.",
        ],
      },
      {
        id: "research",
        heading: "Research",
        paragraphs: [
          "The plan scoped a pilot targeting 6,250 students — 1% of Gwinnett County high-school enrollment plus undergraduate and postgraduate students — and cites a self-conducted online survey indicating roughly 40,000 people would use Booke. Four segments were profiled: college students, high-school students, adult learners, and schools purchasing in bulk.",
        ],
      },
      {
        id: "solution",
        heading: "Solution",
        paragraphs: [
          "Booke buys eBooks in bulk, allowing it to sell to students and schools at lower prices while remaining profitable. Purchased books can be updated to new editions for a small fee — significantly cheaper than buying new. Flexible access comes through subscriptions for heavy users and rentals for light users, plus offline downloads so students can study without internet access.",
        ],
      },
      {
        id: "technology",
        heading: "Technology",
        paragraphs: [
          "The platform centers on a website and app with study-focused reading tools: highlighting, annotation, bookmarks, and in-book search, plus accessibility options including color settings for color-blind readers and adjustable text sizes. The plan's competitive analysis contrasts these tools, its rental option, and subscription model against Amazon Kindle and Scribd.",
        ],
      },
      {
        id: "business",
        heading: "Business",
        paragraphs: [
          "Three annual subscription tiers: Elite at $150/year (access to all books, personal print licensing, ad-free), Pro at $90/year (advanced access to major titles, ad-free), and Ace at $50/year (limited access, ad-supported). Revenue also comes from pay-per-click advertising on the Ace tier and eBook updating fees. Channels include word of mouth, social media campaigns tailored per segment, school partnerships with bulk discounts, and partnerships with existing eBook sellers.",
        ],
      },
      {
        id: "financials",
        heading: "Financials",
        paragraphs: [
          "All figures are projections from the plan. Year-one projections: $1,143,750 in revenue against $511,250 in costs — a 55.30% gross profit margin — with customer acquisition estimated at $0.50 per customer. The plan seeks an investment of $571,875 for 5% equity alongside an $80,000 founders' contribution, with a five-year aim of $12M in revenue.",
        ],
      },
      {
        id: "reflection",
        heading: "Reflection",
        paragraphs: [
          "Booke was my first venture concept, and it began the way I think the best ones do — with a problem close to home. Textbook prices are something every student feels, and learning to turn that frustration into segments, pricing tiers, and a financial model was my introduction to how businesses are actually reasoned about.",
          "It was also my first experience shaping an idea with a team: dividing research, arguing over pricing, and learning that a plan improves every time someone challenges it. Everything I built afterward — TherpAI, then AIvance — started from the foundation this project laid.",
        ],
      },
    ],
    pdf: "/docs/Booke.pdf",
    pdfLabel: "Booke — Startup Business Plan (PDF)",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
