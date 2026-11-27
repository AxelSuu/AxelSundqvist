/* Single source of truth for everything the film shows. */

export const PERSON = {
  first: 'Axel',
  last: 'Sundqvist',
  email: 'axesu672@student.liu.se',
  github: 'https://github.com/AxelSuu',
  linkedin: 'https://www.linkedin.com/in/axel-sundqvist/',
}

/* --------------------------------------------------------------------------
   Chapters — the same work, cut for a dark room.
   -------------------------------------------------------------------------- */

export type Chapter = {
  id: string
  kicker: string
  title: string
  line: string
  /* No image: a plain dark frame. */
  image?: string
  alt?: string
  /* object-position, when centre is the wrong part of the frame to keep */
  position?: string
  /* The image carries its own words, so it sits back, clear of the type. */
  textInImage?: boolean
  facts: [string, string][]
  tags: string[]
  href?: string
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'ericsson',
    kicker: 'Ericsson, Radio Unit XCS, Kista, summer 2026',
    title: 'Radio unit drivers\nat Ericsson',
    line: 'XCS is the embedded Linux control plane inside Ericsson’s radio units. I worked on its radio hardware drivers in C and Bash, mainly the internal Ethernet switch: ACL rules and rate limiting, 42 commits merged to master. I also automated hardware configuration tests that used to need expensive lab equipment, and they run in nightly CI.',
    image: '/images/ericsson-team.jpg',
    alt: 'The Radio Unit software team at Ericsson’s Kista campus',
    facts: [
      ['Role', 'R&D summer intern'],
      ['Team', 'Radio Unit XCS'],
      ['Stack', 'C, Bash, embedded Linux'],
    ],
    tags: ['Radio units', 'Switch drivers', 'Hardware testing', 'CI'],
  },
  {
    id: 'esp32',
    kicker: 'Personal embedded project, ESP32-S3',
    title: 'Pong over Wi-Fi\non an ESP32',
    line: 'I built a wireless ESP-IDF project: the board raises its own Wi-Fi access point and communicates over WebSocket, with FreeRTOS tasks, queues and priorities.',
    image: '/images/esp32.jpg',
    alt: 'An ESP32-S3 development board wired to a small OLED display, resting on a page of handwritten Fourier analysis',
    facts: [
      ['Target', 'ESP32-S3'],
      ['Runtime', 'FreeRTOS / ESP-IDF'],
      ['Protocol', 'Wi-Fi AP, WebSocket, SPI'],
    ],
    tags: ['C', 'ESP-IDF', 'FreeRTOS', 'Wi-Fi'],
    href: 'https://github.com/AxelSuu/ESP32-Wi-Fi-Pong',
  },
  {
    id: 'infrasonik',
    kicker: 'Infrasonik, R&D intern, Stockholm, Dec 2022 to Apr 2023',
    title: 'Drying grain\nwith sound',
    line: 'Infrasonik dries grain and biomass with infrasound. As an intern in a small R&D team, I helped take the dryer from documentation and specification to a working prototype, and tested it in the lab. The trials validated a 50% cut in drying energy, and RISE and Vinnova went on to start large-scale experiments. The technology became a commercial product after I left.',
    image: '/images/infradryer.jpg',
    alt: 'An Infrasonik project slide: infrasound drying for grain and biomass, co-funded by the European Union, with RISE, Skogforsk and KR Teknik as partners',
    textInImage: true,
    facts: [
      ['Role', 'Intern'],
      ['Work', 'Prototype, lab tests, documentation'],
      ['Result', '50% less drying energy in trials'],
    ],
    tags: ['Infrasound', 'Prototyping', 'Lab testing'],
  },
  {
    id: 'pyquant',
    kicker: 'Personal ML project, PyQuant',
    title: 'Forecasting over\nmultiple horizons',
    line: 'I wrapped a Temporal Fusion Transformer in a pipeline that produces multi-horizon probabilistic forecasts, with automated nightly CI validation.',
    facts: [
      ['Model', 'Temporal Fusion Transformer'],
      ['Stack', 'PyTorch, market data vendors'],
      ['Validation', 'Nightly CI'],
    ],
    tags: ['Python', 'PyTorch', 'Time series', 'CI'],
    href: 'https://github.com/AxelSuu/Pytorch-Quant-Model',
  },
  {
    id: 'profile',
    kicker: 'Linköping and Stockholm',
    title: 'Background',
    line: 'M.Sc. student at Linköping University, 2023 to 2028, specialising in communication systems. Shifts behind the bar at VilleValla.',
    facts: [
      ['Studying', 'M.Sc. Applied Physics and Electrical Engineering'],
      ['At', 'Linköping University, 2023 to 2028'],
      ['Also', 'Behind the bar at VilleValla'],
    ],
    tags: ['C', 'C++', 'Rust', 'Python', 'Embedded Linux', 'ESP-IDF'],
  },
]
