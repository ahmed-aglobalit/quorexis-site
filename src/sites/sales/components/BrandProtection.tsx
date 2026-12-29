"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLang, type Tr } from "@/i18n/useLang";

const getControlSteps = (tr: Tr) => [
  { step: tr("ICP validé", "ICP validated"), desc: tr("Vous définissez qui prospecter", "You define who to prospect") },
  { step: tr("Messaging approuvé", "Messaging approved"), desc: tr("Vous validez les angles et le ton", "You approve the angles and the tone") },
  { step: tr("Scripts cadrés", "Scripts framed"), desc: tr("Les appels suivent votre positionnement", "Calls follow your positioning") },
  { step: tr("SDR formé", "SDR trained"), desc: tr("Il connaît votre offre et vos valeurs", "They know your offer and your values") },
  { step: "Quality control", desc: tr("Supervision des conversations", "Supervision of conversations") },
  { step: "Feedback loop", desc: tr("Ajustements continus avec vous", "Continuous adjustments with you") },
];

export default function BrandProtection() {
  const { tr } = useLang();
  const CONTROL_STEPS = getControlSteps(tr);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-foreground text-background" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              {tr("Votre réputation", "Your reputation")}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              {tr("Votre marque reste sous contrôle.", "Your brand stays under control.")}
            </h2>
            <p className="text-lg text-background/70 mb-8">
              {tr("Nous prospectons sous votre marque comme une extension de votre équipe commerciale. Les ICP, messages et approches sont cadrés avant le lancement puis optimisés avec vous.", "We prospect under your brand as an extension of your sales team. ICPs, messages and approaches are defined before launch, then optimized with you.")}
            </p>
            <p className="text-background/60">
              {tr("Vous gardez la main sur ce qui est dit, à qui, et comment. Nous exécutons avec rigueur.", "You stay in charge of what is said, to whom, and how. We execute with rigor.")}
            </p>
          </motion.div>

          {/* Right — Flow */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-3">
              {CONTROL_STEPS.map((item, i) => (
                <motion.div
                  key={item.step}
                  className="flex items-center gap-4 p-4 rounded-lg bg-background/5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + 0.1 * i }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-background">{item.step}</p>
                    <p className="text-sm text-background/50">{item.desc}</p>
                  </div>
                  {i < CONTROL_STEPS.length - 1 && (
                    <div className="absolute left-10 ml-4 w-px h-3 bg-background/20" style={{ top: `${(i + 1) * 76 - 6}px` }} />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
