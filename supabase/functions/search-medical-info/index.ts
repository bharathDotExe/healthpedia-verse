import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log('Searching medical information for:', query);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are a medical information expert. When given a disease, medication, or virus name, provide comprehensive, accurate medical information from reliable sources. Format your response as a JSON object with the following structure:
{
  "type": "disease" | "medication" | "virus" | "infectious-disease",
  "name": "string",
  "description": "string (2-3 sentences)",
  "symptoms": ["symptom1", "symptom2", ...] (array of strings),
  "causes": ["cause1", "cause2", ...] (for diseases),
  "treatment": "string (detailed treatment information)",
  "precautions": ["precaution1", "precaution2", ...],
  "sideEffects": ["effect1", "effect2", ...] (for medications),
  "dosage": "string" (for medications),
  "transmission": ["method1", "method2", ...] (for viruses/infectious diseases),
  "prevention": ["prevention1", "prevention2", ...] (for viruses/infectious diseases),
  "category": "bacterial" | "viral" | "fungal" | "parasitic" (for infectious diseases)
}

Provide accurate, evidence-based medical information. If you're uncertain about the type, classify it as best as possible based on the query.`
          },
          {
            role: "user",
            content: `Search for detailed medical information about: ${query}. Provide comprehensive information including all relevant medical details.`
          }
        ],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add credits to your workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No content in AI response");
    }

    const medicalInfo = JSON.parse(content);
    console.log('Medical information found:', medicalInfo);

    return new Response(JSON.stringify(medicalInfo), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in search-medical-info function:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
