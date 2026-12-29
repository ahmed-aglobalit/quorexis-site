"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLang, type Tr } from "@/i18n/useLang";

const getContexts = (tr: Tr) => [
  { value: "first-call", label: tr("Premier appel à froid", "First cold call") },
  { value: "follow-up", label: tr("Suivi après email", "Follow-up after email") },
  { value: "referral", label: tr("Recommandation / Intro", "Referral / Intro") },
  { value: "event", label: tr("Post-événement / Webinar", "Post-event / Webinar") },
  { value: "inbound", label: tr("Lead entrant", "Inbound lead") },
];

const getObjectives = (tr: Tr) => [
  { value: "meeting", label: tr("Obtenir un RDV", "Get a meeting") },
  { value: "qualify", label: tr("Qualifier le besoin", "Qualify the need") },
  { value: "demo", label: tr("Proposer une démo", "Offer a demo") },
  { value: "decision-maker", label: tr("Identifier le décideur", "Identify the decision maker") },
];

const getIndustries = (tr: Tr) => [
  { value: "saas", label: "SaaS / Tech" },
  { value: "services", label: tr("Services B2B", "B2B Services") },
  { value: "finance", label: "Finance" },
  { value: "industry", label: tr("Industrie", "Industry") },
  { value: "consulting", label: tr("Conseil", "Consulting") },
];

export function ColdCallScriptGenerator() {
  const { locale, tr } = useLang();
  const CONTEXTS = getContexts(tr);
  const OBJECTIVES = getObjectives(tr);
  const INDUSTRIES = getIndustries(tr);
  const [context, setContext] = useState("");
  const [objective, setObjective] = useState("");
  const [industry, setIndustry] = useState("");
  const [valueProposition, setValueProposition] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generateScript = async () => {
    if (!context || !objective) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "call-script",
          locale,
          data: {
            context: CONTEXTS.find((c) => c.value === context)?.label,
            objective: OBJECTIVES.find((o) => o.value === objective)?.label,
            industry: INDUSTRIES.find((i) => i.value === industry)?.label,
            valueProposition,
          },
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result);
      }
    } catch {
      setError(tr("Erreur lors de la génération. Réessayez.", "Something went wrong during generation. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const copyScript = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-background border border-border rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Cold Call Script Generator</h3>
          <p className="text-sm text-muted">{tr("Scripts d'appel générés par l'IA", "AI-generated call scripts")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm font-medium mb-2 block">{tr("Contexte de l'appel *", "Call context *")}</label>
          <select
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          >
            <option value="">{tr("Sélectionner...", "Select...")}</option>
            {CONTEXTS.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">{tr("Objectif *", "Objective *")}</label>
          <select
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          >
            <option value="">{tr("Sélectionner...", "Select...")}</option>
            {OBJECTIVES.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">{tr("Industrie cible", "Target industry")}</label>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          >
            <option value="">{tr("Général", "General")}</option>
            {INDUSTRIES.map((i) => (
              <option key={i.value} value={i.value}>{i.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">{tr("Votre proposition de valeur", "Your value proposition")}</label>
          <input
            type="text"
            value={valueProposition}
            onChange={(e) => setValueProposition(e.target.value)}
            placeholder={tr("Ex: +50% de leads qualifiés", "E.g. +50% qualified leads")}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={generateScript}
        disabled={loading || !context || !objective}
        className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {tr("Génération en cours...", "Generating...")}
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {tr("Générer le script", "Generate the script")}
          </>
        )}
      </button>

      {error && (
        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
          {error}
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <div className="relative">
            <pre className="p-4 rounded-lg bg-foreground/[0.02] border border-border text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[500px] overflow-y-auto">
              {result}
            </pre>
            <button
              type="button"
              onClick={copyScript}
              className="absolute top-3 right-3 px-3 py-1.5 text-xs font-medium bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
            >
              {copied ? tr("Copié !", "Copied!") : tr("Copier", "Copy")}
            </button>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={generateScript}
              className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-foreground/5 transition-colors"
            >
              {tr("Régénérer", "Regenerate")}
            </button>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-accent/5 border border-accent/20">
            <p className="text-sm font-semibold mb-2">{tr("Variables à personnaliser", "Variables to personalize")}</p>
            <div className="flex flex-wrap gap-2">
              {[tr("{prénom}", "{first name}"), tr("{entreprise}", "{company}")].map((v) => (
                <span key={v} className="px-2 py-1 text-xs bg-accent/10 text-accent rounded">
                  {v}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
