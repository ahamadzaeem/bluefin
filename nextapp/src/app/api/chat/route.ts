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
      return NextResponse.json({
        reply:
          'BlueFin offers pure, mercury-free Omega 3 Fish Oil in 1000 mg (EPA 180 mg, DHA 120 mg) for adults and 500 mg (EPA 90 mg, DHA 60 mg) mini softgels for teens and seniors, with zero fishy aftertaste.',
      });
    }

    const messages = [
      { role: 'system', content: WEBSITE_KNOWLEDGE_BASE },
      ...history.map((m: { sender: string; text: string }) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: String(m.text || ''),
      })),
      { role: 'user', content: userMessage },
    ];

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.3,
        max_tokens: 350,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Groq API error:', res.status, errText);
      return NextResponse.json({
        reply:
          'BlueFin Omega 3 Fish Oil is available in 1000 mg (180 mg EPA / 120 mg DHA) and 500 mg (90 mg EPA / 60 mg DHA), molecularly purified for zero fishy burps and tested for heavy metals.',
      });
    }

    const data = await res.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() ||
      'BlueFin Omega 3 Fish Oil is molecularly distilled from Indian coastal pelagic fish with zero fishy aftertaste.';

    return NextResponse.json({ reply });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json(
      {
        reply:
          'BlueFin Omega 3 Fish Oil is available in 1000 mg and 500 mg strengths, third-party tested for purity and zero fishy aftertaste.',
      },
      { status: 200 }
    );
  }
}
