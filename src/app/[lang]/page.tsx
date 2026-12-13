import { notFound } from "next/navigation";
import { MotionLayer } from "@/components/motion/MotionLayer";
import { Compare } from "@/components/sections/Compare";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { FloatingWa } from "@/components/sections/FloatingWa";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { OneDoor } from "@/components/sections/OneDoor";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { Services } from "@/components/sections/Services";
import { Styles } from "@/components/sections/Styles";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDictionary, hasLocale } from "@/content/dictionaries";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <a href="#main" className="skip-link">
        {dict.nav.skip}
      </a>
      <Header lang={lang} dict={dict} />
      <main id="main">
        <Hero lang={lang} dict={dict} />
        <OneDoor dict={dict} />
        <Services dict={dict} />
        <Styles dict={dict} />
        <PortfolioPreview lang={lang} dict={dict} />
        <Compare dict={dict} />
        <Process dict={dict} />
        <Proof lang={lang} dict={dict} />
        <Faq dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer lang={lang} dict={dict} />
      <FloatingWa message={dict.wa.general} label={dict.wa.label} text={dict.wa.floating} />
      <MotionLayer />
      <JsonLd lang={lang} dict={dict} />
    </>
  );
}
