export const SITE = {
  title: 'bebou.app',
  description: 'Small web apps by Pierre.',
  url: 'https://bebou.app',
  links: [
    { label: '@pierre_paci', url: 'https://x.com/pierre_paci' },
  ],
};

export const APPS = [
  {
    id: 'motion',
    name: 'Motion',
    domain: 'motion.bebou.app',
    url: 'https://motion.bebou.app',
    icon: '/icons/motion.svg',
    description:
      'Turn declarative TOML scenes, inline HTML/CSS, or raw captures into 4K 60/120 fps videos with WebGPU optical & game shaders right in your browser.',
    previewAlt: 'Animated motion studio preview showing spring keyframes, camera frame, and timeline',
    facts: [
      ['Engine', 'TOML + inline HTML/CSS, 3D WebGPU shaders & pixel fonts'],
      ['Export', 'Client-side 4K H.264 MP4 at 60 or 120 fps'],
      ['Source', 'Open-source CLI & engine at bebou-app/motion'],
    ],
  },
  {
    id: 'diagrams',
    name: 'Diagrams',
    domain: 'diagrams.bebou.app',
    url: 'https://diagrams.bebou.app',
    icon: '/icons/diagrams.svg',
    description:
      'Turn D2 or Mermaid text into clean, live force-directed infrastructure, security, and UML diagrams you can drag and export.',
    previewAlt: 'Animated force-directed architecture diagram with cloud nodes and live pulses',
    facts: [
      ['Syntax', 'D2, Mermaid flowcharts, UML Class/Component/Deployment'],
      ['Styles', '5 themes, curated palettes, 90° steps or curves, sketch'],
      ['Export', 'PNG, vector SVG, and PDF'],
    ],
  },
  {
    id: 'piggy',
    name: 'Piggy',
    domain: 'piggy.bebou.app',
    url: 'https://piggy.bebou.app',
    icon: '/icons/piggy.svg',
    description:
      'Replay market history with your own investing rules, and watch what your piggy bank would hold today.',
    previewAlt: 'Animated chart replaying long-term investing curves',
    facts: [
      ['Markets', 'Index funds and 20 cryptocurrencies'],
      ['Rules', 'Regular, average, dip buying, rebalance'],
      ['History', 'Up to 40 years of daily prices'],
    ],
  },
  {
    id: 'shipping',
    name: 'Mailer bag',
    domain: 'shipping.bebou.app',
    url: 'https://shipping.bebou.app',
    icon: '/icons/shipping.svg',
    description:
      'Find the smallest poly mailer that closes around your box, with a live 3D simulation of the film.',
    previewAlt: 'Animated illustration of a poly mailer film wrapping a parcel',
    facts: [
      ['Fit', 'Loose and squeezed'],
      ['Simulation', '3D film, bubble wrap, hand lift'],
      ['Sizes', 'Presets and custom bags'],
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    id: 'bebou-motion',
    name: 'bebou-motion',
    domain: 'github.com/bebou-app/motion',
    url: 'https://github.com/bebou-app/motion',
    description: 'Open-source programmatic video engine and CLI with WebGPU motion blur and WebCodecs MP4 export.',
    action: 'View on GitHub',
  },
  {
    id: 'zen-skills',
    name: 'zen-skills',
    domain: 'github.com/PPACI/zen-skills',
    url: 'https://github.com/PPACI/zen-skills',
    description: 'Calm AGENTS.md rules and add-on skills for coding agents.',
    action: 'View on GitHub',
  },
];
