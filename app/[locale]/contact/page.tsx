import Link from "next/link";
import { getDict, href, makeT, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import LeadForm from "@/components/LeadForm";
import { photo } from "@/lib/photos";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "meta.contact", "contact");
}

const ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  addr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
};

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDict(locale);
  const t = makeT(dict);
  return (
    <section className="contact-hero page-head photo-hero" id="offer" style={{ ["--bg" as string]: `url(${photo("sofa", 1920)})` }}>
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="crumbs"><Link href={href(locale)}>{t("crumb.home")}</Link> / <span>{t("nav.contact")}</span></p>
                    <h1>{t("form.title")}</h1>
          <p className="lead">{t("form.lead")}</p>
          <ul className="assure">
            {[1, 2, 3].map((i) => (
              <li key={i}><span className="assure-n">{i}</span><div><b>{t(`form.p${i}t`)}</b><span>{t(`form.p${i}`)}</span></div></li>
            ))}
          </ul>
          <div className="reach">
            <h2>{t("page.contact.other")}</h2>
            <div className="reach-grid">
              <a className="reach-card" href="tel:+493000000000">
                <span className="reach-ico" dangerouslySetInnerHTML={{ __html: ICONS.phone }} />
                <span><b>{t("page.contact.phone")}</b>+49 30 0000 0000<small>{t("page.contact.hours")}</small></span>
              </a>
              <a className="reach-card" href="mailto:hallo@huurbaken.example">
                <span className="reach-ico" dangerouslySetInnerHTML={{ __html: ICONS.mail }} />
                <span><b>{t("page.contact.mail")}</b>hallo@huurbaken.example</span>
              </a>
              <div className="reach-card">
                <span className="reach-ico" dangerouslySetInnerHTML={{ __html: ICONS.addr }} />
                <span><b>{t("page.contact.addr")}</b>Musterstraße 1, 10115 Berlin</span>
              </div>
            </div>
            <p className="note">{t("page.contact.fake")}</p>
          </div>
        </div>
        <div className="contact-form"><LeadForm locale={locale} dict={dict} /></div>
      </div>
    </section>
  );
}
