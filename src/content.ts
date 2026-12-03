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
    kicker: 'Ericsson Kista, Radio Unit XCS, Summer 2026',
    title: 'Radio drivers\nat Ericsson',
    line: 'I developed radio drivers, hardware tests and tooling for custom ASIC 4G and 5G radios on embedded Linux',
    image: '/images/ericsson-team.jpg',
    alt: 'The Radio Unit software team at Ericsson’s Kista campus',
    facts: [
      ['Role', 'R&D Summer Intern'],
      ['Team', 'Radio Unit XCS'],
      ['Stack', 'C, Bash, embedded Linux, kiro-cli'],
    ],
    tags: ['Embedded Linux', 'Ethernet', 'Hardware testing', 'CI'],
    //href: '/ericsson/summer-2026',
  },
  {
    id: 'infrasonik',
    kicker: 'Infrasonik, R&D intern, Stockholm, Dec 2022 to Apr 2023',
    title: 'Drying grain\nwith sound',
    line: 'We took an infrasound grain dryer from idea to lab prototype to a RISE collaboration',
    image: '/images/infradryer.jpg',
    alt: 'An Infrasonik project slide: infrasound drying for grain and biomass, co-funded by the European Union, with RISE, Skogforsk and KR Teknik as partners',
    textInImage: true,
    facts: [
      ['Role', 'Intern'],
      ['Work', 'Lab testing, Prototyping, Documentation'],
      ['Result', '50% energy reduction'],
    ],
    tags: ['Infrasound', 'Prototyping', 'Lab testing'],
    //href: '/infrasonik/internship',
  },
  {
    id: 'rust',
    kicker: '',
    title: 'Embedded web server\n in C and Rust on ESP32',
    line: 'Embedded FreeRTOS/lwIP C HTTP server ported to async Embassy/smoltcp Rust and benchmarked',
    image: '/images/rust-latency.jpg',
    alt: 'Chart of HTTP latency from a laptop on the same Wi-Fi, C on ESP-IDF 6.0 against Rust on esp-hal 1.2, per request type on a log scale',
    textInImage: true,
    facts: [
      ['Reset to first reply', '1.7 s in Rust, 5.1 s in C'],
      ['App binary', '662 KiB in Rust, 934 KiB in C'],
      ['245 KB file, median', '789 ms in Rust, 364 ms in C'],
    ],
    tags: ['C', 'Rust', 'ESP-IDF', 'esp-hal', 'Embassy', 'Benchmarking'],
    href: 'https://github.com/AxelSuu/esp-restful-server-c-to-rust',
  },
{
    id: 'pyquant',
    kicker: '',
    title: 'Multi-Horizon\nStock Forecasting',
    line: 'I wrapped a Temporal Fusion Transformer in a pipeline that produces multi-horizon probabilistic forecasts, with automated nightly CI validation',
    image: '/images/pyquant.jpg',
    alt: 'A five-day forecast for NVO: daily price history from August to late November 2026, then a median forecast inside a p10 to p90 band',
    position: 'right center',
    textInImage: true,
    facts: [
      ['Output', '5-day p10 to p90 bands'],
      ['Market Data Vendors', 'yfinance, FRED, Finnhub, FinBERT'],
      ['Benchmark', '3,750 forecasts vs Chronos-2'],
      ['Testing', '499 tests, nightly vendor checks'],
    ],
    tags: ['PyTorch Network', 'Temporal Fusion Transformer', 'Multi-Horizon Forecasting', 'CI'],
    href: 'https://github.com/AxelSuu/Pytorch-Quant-Model',
  },

  {
    id: 'esp32',
    kicker: '',
    title: 'ESP32 WebSocket\ncontroller over Wi-Fi',
    line: 'An ESP32 runs a Wi-Fi network and serves WebSocket to a controller. Five games run on a small engine I wrote in C',
    image: '/images/esp32.jpg',
    alt: 'An ESP32-S3 development board wired to a small OLED display, resting on a page of handwritten Fourier analysis',
    facts: [
      ['Target', 'ESP32-S3'],
      ['Runtime', 'FreeRTOS, ESP-IDF v6.1'],
      ['Network', 'Wi-Fi + WebSocket'],
      ['Testing', 'Host + target test on CI'],
    ],
    tags: ['C', 'ESP-IDF', 'FreeRTOS', 'WebSocket', 'Embedded'],
    href: 'https://github.com/AxelSuu/ESP32-Wi-Fi-Websocket-Controller',
  },
  {
    id: 'profile',
    kicker: 'Based in Linköping and Stockholm',
    title: 'Background',
    line: 'Engineering enthusiast with 5 years on GitHub with 1600+ contributions in the last year. Im also working behind the bar at student pub VilleValla in Linköping',
    facts: [
    ],
    tags: ['C', 'Bash', 'C++', 'Rust', 'Python', 'Infra/CI', 'Claude Code', 'ESP-IDF'],
  },
]
