import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/features/atlas";
import { methodSections } from "./_data/sections";

export const metadata: Metadata = {
  title: "Method & provenance"
};

const MethodPage = () => (
  <>
    <SiteHeader />
    <main id="main" className="atlas-page pb-20 pt-14 md:pt-20">
      <header className="max-w-[58em] border-b border-rule-strong pb-10">
        <p className="atlas-eyebrow">Method &amp; provenance</p>
        <h1 className="mt-5 font-ui text-[clamp(38px,5vw,68px)] font-medium leading-[0.98] tracking-[-0.03em] text-ink">
          What this atlas is, and what it is not.
        </h1>
        <p className="mt-6 max-w-[40em] font-ui text-[15.5px] leading-[1.65] text-muted">
          It is a reading instrument for four invented worlds: a place to check a genealogy, follow a road, compare
          chronicles, or see how a place and a person are tied together. It is not a wiki, and it does not pretend to
          settle questions the books leave open.
        </p>
      </header>

      <div className="mt-4">
        {methodSections.map((section) => (
          <section key={section.id} id={section.id} className="grid gap-6 border-b border-rule py-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="atlas-eyebrow">{section.label}</p>
              <h2 className="mt-3 font-ui text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.15] tracking-[-0.015em] text-ink">
                {section.title}
              </h2>
            </div>
            <div className="md:col-span-8">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-4 max-w-[64ch] font-ui text-[15px] leading-[1.75] text-ink last:mb-0">
                  {paragraph}
                </p>
              ))}
              {section.typography ? (
                <dl className="mt-6 border-t border-rule">
                  {section.typography.map(([world, faces]) => (
                    <div key={world} className="border-b border-rule py-3.5">
                      <dt className="font-ui text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink">{world}</dt>
                      <dd className="mt-1.5 max-w-[62ch] font-ui text-[13px] leading-relaxed text-muted">{faces}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 font-ui text-[13px] text-muted">
        Questions, corrections or licensing notes?{" "}
        <Link href="/about#provenance" className="atlas-link text-ink">
          Provenance
        </Link>{" "}
        explains how entries are maintained.
      </p>
    </main>
    <SiteFooter />
  </>
);

export default MethodPage;
