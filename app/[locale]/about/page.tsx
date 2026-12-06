import { getDict, makeT, href, basePath, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { PageHead, CtaBand } from "@/components/Blocks";
import MobileCta from "@/components/MobileCta";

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
      <PageHead locale={locale} dict={dict} crumb="nav.about" title="nav.about" lead="page.about.lead" />
      <section className="band">
        <div className="wrap grid-2">
          <div><h2>{t("page.about.h1")}</h2><p className="lead">{t("page.about.p1")}</p></div>
          <div className="card" style={{ display: "grid", placeItems: "center", padding: 48, background: "var(--ink)" }}>
            <img src={`${basePath}/favicon.svg`} alt="" width={160} height={160} />
          </div>
        </div>
      </section>
      <section className="band mist">
        <div className="wrap">
          <div className="sec-head"><h2>{t("page.about.h2")}</h2></div>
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
