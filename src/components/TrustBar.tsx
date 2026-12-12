import { ALUMNI_UNIVERSITIES } from '../data/almaahiraData';

export function TrustBar() {
  const repeated = [...ALUMNI_UNIVERSITIES, ...ALUMNI_UNIVERSITIES];

  return (
    <section className="trust-bar" aria-label="Akreditasi dan sebaran kampus alumni">
      <div className="container trust-bar__inner">
        <div className="trust-bar__label">
          <span className="trust-bar__badge">AKREDITASI A · SMP &amp; SMA</span>
          <span className="trust-bar__sub">Kampus tujuan alumni SMA Al-Maahira:</span>
        </div>

        <div className="trust-bar__marquee" aria-hidden="false">
          <div className="trust-bar__track">
            {repeated.map((uni, idx) => (
              <span key={`${uni}-${idx}`} className="trust-bar__uni">
                {uni}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
