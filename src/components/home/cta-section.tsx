import Link from "next/link";

export function CtaSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <div className="cta-container">
        <div className="cta-frameWrapper cta-show">
          <div className="cta-content">
            <div className="cta-textGroup">
              <h2 id="cta-heading" className="cta-title">
                Ready to Start Their Journey?
              </h2>
              <p className="cta-description">
                Give your child the gift of knowledge. Join thousands of happy families on
                Fitrah today and get your first class completely free.
              </p>
            </div>
            <div className="cta-buttons">
              <Link href="/contact" className="cta-link">
                <button type="button" className="cta-ctaPrimary">
                  Contact US
                </button>
              </Link>
              <Link href="/pricing" className="cta-link">
                <button type="button" className="cta-ctaSecondary">
                  our plans
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}