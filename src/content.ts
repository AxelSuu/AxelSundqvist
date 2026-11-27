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
  /* A chart or slide: on a phone it sits whole above the type, not cropped. */
  textInImage?: boolean
  facts: [string, string][]
  tags: string[]
  href?: string
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'ericsson',
    kicker: 'Ericsson, Radio Unit XCS, Kista, summer 2026',
    title: 'Radio drivers\nat Ericsson',
    line: 'Switch drivers in C for Ericsson’s radio units, and the hardware tests that check them every night.',
    image: '/images/ericsson-team.jpg',
    alt: 'The Radio Unit software team at Ericsson’s Kista campus',
    facts: [
      ['Role', 'R&D summer intern'],
      ['Team', 'Radio Unit XCS'],
      ['Stack', 'C, Bash, embedded Linux'],
    ],
    tags: ['Radio units', 'Switch drivers', 'Hardware testing', 'CI'],
    href: '/ericsson/summer-2026',
  },
  {
    id: 'infrasonik',
    kicker: 'Infrasonik, R&D intern, Stockholm, Dec 2022 to Apr 2023',
    title: 'Drying grain\nwith sound',
    line: 'An infrasound grain dryer, taken from specification to a lab-tested prototype by a small R&D team.',
    image: '/images/infradryer.jpg',
    alt: 'An Infrasonik project slide: infrasound drying for grain and biomass, co-funded by the European Union, with RISE, Skogforsk and KR Teknik as partners',
    textInImage: true,
    facts: [
      ['Role', 'Intern'],
      ['Work', 'Prototype, lab tests, documentation'],
      ['Result', '50% less drying energy in trials'],
    ],
    tags: ['Infrasound', 'Prototyping', 'Lab testing'],
    href: '/infrasonik/internship',
  },
  {
    id: 'rust',
    kicker: 'Personal embedded project, ESP32-C6, 2026',
    title: 'An ESP-IDF server\nported to Rust',
    line: 'Espressif’s restful_server example, rewritten from C on ESP-IDF to Rust on esp-hal and Embassy, then measured side by side.',
    image: '/images/rust-latency.jpg',
    alt: 'Chart of HTTP latency from a laptop on the same Wi-Fi, C on ESP-IDF 6.0 against Rust on esp-hal 1.2, per request type on a log scale',
    textInImage: true,
    facts: [
      ['Binary', '934 KiB in C, 662 KiB in Rust'],
      ['Boot to first reply', '5.1 s in C, 1.7 s in Rust'],
      ['Large files', 'Rust 2x slower'],
    ],
    tags: ['Rust', 'C', 'Embassy', 'ESP-IDF'],
    href: 'https://github.com/AxelSuu/esp-restful-server-c-to-rust',
  },
  {
    id: 'esp32',
    kicker: 'Personal embedded project, ESP32-S3',
    title: 'Pong over Wi-Fi\non an ESP32',
    line: 'Players join the board’s own Wi-Fi and steer the paddles from their phones, over WebSocket.',
    image: '/images/esp32.jpg',
    alt: 'An ESP32-S3 development board wired to a small OLED display, resting on a page of handwritten Fourier analysis',
    facts: [
      ['Target', 'ESP32-S3'],
      ['Runtime', 'FreeRTOS, ESP-IDF'],
      ['Protocol', 'Wi-Fi AP, WebSocket, SPI'],
    ],
    tags: ['C', 'ESP-IDF', 'FreeRTOS', 'Wi-Fi'],
    href: 'https://github.com/AxelSuu/ESP32-Wi-Fi-Pong',
  },
  {
    id: 'pyquant',
    kicker: 'Personal ML project, PyQuant, 2026',
    title: 'Probabilistic\nstock forecasts',
    line: 'A Temporal Fusion Transformer in PyTorch that forecasts five trading days ahead with a p10 to p90 band. Paused for now, with a revival planned.',
    image: '/images/pyquant.jpg',
    alt: 'A five-day forecast for NVO: daily price history from March to July 2026, then a median forecast inside a p10 to p90 band',
    position: 'right center',
    textInImage: true,
    facts: [
      ['Model', 'Temporal Fusion Transformer'],
      ['Stack', 'Python, PyTorch'],
      ['State', 'Paused, revival planned'],
    ],
    tags: ['Python', 'PyTorch', 'Time series'],
    href: 'https://github.com/AxelSuu/Pytorch-Quant-Model',
  },
  {
    id: 'profile',
    kicker: 'Linköping and Stockholm',
    title: 'Background',
    line: 'Fourth-year student specialising in communication systems. Outside the degree I build embedded projects on ESP32 and AVR, design my own PCBs and write drivers for SPI, I2C and UART.',
    facts: [
      ['Studying', 'M.Sc. Applied Physics and Electrical Engineering'],
      ['At', 'Linköping University, 2023 to 2028'],
      ['Also', 'Behind the bar at VilleValla'],
    ],
    tags: ['C', 'C++', 'Rust', 'Python', 'Embedded Linux', 'ESP-IDF'],
  },
]
