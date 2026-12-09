import { HackathonConfigData } from '../types';

/**
 * Central Configuration for AI Agent Development & Enhancement Hackathon 2026
 * Organized by Proton Solutions — Build. Innovate. Automate.
 *
 * All event dates, links, prizes, announcements, and handbook URLs
 * can be updated here or live via the Organiser Settings panel.
 */
export const DEFAULT_HACKATHON_CONFIG: HackathonConfigData = {
  companyName: 'Proton Solutions',
  companyTagline: 'Build. Innovate. Automate.',
  eventName: 'AI Agent Development & Enhancement Hackathon 2026',
  shortName: 'AI Agent Hackathon 2026',
  eventTagline: 'Build. Enhance. Innovate. Automate.',
  heroDescription:
    'Explore the future of Agentic AI. Analyse an existing AI Agent, enhance its capabilities and transform it into a smarter, more powerful solution.',
  formatLabel: 'Online Hackathon',
  participationLabel: 'Individual & Team',
  totalPrizePool: '₹24,000',
  totalPrizeNumber: 24000,
  initialRegDeadline: '14 December 2026',
  proposedFinaleDate: '5 January 2027 (Proposed)',

  // Official Rules & Participant Handbook PDF URL (Editable via Admin Settings)
  handbookPdfUrl: 'https://drive.google.com/file/d/1fCpoN8h8AvWO7YwllIdf8LyTDixr2DAh/view?usp=drive_link',
  handbookLastUpdated: 'December 2026',

  // Five-Stage Official Event Timeline
  timelineStages: [
    {
      id: 'stage-1',
      stageNumber: '01',
      title: 'Initial Registration',
      dateRange: '27 November – 14 December 2026',
      subtitle: 'Stage 1 • Unstop Registration',
      description:
        'Participants must complete their initial registration through Unstop.',
      status: 'active',
      badge: 'STAGE 1 • OPEN',
    },
    {
      id: 'stage-2',
      stageNumber: '02',
      title: 'Actual Registration',
      dateRange: '15 December – 20 December 2026',
      subtitle: 'Stage 2 • Mandatory Confirmation',
      description:
        'Participants who complete initial registration will receive an official email containing the actual registration link and further instructions. Actual registration is mandatory to confirm participation in the hackathon.',
      status: 'upcoming',
      badge: 'STAGE 2 • MANDATORY',
      highlightNote: 'Actual registration is mandatory to confirm participation in the hackathon.',
    },
    {
      id: 'stage-3',
      stageNumber: '03',
      title: 'Three-Day Hackathon',
      dateRange: '21 December – 23 December 2026',
      subtitle: 'Stage 3 • Online Development Sprint',
      description:
        'Confirmed participants receive the starter AI Agent source code and guidelines via email to analyse, add new features, improve performance, test, and submit final code and documentation.',
      status: 'upcoming',
      badge: 'STAGE 3 • 3-DAY SPRINT',
    },
    {
      id: 'stage-4',
      stageNumber: '04',
      title: 'Project Evaluation',
      dateRange: '24 December – 29 December 2026',
      subtitle: 'Stage 4 • Technical Review & Scoring',
      description:
        'The evaluation team reviews submissions on technical implementation, creativity, innovation, code quality, functionality and overall performance, shortlisting top performers for the final stage.',
      status: 'upcoming',
      badge: 'STAGE 4 • EVALUATION',
    },
    {
      id: 'stage-5',
      stageNumber: '05',
      title: 'Final Evaluation & Winner Announcement',
      dateRange: '5 January 2027 – Proposed',
      subtitle: 'Stage 5 • Grand Finale (Proposed)',
      description:
        'Shortlisted participants may present their projects online or offline. Planned at IIT Gandhinagar, Gujarat (subject to venue approval and confirmation), featuring winner announcements, prizes, and certificates.',
      status: 'proposed',
      badge: 'STAGE 5 • PROPOSED',
      highlightNote: 'Grand finale at IIT Gandhinagar, Gujarat is planned and subject to venue approval and confirmation.',
    },
  ],

  // Three-Day Hackathon Schedule (Detailed timings shown only when confirmed)
  scheduleDays: [
    {
      dayNumber: 'DAY 01',
      title: 'ANALYSE & UNDERSTAND',
      date: '21 December 2026',
      focus: 'Starter Codebase Audit & Initial Build',
      timingsConfirmed: false,
      confirmedTiming: '',
      activities: [
        'Explore the starter source code',
        'Understand the architecture',
        'Identify limitations',
        'Begin development',
      ],
    },
    {
      dayNumber: 'DAY 02',
      title: 'DEVELOP & ENHANCE',
      date: '22 December 2026',
      focus: 'Core Capabilities & Intelligent Automation',
      timingsConfirmed: false,
      confirmedTiming: '',
      activities: [
        'Implement new features',
        'Improve existing capabilities',
        'Integrate functionalities',
        'Test and debug',
      ],
    },
    {
      dayNumber: 'DAY 03',
      title: 'FINALISE & SUBMIT',
      date: '23 December 2026',
      focus: 'Optimization, Docs & Final Delivery',
      timingsConfirmed: false,
      confirmedTiming: '',
      activities: [
        'Complete development',
        'Optimise performance',
        'Prepare documentation',
        'Submit the final project',
      ],
    },
  ],

  // 8-Step Participant Journey
  challengeSteps: [
    {
      stepNumber: '01',
      title: 'Register on Unstop',
      description: 'Complete Initial Registration on Unstop between 27 November and 14 December 2026.',
    },
    {
      stepNumber: '02',
      title: 'Complete actual registration',
      description: 'Use the official email link sent during 15–20 December 2026 to confirm your participation.',
    },
    {
      stepNumber: '03',
      title: 'Receive starter AI Agent source code',
      description: 'Confirmed participants receive the starter AI Agent source code file via email.',
    },
    {
      stepNumber: '04',
      title: 'Analyse the existing agent',
      description: 'Inspect the agent architecture, workflows, dependencies, and current limitations.',
    },
    {
      stepNumber: '05',
      title: 'Enhance and develop new capabilities',
      description: 'Improve existing functionality, add new features, and implement intelligent automation.',
    },
    {
      stepNumber: '06',
      title: 'Test and submit the project',
      description: 'Validate performance, prepare technical documentation, and submit before the Day 3 deadline.',
    },
    {
      stepNumber: '07',
      title: 'Participate in final evaluation if shortlisted',
      description: 'Shortlisted participants present their enhanced AI Agent to the judging panel.',
    },
    {
      stepNumber: '08',
      title: 'Compete for the prizes',
      description: 'Top 3 winners win from the ₹24,000 prize pool (₹10,000, ₹8,000, and ₹6,000).',
    },
  ],

  // Prize Pool (₹24,000)
  prizes: [
    {
      place: 'FIRST PRIZE',
      rank: 1,
      title: 'Grand Champion',
      amount: '₹10,000',
      amountNumber: 10000,
      badge: '1ST PLACE',
      tagline: 'Top Enhanced AI Agent Solution',
      accent: 'gold',
      perks: [
        'Cash Prize of ₹10,000',
        'Official First Prize Winner Certificate',
        'Featured Project Spotlight by Proton Solutions',
        'Recognition across official Proton Solutions channels',
      ],
    },
    {
      place: 'SECOND PRIZE',
      rank: 2,
      title: 'Runner-Up',
      amount: '₹8,000',
      amountNumber: 8000,
      badge: '2ND PLACE',
      tagline: 'Outstanding Agent Enhancement',
      accent: 'silver',
      perks: [
        'Cash Prize of ₹8,000',
        'Official Runner-Up Certificate of Excellence',
        'Technical feedback from evaluation panel',
        'Community spotlight on Proton Solutions network',
      ],
    },
    {
      place: 'THIRD PRIZE',
      rank: 3,
      title: 'Second Runner-Up',
      amount: '₹6,000',
      amountNumber: 6000,
      badge: '3RD PLACE',
      tagline: 'Innovative Capability Expansion',
      accent: 'bronze',
      perks: [
        'Cash Prize of ₹6,000',
        'Official Second Runner-Up Certificate',
        'Technical feedback from evaluation panel',
        'Community recognition by Proton Solutions',
      ],
    },
  ],

  // Official Announcements
  announcements: [
    {
      id: 'ann-1',
      title: 'Stage 1 Initial Registration Open on Unstop',
      category: 'Registration Updates',
      date: '27 November 2026',
      summary:
        'Initial registration is open from 27 November to 14 December 2026 on Unstop. Register early to receive your Stage 2 actual registration invitation.',
      isPinned: true,
      status: 'published',
    },
    {
      id: 'ann-2',
      title: 'Actual Registration Invitations (15–20 Dec 2026)',
      category: 'Actual Registration Invitations',
      date: '15 December 2026',
      summary:
        'Initially registered candidates will receive an official email with the mandatory actual registration link and onboarding instructions.',
      status: 'upcoming',
    },
    {
      id: 'ann-3',
      title: 'Starter AI Agent Source Code Distribution',
      category: 'Starter Source Code Distribution',
      date: '21 December 2026',
      summary:
        'Confirmed participants will receive the starter AI Agent source code file via their registered email address at the start of the challenge.',
      status: 'upcoming',
    },
    {
      id: 'ann-4',
      title: 'Three-Day Hackathon Commencement (21–23 Dec 2026)',
      category: 'Hackathon Commencement',
      date: '21 December 2026',
      summary:
        'The three-day online AI Agent development & enhancement sprint begins on 21 December 2026. Detailed session timings will be shared once confirmed.',
      status: 'upcoming',
    },
    {
      id: 'ann-5',
      title: 'Final Submission Deadline Reminder',
      category: 'Submission Reminders',
      date: '23 December 2026',
      summary:
        'All enhanced AI Agent source code, test validations, and technical documentation must be submitted on Day 3 (23 December 2026).',
      status: 'upcoming',
    },
    {
      id: 'ann-6',
      title: 'Shortlisted Finalists & Evaluation Update',
      category: 'Finalist Announcements',
      date: '29 December 2026',
      summary:
        'Following Project Evaluation (24–29 December 2026), shortlisted finalists will be notified via official email with final evaluation details.',
      status: 'upcoming',
    },
    {
      id: 'ann-7',
      title: 'Grand Finale & Winner Announcement (Proposed)',
      category: 'Winner Announcements',
      date: '5 January 2027 (Proposed)',
      summary:
        'Final evaluation and winner announcement are proposed for 5 January 2027. Planned at IIT Gandhinagar, Gujarat, subject to venue approval and confirmation.',
      status: 'upcoming',
    },
  ],

  // 15 Official FAQs
  faqs: [
    {
      id: 'faq-1',
      question: 'What is this hackathon?',
      answer:
        'The AI Agent Development & Enhancement Hackathon 2026 is an online three-day AI development challenge organised by Proton Solutions. Participants receive a starter AI Agent source code file, analyse its architecture and limitations, and enhance it by introducing new features, intelligent automation, and improved capabilities.',
      category: 'General',
    },
    {
      id: 'faq-2',
      question: 'Who can participate?',
      answer:
        'The hackathon is open to college and university students, software developers, programmers, AI enthusiasts, Machine Learning enthusiasts, researchers, and technology innovators.',
      category: 'General',
    },
    {
      id: 'faq-3',
      question: 'Is initial registration sufficient?',
      answer:
        'No. Initial registration on Unstop (27 November – 14 December 2026) only expresses your interest. You must complete Stage 2 Actual Registration (15 December – 20 December 2026) using the link sent to your registered email to confirm your participation.',
      category: 'Registration',
    },
    {
      id: 'faq-4',
      question: 'What is actual registration?',
      answer:
        'Actual registration is the mandatory second stage (15 December – 20 December 2026) where initially registered candidates receive an official email with the actual registration link and further instructions. Completing it confirms your seat and eligibility to receive the starter AI Agent source code.',
      category: 'Registration',
    },
    {
      id: 'faq-5',
      question: 'When will participants receive the starter source code?',
      answer:
        'Confirmed participants who complete actual registration will receive the starter AI Agent source code file through email for the Three-Day Hackathon (21 December – 23 December 2026).',
      category: 'Technical',
    },
    {
      id: 'faq-6',
      question: 'Can I participate individually?',
      answer:
        'Yes, individual (solo) participation is welcome.',
      category: 'Registration',
    },
    {
      id: 'faq-7',
      question: 'Can I participate as a team?',
      answer:
        'Yes, team participation is welcome. Both individual participants and teams can register on Unstop and collaborate during the three-day hackathon.',
      category: 'Registration',
    },
    {
      id: 'faq-8',
      question: 'What should I develop?',
      answer:
        'You will start with the provided AI Agent source code file, understand its existing architecture, identify limitations, improve existing functionalities, add new features, implement intelligent automation, test and debug thoroughly, and transform it into a smarter, more efficient, and more capable AI Agent.',
      category: 'Technical',
    },
    {
      id: 'faq-9',
      question: 'What are the submission requirements?',
      answer:
        'Participants must submit their enhanced AI Agent project along with technical documentation explaining the improvements, new features, architecture changes, and testing performed, before the Day 3 deadline (23 December 2026). Detailed submission instructions will be shared with confirmed participants.',
      category: 'Technical',
    },
    {
      id: 'faq-10',
      question: 'How long is the hackathon?',
      answer:
        'The core development challenge runs for three days from 21 December to 23 December 2026 (conducted online). Detailed daily session timings will be displayed once confirmed by the organiser.',
      category: 'Technical',
    },
    {
      id: 'faq-11',
      question: 'How will projects be evaluated?',
      answer:
        'During Stage 4 (24 December – 29 December 2026), projects are evaluated based on technical implementation, functionality, innovation, code quality, and overall performance.',
      category: 'Evaluation & Prizes',
    },
    {
      id: 'faq-12',
      question: 'What is the total prize pool?',
      answer:
        'The total prize pool is ₹24,000, distributed as: First Prize: ₹10,000, Second Prize: ₹8,000, and Third Prize: ₹6,000.',
      category: 'Evaluation & Prizes',
    },
    {
      id: 'faq-13',
      question: 'Will participants receive certificates?',
      answer:
        'Yes, official participation certificates will be awarded to eligible participants who complete the challenge and submit a valid enhanced AI Agent project, alongside winner certificates for the top three places.',
      category: 'Evaluation & Prizes',
    },
    {
      id: 'faq-14',
      question: 'How will winners be announced?',
      answer:
        'Shortlisted participants will undergo final evaluation (online or offline depending on event arrangements) during Stage 5 (proposed for 5 January 2027), where final winners will be selected and announced through official Proton Solutions channels.',
      category: 'Grand Finale',
    },
    {
      id: 'faq-15',
      question: 'Is the IIT Gandhinagar grand finale confirmed?',
      answer:
        'No, it is not yet confirmed. The grand finale on 5 January 2027 (proposed) is planned at IIT Gandhinagar, Gujarat, subject to venue approval and confirmation. Depending on final arrangements, final evaluation may be conducted online or offline.',
      category: 'Grand Finale',
    },
  ],

  // Editable Contact & Social Links
  links: {
    email: 'potrontech-hr@proton.me',
    websiteUrl: 'https://protonsolutions.vercel.app/',
    whatsappChannelUrl: 'https://whatsapp.com/channel/0029VbEdp06JkK73ZTixNY0Z',
    linkedinUrl: '',
    instagramUrl: '',
    unstopEventUrl: 'https://unstop.com/hackathons/ai-agent-development-enhancement-hackathon-proton-solutions-1829674',
    actualRegistrationUrl: 'https://konfhub.com/ai-agent-development-enhancement-hackathon-2026',
    googleFormUrl: 'https://forms.gle/5ozjK7ULe5aPLtD57',
  },

  // Rules & Guidelines
  termsAndConditions: [
    'Initial registration on Unstop (27 November – 14 December 2026) is an expression of interest and does not confirm participation on its own.',
    'Actual registration (15 December – 20 December 2026) via the official email link is mandatory to confirm participation.',
    'Confirmed participants will receive the starter AI Agent source code file via email and must build their enhancements on top of it.',
    'Both individual and team participation are permitted; all participants must provide accurate registration details.',
    'Submissions must include the enhanced AI Agent source code and technical documentation by Day 3 (23 December 2026).',
    'Plagiarism, impersonation, or submitting pre-built unrelated projects without genuine enhancement of the starter agent will result in disqualification.',
    'Projects are evaluated on technical implementation, functionality, innovation, code quality, and overall performance.',
    'The three-day hackathon is conducted online. Detailed daily timings will be communicated once confirmed by the organiser.',
    'The proposed grand finale on 5 January 2027 at IIT Gandhinagar, Gujarat is subject to venue approval and confirmation; final evaluation may be online or offline.',
    'Proton Solutions reserves the right to update event timelines, rules, or evaluation procedures and will communicate updates through official announcements.',
  ],
};

// Backwards-compatible named export
export const HACKATHON_CONFIG = DEFAULT_HACKATHON_CONFIG;
