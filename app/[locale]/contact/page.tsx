import { getDict, makeT, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/Blocks";
import LeadForm from "@/components/LeadForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.contact", "contact");
}

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  return (
    <>
      <PageHead locale={locale} dict={dict} crumb="nav.contact" title="form.title" lead="page.contact.lead" />
      <section className="band dark" id="offer">
        <div className="wrap form-wrap">
          <div>
            <h2>{t("page.contact.other")}</h2>
            <div className="side-points">
              <div><span className="dot">☎</span><p><b>{t("page.contact.phone")}</b>+49 30 0000 0000<br /><span>{t("page.contact.hours")}</span></p></div>
              <div><span className="dot">@</span><p><b>{t("page.contact.mail")}</b>hallo@huurbaken.example</p></div>
              <div><span className="dot">⌂</span><p><b>{t("page.contact.addr")}</b>Musterstraße 1<br />10115 Berlin</p></div>
            </div>
            <p className="note" style={{ color: "#AFC0D8", marginTop: 18 }}>{t("page.contact.fake")}</p>
          </div>
          <div><LeadForm locale={locale} dict={dict} /></div>
        </div>
      </section>
    </>
  );
}
