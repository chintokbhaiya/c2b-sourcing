import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client with standard telemetry User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Sourcing Assessment and Feasibility endpoint
app.post("/api/gemini/source", async (req, res) => {
  try {
    const { productName, productUrl, targetMarket } = req.body;
    if (!productName) {
      return res.status(400).json({ error: "Product name is required for analysis." });
    }

    const marketText = targetMarket || "Bangladesh";

    const systemInstruction = `You are a professional B2B Sourcing Consultant and Logistics Analyst based in China with over 12 years of experience.
Your specialty is finding product manufacturers in China (especially Hunan, Guangdong, and Zhejiang) and organizing door-to-door air/sea cargo.
You are helping Bangladeshi e-commerce sellers analyze whether sourcing this item is profitable.
You MUST write all output text, explanations, and advice strictly in high-quality Bengali (বাংলায়). Do not use English for any text fields. Numbers can be in Bengali or English digits.
Ensure the tone is professional, reassuring, and highly advisory.
Crucially, you MUST highlight that direct purchase from Chinese factories (like 1688 or Taobao) is impossible for ordinary buyers because:
1. Factories only speak Chinese and accept domestic Chinese payment methods (Alipay/WeChat Pay linked to Chinese bank accounts).
2. Direct customs clearance requires local IRC/licenses and has heavy regulatory hurdles.
Explain that C2B Sourcing fully resolves these barriers on their behalf by handling localized payments, translation, and door-to-door customs-cleared flat-rate shipping directly to Dhaka.`;

    const prompt = `Evaluate direct factory sourcing for the Bengali client with the following details:
Product Name: "${productName}"
Target Market: ${marketText}
Reference URL/Details: "${productUrl || "Direct Factory / 1688"}"

Provide estimates for bulk wholesale China sourcing (All text and descriptions MUST be in fluent Bengali only):
1. chinaWholesalePriceCNY: price range in Yuan (CNY) and equivalent USD, write in Bengali (e.g. "১৮ - ৩৫ CNY (আনুমানিক $২.৫০ - $৪.৯০ USD)")
2. cargoShippingEstUSDPerKg: shipping cost range to Bangladesh door-to-door, write in Bengali (e.g. "পার কেজি $৭.৫০ - $৯.০০ USD (এয়ার কার্গো ডোর-টু-ডোর, শুল্ক খালাস সহ)")
3. customsDutyComplexity: complexity level ("কম", "মাঝারি", "উচ্চ") followed by a 1-sentence Bengali explanation of duty complications which C2B Sourcing fully bypasses for the user using our flat-rate per-kg logistics.
4. minimumOrderQuantity: estimated feasible factory MOQ, write in Bengali (e.g., "১০০ পিস (কাস্টম লোগোর জন্য ২০০ পিস)")
5. optimalRetailPriceUSD: recommended selling price in BDT and USD, write in Bengali (e.g., "BDT ১,২০০ - ১,৮০০ ($১০.২০ - $১৫.৩০ USD)")
6. estimatedProfitMarginPercent: net margin range, write in Bengali (e.g., "৪৫% - ৫৫%")
7. sourcingFeasibilityScore: numerical score from 1 to 100
8. feasibilityVerdict: A detailed 2-3 sentence assessment written strictly in Bengali about this product's profitability, highlighting that while the product has high margins, direct factory negotiation, native payment transfers, and custom clearances are practically impossible for a Bangladeshi buyer alone without C2B Sourcing's on-ground Hunan/Guangzhou team.
9. competitiveEdgeTip: A tactical product differentiator in Bengali (e.g., private labeling, custom translation manuals insertion, or bundle packaging) which C2B Sourcing can inspect, verify, and pack in China prior to cargo dispatch.
10. recommendedFactoriesCount: verified manufacturers available in Changsha / Hunan or surrounding provinces in Bengali (e.g. "১২০+ ভেরিফাইড প্রস্তুতকারক")`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chinaWholesalePriceCNY: { type: Type.STRING },
            cargoShippingEstUSDPerKg: { type: Type.STRING },
            customsDutyComplexity: { type: Type.STRING },
            minimumOrderQuantity: { type: Type.STRING },
            optimalRetailPriceUSD: { type: Type.STRING },
            estimatedProfitMarginPercent: { type: Type.STRING },
            sourcingFeasibilityScore: { type: Type.NUMBER },
            feasibilityVerdict: { type: Type.STRING },
            competitiveEdgeTip: { type: Type.STRING },
            recommendedFactoriesCount: { type: Type.STRING }
          },
          required: [
            "chinaWholesalePriceCNY",
            "cargoShippingEstUSDPerKg",
            "customsDutyComplexity",
            "minimumOrderQuantity",
            "optimalRetailPriceUSD",
            "estimatedProfitMarginPercent",
            "sourcingFeasibilityScore",
            "feasibilityVerdict",
            "competitiveEdgeTip",
            "recommendedFactoriesCount"
          ]
        }
      }
    });

    const textResult = response.text || "{}";
    res.setHeader("Content-Type", "application/json");
    res.send(textResult);
  } catch (error: any) {
    console.error("Gemini Sourcing API Error:", error);
    res.status(500).json({ error: error.message || "An internal error occurred during sourcing analysis." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`B2B China Sourcing backend listening on port ${PORT}`);
  });
}

startServer();
