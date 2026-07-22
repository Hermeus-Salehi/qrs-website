import { EventCard } from "@/components/EventCard";
import { MathField } from "@/components/MathField";
import { MembershipCTA } from "@/components/MembershipCTA";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { featuredEvent } from "@/content/events";
import {
  collaborationAudiences,
  educationSteps,
  pillars,
  priorities,
  researchAreas,
} from "@/content/homepage";
import { featuredProject } from "@/content/projects";
import { siteConfig } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div id="top" />
      <SiteHeader />

      <main id="main-content">
        <section className="hero">
          <div className="page-shell hero__grid">
            <div className="hero__copy">
              <span className="eyebrow eyebrow--inverse">Toronto Metropolitan University</span>
              <h1>
                Quantitative Thinking.
                <span>Real World Impact.</span>
              </h1>
              <p>
                QRS is a student-led quantitative research organization where students
                learn rigorous methods, build collaborative projects, and produce
                credible public proof of work.
              </p>
              <div className="hero__actions">
                <a className="button button--light" href="#join">
                  Join QRS
                </a>
                <a className="button button--outline-light" href="#projects">
                  Explore Project Alpha
                </a>
              </div>
              <p className="hero__sequence">Research. Model. Discover. Impact.</p>
            </div>
            <MathField />
          </div>
        </section>

        <section className="section section--intro" id="about">
          <div className="page-shell intro-grid">
            <div className="intro-index" aria-label="QRS operating pillars">
              <span>01 / Education</span>
              <span>02 / Internals</span>
              <span>03 / Externals</span>
            </div>
            <div className="intro-statement">
              <span className="eyebrow">What QRS is</span>
              <h2>A research organization, not a trading club.</h2>
              <p>
                QRS connects theory with practice through quantitative research,
                collaboration, and technical implementation. Students from different
                disciplines can build research competence, contribute to shared work,
                and learn how evidence becomes a credible output.
              </p>
            </div>
          </div>

          <div className="page-shell pillars" aria-label="Three QRS operating pillars">
            {pillars.map((pillar) => (
              <article key={pillar.number}>
                <span>{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="page-shell">
            <SectionHeader
              index="02"
              eyebrow="Current research"
              title="Build the method. Show the evidence."
              copy="Project Alpha is the first major QRS collaborative research project. Its status and outputs are shown without claims that have not yet been tested."
            />
            <ProjectCard project={featuredProject} />
          </div>
        </section>

        <section className="section section--pale">
          <div className="page-shell priorities-grid">
            <div>
              <span className="eyebrow">Now in focus</span>
              <h2>Current organizational priorities</h2>
            </div>
            <ol className="priority-list">
              {priorities.map((priority, index) => (
                <li key={priority}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{priority}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="events">
          <div className="page-shell event-area">
            <div>
              <SectionHeader
                index="03"
                eyebrow="Events"
                title="A place to learn and work together."
                copy="Event programming is still being confirmed. The validation card shows how unconfirmed details remain honest and useful."
              />
              <EventCard event={featuredEvent} />
            </div>

            <aside className="research-areas" aria-labelledby="research-areas-title">
              <span className="eyebrow">Across disciplines</span>
              <h2 id="research-areas-title">Research areas</h2>
              <ul>
                {researchAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section section--navy" id="learn">
          <div className="page-shell">
            <SectionHeader
              index="04"
              eyebrow="Education and onboarding"
              title="From foundations to public work."
              copy="QRS supports a practical path from learning the research process to contributing and documenting the result."
              inverse
            />
            <ol className="education-path">
              {educationSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a className="text-link text-link--inverse education-link" href="#join">
              See how membership works <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <div className="section section--membership" id="join">
          <div className="page-shell">
            <MembershipCTA />
          </div>
        </div>

        <section className="section" id="collaborate">
          <div className="page-shell">
            <SectionHeader
              index="05"
              eyebrow="Collaboration"
              title="Contribute expertise. Create shared value."
              copy="QRS is building pathways for responsible collaboration across the university, other institutions, and industry. Only confirmed relationships will appear publicly."
            />
            <div className="collaboration-grid">
              {collaborationAudiences.map((audience) => (
                <article key={audience.title}>
                  <h3>{audience.title}</h3>
                  <p>{audience.copy}</p>
                </article>
              ))}
            </div>
            <p className="planned-contact">
              Collaboration contact route <strong>in development</strong>
            </p>
          </div>
        </section>

        <section className="public-access" aria-labelledby="public-access-title">
          <div className="page-shell public-access__grid">
            <div>
              <span className="eyebrow">Open work</span>
              <h2 id="public-access-title">Follow the research as it develops.</h2>
            </div>
            <div className="public-access__items">
              {siteConfig.links.github ? (
                <a
                  className="access-item"
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>GitHub</span>
                  <strong>View the QRS website repository</strong>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
              <div className="access-item access-item--planned">
                <span>Calendar</span>
                <strong>Public calendar coming soon</strong>
                <span aria-hidden="true">—</span>
              </div>
            </div>
          </div>
        </section>

        <section className="closing-statement">
          <div className="page-shell">
            <span className="closing-statement__rule" aria-hidden="true" />
            <p>Think deeply. Build rigorously.</p>
            <a href="#top">Return to top <span aria-hidden="true">↑</span></a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
