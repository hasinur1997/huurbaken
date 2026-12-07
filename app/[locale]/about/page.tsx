import { getDict, makeT, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { CtaBand } from "@/components/Blocks";
import MobileCta from "@/components/MobileCta";
import { photo } from "@/lib/photos";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.about", "about");
}

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  return (
    <>
      <section className="about-hero page-head photo-hero" style={{ ["--bg" as string]: `url(${photo("modernNight", 1920)})` }}>
        <div className="wrap about-grid">
          <div className="contact-copy">
            <p className="crumbs"><Link href={href(locale)}>{t("crumb.home")}</Link> / <span>{t("nav.about")}</span></p>
            <h1>{t("page.about.h1")}</h1>
            <p className="lead">{t("page.about.lead")}</p>
            <p>{t("page.about.p1")}</p>
            <p><Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link></p>
          </div>
          <figure className="about-art"><img src={photo("canal", 900, 1000)} width={900} height={1000} alt="" /></figure>
        </div>
      </section>
      <section className="sec grey">
        <div className="wrap">
          <h2 className="u-title">{t("page.about.h2")}</h2>
          <div className="grid-3">
            {[1, 2, 3].map((i) => <div className="card" key={i}><h3>{t(`page.about.v${i}t`)}</h3><p>{t(`page.about.v${i}`)}</p></div>)}
          </div>
          <p className="note" style={{ marginTop: 20 }}>{t("page.about.note")}</p>
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
      <MobileCta to={href(locale, "contact", "#offer")} label={t("mcta")} />
    </>
  );
}
