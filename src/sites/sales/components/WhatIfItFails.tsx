"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLang, type Tr } from "@/i18n/useLang";

const getAnalysisPoints = (tr: Tr) => [
  tr("ICP — Le ciblage est-il pertinent ?", "ICP — Is the targeting relevant?"),
  tr("Data — Les contacts sont-ils les bons ?", "Data — Are these the right contacts?"),
  tr("Messaging — L'angle résonne-t-il ?", "Messaging — Does the angle resonate?"),
  tr("Channel — Le canal est-il adapté ?", "Channel — Is the channel right?"),
  tr("Timing — Le moment est-il opportun ?", "Timing — Is it the right moment?"),
  tr("Objections — Que disent les prospects ?", "Objections — What are prospects saying?"),
  tr("Offer — L'offre est-elle claire et attractive ?", "Offer — Is the offer clear and attractive?"),
];

export default function WhatIfItFails() {
  const { tr } = useLang();
  const ANALYSIS_POINTS = getAnalysisPoints(tr);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-foreground/[0.02]" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              {tr("Transparence", "Transparency")}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              {tr("Et si le marché ne répond pas ?", "What if the market doesn't respond?")}
            </h2>
            <p className="text-lg text-muted mb-6">
              {tr("Nous n'essayons pas de compenser une mauvaise campagne en augmentant simplement le volume.", "We don't try to make up for a poor campaign by simply increasing volume.")}
            </p>
            <p className="text-muted mb-8">
              {tr("Si les résultats ne sont pas au rendez-vous, nous analysons chaque étape du funnel pour comprendre où se situe le blocage et comment l'adresser.", "If the results aren't there, we analyze every step of the funnel to understand where the blockage is and how to address it.")}
            </p>

            <div className="p-6 rounded-xl bg-foreground text-background">
              <p className="font-semibold mb-2">{tr("Notre engagement", "Our commitment")}</p>
              <p className="text-sm text-background/70">
                {tr("Si le problème vient du marché ou de l'offre, nous vous le dirons. Nous préférons une conversation honnête à une campagne qui tourne dans le vide.", "If the problem comes from the market or the offer, we will tell you. We prefer an honest conversation to a campaign that goes nowhere.")}
              </p>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm font-semibold text-muted mb-6">{tr("Ce que nous analysons", "What we analyze")}</p>
            <div className="space-y-3">
              {ANALYSIS_POINTS.map((point, i) => (
                <motion.div
                  key={point}
                  className="flex items-center gap-3 p-4 rounded-lg border border-border bg-background"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + 0.08 * i }}
                >
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 text-xs font-semibold text-accent">
                    {i + 1}
                  </div>
                  <span className="text-sm">{point}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted">
              {tr("Chaque point faible identifié devient une piste d'optimisation : nouveau segment, nouvel angle, nouvelle cadence, traitement d'objection, adaptation des canaux.", "Every weak point we identify becomes something to optimize: new segment, new angle, new cadence, objection handling, channel adjustments.")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
