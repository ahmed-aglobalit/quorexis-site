"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { PRICING_CONFIG } from "../config/pricing";
import { useLang } from "@/i18n/useLang";

function openAssistant() {
  window.dispatchEvent(new CustomEvent("quorexis:open-assistant", { detail: { mode: "ai" } }));
}

const PLANS = {
  starter: { name: PRICING_CONFIG.starter.name, price: PRICING_CONFIG.starter.monthlyPrice, meetingsRange: [3, 8] },
  growth: { name: PRICING_CONFIG.growth.name, price: PRICING_CONFIG.growth.monthlyPrice, meetingsRange: [8, 20] },
  scale: { name: PRICING_CONFIG.scale.name, price: PRICING_CONFIG.scale.monthlyPrice, meetingsRange: [20, 40] },
};

const MEETING_BONUS = PRICING_CONFIG.starter.meetingFee;

interface BudgetCalculatorProps {
  embedded?: boolean;
}

export function BudgetCalculator({ embedded = false }: BudgetCalculatorProps) {
  const { tr, eur } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [targetMeetings, setTargetMeetings] = useState(10);
  const [avgDealSize, setAvgDealSize] = useState(10000);
  const [conversionRate, setConversionRate] = useState(20);

  const result = useMemo(() => {
    let plan: keyof typeof PLANS = "starter";
    if (targetMeetings > 15) plan = "scale";
    else if (targetMeetings > 6) plan = "growth";

    const planData = PLANS[plan];
    const monthlyBase = planData.price;
    const meetingsBonus = targetMeetings * MEETING_BONUS;
    const totalMonthly = monthlyBase + meetingsBonus;

    const expectedDeals = (targetMeetings * conversionRate) / 100;
    // Facteur de réalisme: cycle de vente, deals qui ne closent pas, coûts cachés, etc.
    const realismFactor = 0.4; // 40% du CA théorique
    const expectedRevenue = expectedDeals * avgDealSize * realismFactor;
    const roi = expectedRevenue > 0 ? Math.round(((expectedRevenue - totalMonthly) / totalMonthly) * 100) : 0;

    // Recommendations
    const recommendations: string[] = [];
    if (conversionRate < 15) {
      recommendations.push(tr("Taux de conversion faible : travaillez la qualification des leads en amont.", "Low conversion rate: work on lead qualification upstream."));
    }
    if (avgDealSize < 10000 && targetMeetings < 20) {
      recommendations.push(tr("Panier moyen modeste : augmentez le volume de RDV pour atteindre vos objectifs.", "Modest average deal size: increase the number of meetings to reach your goals."));
    }
    if (roi < 100) {
      recommendations.push(tr("ROI sous 100% : envisagez d'augmenter le panier moyen ou le taux de conversion.", "ROI below 100%: consider increasing the average deal size or the conversion rate."));
    }
    if (roi > 500) {
      recommendations.push(tr("Potentiel élevé ! Ces chiffres supposent une exécution optimale.", "High potential! These figures assume optimal execution."));
    } else if (roi > 300) {
      recommendations.push(tr("Bon potentiel ROI — résultats conditionnés à la qualité d'exécution.", "Good ROI potential — results depend on the quality of execution."));
    }
    if (targetMeetings > 30 && plan !== "scale") {
      recommendations.push(tr("Volume élevé : le plan Scale vous offrira un meilleur accompagnement.", "High volume: the Scale plan will give you better support."));
    }

    return {
      plan: planData.name,
      planKey: plan,
      monthlyBase,
      meetingsBonus,
      totalMonthly,
      expectedDeals: Math.round(expectedDeals),
      expectedRevenue,
      roi: Math.round(roi),
      costPerMeeting: Math.round(totalMonthly / targetMeetings),
      recommendations,
    };
  }, [targetMeetings, avgDealSize, conversionRate, tr]);

  const content = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Inputs + Mini ROI */}
      <motion.div
        className="bg-background border border-border rounded-2xl p-8"
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">{tr("Vos objectifs", "Your goals")}</h3>
          {/* Mini ROI indicator */}
          <div className={`px-4 py-1.5 rounded-full text-sm font-semibold ${result.roi > 0 ? "bg-green-500/10 text-green-600" : "bg-orange-500/10 text-orange-600"}`}>
            ROI: {result.roi > 0 ? "+" : ""}{result.roi}%
          </div>
        </div>

        {/* Target meetings */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="targetMeetings" className="text-sm font-medium">{tr("Rendez-vous par mois", "Meetings per month")}</label>
            <span className="text-2xl font-semibold text-accent">{targetMeetings}</span>
          </div>
          <input
            id="targetMeetings"
            type="range"
            min={3}
            max={50}
            value={targetMeetings}
            onChange={(e) => setTargetMeetings(parseInt(e.target.value, 10))}
            onInput={(e) => setTargetMeetings(parseInt((e.target as HTMLInputElement).value, 10))}
            className="w-full h-2 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>3</span>
            <span>50</span>
          </div>
        </div>

        {/* Average deal size */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="avgDealSize" className="text-sm font-medium">{tr("Panier moyen", "Average deal size")}</label>
            <span className="text-2xl font-semibold">{eur(avgDealSize)}</span>
          </div>
          <input
            id="avgDealSize"
            type="range"
            min={5000}
            max={100000}
            step={1000}
            value={avgDealSize}
            onChange={(e) => setAvgDealSize(parseInt(e.target.value, 10))}
            onInput={(e) => setAvgDealSize(parseInt((e.target as HTMLInputElement).value, 10))}
            className="w-full h-2 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>{tr("5K €", "€5K")}</span>
            <span>{tr("100K €", "€100K")}</span>
          </div>
        </div>

        {/* Conversion rate */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="conversionRate" className="text-sm font-medium">{tr("Taux de conversion RDV → Deal", "Meeting → Deal conversion rate")}</label>
            <span className="text-2xl font-semibold">{conversionRate}%</span>
          </div>
          <input
            id="conversionRate"
            type="range"
            min={5}
            max={50}
            step={5}
            value={conversionRate}
            onChange={(e) => setConversionRate(parseInt(e.target.value, 10))}
            onInput={(e) => setConversionRate(parseInt((e.target as HTMLInputElement).value, 10))}
            className="w-full h-2 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>5%</span>
            <span>50%</span>
          </div>
        </div>

        {/* Mini summary */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-foreground/[0.02] rounded-xl border border-border">
          <div className="text-center">
            <p className="text-xs text-muted">{tr("Deals/mois", "Deals/month")}</p>
            <p className="text-base font-semibold">{result.expectedDeals}</p>
          </div>
          <div className="text-center border-x border-border">
            <p className="text-xs text-muted">{tr("CA potentiel", "Potential revenue")}</p>
            <p className="text-base font-semibold">{eur(`${(result.expectedRevenue / 1000).toFixed(0)}K`)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted">{tr("Coût/RDV", "Cost/meeting")}</p>
            <p className="text-base font-semibold">{eur(result.costPerMeeting)}</p>
          </div>
        </div>

        <p className="text-xs text-muted mt-3">
          {tr("* Estimation indicative. Les résultats dépendent de votre marché et exécution.", "* Indicative estimate. Results depend on your market and execution.")}
        </p>
      </motion.div>

      {/* Results */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Plan + Investment + ROI combined */}
        <div className="bg-background border border-border rounded-2xl overflow-hidden">
          {/* Plan header */}
          <div className="bg-accent text-white px-6 py-4">
            <p className="text-sm font-medium text-white/70">{tr("Plan recommandé", "Recommended plan")}</p>
            <p className="text-2xl font-semibold">{result.plan}</p>
          </div>

          {/* Cost breakdown */}
          <div className="px-6 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted">{tr(`Abonnement ${result.plan}`, `${result.plan} subscription`)}</span>
              <span className="font-mono text-base">{eur(result.monthlyBase)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted">{tr(`Bonus RDV (${targetMeetings} × ${MEETING_BONUS}€)`, `Meeting bonus (${targetMeetings} × €${MEETING_BONUS})`)}</span>
              <span className="font-mono text-base">{eur(result.meetingsBonus)}</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center">
              <span className="font-semibold">{tr("Total mensuel", "Monthly total")}</span>
              <span className="text-2xl font-semibold text-accent">{eur(result.totalMonthly)}</span>
            </div>
          </div>

          {/* ROI section */}
          <div className="border-t border-border px-6 py-4 bg-foreground/[0.01]">
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="p-3 rounded-xl bg-background border border-border text-center">
                <p className="text-xs text-muted">{tr("Deals/mois", "Deals/month")}</p>
                <p className="text-xl font-semibold">{result.expectedDeals}</p>
              </div>
              <div className="p-3 rounded-xl bg-background border border-border text-center">
                <p className="text-xs text-muted">{tr("CA potentiel", "Potential revenue")}</p>
                <p className="text-xl font-semibold">{eur(`${(result.expectedRevenue / 1000).toFixed(0)}K`)}</p>
              </div>
            </div>

            <div className={`p-4 rounded-xl text-center ${result.roi > 0 ? "bg-green-500/10 border border-green-500/20" : "bg-orange-500/10 border border-orange-500/20"}`}>
              <p className="text-xs text-muted">{tr("ROI estimé (conservateur)", "Estimated ROI (conservative)")}</p>
              <p className={`text-3xl font-bold ${result.roi > 0 ? "text-green-600" : "text-orange-600"}`}>
                {result.roi > 0 ? "+" : ""}{result.roi}%
              </p>
              <p className="text-xs text-muted mt-1">{tr("Basé sur 40% du CA théorique", "Based on 40% of theoretical revenue")}</p>
            </div>

            {/* Recommendations inside card */}
            {result.recommendations.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted mb-1">💡 {result.recommendations[0]}</p>
              </div>
            )}

            {/* CTA inside card */}
            <motion.button
              type="button"
              onClick={openAssistant}
              className="w-full mt-4 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-foreground/90 transition-colors"
              whileTap={{ scale: 0.98 }}
            >
              {tr("Discuter de mon projet →", "Discuss my project →")}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );

  if (embedded) {
    return <div ref={ref}>{content}</div>;
  }

  return (
    <section id="calculator" className="py-16 md:py-24 bg-foreground/[0.02]" ref={ref}>
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 lg:px-20">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
            {tr("Outil gratuit", "Free tool")}
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
            {tr("Estimez votre budget outbound", "Estimate your outbound budget")}
          </h2>
          <p className="mt-3 text-muted max-w-xl mx-auto">
            {tr("Calculez le coût et le ROI potentiel de votre campagne en 30 secondes.", "Calculate the cost and potential ROI of your campaign in 30 seconds.")}
          </p>
        </motion.div>
        {content}
      </div>
    </section>
  );
}

export default BudgetCalculator;
