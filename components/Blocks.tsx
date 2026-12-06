import Link from "next/link";
import { href, makeT, type Dict, type Locale } from "@/lib/i18n";

type P = { locale: Locale; dict: Dict };

export function PageHead({ dict, locale, crumb, title, lead }: P & { crumb: string; title: string; lead: string }) {
  const t = makeT(dict);
  return (
    <section className="page-head">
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
    <section className="band dark">
      <div className="wrap cta">
        <div><h2>{t("cta.title")}</h2><p className="lead" style={{ margin: "10px 0 0" }}>{t("cta.lead")}</p></div>
        <Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link>
      </div>
    </section>
  );
}

export function Compare({ dict }: { dict: Dict }) {
  const t = makeT(dict);
  return (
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

export function OfferSection({ dict, children }: { dict: Dict; children: React.ReactNode }) {
  const t = makeT(dict);
  return (
    <section className="band dark" id="offer">
      <div className="wrap form-wrap">
        <div>
          <span className="kicker">{t("form.kicker")}</span>
          <h2>{t("form.title")}</h2>
          <p className="lead">{t("form.lead")}</p>
          <div className="side-points">
            {[1, 2, 3].map((i) => (
              <div key={i}><span className="dot">{i}</span><p><b>{t(`form.p${i}t`)}</b><span>{t(`form.p${i}`)}</span></p></div>
            ))}
          </div>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
