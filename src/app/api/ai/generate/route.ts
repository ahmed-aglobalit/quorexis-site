import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  let isEn = false;

  try {
    const { type, data, locale } = await request.json();
    isEn = locale === "en";

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: isEn ? "OpenAI API key not configured" : "Clé API OpenAI non configurée" },
        { status: 500 }
      );
    }

    let prompt = "";
    let systemPrompt = isEn
      ? "You are an expert in B2B prospecting and sales copywriting. Always answer in English."
      : "Tu es un expert en prospection B2B et en copywriting commercial. Réponds toujours en français.";

    switch (type) {
      case "cold-email":
        prompt = isEn
          ? `Write a personalized B2B cold email with these parameters:
- Target industry: ${data.industry}
- Main pain point: ${data.painPoint}
- Tone: ${data.tone}
- Value proposition: ${data.valueProposition || "generating qualified leads"}

The email must:
- Be short (150 words max)
- Have a catchy subject line
- Open with a personalized hook
- Mention the pain point
- Offer clear value
- End with a simple CTA (asking for a call)
- Use the variables {first name}, {company} where appropriate

Response format:
SUBJECT: [the email subject line]

[The body of the email]`
          : `Génère un cold email B2B personnalisé avec ces paramètres :
- Industrie cible : ${data.industry}
- Pain point principal : ${data.painPoint}
- Ton souhaité : ${data.tone}
- Proposition de valeur : ${data.valueProposition || "génération de leads qualifiés"}

L'email doit :
- Être court (max 150 mots)
- Avoir un objet accrocheur
- Commencer par une accroche personnalisée
- Mentionner le pain point
- Proposer une valeur claire
- Terminer par un CTA simple (demande de call)
- Utiliser les variables {prénom}, {entreprise} où approprié

Format de réponse :
OBJET: [l'objet de l'email]

[Le corps de l'email]`;
        break;

      case "subject-line":
        systemPrompt = isEn
          ? "You are an expert in B2B email marketing. Analyze email subject lines and give precise recommendations. Always answer in English."
          : "Tu es un expert en email marketing B2B. Analyse les objets d'email et donne des recommandations précises.";
        prompt = isEn
          ? `Analyze this subject line for B2B cold emailing:
"${data.subject}"

Give:
1. A score out of 100 with its justification
2. 3 strengths (if applicable)
3. 3 points to improve (if applicable)
4. 3 optimized alternative subject lines

Strict JSON format:
{
  "score": number,
  "analysis": "string",
  "strengths": ["string"],
  "improvements": ["string"],
  "alternatives": ["string", "string", "string"]
}`
          : `Analyse cet objet d'email pour du cold emailing B2B :
"${data.subject}"

Donne :
1. Un score sur 100 avec justification
2. 3 points forts (si applicable)
3. 3 points à améliorer (si applicable)
4. 3 alternatives d'objets optimisés

Format JSON strict :
{
  "score": number,
  "analysis": "string",
  "strengths": ["string"],
  "improvements": ["string"],
  "alternatives": ["string", "string", "string"]
}`;
        break;

      case "call-script":
        prompt = isEn
          ? `Write a B2B phone call script with these parameters:
- Context: ${data.context}
- Objective: ${data.objective}
- Target industry: ${data.industry || "General B2B"}
- Value proposition: ${data.valueProposition || "generating qualified leads"}

The script must include:
1. OPENING (15 sec): How to introduce yourself and catch their attention
2. QUALIFICATION (30 sec): 2-3 questions to qualify the need
3. PITCH (30 sec): Presentation of the value
4. OBJECTIONS: 3 answers to common objections
5. CLOSE: How to conclude and get a commitment

Use {first name} and {company} as variables.`
          : `Génère un script d'appel téléphonique B2B avec ces paramètres :
- Contexte : ${data.context}
- Objectif : ${data.objective}
- Industrie cible : ${data.industry || "B2B général"}
- Proposition de valeur : ${data.valueProposition || "génération de leads qualifiés"}

Le script doit inclure :
1. ACCROCHE (15 sec) : Comment se présenter et capter l'attention
2. QUALIFICATION (30 sec) : 2-3 questions pour qualifier le besoin
3. PITCH (30 sec) : Présentation de la valeur
4. OBJECTIONS : 3 réponses aux objections courantes
5. CLOSE : Comment conclure et obtenir l'engagement

Utilise {prénom} et {entreprise} comme variables.`;
        break;

      case "icp-analysis":
        prompt = isEn
          ? `Analyze this ideal customer profile (ICP) and give recommendations:
- Company sizes: ${data.sizes?.join(", ") || "not specified"}
- Industries: ${data.industries?.join(", ") || "not specified"}
- Geographies: ${data.geos?.join(", ") || "not specified"}
- Target decision makers: ${data.decisionMakers?.join(", ") || "not specified"}
- Minimum revenue: ${data.minRevenue || "not specified"}

Give:
1. An assessment of how relevant the ICP is (score /100)
2. 3 recommendations to refine the targeting
3. 3 additional criteria to consider
4. An estimate of the market potential (qualitative)

JSON format:
{
  "score": number,
  "evaluation": "string",
  "recommendations": ["string"],
  "additionalCriteria": ["string"],
  "marketPotential": "string"
}`
          : `Analyse ce profil client idéal (ICP) et donne des recommandations :
- Tailles d'entreprise : ${data.sizes?.join(", ") || "non spécifié"}
- Industries : ${data.industries?.join(", ") || "non spécifié"}
- Zones géographiques : ${data.geos?.join(", ") || "non spécifié"}
- Décideurs ciblés : ${data.decisionMakers?.join(", ") || "non spécifié"}
- CA minimum : ${data.minRevenue || "non spécifié"}

Donne :
1. Évaluation de la pertinence de l'ICP (score /100)
2. 3 recommandations pour affiner le ciblage
3. 3 critères supplémentaires à considérer
4. Estimation du potentiel de marché (qualitatif)

Format JSON :
{
  "score": number,
  "evaluation": "string",
  "recommendations": ["string"],
  "additionalCriteria": ["string"],
  "marketPotential": "string"
}`;
        break;

      default:
        return NextResponse.json(
          { error: "Unknown generation type" },
          { status: 400 }
        );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = completion.choices[0]?.message?.content || "";

    // Try to parse JSON responses
    if (type === "subject-line" || type === "icp-analysis") {
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return NextResponse.json({ result: parsed });
        }
      } catch {
        // Return raw content if JSON parsing fails
      }
    }

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    console.error("AI generation error:", error);

    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const isQuotaError = errorMessage.includes("quota") || errorMessage.includes("insufficient");
    const isAuthError = errorMessage.includes("auth") || errorMessage.includes("API key");

    let userMessage: string;
    if (isQuotaError) {
      userMessage = isEn
        ? "OpenAI quota exhausted. Add credit on platform.openai.com"
        : "Quota OpenAI épuisé. Ajoutez du crédit sur platform.openai.com";
    } else if (isAuthError) {
      userMessage = isEn
        ? "OpenAI API key invalid or not configured."
        : "Clé API OpenAI invalide ou non configurée.";
    } else {
      userMessage = `${isEn ? "Error" : "Erreur"}: ${errorMessage}`;
    }

    return NextResponse.json(
      { error: userMessage },
      { status: 500 }
    );
  }
}
