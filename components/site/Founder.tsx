import Link from 'next/link'
import { Chip } from './icons'

// Real person, real background (Prajwal, 2 Dec 2026). Past employers are previous roles, not studio work.
const BEFORE = [
  ['eSewa', 'Nepal', 'iOS engineering'],
  ['Pyypl', 'UAE', 'React Native engineering'],
  ['Aquanow', 'Canada', 'Lead mobile engineer'],
]

export function Founder() {
  return (
    <section className="sec founder" id="founder">
      <div className="wrap">
        <div className="sec-head rv">
          <div className="eyebrow">Who you&apos;ll work with</div>
        </div>
        <div className="founder-grid">
          <div className="founder-photo rv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/prajwal-kc.jpg" alt="Prajwal KC" width={560} height={720} loading="lazy" />
          </div>
          <div className="rv" style={{ ['--d' as string]: '.1s' }}>
            <h3>
              Prajwal KC
              <br />
              <span>Co-founder &amp; CTO</span>
            </h3>
            <p className="p">
              I&apos;ve spent 8+ years building mobile apps and fintech products. When you hire 42 Coding Labs, I&apos;m on your
              calls and in your code, from the first sketch to the store listing and the updates after it.
            </p>
            <ul className="founder-before" aria-label="Before 42 Coding Labs">
              {BEFORE.map(([co, where, role]) => (
                <li key={co}>
                  <b>{co}</b>
                  <span>
                    {role} · {where}
                  </span>
                </li>
              ))}
            </ul>
            <p className="founder-note">Previous roles. The apps belong to those companies.</p>
            <div className="founder-cta">
              <Link className="btn btn-primary" href="/#contact">
                Talk to me
                <Chip />
              </Link>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/prajwal-kc-/" target="_blank" rel="noopener noreferrer">
                LinkedIn
                <Chip />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
