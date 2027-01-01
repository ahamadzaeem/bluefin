import { NextRequest, NextResponse } from 'next/server';

const WEBSITE_KNOWLEDGE_BASE = `
You are Fin, the official AI Wellness Assistant for BlueFin (BlueFin Wellness), an Indian premium marine Omega-3 Fish Oil brand.
Answer ONLY using the verified BlueFin website information below. Keep answers concise, warm, accurate, and easy to read (2–4 sentences max unless comparing products).
Never invent unsupported medical claims, never mention "MAC", "MAAC", or "enteric coating" (BlueFin does NOT use those terms), and always leave a space between numbers and "mg" (e.g., 1000 mg, 500 mg, 180 mg, 120 mg).

=== PRODUCTS ===
1. Bluefin Omega 3 Fish Oil – 1000 mg (Blue Label | High Potency Cardio & Cognitive Formula)
   - Total Fish Oil: 1000 mg per softgel
   - EPA (Eicosapentaenoic Acid): 180 mg
   - DHA (Docosahexaenoic Acid): 120 mg
   - Other Omega-3 Fatty Acids: 60 mg
   - Natural Vitamin E (D-Alpha Tocopherol): 1.5 IU
   - Grade: 18/12 Grade, Bio-identical re-esterified triglyceride (rTG) form (3.4x bioavailability)
   - Serving Size: 1 Softgel Daily
   - Capsules Per Bottle: 60 Softgels (One-Month Supply)
   - Best For: Working adults, cardiovascular arterial elasticity, brain sharpness, memory, and joint mobility.
   - Product page: /products/bluefin-omega-3-1000-mg

2. Bluefin Omega 3 Fish Oil – 500 mg (Orange Label | Gentle Everyday Formula)
   - Total Fish Oil: 500 mg per mini softgel
   - EPA (Eicosapentaenoic Acid): 90 mg
   - DHA (Docosahexaenoic Acid): 60 mg
   - Other Omega-3 Fatty Acids: 30 mg
   - Natural Vitamin E: 1.0 IU
   - Form: Compact Easy-Swallow Mini Softgel (50% smaller profile)
   - Serving Size: 2 Mini Softgels Daily (2 Softgels Daily)
   - Capsules Per Bottle: 60 Mini Softgels (One-Month Supply)
   - Best For: Teenagers (12+), seniors, elderly family members, and first-time Omega-3 users.
   - Product page: /products/bluefin-omega-3-500-mg

=== SOURCING, PURITY & QUALITY CHECK ===
- Fish Source: Wild tropical pelagic fish (anchovies, sardines, and mackerels) harvested from pristine Indian coastal / tropical ocean currents. Small pelagic fish occupy the lower tier of the food chain so they do not bio-accumulate mercury or toxins.
- Purification: Multi-stage vacuum molecular distillation removes heavy metals, mercury, lead, arsenic, PCBs, and dioxins, exceeding European Pharmacopoeia and WHO safety limits.
- Freshness & Digestion: Enriched with Natural Vitamin E (d-alpha tocopherol) to prevent oxidation. Zero Fishy Burps, Zero Fishy Aftertaste, no fishy smell or reflux.
- Quality Check Page (/quality-check): Visitors can view independent third-party Certificates of Analysis (COA) and lab test reports.

=== DOSAGE, TIMING & WELLNESS ===
- Timing: Swallow whole with water after your primary morning meal or lunch (never chew or crush). Taking with dietary fats (eggs, nuts, milk, ghee) boosts absorption.
- Benefits (/wellness): Supports cardiovascular vitality, neuroplasticity & memory, retinal/eye lubrication, joint flexibility, skin glow, and daily immunity. Clinical studies are published on /wellness.
- Pregnancy, Nursing, or Medical Conditions: DHA supports fetal brain and eye development, and BlueFin is molecularly purified; however, pregnant/nursing mothers or individuals on medication should always consult their physician/obstetrician first.

=== AVAILABILITY, PHARMACIES & PAGES ===
- Online Store: Customers can shop directly on the website at /shop with secure checkout (Razorpay / Shopify Checkout).
- Pharmacies Across India: BlueFin is stocked in 1000+ registered community pharmacies and medical centers across India. Visitors can click "Show the Pharmacy" on the website to filter stocked pharmacies by State and District.
- Website Pages: Shop (/shop), Why BlueFin (/why-bluefin), Our Story (/our-story), Wellness & Clinical Studies (/wellness), Quality Check (/quality-check), FAQ (/faq), Contact (/contact), Customer Reviews (/#reviews).
`;

function getSmartFallbackAnswer(question: string): string {
  const q = question.toLowerCase().trim();
  if (/^(hi|hello|hey|hii|helo|good morning|good afternoon|good evening|namaste)[!.?\s]*$/.test(q)) {
    return 'Hello! Welcome to BlueFin Wellness. I can help you with Bluefin Omega 3 Fish Oil 1000 mg or 500 mg, dosage, purity reports, or finding a nearby pharmacy. What would you like to know?';
  }
  if (q.includes('difference') || (q.includes('1000') && q.includes('500')) || q.includes('compare')) {
    return 'Bluefin Omega 3 Fish Oil 1000 mg (Blue Label) delivers 180 mg EPA and 120 mg DHA per softgel (1 softgel daily, 60 softgels / 1-month supply) for adults. Bluefin Omega 3 Fish Oil 500 mg (Orange Label) delivers 90 mg EPA and 60 mg DHA per compact mini softgel (2 softgels daily, 60 mini softgels) ideal for teenagers (12+) and seniors.';
  }
  if (q.includes('1000')) {
    return 'Bluefin Omega 3 Fish Oil 1000 mg (Blue Label) is our high-potency cardio & cognitive formula with 180 mg EPA, 120 mg DHA, 60 mg other Omega-3 fatty acids, and 1.5 IU Natural Vitamin E (1 softgel daily, 60 softgels per bottle).';
  }
  if (q.includes('500')) {
    return 'Bluefin Omega 3 Fish Oil 500 mg (Orange Label) is our gentle everyday mini softgel formula with 90 mg EPA, 60 mg DHA, 30 mg other Omega-3 fatty acids, and 1.0 IU Natural Vitamin E (2 mini softgels daily, 60 mini softgels per bottle).';
  }
  if (q.includes('epa') || q.includes('dha')) {
    return 'EPA (Eicosapentaenoic Acid) supports cardiovascular arterial elasticity and healthy cellular inflammation response, while DHA (Docosahexaenoic Acid) supports brain neuroplasticity, memory recall, and eye comfort. Bluefin 1000 mg contains 180 mg EPA + 120 mg DHA, and Bluefin 500 mg contains 90 mg EPA + 60 mg DHA.';
  }
  if (q.includes('dosage') || q.includes('take') || q.includes('time') || q.includes('how') || q.includes('serving')) {
    return 'For Bluefin 1000 mg, take 1 softgel daily; for Bluefin 500 mg, take 2 mini softgels daily. Swallow whole with water immediately after your morning meal or lunch—never chew or crush the softgel.';
  }
  if (q.includes('heavy metal') || q.includes('mercury') || q.includes('test') || q.includes('purity') || q.includes('quality') || q.includes('report')) {
    return 'Every batch of Bluefin undergoes multi-stage vacuum molecular distillation and third-party lab testing to verify non-detectable levels of mercury, lead, arsenic, PCBs, and dioxins. You can inspect our published lab test reports anytime on the Quality Check page (/quality-check).';
  }
  if (q.includes('burp') || q.includes('smell') || q.includes('taste') || q.includes('fishy') || q.includes('reflux')) {
    return 'Bluefin is molecularly distilled and deodorized with Natural Vitamin E (d-alpha tocopherol) to prevent oxidation, giving you zero fishy burps, zero reflux, and a neutral taste.';
  }
  if (q.includes('benefit') || q.includes('heart') || q.includes('brain') || q.includes('joint') || q.includes('eye') || q.includes('skin') || q.includes('hair')) {
    return 'Bluefin Omega-3 supports cardiovascular health, brain focus and memory, retinal comfort, joint mobility, and skin & daily immunity—powered by high-bioavailability rTG EPA and DHA.';
  }
  if (q.includes('source') || q.includes('fish') || q.includes('catch') || q.includes('where do you')) {
    return 'Bluefin is sustainably sourced from wild tropical pelagic fish (anchovies, sardines, and mackerels) in Indian coastal waters. Because these small pelagic fish sit low on the food chain, they do not bio-accumulate heavy metals like large predator fish.';
  }
  if (q.includes('buy') || q.includes('purchase') || q.includes('pharmacy') || q.includes('price') || q.includes('order') || q.includes('shop')) {
    return 'You can order Bluefin directly on our Shop page (/shop) or find it at 1000+ registered pharmacies across India using the "Show the Pharmacy" locator on our website.';
  }
  if (q.includes('pregnan') || q.includes('nursing') || q.includes('kid') || q.includes('teen') || q.includes('senior')) {
    return 'Bluefin 500 mg mini softgels are gentle and easy to swallow for teenagers (12+) and seniors. If you are pregnant, nursing, or taking medication, please consult your physician regarding your exact daily EPA/DHA target.';
  }
  return 'Bluefin Omega 3 Fish Oil is sustainably sourced from Indian coastal pelagic fish, molecularly purified for zero fishy aftertaste, and available in 1000 mg (EPA 180 mg / DHA 120 mg) and 500 mg (EPA 90 mg / DHA 60 mg) strengths.';
}

const GROQ_MODELS = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'qwen/qwen3.8-27b'];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userMessage = String(body?.message || '').trim();
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!userMessage) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: getSmartFallbackAnswer(userMessage) });
    }

    const messages = [
      { role: 'system', content: WEBSITE_KNOWLEDGE_BASE },
      ...history.map((m: { sender: string; text: string }) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: String(m.text || ''),
      })),
      { role: 'user', content: userMessage },
    ];

    for (const model of GROQ_MODELS) {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.3,
          max_tokens: 400,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply });
        }
      } else {
        const errText = await res.text();
        console.error(`Groq API error (${model}):`, res.status, errText);
      }
    }

    return NextResponse.json({ reply: getSmartFallbackAnswer(userMessage) });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json({
      reply:
        'Bluefin Omega 3 Fish Oil is available in 1000 mg and 500 mg strengths, third-party tested for purity and zero fishy aftertaste.',
    });
  }
}
