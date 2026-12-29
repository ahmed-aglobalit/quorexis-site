"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLang, type Tr } from "@/i18n/useLang";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

type Step = "intro" | "sector" | "offer" | "market" | "companySize" | "personas" | "dealSize" | "team" | "diagnostic" | "calendly";

interface Answers {
  sector: string;
  offer: string;
  market: string;
  companySize: string;
  personas: string;
  dealSize: string;
  team: string;
}

const getSectors = (tr: Tr) => [
  { value: "it-esn", label: tr("IT / ESN / Consulting", "IT / Consulting") },
  { value: "saas", label: tr("SaaS B2B", "B2B SaaS") },
  { value: "cybersecurity", label: tr("Cybersécurité", "Cybersecurity") },
  { value: "recruitment", label: tr("Recrutement / Staffing", "Recruitment / Staffing") },
  { value: "professional-services", label: tr("Services Professionnels", "Professional Services") },
  { value: "other", label: tr("Autre", "Other") },
];

const getCompanySizes = (tr: Tr) => [
  { value: "1-50", label: tr("1-50 employés", "1-50 employees") },
  { value: "51-200", label: tr("51-200 employés", "51-200 employees") },
  { value: "201-1000", label: tr("201-1000 employés", "201-1000 employees") },
  { value: "1000+", label: tr("1000+ employés", "1000+ employees") },
];

const getDealSizes = (tr: Tr) => [
  { value: "5k-15k", label: tr("5K - 15K €", "€5K - €15K") },
  { value: "15k-50k", label: tr("15K - 50K €", "€15K - €50K") },
  { value: "50k-150k", label: tr("50K - 150K €", "€50K - €150K") },
  { value: "150k+", label: tr("150K+ €", "€150K+") },
];

const getTeamSizes = (tr: Tr) => [
  { value: "no-sdr", label: tr("Pas de SDR / Prospection", "No SDR / Prospecting") },
  { value: "1-2", label: tr("1-2 commerciaux", "1-2 sales reps") },
  { value: "3-5", label: tr("3-5 commerciaux", "3-5 sales reps") },
  { value: "5+", label: tr("5+ commerciaux", "5+ sales reps") },
];

function generateDiagnostic(answers: Answers, tr: Tr) {
  const SECTORS = getSectors(tr);
  const COMPANY_SIZES = getCompanySizes(tr);
  const sectorLabel = SECTORS.find(s => s.value === answers.sector)?.label || answers.sector;

  const channels = [];
  if (answers.personas.toLowerCase().includes("cto") || answers.personas.toLowerCase().includes("tech")) {
    channels.push(tr("LinkedIn (profils tech très actifs)", "LinkedIn (tech profiles are very active)"));
  }
  channels.push(tr("Cold Email (séquences personnalisées)", "Cold Email (personalized sequences)"));
  if (answers.dealSize === "50k-150k" || answers.dealSize === "150k+") {
    channels.push(tr("Cold Calling (deals complexes)", "Cold Calling (complex deals)"));
  }

  const personas = answers.personas.split(",").map(p => p.trim()).filter(Boolean);

  return {
    icp: `${sectorLabel} · ${COMPANY_SIZES.find(s => s.value === answers.companySize)?.label} · ${answers.market}`,
    channels,
    personas: personas.length > 0 ? personas : [tr("Décideurs identifiés selon votre secteur", "Decision makers identified for your industry")],
    strategy: answers.team === "no-sdr"
      ? tr("Externalisation complète recommandée — nous gérons tout le cycle outbound", "Full outsourcing recommended — we manage the whole outbound cycle")
      : tr("Renforcement de votre équipe existante avec notre infrastructure", "Strengthening your existing team with our infrastructure"),
    fit: true,
  };
}

export default function SalesAssistant() {
  const { tr } = useLang();
  const SECTORS = getSectors(tr);
  const COMPANY_SIZES = getCompanySizes(tr);
  const DEAL_SIZES = getDealSizes(tr);
  const TEAM_SIZES = getTeamSizes(tr);
  const t = useTranslations("assistant");
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<Answers>({
    sector: "",
    offer: "",
    market: "",
    companySize: "",
    personas: "",
    dealSize: "",
    team: "",
  });
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleExternalOpen(e: Event) {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.mode === "ai") {
        setIsOpen(true);
        setStep("intro");
      }
    }
    window.addEventListener("quorexis:open-assistant", handleExternalOpen);
    return () => window.removeEventListener("quorexis:open-assistant", handleExternalOpen);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) handleClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [step]);

  // Load Calendly widget script
  useEffect(() => {
    if (document.querySelector('script[src*="calendly.com"]')) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    if (!document.querySelector('link[href*="calendly.com"]')) {
      const link = document.createElement("link");
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
  }, []);

  function openCalendly(url: string) {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url });
    } else {
      window.open(url, "_blank");
    }
  }

  function handleClose() {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 150);
  }

  function handleOpen() {
    setIsOpen(true);
    setStep("intro");
    setAnswers({ sector: "", offer: "", market: "", companySize: "", personas: "", dealSize: "", team: "" });
  }

  function nextStep(currentStep: Step, value?: string) {
    if (value !== undefined) {
      const stepKey = currentStep as keyof Answers;
      if (stepKey in answers) {
        setAnswers(prev => ({ ...prev, [stepKey]: value }));
      }
    }

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const steps: Step[] = ["intro", "sector", "offer", "market", "companySize", "personas", "dealSize", "team", "diagnostic", "calendly"];
      const currentIndex = steps.indexOf(currentStep);
      if (currentIndex < steps.length - 1) {
        setStep(steps[currentIndex + 1]);
      }
    }, 600);
  }

  const diagnostic = step === "diagnostic" || step === "calendly" ? generateDiagnostic(answers, tr) : null;

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <motion.button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 py-3 px-5 rounded-xl bg-foreground text-background shadow-lg hover:bg-foreground/90 hover:shadow-xl active:scale-[0.98] transition-all duration-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          aria-label={t("buttonTitle")}
        >
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-semibold leading-tight">{t("buttonTitle")}</span>
            <span className="text-[11px] text-background/60 leading-tight hidden sm:block">{t("buttonSubtitle")}</span>
          </div>
        </motion.button>
      )}

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed bottom-6 right-6 z-[200] flex max-h-[min(640px,calc(100vh-3rem))] w-[calc(100vw-2rem)] flex-col rounded-2xl border border-border bg-background shadow-2xl sm:w-[420px] ${isClosing ? "chatbot-panel-exit" : ""}`}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold">{t("panelTitle")}</p>
                  <p className="text-xs text-muted">{t("panelSubtitle")}</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-foreground/5 hover:text-foreground transition-colors"
                aria-label={tr("Fermer", "Close")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto min-h-0 p-5 space-y-4">
              {/* Intro */}
              {step === "intro" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm">
                      {tr("Bonjour ! Je suis l'assistant Quorexis. En 2 minutes, je vais analyser votre situation et vous donner un premier diagnostic outbound personnalisé.", "Hello! I'm the Quorexis assistant. In 2 minutes, I'll analyze your situation and give you a first personalized outbound assessment.")}
                    </p>
                  </div>
                  <button
                    onClick={() => nextStep("intro")}
                    className="w-full py-3 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors"
                  >
                    {tr("Commencer le diagnostic →", "Start the assessment →")}
                  </button>
                </motion.div>
              )}

              {/* Sector */}
              {step === "sector" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Dans quel secteur êtes-vous ?", "What industry are you in?")}</p>
                    <p className="text-xs text-muted">{tr("Cela m'aide à adapter mes recommandations.", "This helps me tailor my recommendations.")}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SECTORS.map(sector => (
                      <button
                        key={sector.value}
                        onClick={() => nextStep("sector", sector.value)}
                        className="p-3 text-left text-sm border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                      >
                        {sector.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Offer */}
              {step === "offer" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Que vendez-vous ?", "What do you sell?")}</p>
                    <p className="text-xs text-muted">{tr("Décrivez brièvement votre offre principale.", "Briefly describe your main offer.")}</p>
                  </div>
                  <input
                    type="text"
                    placeholder={tr("Ex: Solution de cybersécurité cloud", "E.g. Cloud cybersecurity solution")}
                    className="w-full px-4 py-3 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value) {
                        nextStep("offer", e.currentTarget.value);
                      }
                    }}
                  />
                  <p className="text-xs text-muted text-center">{tr("Appuyez sur Entrée pour continuer", "Press Enter to continue")}</p>
                </motion.div>
              )}

              {/* Market */}
              {step === "market" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Quel marché ciblez-vous ?", "Which market are you targeting?")}</p>
                    <p className="text-xs text-muted">{tr("Géographie et type d'entreprises.", "Geography and type of companies.")}</p>
                  </div>
                  <input
                    type="text"
                    placeholder={tr("Ex: PME tech en France", "E.g. Tech SMEs in France")}
                    className="w-full px-4 py-3 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value) {
                        nextStep("market", e.currentTarget.value);
                      }
                    }}
                  />
                </motion.div>
              )}

              {/* Company Size */}
              {step === "companySize" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Quelle taille d'entreprise ciblez-vous ?", "What company size are you targeting?")}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {COMPANY_SIZES.map(size => (
                      <button
                        key={size.value}
                        onClick={() => nextStep("companySize", size.value)}
                        className="p-3 text-left text-sm border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Personas */}
              {step === "personas" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Quels décideurs ciblez-vous ?", "Which decision makers are you targeting?")}</p>
                    <p className="text-xs text-muted">{tr("Titres ou fonctions (séparés par des virgules).", "Titles or roles (separated by commas).")}</p>
                  </div>
                  <input
                    type="text"
                    placeholder={tr("Ex: CTO, DSI, Head of Engineering", "E.g. CTO, CIO, Head of Engineering")}
                    className="w-full px-4 py-3 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value) {
                        nextStep("personas", e.currentTarget.value);
                      }
                    }}
                  />
                </motion.div>
              )}

              {/* Deal Size */}
              {step === "dealSize" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Quel est votre panier moyen ?", "What is your average deal size?")}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {DEAL_SIZES.map(size => (
                      <button
                        key={size.value}
                        onClick={() => nextStep("dealSize", size.value)}
                        className="p-3 text-left text-sm border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Team */}
              {step === "team" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-foreground/[0.03] rounded-xl p-4">
                    <p className="text-sm font-medium mb-1">{tr("Quelle est votre équipe commerciale actuelle ?", "What does your sales team look like today?")}</p>
                  </div>
                  <div className="space-y-2">
                    {TEAM_SIZES.map(size => (
                      <button
                        key={size.value}
                        onClick={() => nextStep("team", size.value)}
                        className="w-full p-3 text-left text-sm border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Diagnostic */}
              {step === "diagnostic" && diagnostic && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <p className="text-sm font-semibold text-accent">{tr("Diagnostic terminé", "Assessment complete")}</p>
                    </div>
                    <p className="text-sm text-muted">
                      {tr("Voici mes recommandations basées sur votre profil.", "Here are my recommendations based on your profile.")}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 border border-border rounded-xl">
                      <p className="text-xs text-muted uppercase tracking-wider mb-2">{tr("ICP recommandé", "Recommended ICP")}</p>
                      <p className="text-sm font-medium">{diagnostic.icp}</p>
                    </div>

                    <div className="p-4 border border-border rounded-xl">
                      <p className="text-xs text-muted uppercase tracking-wider mb-2">{tr("Canaux à privilégier", "Channels to prioritize")}</p>
                      <div className="space-y-1">
                        {diagnostic.channels.map((channel, i) => (
                          <p key={i} className="text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            {channel}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 border border-border rounded-xl">
                      <p className="text-xs text-muted uppercase tracking-wider mb-2">{tr("Personas cibles", "Target personas")}</p>
                      <div className="flex flex-wrap gap-2">
                        {diagnostic.personas.map((persona, i) => (
                          <span key={i} className="px-2 py-1 text-xs bg-foreground/5 rounded-full">{persona}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 border border-border rounded-xl">
                      <p className="text-xs text-muted uppercase tracking-wider mb-2">{tr("Stratégie recommandée", "Recommended strategy")}</p>
                      <p className="text-sm">{diagnostic.strategy}</p>
                    </div>
                  </div>

                  <div className="bg-foreground text-background rounded-xl p-4">
                    <p className="text-sm mb-3">
                      {tr("Votre cas semble parfaitement adapté à une campagne Quorexis. Souhaitez-vous réserver 30 minutes avec notre équipe pour approfondir ?", "Your case looks like a perfect fit for a Quorexis campaign. Would you like to book 30 minutes with our team to go further?")}
                    </p>
                    <button
                      onClick={() => setStep("calendly")}
                      className="w-full py-3 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors"
                    >
                      {tr("Réserver un appel stratégique →", "Book a strategy call →")}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Calendly / Contact fallback */}
              {step === "calendly" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-4">
                    <p className="text-sm font-medium">{tr("Réservez votre appel stratégique", "Book your strategy call")}</p>
                    <p className="text-xs text-muted mt-1">{tr("30 minutes pour discuter de votre stratégie outbound.", "30 minutes to discuss your outbound strategy.")}</p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => openCalendly("https://calendly.com/d/dv2t-t6d-7jw/outbound-strategy-call-30-min")}
                      className="w-full p-3 border border-border rounded-lg text-left hover:border-accent hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Quick Call</p>
                          <p className="text-xs text-muted">{tr("Premiers échanges", "First conversation")}</p>
                        </div>
                        <span className="text-xs font-medium text-muted bg-foreground/5 px-2 py-0.5 rounded">30 min</span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => openCalendly("https://calendly.com/d/d3x7-csx-9w2/sales-factory-scoping-session-45-min")}
                      className="w-full p-3 border border-border rounded-lg text-left hover:border-accent hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Scoping Session</p>
                          <p className="text-xs text-muted">{tr("Cadrage de votre projet", "Scoping your project")}</p>
                        </div>
                        <span className="text-xs font-medium text-muted bg-foreground/5 px-2 py-0.5 rounded">45 min</span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => openCalendly("https://calendly.com/d/dv5y-6s9-cfb/sales-factory-deep-dive-60-min")}
                      className="w-full p-3 border border-border rounded-lg text-left hover:border-accent hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Deep Dive</p>
                          <p className="text-xs text-muted">{tr("Analyse approfondie", "In-depth analysis")}</p>
                        </div>
                        <span className="text-xs font-medium text-muted bg-foreground/5 px-2 py-0.5 rounded">60 min</span>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 px-4 py-2"
                >
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-accent/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-accent/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-accent/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-xs text-muted">{tr("Quorexis AI réfléchit...", "Quorexis AI is thinking...")}</span>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Progress */}
            {step !== "intro" && step !== "diagnostic" && step !== "calendly" && (
              <div className="px-5 py-3 border-t border-border">
                <div className="flex items-center gap-2">
                  {["sector", "offer", "market", "companySize", "personas", "dealSize", "team"].map((s, i) => (
                    <div
                      key={s}
                      className={`flex-1 h-1 rounded-full transition-colors ${
                        ["sector", "offer", "market", "companySize", "personas", "dealSize", "team"].indexOf(step) >= i
                          ? "bg-accent"
                          : "bg-foreground/10"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted text-center mt-2">
                  Question {["sector", "offer", "market", "companySize", "personas", "dealSize", "team"].indexOf(step) + 1} {tr("sur 7", "of 7")}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
