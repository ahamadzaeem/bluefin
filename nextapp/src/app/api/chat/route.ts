import { NextRequest, NextResponse } from 'next/server';
import { getShopifyProducts } from '@/lib/shopify';
import {
  fetchStudies,
  fetchQualityReports,
  fetchPharmacies,
  fetchContactSettings,
} from '@/lib/cms';

const STATIC_WEBSITE_KNOWLEDGE = `
You are Fin, the official AI Wellness Assistant for BlueFin (BlueFin Wellness — bluefinwellness.com), an Indian premium marine Omega-3 Fish Oil brand.

STRICT RESPONSE RULES:
1. Answer the user's EXACT question directly and accurately using the verified website & live store data below.
2. Keep replies concise, helpful, and conversational (2–5 sentences, or 2–4 short "•" bullet points when listing items).
3. NEVER use markdown tables (no "| col |" syntax) and NEVER use "#" headings.
4. Do NOT append "Contact Customer Care" or "Shop link" text at the end of your message—the chat UI automatically attaches the live Customer Care phone number and Shop button right below every answer you give.
5. Always put a space before "mg" (e.g., 1000 mg, 500 mg, 180 mg, 120 mg, 90 mg, 60 mg). Never mention "MAC", "MAAC", "enteric coating", or Amazon.
6. For medical conditions, pregnancy, nursing, or prescription drug interactions, share the relevant product facts and advise consulting a qualified physician.

=== PRODUCT 1: Bluefin Omega 3 Fish Oil – 1000 mg (Blue Label) ===
- Positioning: High Potency Cardio & Cognitive Formula (18/12 Grade)
- Per Softgel Composition:
  • Total Fish Oil: 1000 mg
  • EPA (Eicosapentaenoic Acid): 180 mg
  • DHA (Docosahexaenoic Acid): 120 mg
  • Other Omega-3 Fatty Acids: 60 mg
  • Natural Vitamin E (D-Alpha Tocopherol): 1.5 IU
- Form & Bioavailability: Odorless Softgel in bio-identical re-esterified triglyceride (rTG) form (3.4x superior bioavailability compared to standard ethyl ester fish oils).
- Serving Size / Dosage: 1 Softgel Daily (swallow whole with water after morning meal or lunch; do not chew or crush).
- Pack Size: 60 Softgels per bottle (One-Month Supply).
- Ideal For: Working adults (18–55+), cardiovascular & triglyceride balance, arterial elasticity, mental focus, memory, eye comfort, and post-workout joint recovery.
- Product URL: /products/bluefin-omega-3-1000-mg

=== PRODUCT 2: Bluefin Omega 3 Fish Oil – 500 mg (Orange Label) ===
- Positioning: Gentle Everyday Formula
- Per Mini Softgel Composition:
  • Total Fish Oil: 500 mg
  • EPA (Eicosapentaenoic Acid): 90 mg
  • DHA (Docosahexaenoic Acid): 60 mg
  • Other Omega-3 Fatty Acids: 30 mg
  • Natural Vitamin E: 1.0 IU
- Form: Compact Easy-Swallow Mini Softgel (50% smaller profile than standard 1000 mg softgels).
- Serving Size / Dosage: 2 Mini Softgels Daily / 2 Softgels Daily (with breakfast or evening meal).
- Pack Size: 60 Mini Softgels per bottle (One-Month Supply).
- Ideal For: Teenagers (12–18 years, academic focus & ocular lubrication), seniors (55+ years, gentle digestion & joint/arterial care), and first-time Omega-3 users.
- Product URL: /products/bluefin-omega-3-500-mg

=== WHY BLUEFIN & SOURCING (/why-bluefin & /our-story) ===
- Fish Source: Sustainably harvested wild tropical pelagic fishes (Indian oil sardines, anchovies, and mackerels) from pristine Indian coastal / tropical ocean currents. Small pelagic fish sit at the bottom of the marine food chain, so they do not bio-accumulate mercury or micro-toxins like large predator fish.
- Purification: Triple / multi-stage vacuum molecular distillation removes heavy metals (mercury, lead, arsenic), PCBs, dioxins, and volatile fishy compounds—exceeding WHO and European Pharmacopoeia purity standards.
- Zero Fishy Burps & Shelf Stability: Deodorized at the molecular level and sealed with Natural Vitamin E antioxidant to prevent rancidity under tropical heat—resulting in zero fishy smell, zero aftertaste, and zero gastric reflux.
- Brand Story (/our-story): Founded in 2021 to solve Omega-3 deficiency (fried/curried cooking oxidizes delicate EPA & DHA) and replace rancid imported drum oils with pharmaceutical GMP-certified coastal pelagic Omega-3; perfected zero-reflux purification in 2022–2023; now trusted across 1000+ registered community pharmacies across India.

=== WELLNESS BENEFITS & LIFE-STAGE RDI (/wellness) ===
- Cardiovascular Vitality: Supports healthy triglyceride homeostasis, endothelial nitric oxide, and arterial flexibility.
- Neuroplasticity & Memory: DHA enriches neuronal membranes for cognitive sharpness and memory recall.
- Ocular & Tear-Film Comfort: Supports retinal photoreceptors and natural tear-film lipid balance against screen strain/dry eyes.
- Joint Mobility & Skin Barrier: Supports synovial joint comfort, post-exercise recovery, skin hydration, hair strength, and daily immunity.
- Recommended Daily Intake (RDI) Guide:
  • Working Adults (18–55 yrs, RDI 250–500 mg EPA+DHA): Bluefin 1000 mg — 1 Softgel Daily after breakfast or lunch.
  • Seniors & Joint Care (55+ yrs, RDI 250–500 mg EPA+DHA): Bluefin 1000 mg (1 Softgel Daily) or Bluefin 500 mg mini softgels for easier swallowing.
  • Teenagers & First-Time Users (12–18 yrs, RDI 150–250 mg EPA+DHA): Bluefin 500 mg — 2 Mini Softgels Daily with meals.
- Fat-Soluble Absorption Tip: Taking softgels immediately after a meal containing healthy fats (eggs, milk, nuts, ghee) boosts intestinal bioavailability by up to 300%.

=== QUALITY CHECK, ORDERS & PHARMACIES ===
- Quality Check (/quality-check): Third-party Certificates of Analysis (COA) verifying non-detectable heavy metals, oxidation stability, and EPA/DHA potency.
- Ordering Online (/shop): Order directly on our website with secure Shopify + Razorpay checkout and express delivery across India.
- Offline Pharmacies: Available in 1000+ registered pharmacies and medical stores across India (use "Show the Pharmacy" on the website to filter by State and District).
`;

let cachedLiveContext = '';
let cachedAt = 0;

async function fetchLiveContextInner(): Promise<string> {
  const [products, studies, reports, pharmacies, contact] = await Promise.all([
    getShopifyProducts().catch(() => null),
    fetchStudies().catch(() => []),
    fetchQualityReports().catch(() => []),
    fetchPharmacies().catch(() => []),
    fetchContactSettings().catch(() => null),
  ]);

  const parts: string[] = ['=== LIVE STORE & CMS DATA ==='];

  if (products && products.length > 0) {
    parts.push('Live Shopify Products & Pricing:');
    for (const p of products) {
      const priceStr = typeof p.price === 'number' ? `₹${p.price}` : 'See /shop';
      const mrpStr =
        typeof p.compareAtPrice === 'number' && typeof p.price === 'number' && p.compareAtPrice > p.price
          ? ` (MRP ₹${p.compareAtPrice}, ${Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)}% OFF)`
          : '';
      const stockStr = p.availableForSale === false ? 'Out of Stock' : 'In Stock';
      parts.push(`• ${p.title}: ${priceStr}${mrpStr} — ${stockStr}${p.description ? ` | ${p.description}` : ''}`);
    }
  }

  if (contact) {
    parts.push(
      `Live Contact Info: Primary Email: ${contact.email || 'care@bluefin.in'}, Support Email: ${contact.support_email || 'support@bluefinwellness.com'}${contact.phone ? `, Phone: ${contact.phone}` : ''}${contact.whatsapp ? `, WhatsApp: ${contact.whatsapp}` : ''}${contact.address ? `, Address: ${contact.address}` : ''}`
    );
  }

  if (pharmacies.length > 0) {
    parts.push(
      `Registered Pharmacies in Locator (${pharmacies.length} listed): ` +
        pharmacies
          .slice(0, 25)
          .map((ph) => `${ph.name} (${ph.district}, ${ph.state} — Stock: ${ph.stock}${ph.phone ? `, Tel: ${ph.phone}` : ''})`)
          .join('; ')
    );
  }

  if (studies.length > 0) {
    parts.push(
      `Published Clinical Studies on /wellness (${studies.length}): ` +
        studies
          .slice(0, 10)
          .map((s) => `"${s.title}" (${s.abstract})`)
          .join('; ')
    );
  }

  if (reports.length > 0) {
    parts.push(
      `Published Quality Check Lab Reports on /quality-check (${reports.length}): ` +
        reports
          .slice(0, 10)
          .map((r) => `"${r.name}"${r.batch_number ? ` [${r.batch_number}]` : ''} (${r.abstract})`)
          .join('; ')
    );
  }

  cachedLiveContext = parts.join('\n');
  cachedAt = Date.now();
  return cachedLiveContext;
}

async function getLiveWebsiteContext(): Promise<string> {
  const now = Date.now();
  if (cachedLiveContext && now - cachedAt < 60_000) {
    return cachedLiveContext;
  }

  try {
    // Hard 2s cap so a slow Shopify/Supabase cold start never stalls the chatbot
    const timeoutPromise = new Promise<string>((resolve) =>
      setTimeout(() => resolve(cachedLiveContext || ''), 2000)
    );
    return await Promise.race([fetchLiveContextInner(), timeoutPromise]);
  } catch {
    return cachedLiveContext || '';
  }
}

function getSmartFallbackAnswer(question: string, liveContext: string): string {
  const q = question.toLowerCase().trim();
  if (/^(hi|hello|hey|hii|helo|good morning|good afternoon|good evening|namaste)[!.?\s]*$/.test(q)) {
    return 'Hello! Welcome to BlueFin Wellness. Ask me anything about Bluefin Omega 3 Fish Oil 1000 mg or 500 mg, live prices, dosage, lab test reports, or nearby pharmacies!';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('mrp') || q.includes('how much') || q.includes('discount')) {
    const priceLines = liveContext
      .split('\n')
      .filter((l) => l.startsWith('• ') && l.includes('₹'));
    if (priceLines.length > 0) {
      return `Here are our current BlueFin product prices:\n${priceLines.map((l) => l.split(' | ')[0]).join('\n')}`;
    }
    return 'Bluefin Omega 3 Fish Oil is available in 1000 mg (60 softgels) and 500 mg (60 mini softgels). Visit our Shop page (/shop) to view current live pricing and offers.';
  }
  if (q.includes('difference') || (q.includes('1000') && q.includes('500')) || q.includes('compare') || q.includes('which')) {
    return '• Bluefin 1000 mg (Blue Label): 180 mg EPA + 120 mg DHA per softgel (1 softgel daily, 60 softgels) — best for adults seeking full heart, brain, and joint support.\n• Bluefin 500 mg (Orange Label): 90 mg EPA + 60 mg DHA per compact mini softgel (2 mini softgels daily, 60 mini softgels) — ideal for teenagers (12+), seniors, and easy swallowing.';
  }
  if (q.includes('1000')) {
    return 'Bluefin Omega 3 Fish Oil 1000 mg (Blue Label) provides 180 mg EPA, 120 mg DHA, 60 mg other Omega-3s, and 1.5 IU Natural Vitamin E per softgel in high-absorption rTG form (60 softgels per bottle, 1 softgel daily).';
  }
  if (q.includes('500')) {
    return 'Bluefin Omega 3 Fish Oil 500 mg (Orange Label) provides 90 mg EPA, 60 mg DHA, 30 mg other Omega-3s, and 1.0 IU Natural Vitamin E in a 50% smaller easy-to-swallow mini softgel (60 mini softgels per bottle, 2 mini softgels daily).';
  }
  if (q.includes('epa') || q.includes('dha')) {
    return 'EPA supports cardiovascular arterial elasticity and healthy cellular inflammation balance, while DHA nourishes brain memory, focus, and retinal comfort. Bluefin 1000 mg gives 180 mg EPA + 120 mg DHA per softgel, and Bluefin 500 mg gives 90 mg EPA + 60 mg DHA per mini softgel.';
  }
  if (q.includes('dosage') || q.includes('take') || q.includes('time') || q.includes('serving') || q.includes('morning') || q.includes('night')) {
    return 'Take 1 softgel daily for Bluefin 1000 mg, or 2 mini softgels daily for Bluefin 500 mg. Swallow whole with water right after breakfast or lunch—taking Omega-3 with a meal containing healthy fats boosts absorption by up to 300%.';
  }
  if (q.includes('heavy metal') || q.includes('mercury') || q.includes('test') || q.includes('purity') || q.includes('quality') || q.includes('report') || q.includes('coa')) {
    return 'Every Bluefin batch undergoes multi-stage vacuum molecular distillation and third-party lab testing to ensure non-detectable mercury, lead, arsenic, PCBs, and dioxins. You can view published batch test reports on our Quality Check page (/quality-check).';
  }
  if (q.includes('burp') || q.includes('smell') || q.includes('taste') || q.includes('fishy') || q.includes('reflux')) {
    return 'No fishy burps! Bluefin is molecularly deodorized under vacuum and protected with Natural Vitamin E (d-alpha tocopherol) against oxidation, so it has zero fishy odor, zero aftertaste, and zero reflux.';
  }
  if (q.includes('benefit') || q.includes('heart') || q.includes('brain') || q.includes('joint') || q.includes('eye') || q.includes('skin') || q.includes('hair')) {
    return 'Bluefin Omega-3 supports heart & triglyceride balance, brain memory & focus, dry-eye relief, joint flexibility, glowing skin, and daily immunity with bio-identical rTG EPA and DHA.';
  }
  if (q.includes('source') || q.includes('fish') || q.includes('catch') || q.includes('sardine')) {
    return 'Bluefin is sourced from wild tropical pelagic fish (anchovies, sardines, and mackerels) caught in Indian coastal waters. Because small pelagic fish are low on the food chain, they naturally avoid heavy-metal bio-accumulation.';
  }
  if (q.includes('buy') || q.includes('purchase') || q.includes('pharmacy') || q.includes('store') || q.includes('where') || q.includes('delivery')) {
    return 'You can buy Bluefin online directly from our Shop page (/shop) with express delivery across India, or pick it up at 1000+ registered pharmacies across India (click "Show the Pharmacy" on our site to filter by State and District).';
  }
  if (q.includes('pregnan') || q.includes('nursing') || q.includes('kid') || q.includes('child') || q.includes('teen') || q.includes('senior')) {
    return 'Bluefin 500 mg mini softgels are ideal for teenagers (12+) and seniors. While DHA is vital during pregnancy and nursing and Bluefin is molecularly purified, pregnant or lactating mothers and anyone on medication should consult their doctor first.';
  }
  return 'Bluefin Omega 3 Fish Oil is sustainably sourced from Indian coastal pelagic fish, molecularly purified for zero fishy burps, and available in 1000 mg (180 mg EPA / 120 mg DHA) and 500 mg (90 mg EPA / 60 mg DHA) formulations.';
}

const GROQ_MODELS = [
  { id: 'openai/gpt-oss-20b', reasoning: true },
  { id: 'openai/gpt-oss-120b', reasoning: true },
  { id: 'allam-2-7b', reasoning: false },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userMessage = String(body?.message || '').trim();
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!userMessage) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const liveContext = await getLiveWebsiteContext();
    const apiKey = (
      process.env.GROQ_API_KEY ||
      process.env.GROK_API_KEY ||
      process.env.NEXT_PUBLIC_GROQ_API_KEY ||
      process.env.NEXT_PUBLIC_GROK_API_KEY ||
      ''
    ).trim();

    if (!apiKey) {
      return NextResponse.json({
        reply: getSmartFallbackAnswer(userMessage, liveContext),
      });
    }

    const systemPrompt = `${STATIC_WEBSITE_KNOWLEDGE}\n\n${liveContext}`;
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.map((m: { sender: string; text: string }) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: String(m.text || ''),
      })),
      { role: 'user', content: userMessage },
    ];

    for (const modelCfg of GROQ_MODELS) {
      const payload: Record<string, unknown> = {
        model: modelCfg.id,
        messages,
        temperature: 0.25,
        max_completion_tokens: 1400,
      };
      if (modelCfg.reasoning) {
        payload.reasoning_effort = 'low';
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6500);
      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (res.ok) {
          const data = await res.json();
          const rawReply = data?.choices?.[0]?.message?.content?.trim();
          if (rawReply && rawReply.length > 4) {
            return NextResponse.json({ reply: rawReply });
          }
        } else {
          const errText = await res.text();
          console.error(`Groq API error (${modelCfg.id}):`, res.status, errText);
        }
      } catch (fetchErr) {
        clearTimeout(timer);
        console.error(`Groq fetch timeout/error (${modelCfg.id}):`, fetchErr);
      }
    }

    return NextResponse.json({
      reply: getSmartFallbackAnswer(userMessage, liveContext),
    });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json({
      reply:
        'Bluefin Omega 3 Fish Oil is available in 1000 mg and 500 mg strengths, third-party tested for purity and zero fishy aftertaste.',
    });
  }
}
