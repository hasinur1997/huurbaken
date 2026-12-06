import { getDict, makeT, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/Blocks";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.privacy", "privacy");
}

export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  return (
    <>
      <PageHead locale={locale} dict={dict} crumb="foot.privacy" title="foot.privacy" lead="page.privacy.lead" />
      <section className="band">
        <div className="wrap prose">
          {[1, 2, 3, 4].map((i) => <div key={i}><h2>{t(`page.privacy.h${i}`)}</h2><p>{t(`page.privacy.p${i}`)}</p></div>)}
          <p className="note">{t("page.privacy.demo")}</p>
        </div>
      </section>
    </>
  );
}
