import { basePath } from "@/lib/i18n";

/* "/" picks a language: the visitor's saved choice, else English for English browsers, else Dutch. */
export const metadata = { title: "Huurbaken", robots: { index: false } };

export default function RootRedirect() {
  const script = `(function(){var l="nl";try{var s=localStorage.getItem("hb-lang");if(s==="nl"||s==="en")l=s;else if((navigator.language||"").slice(0,2).toLowerCase()==="en")l="en";}catch(e){}location.replace("${basePath}/"+l+"/"+location.hash);})();`;
  return (
    <>
      <noscript><meta httpEquiv="refresh" content={`0; url=${basePath}/nl/`} /></noscript>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "system-ui", padding: 24 }}><a href={`${basePath}/nl/`}>Nederlands</a> · <a href={`${basePath}/en/`}>English</a></p>
    </>
  );
}
