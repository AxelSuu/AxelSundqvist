import FrameImage from '@/components/frame-image'
import { PERSON } from '@/content'

export default function Overture() {
  return (
    <header className="overture" id="top">
      <div className="overture-media">
        <FrameImage
          src="/images/esp32.jpg"
          alt="An ESP32-S3 board and a small OLED display running on a page of handwritten Fourier analysis"
          priority
          mobileVh={84}
        />
      </div>

      <h1 className="overture-name">
        <span>Axel</span>{' '}
        <span>Sundqvist</span>
      </h1>

      <div className="overture-rule" />

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <p className="overture-sub">
          4th year M.Sc. student in Communication Systems at LiU. 2026 R&D summer intern on radio drivers at Ericsson. Interested in wireless communications and embedded systems in C and Rust, with 1600+ contributions in the last year.
        </p>

        <p style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
          <a
            className="go"
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Axel Sundqvist on GitHub, opens in a new tab"
          >
            GitHub
          </a>
          <a
            className="go"
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Axel Sundqvist on LinkedIn, opens in a new tab"
          >
            LinkedIn
          </a>
          <a className="go" href="#contact">
            Contact
          </a>
        </p>
      </div>
    </header>
  )
}
