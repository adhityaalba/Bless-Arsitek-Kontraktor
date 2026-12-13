import { notFound } from "next/navigation";
import { MotionLayer } from "@/components/motion/MotionLayer";
import { About } from "@/components/sections/About";
import { Compare } from "@/components/sections/Compare";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { FloatingWa } from "@/components/sections/FloatingWa";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Names } from "@/components/sections/Names";
import { Process } from "@/components/sections/Process";
import { Quotes } from "@/components/sections/Quotes";
import { Services } from "@/components/sections/Services";
import { Styles } from "@/components/sections/Styles";
import { Work } from "@/components/sections/Work";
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
      <main id="main" className="main--under-bar">
        <Hero dict={dict} />
        <About lang={lang} dict={dict} />
        <Services dict={dict} />
        <Styles dict={dict} />
        <Work lang={lang} dict={dict} />
        <Names lang={lang} dict={dict} />
        <Quotes lang={lang} dict={dict} />
        <Compare dict={dict} />
        <Process dict={dict} />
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
