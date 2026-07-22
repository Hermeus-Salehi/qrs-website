"use client";

import { navigation } from "@/content/site";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-shell">
        <a className="site-header__brand site-header__brand--desktop" href="#top">
          <BrandMark priority />
        </a>
        <a className="site-header__brand site-header__brand--mobile" href="#top">
          <BrandMark compact priority />
          <span className="sr-only">Quantitative Research Society</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="button button--primary button--nav" href="#join">
            Join QRS
          </a>
        </nav>

        <details className="mobile-nav">
          <summary aria-label="Toggle primary navigation">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav
            aria-label="Mobile navigation"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) {
                event.currentTarget.closest("details")?.removeAttribute("open");
              }
            }}
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="button button--primary" href="#join">
              Join QRS
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
