"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLang, type Tr } from "@/i18n/useLang";

const getSdrTasks = (tr: Tr) => [
  { task: tr("Formé à votre offre", "Trained on your offer"), desc: tr("Comprend votre proposition de valeur, vos différenciateurs et vos personas", "Understands your value proposition, your differentiators and your personas") },
  { task: tr("Contacte les prospects", "Contacts prospects"), desc: tr("Emails, LinkedIn, appels — selon la stratégie multicanale définie", "Email, LinkedIn, calls — following the agreed multichannel strategy") },
  { task: tr("Gère les relances", "Manages follow-ups"), desc: tr("Suit les séquences, adapte le timing et personnalise les follow-ups", "Tracks sequences, adapts timing and personalizes follow-ups") },
  { task: tr("Traite les objections", "Handles objections"), desc: tr("Répond aux premières résistances avec les arguments préparés", "Answers initial resistance with prepared arguments") },
  { task: tr("Qualifie les conversations", "Qualifies conversations"), desc: tr("Vérifie le fit ICP, le besoin, le timing et le pouvoir de décision", "Checks ICP fit, need, timing and decision-making power") },
  { task: tr("Documente les échanges", "Documents conversations"), desc: tr("Capture le contexte, les objections et les signaux d'achat", "Captures context, objections and buying signals") },
  { task: tr("Booke les rendez-vous", "Books meetings"), desc: tr("Planifie directement dans votre agenda avec un briefing contextuel", "Schedules directly in your calendar with a contextual briefing") },
];

export default function WhatSdrDoes() {
  const { tr } = useLang();
  const SDR_TASKS = getSdrTasks(tr);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-foreground/[0.02]" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-20">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
            {tr("Votre équipe étendue", "Your extended team")}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            {tr("Que fait réellement votre SDR Quorexis ?", "What does your Quorexis SDR actually do?")}
          </h2>
          <p className="text-lg text-muted mb-12">
            {tr("Votre SDR devient l'extension de votre équipe commerciale. Il ne se contente pas d'envoyer des emails — il crée de vraies conversations et qualifie de vraies opportunités.", "Your SDR becomes an extension of your sales team. They don't just send emails — they create real conversations and qualify real opportunities.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SDR_TASKS.map((item, i) => (
            <motion.div
              key={item.task}
              className="p-5 rounded-xl border border-border bg-background hover:border-accent/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.task}</h3>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 p-6 rounded-xl bg-foreground text-background"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <p className="text-sm text-background/60 mb-2">{tr("À propos de \"SDR dédié\"", "About \"dedicated SDR\"")}</p>
          <p className="text-sm text-background/80">
            {tr("Un SDR dédié à votre campagne intervient directement sur vos actions de prospection, conversations, relances, qualification et prise de rendez-vous. La capacité exacte dépend de la formule choisie. Pour Scale, un Team Lead supervise l'équipe.", "An SDR dedicated to your campaign works directly on your prospecting, conversations, follow-ups, qualification and meeting booking. The exact capacity depends on the plan you choose. For Scale, a Team Lead supervises the team.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
