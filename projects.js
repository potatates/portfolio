/*
  All the words and pictures on the site live here.
  Edit this file to change text; the layout follows on its own.
  Each image is [file name in img/ without .jpg, short description for screen readers].
  The first image of a project is the one that leads when the project opens.
*/
window.SITE = {
  name: 'Mia Ma',
  line: 'I design and build <em>websites, apps and small games.</em>',
  sub: 'Right now I make ads and websites at COL Group. Here are four things I made: the company’s website, four mobile sites, a Chinese font finder and a game about letting go of a belief.',
  thanks: 'Thanks for looking.',
  contact: [
    ['25miama@gmail.com', 'mailto:25miama@gmail.com'],
    ['Ads and growth', 'growth.html'],
    ['Résumé', 'resume.html'],
    ['LinkedIn', 'https://www.linkedin.com/in/miayma/'],
    ['GitHub', 'https://github.com/potatates']
  ]
};

window.PROJECTS = [
  {
    id: 'col', side: 'COL Group', title: 'Company official website', kind: 'Web · 2026',
    idea: 'Weighing what the company wants to say against what visitors actually need.',
    beats: [
      ['The setup', 'No one on the team was technical, and everyone was asked to bring sitemaps. I suggested mockups instead and brought a full one, with every page and link fleshed out. The overseas CEO happened to be in that meeting and picked it.'],
      ['The move', 'I’ve led the design of the rebuild since. I make practically all the design decisions, and put in content I’m not sure about so the brand department can edit something real instead of imagining from zero.'],
      ['What I pushed back on', 'The site was designed in Chinese first, assuming English could be a direct translation. The two languages look so different on a page that the spacing looked wrong, so I built a new English site, and it got approved.']
    ],
    credits: [['Role', 'Lead and only designer'], ['Company', 'COL Group'], ['Tools', 'Astro'], ['Status', 'Prototype, live after final approvals']],
    link: 'https://potatates.github.io/col-website/en/',
    images: [
      ['col-tour', 'Using the COL Group website prototype: the English home page, the works page, the business sections, then the Chinese version and dark mode', 'video']
    ]
  },
  {
    id: 'h5', side: 'COL Group', title: 'Four sites in two weeks', kind: 'Mobile web · 2026',
    idea: 'Four reading and drama sites, shipped with no design team. What I chose to fix, and what I let go.',
    beats: [
      ['The setup', 'My department had no design team. When the front end’s first draft came back, I stepped in as PM and designer for all four sites: two for web novels, two for microdramas.'],
      ['The move', 'I redesigned all four on top of that draft in about a day, then spent two weeks finding problems and fixing them as each round of updates came in. I learned how the sites really worked along the way, like pages built from modules anyone can rearrange.'],
      ['What I chose', 'The team needed a usable product fast, so I let polish go, like how quickly a page snaps. I spent my changes on links that work, getting to a page and back cleanly, empty pages with a button to keep browsing, a smooth episode scroll, and phone screens that don’t overwhelm.']
    ],
    credits: [['Role', 'PM, design, testing'], ['Team', '2 front-end engineers, 2 testers'], ['Status', 'Live, Nov 2026']],
    images: [
      ['h5-novinovel', 'NoviNovel on a phone: daily check-in, a featured banner and editors’ picks', 'video'],
      ['h5-storyswoon', 'StorySwoon on a phone: a serif layout with a featured banner, editors’ picks and trending this week', 'video'],
      ['h5-feverdrama', 'FeverDrama on a phone: a dark theme with a featured drama, a top-10 row and more picks', 'video'],
      ['h5-dramacrave', 'DramaCrave on a phone: a featured drama card with free episodes and what everyone’s watching', 'video']
    ]
  },
  {
    id: 'zx', side: 'Side project · 1', title: '字相 Zixiang', kind: 'Web · data · 2026',
    idea: 'A font like this one, but rounder. Now you can search for that.',
    beats: [
      ['The question', 'How do we make finding Chinese fonts easier, and what does “similar” even mean for a Chinese font?'],
      ['The move', 'I measured 12 traits across 300 characters for each of 282 fonts that are free for commercial use, weighting what the eye notices most. Then I checked the scores by hand. “Similar fonts” can be steered: rounder, bolder, more handwritten.'],
      ['What happened', 'About 1,100 visits and 5,000 page views in the first six weeks. The design podcast Anyway.FM shared it.']
    ],
    credits: [['Role', 'Solo: research, design, build'], ['Tools', 'Claude Code']],
    link: 'https://zixiangfont.com',
    images: [
      ['zx-tour', 'A walk through Zixiang: the guide, the 楷体 list, a font and its similar fonts with a filter, compare, then the style pages', 'video']
    ]
  },
  {
    id: 'st', side: 'Side project · 2', title: 'The Structural Trap', kind: 'Game · 2026',
    idea: 'A belief that holds others up is the hardest one to pull out.',
    beats: [
      ['The question', 'From my essay: why do false beliefs resist revision?'],
      ['The move', 'The lights you catch stack into a structure that lights the dark. When one cracks, pulling it drops everything resting on it.'],
      ['What I cut', 'The first version was a web with color and pulse rules. Players got lost, so I cut it to one idea: collapse.']
    ],
    credits: [['Role', 'Concept, design, code, sound'], ['Tools', 'Three.js, Tone.js']],
    link: 'https://potatates.github.io/structural-trap/',
    images: [
      ['st-tour', 'The Structural Trap, with sound: catching and stacking lights as the forest wakes, a cracked light pulled out so everything on it falls, then the ending replay', 'sound']
    ]
  }
];
