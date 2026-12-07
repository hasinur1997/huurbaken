import { getDict, makeT, href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { PageHead, CtaBand, FaqList } from "@/components/Blocks";
import MobileCta from "@/components/MobileCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.faq", "faq");
}

export default async function Faq({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Array.from({ length: 8 }, (_, k) => ({
      "@type": "Question",
      name: t(`faq.q${k + 1}`),
      acceptedAnswer: { "@type": "Answer", text: t(`faq.a${k + 1}`) },
    })),
  };
  return (
    <>
      <PageHead locale={locale} dict={dict} crumb="nav.faq" title="faq.title" lead="cta.lead" bg="lounge" />
      <section className="sec"><div className="wrap narrow"><FaqList dict={dict} n={8} /></div></section>
      <CtaBand locale={locale} dict={dict} />
      <MobileCta to={href(locale, "contact", "#offer")} label={t("mcta")} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
