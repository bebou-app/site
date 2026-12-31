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
      'Write 3D programmatic motion scenes in TypeScript or Rust, run them live at 60/120 fps in WebGPU, and export crisp 4K MP4 videos.',
    previewAlt: 'Animated motion studio preview showing spring keyframes, camera frame, and timeline',
    facts: [
      ['Engine', 'TypeScript WebGPU Studio + native Rust Metal CLI'],
      ['Looks', '6 HDR looks, raymarched 3D Liquid Glass & cinema bokeh'],
      ['Export', 'WebCodecs 4K MP4 in browser or VideoToolbox on macOS'],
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
      ['Export', 'PNG, vector SVG, PDF, and 60 fps MP4 (web + Homebrew CLI)'],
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
    description: 'Open-source 3D programmatic video engine with a live WebGPU Studio and a native Rust Apple Metal CLI.',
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
