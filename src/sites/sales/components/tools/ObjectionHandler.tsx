"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang, type Tr } from "@/i18n/useLang";

type Objection = {
  id: string;
  category: string;
  objection: string;
  responses: string[];
  tips: string;
};

const getObjections = (tr: Tr): Objection[] => [
  {
    id: "no-time",
    category: "Timing",
    objection: tr("Je n'ai pas le temps", "I don't have time"),
    responses: [
      tr("Je comprends, c'est justement parce que vous êtes occupé que je vous contacte. En 15 minutes, je peux vous montrer comment nous faisons gagner 10h/semaine à nos clients. Quel jour vous conviendrait ?", "I understand, and it's precisely because you're busy that I'm contacting you. In 15 minutes, I can show you how we save our clients 10 hours a week. Which day would suit you?"),
      tr("Pas de souci. Est-ce que je peux vous envoyer un résumé de 2 minutes par email ? Vous pourrez le lire quand vous aurez un moment.", "No problem. Can I send you a 2-minute summary by email? You can read it when you have a moment."),
      tr("Quand serait le meilleur moment pour vous ? Je peux m'adapter à votre agenda.", "When would be the best time for you? I can fit around your calendar."),
    ],
    tips: tr("Ne jamais insister. Proposer une alternative moins engageante.", "Never push. Offer an alternative that requires less commitment."),
  },
  {
    id: "no-budget",
    category: "Budget",
    objection: tr("On n'a pas le budget", "We don't have the budget"),
    responses: [
      tr("Je comprends. Justement, nos clients récupèrent en moyenne 3x leur investissement en 6 mois. Quel serait le coût de ne rien changer ?", "I understand. In fact, our clients recover on average 3x their investment in 6 months. What would it cost you to change nothing?"),
      tr("C'est normal de surveiller les dépenses. Si je pouvais vous montrer un ROI de 300%, est-ce que ça mériterait 15 minutes de discussion ?", "It's normal to keep an eye on spending. If I could show you a 300% ROI, would that be worth a 15-minute conversation?"),
      tr("Quand démarrez-vous votre prochain cycle budgétaire ? Je peux vous recontacter à ce moment.", "When does your next budget cycle start? I can get back to you then."),
    ],
    tips: tr("Reframer le coût en investissement. Quantifier le coût de l'inaction.", "Reframe the cost as an investment. Quantify the cost of inaction."),
  },
  {
    id: "not-interested",
    category: tr("Intérêt", "Interest"),
    objection: tr("Ça ne m'intéresse pas", "I'm not interested"),
    responses: [
      tr("Je comprends. Juste par curiosité, comment gérez-vous actuellement [problème spécifique] ?", "I understand. Just out of curiosity, how do you currently handle [specific problem]?"),
      tr("Pas de problème. Est-ce parce que vous avez déjà une solution en place, ou parce que ce n'est pas une priorité actuellement ?", "No problem. Is that because you already have a solution in place, or because it isn't a priority right now?"),
      tr("D'accord. Si la situation changeait, qu'est-ce qui devrait se passer pour que ça devienne pertinent ?", "Fair enough. If the situation changed, what would need to happen for this to become relevant?"),
    ],
    tips: tr("Chercher à comprendre le vrai blocage derrière le 'non'.", "Try to understand the real blocker behind the 'no'."),
  },
  {
    id: "already-have",
    category: tr("Concurrence", "Competition"),
    objection: tr("On a déjà un fournisseur", "We already have a supplier"),
    responses: [
      tr("Super, c'est que le sujet est important pour vous. Comment évaluez-vous leur performance ? Nos clients comparent souvent avant de décider.", "Great, that means the topic matters to you. How do you rate their performance? Our clients often compare before deciding."),
      tr("Parfait. On ne cherche pas à remplacer, mais à compléter. Seriez-vous ouvert à voir ce qu'on fait différemment ?", "Perfect. We're not looking to replace, but to complement. Would you be open to seeing what we do differently?"),
      tr("Je comprends. Sur une échelle de 1 à 10, quelle est votre satisfaction ? Si c'est moins de 8, ça vaut peut-être le coup d'en parler.", "I understand. On a scale of 1 to 10, how satisfied are you? If it's below 8, it may be worth a chat."),
    ],
    tips: tr("Ne pas critiquer le concurrent. Chercher les points faibles subtilement.", "Don't criticize the competitor. Look for weak points subtly."),
  },
  {
    id: "send-email",
    category: tr("Évitement", "Avoidance"),
    objection: tr("Envoyez-moi un email", "Send me an email"),
    responses: [
      tr("Bien sûr. Pour être sûr de vous envoyer quelque chose de pertinent, pouvez-vous me dire quel est votre principal défi actuellement en [domaine] ?", "Of course. To make sure I send you something relevant, can you tell me what your main challenge is right now in [area]?"),
      tr("Je peux faire ça. Mais pour éviter que ça finisse dans les spams, que diriez-vous de 5 minutes maintenant pour que je comprenne votre contexte ?", "I can do that. But so that it doesn't end up in spam, how about 5 minutes now so I can understand your context?"),
      tr("D'accord. Je vous envoie ça. Quel serait le meilleur moment pour un suivi rapide de 10 minutes ?", "All right, I'll send it over. When would be the best time for a quick 10-minute follow-up?"),
    ],
    tips: tr("Toujours qualifier avant d'envoyer. Obtenir un engagement de suivi.", "Always qualify before sending. Get a commitment to follow up."),
  },
  {
    id: "call-back",
    category: "Timing",
    objection: tr("Rappelez-moi plus tard", "Call me back later"),
    responses: [
      tr("Avec plaisir. Quand exactement ? Mardi 10h ou jeudi 14h, qu'est-ce qui fonctionne le mieux ?", "With pleasure. When exactly? Tuesday at 10am or Thursday at 2pm, which works best?"),
      tr("OK. Juste pour ne pas vous faire perdre de temps au prochain appel : est-ce que [problème] est effectivement un sujet pour vous ?", "OK. Just so I don't waste your time on the next call: is [problem] actually an issue for you?"),
      tr("Bien sûr. Pour être efficace lors du prochain échange, pouvez-vous me dire en 30 secondes votre situation actuelle sur [sujet] ?", "Of course. To make our next conversation efficient, can you tell me in 30 seconds where you currently stand on [topic]?"),
    ],
    tips: tr("Toujours fixer une date précise. Qualifier maintenant.", "Always set a specific date. Qualify now."),
  },
  {
    id: "too-expensive",
    category: "Budget",
    objection: tr("C'est trop cher", "It's too expensive"),
    responses: [
      tr("Par rapport à quoi exactement ? Je veux être sûr de comparer des pommes avec des pommes.", "Compared with what exactly? I want to be sure we're comparing like with like."),
      tr("Je comprends. Si on pouvait prouver un ROI de X en Y mois, est-ce que ça changerait la perspective ?", "I understand. If we could prove an ROI of X in Y months, would that change your view?"),
      tr("Qu'est-ce qui serait un prix acceptable pour vous ? Peut-être qu'on peut trouver une formule adaptée.", "What would be an acceptable price for you? Perhaps we can find a plan that fits."),
    ],
    tips: tr("Comprendre l'ancrage de prix. Recentrer sur la valeur.", "Understand the price anchor. Bring the focus back to value."),
  },
  {
    id: "need-approval",
    category: tr("Décision", "Decision"),
    objection: tr("Je dois en parler à mon responsable", "I need to talk to my manager"),
    responses: [
      tr("Bien sûr. Que devrait contenir le dossier pour qu'il soit convaincu ?", "Of course. What should the proposal include to convince them?"),
      tr("Je comprends. Est-ce que ça vous aiderait si je préparais une présentation pour votre responsable ?", "I understand. Would it help if I prepared a presentation for your manager?"),
      tr("OK. Serait-il possible de l'inclure dans notre prochain échange pour qu'il puisse poser ses questions directement ?", "OK. Could we include them in our next conversation so they can ask their questions directly?"),
    ],
    tips: tr("Faciliter le travail de conviction. Proposer d'être présent.", "Make it easy for them to convince others. Offer to be there."),
  },
];

export function ObjectionHandler() {
  const { tr } = useLang();
  const OBJECTIONS = getObjections(tr);
  const CATEGORIES = [...new Set(OBJECTIONS.map((o) => o.category))];
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredObjections = selectedCategory
    ? OBJECTIONS.filter((o) => o.category === selectedCategory)
    : OBJECTIONS;

  const copyResponse = (response: string, id: string) => {
    navigator.clipboard.writeText(response);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-background border border-border rounded-2xl p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-2">Objection Handler</h3>
      <p className="text-sm text-muted mb-6">
        {tr("Réponses aux objections courantes en prospection B2B.", "Answers to common objections in B2B prospecting.")}
      </p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
            !selectedCategory ? "bg-accent text-white" : "bg-foreground/5 hover:bg-foreground/10"
          }`}
        >
          {tr("Toutes", "All")}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              selectedCategory === cat ? "bg-accent text-white" : "bg-foreground/5 hover:bg-foreground/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Objections list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredObjections.map((obj) => (
            <motion.div
              key={obj.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(expandedId === obj.id ? null : obj.id)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-foreground/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 text-xs bg-foreground/10 rounded">{obj.category}</span>
                  <span className="font-medium">&ldquo;{obj.objection}&rdquo;</span>
                </div>
                <svg
                  className={`w-5 h-5 text-muted transition-transform ${expandedId === obj.id ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {expandedId === obj.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border"
                  >
                    <div className="p-4 space-y-3">
                      {obj.responses.map((response, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg bg-foreground/[0.02] border border-border relative group"
                        >
                          <p className="text-sm pr-16">{response}</p>
                          <button
                            type="button"
                            onClick={() => copyResponse(response, `${obj.id}-${i}`)}
                            className="absolute top-2 right-2 px-2 py-1 text-xs bg-accent text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {copiedId === `${obj.id}-${i}` ? tr("Copié !", "Copied!") : tr("Copier", "Copy")}
                          </button>
                        </div>
                      ))}
                      <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
                        <p className="text-xs">
                          <span className="font-semibold">{tr("Conseil :", "Tip:")}</span> {obj.tips}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
