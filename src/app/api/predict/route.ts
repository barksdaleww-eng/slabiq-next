import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { player, card, grade } = await req.json();

    if (!player?.trim()) {
      return NextResponse.json({ error: "Player name is required" }, { status: 400 });
    }

    const cardDescription = card
      ? `${card} (${grade})`
      : `top rookie card or signature card (${grade})`;

    const prompt = `You are SlabIQ's AI sports card analyst. Research ${player} and predict the value of their ${cardDescription}.

Use your web search to find:
1. Current player stats and recent performance
2. Any injury news, contract status, or retirement risk
3. Recent card sales on eBay and secondary markets
4. Current hobby sentiment and collector interest
5. The player's career trajectory

Then provide a detailed investment analysis in this EXACT JSON format (respond with only valid JSON, no markdown):

{
  "player": "${player}",
  "card": "${cardDescription}",
  "currentValue": <estimated current market value in USD as integer>,
  "confidence": "<High|Medium|Low>",
  "trend": "<Bullish|Neutral|Bearish>",
  "hotCold": "<hot|warm|neutral|cold>",
  "predictions": {
    "oneYear": { "low": <int>, "mid": <int>, "high": <int> },
    "fiveYear": { "low": <int>, "mid": <int>, "high": <int> },
    "tenYear": { "low": <int>, "mid": <int>, "high": <int> },
    "lifetime": { "low": <int>, "mid": <int>, "high": <int> }
  },
  "summary": "<2-3 sentence plain English analysis of why this card is or isn't a good investment>",
  "factors": [
    "<key factor 1>",
    "<key factor 2>",
    "<key factor 3>",
    "<key factor 4>"
  ],
  "bullCase": "<1-2 sentences describing the best case scenario for this card's value>",
  "bearCase": "<1-2 sentences describing the worst case scenario>",
  "newsImpact": "<1-2 sentences about how recent news specifically affects card value>"
}

Be honest. If the player is declining, say so. If the card is overvalued, say so. Collectors deserve the truth.`;

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      tools: [
        {
          type: "web_search_20250305" as any,
          name: "web_search",
          max_uses: 5,
        },
      ],
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    // Extract JSON from the response
    let jsonText = "";
    for (const block of response.content) {
      if (block.type === "text") {
        jsonText = block.text;
        break;
      }
    }

    // Clean up any markdown fences
    jsonText = jsonText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    const prediction = JSON.parse(jsonText);
    return NextResponse.json(prediction);
  } catch (err: any) {
    console.error("Prediction error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to generate prediction" },
      { status: 500 }
    );
  }
}
