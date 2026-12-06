import Link from "next/link";
import { pages, href, basePath, makeT, type Locale, type Dict } from "@/lib/i18n";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <Link className="foot-logo" href={href(locale)}><img src={`${basePath}/logo.svg`} alt="Huurbaken" width={131} height={32} /></Link>
            <p>{t("foot.about")}</p>
          </div>
          <div>
            <h4>{t("foot.nav")}</h4>
            <ul>{pages.map((p) => <li key={p.slug}><Link href={href(locale, p.slug)}>{t(p.key)}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{t("foot.owners")}</h4>
            <ul>
              <li><Link href={href(locale, "contact", "#offer")}>{t("foot.o1")}</Link></li>
              <li><Link href={href(locale, "", "#types")}>{t("foot.o2")}</Link></li>
              <li><Link href={href(locale, "faq")}>{t("foot.o3")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t("foot.contact")}</h4>
            <ul><li>+49 30 0000 0000</li><li>hallo@huurbaken.example</li><li>Musterstraße 1, 10115 Berlin</li></ul>
          </div>
        </div>
        <div className="legal"><span>{t("foot.rights")}</span><Link href={href(locale, "privacy")}>{t("foot.privacy")}</Link></div>
      </div>
    </footer>
  );
}
