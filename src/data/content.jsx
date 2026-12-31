import { SETTINGS } from '../config/settings';

export const SERVICES = [
  {
    id: 'strategy-session',
    title: '1-on-1 Strategy Call',
    lead: 'Get clear next steps to structure and grow your business.',
    description:
      'A focused, one-on-one virtual consultation for entrepreneurs and business leaders who need clarity and actionable direction on a particular challenge or decision.',
    bullets: [
      'Business model and strategic direction',
      'Growth and scaling',
      'Specific business challenges',
      'Practical recommendations and next steps',
    ],
    cta: 'Book a strategy call',
  },
  {
    id: 'strategic-partner',
    title: 'Your Strategic Business Partner',
    description:
      'Ongoing strategic advisory for business leaders who want experienced support beside them as they build, grow and execute.',
    bullets: [
      'Strategic planning and prioritisation',
      'Performance and execution reviews',
      'Ongoing decision-making support',
    ],
    cta: 'Work with me',
  },
  {
    id: 'project',
    title: 'Strategy & Transformation Consulting',
    description:
      'Project-based consulting for organisations that need to address specific business challenges and lay the foundations for sustainable growth.',
    bullets: [
      'Business model design and optimisation',
      'Growth strategy',
      'Operating models',
      'Transformation and strategy execution',
    ],
    cta: 'Discuss your project',
  },
  {
    id: 'speaking-invitation',
    title: 'Speaking Engagements',
    description:
      'I speak at conferences, panels, and organisational programmes on enterprise development, economic policy, and leadership. Invite me to speak at your event.',
    bullets: [
      'Conferences and panels',
      'Guest lectures',
      'Guest sessions within your organisation’s programme',
    ],
    cta: 'Invite me to speak',
  },
];

export const SPEAKING_TOPICS = [
  'Enterprise development and entrepreneurship',
  'Economic policy and economic nation building',
  'Personal and professional development',
];

export const WRITING_POSTS = [
  {
    href: 'https://boofafrica.substack.com/p/the-behaviour-of-an-economy-how-policy',
    dateTime: '2026-11-11',
    dateLabel: '11 November 2026',
    title: 'The Behaviour of an Economy: How Policy Shapes the Choices We Make',
  },
  {
    href: 'https://boofafrica.substack.com/p/the-economic-engine',
    dateTime: '2026-10-08',
    dateLabel: '8 October 2026',
    title: 'The Economic Engine',
  },
  {
    href: 'https://boofafrica.substack.com/p/who-will-solve-this-housing-problem',
    dateTime: '2026-09-08',
    dateLabel: '8 September 2026',
    title: 'Who Will Solve This Housing Problem?',
  },
];

export const YOUTUBE_CHANNEL = {
  handleUrl: 'https://www.youtube.com/@BusinessserieswithBolanle/shorts',
  subscribeUrl: 'https://www.youtube.com/@BusinessserieswithBolanle?sub_confirmation=1',
};

export const YOUTUBE_SHORTS = [
  {
    id: 'G0vxW0cNiM4',
    title: "Difficulty scaling your business? Here's why",
    topic: 'Scaling & Growth',
  },
  {
    id: 'WX87hFwbo3g',
    title: '3 things to note before you start that business',
    topic: 'Foundations',
  },
  {
    id: 'msjhJpwTFm4',
    title: 'You have been pricing wrong, watch this!',
    topic: 'Pricing & Profit',
  },
  {
    id: 'Bc6m6Wpb6Fo',
    title: 'Your business strategy is rigid, that’s the problem!',
    topic: 'Strategy',
  },
];

const NAME = ['name', 'Your name', 'text', { auto: 'name' }];
const MAIL = ['email', 'Email address', 'email', { auto: 'email' }];
const ORG = ['organisation', 'Organisation or business name', 'text', { auto: 'organization' }];
const RATE = [
  '5: Extremely useful',
  '4: Very useful',
  '3: Useful',
  '2: Slightly useful',
  '1: Not useful',
];
const RATE2 = [
  '5: Completely clear',
  '4: Mostly clear',
  '3: Fairly clear',
  '2: A little unclear',
  '1: Not clear',
];

export const FORMS = {
  'strategy-session': {
    name: '1-on-1 Strategy Call',
    title: 'Request a strategy session',
    subject: 'Strategy session request',
    about: (
      <>
        <strong>Get clear next steps to structure and grow your business.</strong> A focused,
        one-on-one virtual consultation for entrepreneurs and business leaders who need clarity and
        actionable direction on a particular challenge or decision.
      </>
    ),
    info: [
      [
        'Format',
        'One-off virtual call' + (SETTINGS.sessionDuration ? ', ' + SETTINGS.sessionDuration : ''),
      ],
      ['Fee', SETTINGS.sessionFee || 'Fixed fee in naira, confirmed before you book'],
      [
        'What happens next',
        SETTINGS.links['strategy-session']
          ? 'Choose a time and pay securely. Your booking is confirmed once payment goes through.'
          : 'Tell me your focus. I’ll reply with available times and how to pay.',
      ],
      [
        'Changes and refunds',
        <>
          Need to cancel or move your session? Email {SETTINGS.email} at least 48 hours before it
          starts for a full refund, or one free move to a date that works for us both.
          <br />
          <br />
          With less than 48 hours’ notice, or if you miss the session or arrive more than 15 minutes
          late, the fee is non-refundable. If I need to cancel, you can choose a full refund or a
          new date.
        </>,
      ],
    ],
    note: 'This is a request, not a confirmed booking, and no payment is taken here.',
    fields: [
      NAME,
      MAIL,
      ORG,
      ['challenge', 'What challenge or decision do you want to focus on?', 'area'],
      ['outcome', 'What would you like to leave with?', 'area'],
    ],
  },
  'strategic-partner': {
    name: 'Your Strategic Business Partner',
    title: 'Work with me',
    subject: 'Strategic partner enquiry',
    about:
      'Ongoing strategic advisory for business leaders who want experienced support beside them as they build, grow and execute.',
    info: [
      [
        'What’s included',
        <ul>
          <li>One 90-minute call to plan the month and set priorities and targets</li>
          <li>Direct access to me during the month to troubleshoot issues quickly</li>
          <li>Hands-on support with execution where it’s needed</li>
        </ul>,
      ],
      ['Commitment', 'Three-month minimum, with 30 days’ notice to end'],
      ['Fee', 'Monthly, tailored to the scope we agree'],
      [
        'What happens next',
        SETTINGS.introCallUrl
          ? 'Share a few details about your business, then choose a time for a free 20-minute call. If we’re a good fit, I’ll send a proposal. You commit only after accepting it.'
          : 'I review your enquiry and, where there’s a fit, arrange a free 20-minute call. You commit only after accepting a proposal.',
      ],
    ],
    note: 'Reaching out doesn’t commit you to a retainer.',
    fields: [
      NAME,
      MAIL,
      ORG,
      [
        'stage',
        'Stage of business',
        'select',
        {
          opts: [
            'Starting up',
            'Established and growing',
            'Scaling',
            'Restructuring or turning around',
          ],
        },
      ],
      ['support', 'What ongoing support do you need?', 'area'],
      ['priorities', 'What are your main strategic priorities?', 'area'],
    ],
  },
  project: {
    name: 'Strategy & Transformation Consulting',
    title: 'Discuss your project',
    subject: 'Project enquiry',
    about:
      'Project-based consulting for organisations that need to address specific business challenges and lay the foundations for sustainable growth.',
    info: [
      ['Format', 'Defined project with agreed deliverables'],
      ['Fee', 'Custom proposal, priced on scope'],
      [
        'What happens next',
        SETTINGS.introCallUrl
          ? 'Send your brief, then choose a time for a free 20-minute call. If we’re a good fit, I’ll send a proposal with deliverables, timeline and fees.'
          : 'We talk through your brief, then I send a proposal with deliverables, timeline and fees.',
      ],
    ],
    note: 'We can talk about budget on the call.',
    fields: [
      NAME,
      MAIL,
      ORG,
      [
        'focus',
        'Project focus',
        'select',
        {
          opts: [
            'Business model design',
            'Growth strategy',
            'Operating model',
            'Transformation',
            'Strategy execution',
            'Not sure yet',
          ],
        },
      ],
      ['need', 'What needs to change, and what outcomes do you want?', 'area'],
      ['timeframe', 'Preferred timeframe', 'text', { opt: 1 }],
      ['context', 'Anything else I should know?', 'area', { opt: 1 }],
    ],
  },
  'speaking-invitation': {
    name: 'Speaking Engagements',
    title: 'Invite me to speak',
    subject: 'Speaking invitation',
    about:
      'I speak at conferences, panels, and organisational programmes on enterprise development, economic policy, and leadership. Invite me to speak at your event.',
    info: [
      ['Format', 'Virtual or in person, including international events'],
      [
        'What happens next',
        'Tell me about your event and its theme. I’ll reply by email with my availability and what I’d need to take part.',
      ],
    ],
    note: (
      <>
        This is an invitation, not a confirmed engagement. Prefer email? Write to{' '}
        <a href={`mailto:${SETTINGS.email}`}>{SETTINGS.email}</a>.
      </>
    ),
    fields: [
      NAME,
      MAIL,
      ['organisation', 'Organisation and event name', 'text'],
      ['theme', 'Theme or topic', 'text'],
      ['details', 'Tell me about the event', 'area'],
      ['when', 'When and where is it?', 'text', { opt: 1 }],
    ],
  },
  /* Client feedback after a strategy call. Not linked from the page: send clients the link ending in #feedback */
  feedback: {
    name: 'How was your strategy call?',
    title: 'Share your feedback',
    subject: 'Strategy call feedback',
    button: 'Send my feedback',
    about:
      'Thank you for working with me. Your honest feedback helps me make each session more useful, and it takes about two minutes.',
    info: [
      [
        'How I use your answers',
        'They come straight to me. I’ll only share your comments publicly if you say yes in the form.',
      ],
    ],
    note: 'Please be as open as you like.',
    thanks:
      'I read every response, and yours will help me improve. I wish you every success with your next steps.',
    fields: [
      ['name', 'Your name', 'text', { auto: 'name' }],
      ['useful', 'How useful was the session?', 'select', { opts: RATE }],
      ['valuable', 'What was the most valuable part?', 'area'],
      ['clear', 'How clear are your next steps?', 'select', { opts: RATE2 }],
      ['better', 'What could be better?', 'area', { opt: 1 }],
      [
        'share',
        'May I share your comments as a testimonial?',
        'select',
        {
          opts: [
            'Yes, with my name',
            'Yes, but without my name',
            'No, please keep them private',
          ],
        },
      ],
    ],
  },
};
