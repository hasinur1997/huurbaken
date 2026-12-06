import Link from "next/link";
import { getDict, makeT, href, basePath, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { typeSvgs } from "@/components/typeSvgs";
import { benefitSvgs } from "@/components/benefitSvgs";
import QuickStart from "@/components/QuickStart";
import LeadForm from "@/components/LeadForm";
import MobileCta from "@/components/MobileCta";
import { Compare, FaqList, OfferSection } from "@/components/Blocks";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.home");
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  const steps = [1, 2, 3, 4];

  return (
    <>
      <section className="hero2 hero-dark">
        <div className="wrap hero2-grid">
          <div className="hero2-copy">
            <span className="pill"><span className="pill-dot" />{t("hero.kicker")}</span>
            <h1>{t("hero.title2")}</h1>
            <p className="lead">{t("hero.lead")}</p>
            <div className="hero-ctas">
              <Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link className="btn btn-light" href={href(locale, "how-it-works")}>{t("hero.how")}</Link>
            </div>
          </div>
          <div className="hero2-art">
            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1583295125721-766a0088cd3f?auto=format&fit=crop&crop=entropy&q=80&ar=5:4&w=900"
                srcSet="https://images.unsplash.com/photo-1583295125721-766a0088cd3f?auto=format&fit=crop&crop=entropy&q=80&ar=5:4&w=600 600w, https://images.unsplash.com/photo-1583295125721-766a0088cd3f?auto=format&fit=crop&crop=entropy&q=80&ar=5:4&w=900 900w, https://images.unsplash.com/photo-1583295125721-766a0088cd3f?auto=format&fit=crop&crop=entropy&q=80&ar=5:4&w=1200 1200w"
                sizes="(max-width: 900px) 92vw, 520px"
                width={900}
                height={720}
                alt=""
                fetchPriority="high"
              />
              <a className="photo-credit" href="https://unsplash.com/photos/canal-houses-in-amsterdam-3vQXi_i0P4w" target="_blank" rel="noopener noreferrer">Photo: Matheo JBT / Unsplash</a>
            </div>
            <div className="float-card fc1">
              <div className="fc-head"><img src={`${basePath}/favicon.svg`} alt="" width={28} height={28} /><div><b>{t("fc.title")}</b><span>{t("fc.sub")}</span></div></div>
            </div>
          </div>
        </div>
        <div className="wrap hero-search"><QuickStart locale={locale} dict={dict} /></div>
      </section>
      <section className="stats-band">
        <div className="wrap">
          <dl className="stats">
            {[1, 2, 3, 4].map((i) => <div key={i}><dt>{t(`facts.${i}b`)}</dt><dd>{t(`facts.${i}`)}</dd></div>)}
          </dl>
          <p className="note stats-note">{t("facts.note")}</p>
        </div>
      </section>

      <section className="band" id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t("how.kicker")}</span>
            <h2>{t("how.title")}</h2>
            <p className="lead">{t("how.lead")}</p>
          </div>
          <ol className="flow">
            {steps.map((i) => (
              <li key={i}><span className="fnum">{i}</span><span className="fwhen">{t(`how.s${i}w`)}</span><h3>{t(`how.s${i}t`)}</h3><p>{t(`how.s${i}`)}</p></li>
            ))}
          </ol>
          <p style={{ marginTop: 36 }}><Link className="link-arrow" href={href(locale, "how-it-works")}>{t("how.more")}</Link></p>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap calc">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="kicker">{t("calc.kicker")}</span>
            <h2>{t("calc.title")}</h2>
            <p className="lead">{t("calc.lead")}</p>
          </div>
          <ul className="factors">
            {[1, 2, 3, 4].map((i) => <li key={i}><b>{t(`calc.f${i}t`)}</b><p>{t(`calc.f${i}`)}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t("why.kicker")}</span>
            <h2>{t("why.title")}</h2>
            <p className="lead">{t("why.lead")}</p>
          </div>
          <Compare dict={dict} />
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <div className="sec-head"><span className="kicker">{t("ben.kicker")}</span><h2>{t("ben.title")}</h2></div>
          <div className="grid-3">
            {[1, 2, 3].map((i) => (
              <div className="card" key={i}>
                <div className="ico" dangerouslySetInnerHTML={{ __html: benefitSvgs[i - 1] }} />
                <h3>{t(`ben.${i}t`)}</h3><p>{t(`ben.${i}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="types">
        <div className="wrap">
          <div className="sec-head"><span className="kicker">{t("types.kicker")}</span><h2>{t("types.title")}</h2></div>
          <div className="grid-4">
            {[1, 2, 3, 4].map((i) => (
              <div className="card type" key={i}>
                <div dangerouslySetInnerHTML={{ __html: typeSvgs[i - 1] }} />
                <h3>{t(`types.${i}t`)}</h3><p>{t(`types.${i}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfferSection dict={dict}><LeadForm locale={locale} dict={dict} /></OfferSection>

      <section className="band">
        <div className="wrap">
          <div className="sec-head"><span className="kicker">{t("faq.kicker")}</span><h2>{t("faq.title")}</h2></div>
          <FaqList dict={dict} n={4} />
          <p style={{ marginTop: 28 }}><Link className="link-arrow" href={href(locale, "faq")}>{t("faq.all")}</Link></p>
        </div>
      </section>

      <MobileCta to="#offer" label={t("mcta")} />
    </>
  );
}
