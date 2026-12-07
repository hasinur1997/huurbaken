import Link from "next/link";
import { pages, href, basePath, makeT, type Locale, type Dict } from "@/lib/i18n";

const icon = (d: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
);

export default function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div className="foot-brand">
            <Link className="foot-logo" href={href(locale)}><img src={`${basePath}/logo.svg`} alt="Huurbaken" width={164} height={40} /></Link>
            <p>{t("foot.about")}</p>
          </div>
          <ul className="foot-contact" aria-label={t("foot.contact")}>
            <li>{icon('<path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>')}Musterstraße 1, 10115 Berlin</li>
            <li>{icon('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>')}<a href="tel:+493000000000">+49 30 0000 0000</a></li>
            <li>{icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}<a href="mailto:hallo@huurbaken.example">hallo@huurbaken.example</a></li>
          </ul>
        </div>
        <div className="legal">
          <ul className="foot-links">
            {pages.map((p) => <li key={p.slug}><Link href={href(locale, p.slug)}>{t(p.key)}</Link></li>)}
            <li><Link href={href(locale, "privacy")}>{t("foot.privacy")}</Link></li>
          </ul>
          <span>{t("foot.rights")}</span>
        </div>
      </div>
    </footer>
  );
}
