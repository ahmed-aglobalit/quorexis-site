"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLang, type Tr } from "@/i18n/useLang";

const getWeeks = (tr: Tr) => [
  {
    week: tr("Semaine 1", "Week 1"),
    title: tr("Comprendre votre marché", "Understand your market"),
    items: [tr("Offre & proposition de valeur", "Offer & value proposition"), tr("Meilleurs clients actuels", "Current best customers"), "ICP & personas", tr("Objections fréquentes", "Common objections"), tr("Cycle commercial", "Sales cycle")],
    output: "Outbound Strategy",
  },
  {
    week: tr("Semaine 2", "Week 2"),
    title: tr("Construire la machine", "Build the engine"),
    items: [tr("Sourcing des comptes", "Account sourcing"), tr("Enrichissement contacts", "Contact enrichment"), "Scripts & messaging", tr("Séquences multicanales", "Multichannel sequences"), tr("Infrastructure email/LinkedIn", "Email/LinkedIn infrastructure")],
    output: "Campaign Ready",
  },
  {
    week: tr("Semaine 3", "Week 3"),
    title: tr("Lancer", "Launch"),
    items: ["Cold Email", "LinkedIn outreach", "Cold Calling", tr("Suivi des réponses", "Reply tracking"), tr("Premières conversations", "First conversations")],
    output: "Live Campaign",
  },
  {
    week: tr("Semaine 4", "Week 4"),
    title: tr("Apprendre et optimiser", "Learn and optimize"),
    items: [tr("Analyse des conversations", "Conversation analysis"), tr("Traitement des objections", "Objection handling"), tr("Ajustement du ciblage", "Targeting adjustments"), tr("Optimisation messaging", "Messaging optimization"), tr("Premiers rendez-vous", "First meetings")],
    output: "First Learnings",
  },
];

export default function First30Days() {
  const { tr } = useLang();
  const WEEKS = getWeeks(tr);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-20">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
            {tr("Réduction du risque", "Reduced risk")}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            {tr("Vos 30 premiers jours avec Quorexis", "Your first 30 days with Quorexis")}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {tr("Pas besoin de tout construire avant de commencer. En un mois, vous saurez comment votre marché réagit réellement à une approche outbound structurée.", "No need to build everything before you start. Within a month, you'll know how your market really reacts to a structured outbound approach.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WEEKS.map((week, i) => (
            <motion.div
              key={week.week}
              className="relative p-6 rounded-xl border border-border bg-foreground/[0.01]"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
            >
              <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-3">
                {week.week}
              </div>
              <h3 className="text-lg font-semibold mb-4">{week.title}</h3>
              <ul className="space-y-2 mb-6">
                {week.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted">
                    <div className="w-1 h-1 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted mb-1">Output</p>
                <p className="text-sm font-semibold text-accent">{week.output}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <p className="text-lg font-medium">
            {tr("En 30 jours, vous commencez à savoir comment votre marché réagit réellement.", "In 30 days, you start to know how your market really reacts.")}
          </p>
          <p className="text-sm text-muted mt-2">
            {tr("Pas de promesse de résultats garantis — mais une vraie lecture de votre potentiel outbound.", "No promise of guaranteed results — but a real reading of your outbound potential.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
