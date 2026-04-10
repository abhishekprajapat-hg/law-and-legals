import env from "../config/env.js";

const VALID_CATEGORIES = ["criminal", "civil", "property", "divorce", "corporate"];

const CATEGORY_KEYWORDS = {
  criminal: [
    "criminal",
    "arrest",
    "bail",
    "fir",
    "police",
    "theft",
    "fraud",
    "cheating",
    "assault",
    "dowry case",
    "anticipatory bail",
    "charge sheet"
  ],
  civil: [
    "civil",
    "recovery",
    "injunction",
    "notice",
    "compensation",
    "agreement breach",
    "contract dispute",
    "defamation",
    "consumer",
    "damages",
    "suit"
  ],
  property: [
    "property",
    "land",
    "plot",
    "registry",
    "sale deed",
    "encroachment",
    "title",
    "mutation",
    "tenant",
    "rent",
    "lease",
    "builder"
  ],
  divorce: [
    "divorce",
    "alimony",
    "maintenance",
    "child custody",
    "custody",
    "domestic violence",
    "498a",
    "separation",
    "marriage dispute",
    "mutual consent"
  ],
  corporate: [
    "corporate",
    "company",
    "startup",
    "shareholder",
    "compliance",
    "mou",
    "nda",
    "vendor agreement",
    "employment contract",
    "board",
    "merger",
    "acquisition"
  ]
};

const NEXT_STEPS_BY_CATEGORY = {
  criminal: [
    "Prepare a concise timeline of events and include police/FIR details if available.",
    "Keep copies of notices, summons, and any communication from investigating agencies.",
    "Share urgency details so the team can prioritize immediate protection steps."
  ],
  civil: [
    "Compile agreements, invoices, notices, and prior communication records.",
    "Add the opposing party details and exact relief you want to seek.",
    "Mention key deadlines or hearing dates, if any."
  ],
  property: [
    "Collect title/ownership documents and recent transaction paperwork.",
    "Share site details, current possession status, and names of involved parties.",
    "Upload any notices from builders, tenants, or local authorities."
  ],
  divorce: [
    "Provide marriage details, separation timeline, and present concerns.",
    "Mention priorities such as custody, maintenance, or mutual settlement.",
    "Attach any existing legal notices, complaints, or court papers."
  ],
  corporate: [
    "Share the company context and the specific commercial/legal risk.",
    "Attach contracts, compliance notices, and relevant communication trails.",
    "Clarify your business objective so strategy can align with commercial priorities."
  ]
};

const FALLBACK_REPLY =
  "Thank you for sharing your issue. I recommend submitting the case with full facts so our team can review and connect you with the right advocate quickly.";

const parseJsonResponse = (text) => {
  if (!text) {
    return null;
  }

  const trimmedText = text.trim();

  try {
    return JSON.parse(trimmedText);
  } catch {
    const matchedJson = trimmedText.match(/\{[\s\S]*\}/);
    if (!matchedJson) {
      return null;
    }

    try {
      return JSON.parse(matchedJson[0]);
    } catch {
      return null;
    }
  }
};

const getOutputTextFromOpenAIResponse = (payload) => {
  if (typeof payload?.output_text === "string" && payload.output_text.trim()) {
    return payload.output_text.trim();
  }

  if (!Array.isArray(payload?.output)) {
    return "";
  }

  for (const chunk of payload.output) {
    if (!Array.isArray(chunk?.content)) {
      continue;
    }

    for (const item of chunk.content) {
      if (typeof item?.text === "string" && item.text.trim()) {
        return item.text.trim();
      }
    }
  }

  return "";
};

const scoreCategory = (normalizedQuery, category) => {
  const keywords = CATEGORY_KEYWORDS[category];
  let score = 0;

  for (const keyword of keywords) {
    if (normalizedQuery.includes(keyword)) {
      score += keyword.includes(" ") ? 2 : 1;
    }
  }

  return score;
};

export const classifyLegalCategory = (message) => {
  const normalizedQuery = message.toLowerCase();
  let selectedCategory = "civil";
  let highestScore = 0;

  for (const category of VALID_CATEGORIES) {
    const score = scoreCategory(normalizedQuery, category);

    if (score > highestScore) {
      highestScore = score;
      selectedCategory = category;
    }
  }

  return selectedCategory;
};

const buildRuleBasedReply = (category) => {
  const nextSteps = NEXT_STEPS_BY_CATEGORY[category];

  if (!nextSteps) {
    return `${FALLBACK_REPLY} Please use the Submit Case form to continue.`;
  }

  return [
    `Based on your query, this looks like a ${category} matter.`,
    "Recommended next steps:",
    `1. ${nextSteps[0]}`,
    `2. ${nextSteps[1]}`,
    `3. ${nextSteps[2]}`,
    "Please continue with the Submit Case form so we can assign the right advocate."
  ].join(" ");
};

const getOpenAiChatbotResponse = async (message) => {
  if (!env.openAiApiKey) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.openAiApiKey}`
    },
    body: JSON.stringify({
      model: env.openAiModel,
      temperature: 0.2,
      max_output_tokens: 280,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: [
                "You are a legal intake assistant for an advocate firm.",
                "Classify the user's message into one category:",
                "criminal, civil, property, divorce, corporate.",
                "Respond with strict JSON only in this shape:",
                '{"category":"criminal|civil|property|divorce|corporate","reply":"short practical response with next steps and ask to submit case form."}'
              ].join(" ")
            }
          ]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: message
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const outputText = getOutputTextFromOpenAIResponse(payload);
  const parsed = parseJsonResponse(outputText);

  if (!parsed || typeof parsed.reply !== "string" || typeof parsed.category !== "string") {
    return null;
  }

  const normalizedCategory = parsed.category.toLowerCase().trim();

  if (!VALID_CATEGORIES.includes(normalizedCategory)) {
    return null;
  }

  return {
    category: normalizedCategory,
    reply: parsed.reply.trim()
  };
};

export const generateChatbotResponse = async (message) => {
  const aiResponse = await getOpenAiChatbotResponse(message);

  if (aiResponse) {
    return aiResponse;
  }

  const category = classifyLegalCategory(message);
  const reply = buildRuleBasedReply(category);

  return {
    category,
    reply
  };
};
