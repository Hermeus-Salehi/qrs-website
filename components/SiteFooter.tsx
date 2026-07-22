import { navigation, siteConfig } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  const { links } = siteConfig;

  return (
    <footer className="site-footer">
      <div className="page-shell site-footer__grid">
        <div className="site-footer__brand">
          <div className="site-footer__mark">
            <BrandMark compact />
          </div>
          <div>
            <p className="site-footer__name">Quantitative Research Society</p>
            <p>{siteConfig.description}</p>
          </div>
        </div>

        <div>
          <p className="footer-heading">Navigate</p>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#join">Join QRS</a>
          </nav>
        </div>

        <div>
          <p className="footer-heading">Public access</p>
          <div className="site-footer__links">
            {links.github ? (
              <a href={links.github} target="_blank" rel="noreferrer">
                GitHub repository <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            <span>Public calendar - coming soon</span>
            <span>Membership application - coming soon</span>
          </div>
        </div>
      </div>

      <div className="page-shell site-footer__bottom">
        <span>{siteConfig.affiliation}</span>
        <span>{siteConfig.location}</span>
        <span>Research. Model. Discover. Impact.</span>
      </div>
    </footer>
  );
}
