import { getDict, makeT, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { PageHead, CtaBand, Compare } from "@/components/Blocks";
import MobileCta from "@/components/MobileCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.how", "how-it-works");
}

export default async function HowItWorks({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  return (
    <>
      <PageHead locale={locale} dict={dict} crumb="nav.how" title="how.title" lead="page.how.lead" />
      <section className="band">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <ol className="timeline">
            {[1, 2, 3, 4, 5].map((i) => (
              <li key={i}><span className="t">{t(`page.how.t${i}`)}</span><div><h3>{t(`page.how.d${i}t`)}</h3><p>{t(`page.how.d${i}`)}</p></div></li>
            ))}
          </ol>
          <div className="card">
            <h3>{t("page.how.docsT")}</h3>
            <ul className="checks" style={{ margin: "14px 0 16px" }}>
              {[1, 2, 3, 4].map((i) => <li key={i}>{t(`page.how.doc${i}`)}</li>)}
            </ul>
            <p className="note">{t("page.how.docsN")}</p>
          </div>
        </div>
      </section>
      <section className="band mist">
        <div className="wrap">
          <div className="sec-head"><span className="kicker">{t("why.kicker")}</span><h2>{t("why.title")}</h2><p className="lead">{t("why.lead")}</p></div>
          <Compare dict={dict} />
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
      <MobileCta to={href(locale, "contact", "#offer")} label={t("mcta")} />
    </>
  );
}
