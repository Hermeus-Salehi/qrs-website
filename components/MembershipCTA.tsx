export function MembershipCTA() {
  return (
    <section className="membership-cta" aria-labelledby="membership-title">
      <div>
        <span className="eyebrow eyebrow--inverse">Join the research community</span>
        <h2 id="membership-title">Build the skills. Contribute the work.</h2>
      </div>
      <div className="membership-cta__copy">
        <p>
          QRS welcomes students who want to learn rigorous methods, contribute to
          collaborative projects, and document credible work across quantitative fields.
        </p>
        <div className="membership-cta__actions">
          <span className="button button--disabled" aria-disabled="true">
            Application link coming soon
          </span>
          <a className="text-link text-link--inverse" href="#project-alpha-details">
            Contribute to a project <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

