import Link from "next/link";
import { href, basePath, makeT, type Dict, type Locale } from "@/lib/i18n";
import { photo, type PhotoKey } from "@/lib/photos";

type P = { locale: Locale; dict: Dict };

/** Inner-page hero: full-width photo with a dark overlay, breadcrumb, title and lead. */
export function PageHead({ dict, locale, crumb, title, lead, bg = "modernNight" }: P & { crumb: string; title: string; lead: string; bg?: PhotoKey }) {
  const t = makeT(dict);
  return (
    <section className="page-head photo-hero" style={{ ["--bg" as string]: `url(${photo(bg, 1920)})` }}>
      <div className="wrap">
        <p className="crumbs"><Link href={href(locale)}>{t("crumb.home")}</Link> / <span>{t(crumb)}</span></p>
        <h1>{t(title)}</h1>
        <p className="lead">{t(lead)}</p>
      </div>
    </section>
  );
}

export function CtaBand({ dict, locale }: P) {
  const t = makeT(dict);
  return (
    <section className="sec blush">
      <div className="wrap cta">
        <div><h2>{t("cta.title")}</h2><p className="lead">{t("cta.lead")}</p></div>
        <Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link>
      </div>
    </section>
  );
}

export function Compare({ dict }: { dict: Dict }) {
  const t = makeT(dict);
  return (
    <div className="compare-wrap">
      <table className="compare">
        <thead><tr><th><span className="sr">—</span></th><th className="us">{t("why.h1")}</th><th>{t("why.h2")}</th></tr></thead>
        <tbody>
          {[1, 2, 3, 4].map((i) => (
            <tr key={i}>
              <td>{t(`why.r${i}`)}</td>
              <td className="us" data-l={t("why.h1")}>{t(`why.r${i}a`)}</td>
              <td data-l={t("why.h2")}>{t(`why.r${i}b`)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FaqList({ dict, n }: { dict: Dict; n: number }) {
  const t = makeT(dict);
  return (
    <div className="faq">
      {Array.from({ length: n }, (_, k) => k + 1).map((i) => (
        <details key={i}><summary>{t(`faq.q${i}`)}</summary><p>{t(`faq.a${i}`)}</p></details>
      ))}
    </div>
  );
}

/** Lead-form section: centred heading, three reassurances, then the form card. */
export function OfferSection({ dict, children }: { dict: Dict; children: React.ReactNode }) {
  const t = makeT(dict);
  return (
    <section className="sec offer" id="offer">
      <div className="wrap">
        <h2 className="offer-title">{t("form.title")}</h2>
        <p className="lead offer-lead">{t("form.lead")}</p>
        <ul className="assure-row">
          {[1, 2, 3].map((i) => <li key={i}><span className="dot">{i}</span><span><b>{t(`form.p${i}t`)}</b>{t(`form.p${i}`)}</span></li>)}
        </ul>
        <div className="offer-card">{children}</div>
      </div>
    </section>
  );
}

/** Split band: our promise on a blush panel, a photo on the right. */
export function Quote({ dict }: { dict: Dict }) {
  const t = makeT(dict);
  return (
    <section className="quote">
      <div className="quote-text">
        <svg className="quote-mark" width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><path d="M0 44V27C0 12 7 3 21 0l3 6C15 9 11 15 11 22h10v22zm32 0V27C32 12 39 3 53 0l3 6c-9 3-13 9-13 16h10v22z" fill="currentColor"/></svg>
        <blockquote>{t("page.about.p1")}</blockquote>
        <div className="quote-by">
          <img src={`${basePath}/favicon.svg`} alt="" width={44} height={44} />
          <span><b>Huurbaken</b>{t("quote.role")}</span>
        </div>
      </div>
      <div className="quote-img" style={{ ["--bg" as string]: `url(${photo("lounge", 1100)})` }} aria-hidden="true" />
    </section>
  );
}
