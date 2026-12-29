"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLang, type Tr } from "@/i18n/useLang";

type ChecklistItem = {
  id: string;
  category: string;
  label: string;
  weight: number;
  tip: string;
};

const getChecklist = (tr: Tr): ChecklistItem[] => [
  { id: "photo", category: tr("Profil", "Profile"), label: tr("Photo professionnelle de qualité", "Good-quality professional photo"), weight: 10, tip: tr("Fond neutre, sourire, tenue pro. Pas de selfie ni de photo de vacances.", "Neutral background, a smile, business attire. No selfies or holiday photos.") },
  { id: "banner", category: tr("Profil", "Profile"), label: tr("Bannière personnalisée", "Custom banner"), weight: 5, tip: tr("Utilisez une bannière avec votre proposition de valeur ou votre branding.", "Use a banner with your value proposition or your branding.") },
  { id: "headline", category: tr("Profil", "Profile"), label: tr("Headline accrocheur (pas juste le titre)", "Catchy headline (not just your job title)"), weight: 15, tip: tr("Format: 'J'aide [cible] à [résultat] grâce à [méthode]'. Pas juste 'Sales Manager chez X'.", "Format: 'I help [target] achieve [result] through [method]'. Not just 'Sales Manager at X'.") },
  { id: "about", category: tr("Profil", "Profile"), label: tr("Section À propos complète", "Complete About section"), weight: 10, tip: tr("Parlez de la valeur que vous apportez, pas juste de votre parcours. Incluez un CTA.", "Talk about the value you bring, not just your career. Include a CTA.") },
  { id: "experience", category: tr("Profil", "Profile"), label: tr("Expériences avec résultats chiffrés", "Experience with measurable results"), weight: 10, tip: tr("Ajoutez des métriques : '+X% de croissance', 'X clients signés', etc.", "Add metrics: '+X% growth', 'X clients signed', etc.") },
  { id: "skills", category: tr("Crédibilité", "Credibility"), label: tr("Compétences validées (50+ recommandations)", "Endorsed skills (50+ endorsements)"), weight: 5, tip: tr("Demandez à vos contacts de valider vos compétences clés.", "Ask your contacts to endorse your key skills.") },
  { id: "recommendations", category: tr("Crédibilité", "Credibility"), label: tr("Recommandations de clients/collègues", "Recommendations from clients/colleagues"), weight: 10, tip: tr("Demandez des recommandations spécifiques sur des projets réussis.", "Ask for specific recommendations on successful projects.") },
  { id: "posts", category: tr("Activité", "Activity"), label: tr("Publications régulières (1-2/semaine)", "Regular posts (1-2/week)"), weight: 10, tip: tr("Partagez du contenu de valeur pour votre audience cible.", "Share valuable content for your target audience.") },
  { id: "engagement", category: tr("Activité", "Activity"), label: tr("Commentaires pertinents sur posts cibles", "Relevant comments on target posts"), weight: 10, tip: tr("Commentez les posts de vos prospects et influenceurs du secteur.", "Comment on posts by your prospects and industry influencers.") },
  { id: "connections", category: tr("Réseau", "Network"), label: tr("500+ connexions pertinentes", "500+ relevant connections"), weight: 5, tip: tr("Privilégiez la qualité : connectez-vous à vos ICP et décideurs.", "Prioritize quality: connect with your ICPs and decision makers.") },
  { id: "custom-url", category: tr("Profil", "Profile"), label: tr("URL personnalisée", "Custom URL"), weight: 5, tip: tr("linkedin.com/in/prenom-nom au lieu de l'URL par défaut avec chiffres.", "linkedin.com/in/firstname-lastname instead of the default URL with numbers.") },
  { id: "contact", category: tr("Profil", "Profile"), label: tr("Coordonnées visibles", "Visible contact details"), weight: 5, tip: tr("Email et/ou calendrier accessible pour faciliter le contact.", "Email and/or calendar available to make contact easy.") },
];

export function LinkedInAnalyzer() {
  const { tr } = useLang();
  const CHECKLIST = getChecklist(tr);
  const CATEGORIES = [...new Set(CHECKLIST.map((c) => c.category))];
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (id: string) => {
    setChecked(checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id]);
  };

  const totalWeight = CHECKLIST.reduce((acc, c) => acc + c.weight, 0);
  const currentScore = CHECKLIST.filter((c) => checked.includes(c.id)).reduce((acc, c) => acc + c.weight, 0);
  const percentage = Math.round((currentScore / totalWeight) * 100);

  const getGrade = (pct: number) => {
    if (pct >= 90) return { label: "Excellent", color: "text-green-500", emoji: "🏆" };
    if (pct >= 70) return { label: tr("Bon", "Good"), color: "text-blue-500", emoji: "👍" };
    if (pct >= 50) return { label: tr("Moyen", "Average"), color: "text-yellow-500", emoji: "⚠️" };
    return { label: tr("À améliorer", "Needs improvement"), color: "text-red-500", emoji: "🔧" };
  };

  const grade = getGrade(percentage);
  const unchecked = CHECKLIST.filter((c) => !checked.includes(c.id)).sort((a, b) => b.weight - a.weight);
  const topPriorities = unchecked.slice(0, 3);

  return (
    <div className="bg-background border border-border rounded-2xl p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-2">LinkedIn Profile Analyzer</h3>
      <p className="text-sm text-muted mb-6">{tr("Évaluez et optimisez votre profil pour la prospection.", "Assess and optimize your profile for prospecting.")}</p>

      {/* Score */}
      <motion.div
        className="p-6 rounded-xl bg-foreground/[0.02] border border-border mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-muted">{tr("Score profil", "Profile score")}</p>
            <p className="text-4xl font-bold">{percentage}%</p>
          </div>
          <div className="text-right">
            <p className="text-4xl">{grade.emoji}</p>
            <p className={`text-sm font-medium ${grade.color}`}>{grade.label}</p>
          </div>
        </div>
        <div className="h-3 bg-foreground/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Top priorities */}
      {topPriorities.length > 0 && (
        <div className="mb-8 p-4 rounded-lg bg-accent/5 border border-accent/20">
          <p className="text-sm font-semibold mb-3">{tr("Top 3 priorités", "Top 3 priorities")}</p>
          <div className="space-y-2">
            {topPriorities.map((item, i) => (
              <div key={item.id} className="flex items-start gap-2 text-sm">
                <span className="font-bold text-accent">{i + 1}.</span>
                <div>
                  <span className="font-medium">{item.label}</span>
                  <span className="text-muted"> — {item.tip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Checklist by category */}
      <div className="space-y-6">
        {CATEGORIES.map((category) => (
          <div key={category}>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
              {category}
            </h4>
            <div className="space-y-2">
              {CHECKLIST.filter((c) => c.category === category).map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    checked.includes(item.id)
                      ? "bg-green-500/5 border-green-500/20"
                      : "bg-foreground/[0.02] border-border hover:border-accent/30"
                  }`}
                  onClick={() => toggle(item.id)}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        checked.includes(item.id)
                          ? "bg-green-500 text-white"
                          : "bg-foreground/10"
                      }`}
                    >
                      {checked.includes(item.id) && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-medium ${checked.includes(item.id) ? "text-green-600" : ""}`}>
                          {item.label}
                        </span>
                        <span className="text-xs text-muted">+{item.weight} pts</span>
                      </div>
                      <p className="text-xs text-muted mt-1">{item.tip}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
