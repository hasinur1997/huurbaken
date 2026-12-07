import Link from "next/link";
import { getDict, makeT, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { photo, srcSet, type PhotoKey } from "@/lib/photos";
import { mapSvg } from "@/components/mapSvg";
import { featIcons } from "@/components/featIcons";
import QuickStart from "@/components/QuickStart";
import LeadForm from "@/components/LeadForm";
import MobileCta from "@/components/MobileCta";
import { Compare, FaqList, OfferSection, Quote } from "@/components/Blocks";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.home");
}

const TYPE_PHOTOS: PhotoKey[] = ["family", "apartments", "canal", "portfolio"];
const FACTOR_PHOTOS: PhotoKey[] = ["cityWindow", "kitchen", "keys", "livingPlants"];

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  const features = [
    { t: t("ben.1t"), d: t("ben.1") },
    { t: t("ben.2t"), d: t("ben.2") },
    { t: t("ben.3t"), d: t("ben.3") },
    { t: t("hero.c1") },
    { t: t("hero.c2") },
    { t: t("hero.c3") },
  ];

  return (
    <>
      {/* 1 — Hero: photo, headline, map finder */}
      <section className="hero2 photo-hero" style={{ ["--bg" as string]: `url(${photo("heroHouse", 1920)})` }}>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>{t("hero.title2")}</h1>
            <p className="lead">{t("hero.lead")}</p>
          </div>
          <div className="hero-finder">
            <div className="map-card" dangerouslySetInnerHTML={{ __html: mapSvg }} />
            <QuickStart locale={locale} dict={dict} />
            <p className="finder-note">{t("quick.note")}</p>
          </div>
        </div>
      </section>

      {/* 2 — Everything taken care of */}
      <section className="sec">
        <div className="wrap">
          <h2 className="u-title">{t("ben.title")}</h2>
          <div className="feat">
            <figure className="feat-img">
              <img src={photo("poolHouse", 700, 900)} srcSet={srcSet("poolHouse", [420, 700, 1000], 7 / 9)} sizes="(max-width: 900px) 92vw, 360px" width={700} height={900} alt="" loading="lazy" />
            </figure>
            <ul className="feat-list">
              {features.map((f, i) => (
                <li key={i}>
                  <span className="feat-ico" dangerouslySetInnerHTML={{ __html: featIcons[i] }} />
                  <h3>{f.t}</h3>
                  {f.d && <p>{f.d}</p>}
                </li>
              ))}
            </ul>
          </div>
          <dl className="stats">
            {[1, 2, 3, 4].map((i) => <div key={i}><dt>{t(`facts.${i}b`)}</dt><dd>{t(`facts.${i}`)}</dd></div>)}
          </dl>
          <p className="note">{t("facts.note")}</p>
        </div>
      </section>

      {/* 3 — What we buy (property cards) */}
      <section className="sec grey" id="types">
        <div className="wrap">
          <div className="sec-row">
            <h2 className="u-title short">{t("types.title")}</h2>
            <Link className="btn btn-primary btn-sm" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link>
          </div>
          <div className="props">
            {[1, 2, 3, 4].map((i) => (
              <article className="prop" key={i}>
                <img src={photo(TYPE_PHOTOS[i - 1], 600, 440)} srcSet={srcSet(TYPE_PHOTOS[i - 1], [400, 600, 900], 600 / 440)} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 280px" width={600} height={440} alt="" loading="lazy" />
                <div className="prop-body">
                  <h3>{t(`types.${i}t`)}</h3>
                  <p>{t(`types.${i}`)}</p>
                  <span className="prop-tag">{t("types.kicker")}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — How it works */}
      <section className="sec" id="how">
        <div className="wrap">
          <h2 className="u-title">{t("how.title")}</h2>
          <p className="lead sec-lead">{t("how.lead")}</p>
          <ol className="flow">
            {[1, 2, 3, 4].map((i) => (
              <li key={i}><span className="fnum">{i}</span><span className="fwhen">{t(`how.s${i}w`)}</span><h3>{t(`how.s${i}t`)}</h3><p>{t(`how.s${i}`)}</p></li>
            ))}
          </ol>
          <p className="more"><Link className="link-arrow" href={href(locale, "how-it-works")}>{t("how.more")}</Link></p>
        </div>
      </section>

      {/* 5 — How we price: photo collage + text */}
      <section className="sec">
        <div className="wrap split">
          <div className="collage">
            {[1, 2, 3, 4].map((i) => (
              <figure className={`tile t${i}`} key={i}>
                <img src={photo(FACTOR_PHOTOS[i - 1], 520, 520)} width={520} height={520} alt="" loading="lazy" />
                <figcaption>{t(`calc.f${i}t`)}</figcaption>
              </figure>
            ))}
          </div>
          <div className="split-copy">
            <h2>{t("calc.title")}</h2>
            <p className="lead">{t("calc.lead")}</p>
            <ul className="factors">
              {[1, 2, 3, 4].map((i) => <li key={i}><b>{t(`calc.f${i}t`)}</b> — {t(`calc.f${i}`)}</li>)}
            </ul>
            <Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link>
          </div>
        </div>
      </section>

      {/* 6 — Compared with the open market */}
      <section className="sec grey">
        <div className="wrap">
          <h2 className="u-title">{t("why.title")}</h2>
          <p className="lead sec-lead">{t("why.lead")}</p>
          <Compare dict={dict} />
        </div>
      </section>

      {/* 7 — Lead form */}
      <OfferSection dict={dict}><LeadForm locale={locale} dict={dict} /></OfferSection>

      {/* 8 — Our promise */}
      <Quote dict={dict} />

      {/* 9 — FAQ */}
      <section className="sec">
        <div className="wrap narrow">
          <h2 className="u-title">{t("faq.title")}</h2>
          <FaqList dict={dict} n={4} />
          <p className="more"><Link className="link-arrow" href={href(locale, "faq")}>{t("faq.all")}</Link></p>
        </div>
      </section>

      <MobileCta to="#offer" label={t("mcta")} />
    </>
  );
}
