import type { CareModule, Supply } from './model';

const hairInventory = [
  { id: 'comb', title: 'Wide-tooth comb', kind: 'Equipment' },
  { id: 'shampoo', title: 'Shampoo', kind: 'Product' },
  { id: 'conditioner', title: 'Rinse-out conditioner', kind: 'Product' },
  { id: 'towel', title: 'Soft towel or T-shirt', kind: 'Equipment' },
  { id: 'leave-in', title: 'Light leave-in conditioner', kind: 'Product' },
  { id: 'mousse', title: 'Lightweight mousse', kind: 'Product' },
  { id: 'clips', title: 'Small root clips', kind: 'Equipment' },
  { id: 'heat-protectant', title: 'Heat protectant', kind: 'Product' },
  { id: 'diffuser', title: 'Hair dryer with diffuser', kind: 'Equipment' },
  { id: 'spray', title: 'Flexible-hold hairspray', kind: 'Product' },
  { id: 'gel', title: 'Curl gel', kind: 'Product' },
  { id: 'tie', title: 'Soft seamless tie or satin scrunchie', kind: 'Equipment' },
  { id: 'ribbon', title: 'Satin ribbon', kind: 'Equipment' },
  { id: 'barrette', title: 'Small silver barrette', kind: 'Equipment' },
  { id: 'guan', title: 'Lightweight hair crown with matching pin (束发冠)', kind: 'Equipment' },
  { id: 'uv-spray', title: 'UV protection spray for hair', kind: 'Product' },
  { id: 'pillowcase', title: 'Silk or satin pillowcase', kind: 'Equipment' },
  { id: 'bonnet', title: 'Silk or satin sleep bonnet', kind: 'Equipment' },
] as const satisfies readonly Supply[];

const hair = {
  id: 'hair',
  title: 'Hair',
  subtitle: 'Keep the crown airy, frame the cheekbones with soft waves and leave enough length for one loose ponytail.',
  inventory: hairInventory,
  routines: [
    {
      id: 'morning', timing: 'When you get ready', steps: [
        {
          id: 'inspect', title: 'Check texture and tangles', kind: 'core',
          action: 'Look for tangles and see how your hair is sitting.',
          why: 'A quick check helps you decide whether to leave your hair alone, detangle it or refresh the shape.',
          basis: 'preference',
        },
        {
          id: 'refresh', title: 'Refresh the shape', kind: 'optional',
          action: 'For frizz at the crown or temples, dampen your palms and smooth just the loose strands back into their waves. Leave the defined curls underneath alone. For a flat fringe, try the clips below.',
          why: 'Try this if you prefer a tidier shape between washes. How well it works depends on your texture.',
          basis: 'preference',
        },
        {
          id: 'fringe', title: 'Lift the fringe at the roots', kind: 'optional',
          action: 'Dampen the front roots. Lift each side with a clip, sweep the waves out past the brows and let the ends curl in at the cheeks. Remove the clips once dry.',
          why: 'This lifts the base while leaving the ends free to curl. For extra hold, mist the dry fringe lightly with flexible hairspray.',
          basis: 'preference', supplies: ['mousse', 'clips', 'diffuser', 'spray'],
        },
        {
          id: 'prince-tail', title: 'Try the Chinese Prince ponytail', kind: 'optional',
          action: 'Leave a spiral by each cheek and a few finer strands free. Gather the rest into one loose ponytail at the back. Ease out a little hair at the crown and temples, keeping the ears visible.',
          why: 'One tail narrows the shape at the neck while keeping the length. For more movement, try a half-up version with the bottom third loose behind your shoulders. For a softer finish, knot a burgundy or black satin ribbon over the tie with long trailing ends, or add a small silver clip on one side.',
          precaution: 'Loosen the tie if it pulls.',
          basis: 'preference', supplies: ['tie', 'ribbon', 'barrette'],
        },
      ],
    },
    {
      id: 'evening', timing: 'Before bed', steps: [
        {
          id: 'release', title: 'Loosen a tight style', kind: 'conditional',
          action: 'Release styles that pull or feel uncomfortable.',
          why: 'Repeated tension can damage hair. Loosening a tight style reduces pulling.',
          basis: 'guidance', source: 'styling',
        },
        {
          id: 'overnight-waves', title: 'Keep waves in shape overnight', kind: 'optional',
          action: 'Try a silk or satin pillowcase, or tuck your hair loosely into a sleep bonnet. Choose a fit that feels comfortable along your hairline.',
          why: 'Try one option at a time and see whether you wake up with fewer tangles and more defined waves.',
          basis: 'preference', supplies: ['pillowcase', 'bonnet'],
        },
      ],
    },
    {
      id: 'periodic', timing: 'From shampoo to dry curls', steps: [
        {
          id: 'wash', title: 'Wash the scalp', kind: 'core',
          action: 'Wash when your scalp feels oily or dirty. Every other day can work if needed. Massage shampoo into the scalp and let the rinse water carry it through the lengths without scrubbing them.',
          why: 'Shampoo lifts oil and product buildup. Concentrating it on the scalp avoids unnecessary washing along the lengths.',
          basis: 'guidance', source: 'hair', supplies: ['shampoo'],
        },
        {
          id: 'condition', title: 'Condition the lengths', kind: 'core',
          action: 'Smooth rinse-out conditioner over wet lengths, concentrating on the ends. For curls, work through tangles with fingers or a wide-tooth comb from the tips upward. Rinse as directed.',
          why: 'Conditioner helps smooth strands and makes them easier to detangle.',
          basis: 'guidance', source: 'hair', supplies: ['conditioner', 'comb'],
        },
        {
          id: 'blot', title: 'Squeeze out excess water', kind: 'core',
          action: 'Gently squeeze the lengths in a soft towel or T-shirt. One clean towel is fine. After the gym, dampen any sections that dried on the walk home before styling.',
          why: 'Blotting avoids rough rubbing and keeps the curls together.',
          basis: 'guidance', source: 'hair', supplies: ['towel'],
        },
        {
          id: 'style-curls', title: 'Choose where to apply mousse', kind: 'optional',
          action: 'For loose waves, dab a little mousse at the damp fringe roots. Glide what is left over the outer waves at the temples. For tighter curls, cup the ends and gently squeeze up.',
          why: 'Mousse can help the lifted fringe hold its shape. If the ends feel dry, try a little leave-in there. If waves unravel later, test a thin layer of gel on just those strands next time.',
          basis: 'preference', supplies: ['leave-in', 'mousse', 'gel'],
        },
        {
          id: 'dry', title: 'Dry gently', kind: 'core',
          action: 'Clip the fringe roots for lift. Air-dry or use heat protectant as directed and diffuse on low heat and speed. Wait until the roots and inner layers are dry before releasing the clips and separating waves.',
          why: 'Lower heat helps limit damage. A gentle airflow helps keep curls together.',
          basis: 'guidance', source: 'hair', supplies: ['diffuser', 'clips', 'heat-protectant'],
        },
      ],
    },
    {
      id: 'as-needed', timing: 'For tangles, trims, sunny days or hair-loss concerns', steps: [
        {
          id: 'sunny-days', title: 'Use a UV spray for hair', kind: 'optional',
          action: 'If you plan to spend hours in strong sun, apply the spray to your hair as directed on the label.',
          why: 'You might want this extra step for a beach day or a long hike. You can skip it on ordinary days.',
          precaution: 'Do not rely on hair spray to protect exposed scalp. Cover your part with a hat.',
          basis: 'preference', supplies: ['uv-spray'],
        },
        {
          id: 'detangle', title: 'Detangle from the ends', kind: 'conditional',
          action: 'Use a wide-tooth comb gently, starting at the ends.',
          why: 'Working up gradually helps loosen knots without pulling through them. Dampness and conditioner may help, depending on your texture.',
          precaution: 'Pause if the comb catches or your scalp hurts. How wet to work depends on your hair texture.',
          basis: 'guidance', source: 'hair', supplies: ['comb'],
        },
        {
          id: 'ends', title: 'Check the ends before a trim', kind: 'conditional',
          action: 'Look at a few dry tips in daylight against a contrasting background. Check for individual strands that fork or fray. If you see short snapped pieces, note where the hair catches or rubs.',
          why: 'Flyaways alone tell you little about breakage. If you like the shape tied back and the tips look intact, keep growing it. For recurring splits and snagging, ask for a small trim that preserves the length.',
          basis: 'preference',
        },
        {
          id: 'hair-loss-monitor', title: 'Photograph hairline and crown every three months', kind: 'optional',
          action: 'Take baseline photos of the front hairline, both temples and crown. Repeat about every three months with dry hair, consistent lighting, angles and distance. Compare with earlier photos kept privately.',
          why: 'A practical, free monitoring strategy can help identify gradual changes. Pattern hair loss can involve thinning without noticeable shedding; the three-month interval is a personal monitoring preference, not a diagnostic test.',
          precaution: 'Look for progressive temple recession, reduced density or increasingly fine hairs. Do not wait for the next photo check if changes are rapid or concerning.',
          basis: 'preference', source: 'hairLoss',
        },
        {
          id: 'hair-loss-assessment', title: 'Assess before treating hair loss', kind: 'conditional',
          action: 'Keep any planned scalp assessment and ask whether dermoscopy or trichoscopy would help distinguish a stable hairline from early pattern hair loss. If photos show progression, arrange a clinical review even without excessive shedding.',
          why: 'Identifying the cause helps avoid unnecessary treatment and detect progressive hair loss early.',
          precaution: 'Seek medical assessment sooner for sudden, patchy or rapidly progressing loss, scalp pain or inflammation.',
          basis: 'guidance', source: 'hairLoss',
        },
        {
          id: 'minoxidil-decision', title: 'Defer minoxidil unless indicated', kind: 'conditional',
          action: 'Do not buy or start minoxidil solely as a precaution when hair loss is unconfirmed. Reconsider with a clinician if androgenetic hair loss is identified or there is convincing progression.',
          why: 'Observation avoids an unnecessary recurring expense. If pattern hair loss is present, earlier treatment may preserve more hair; minoxidil generally requires ongoing use to maintain its benefit.',
          precaution: 'Discuss relevant medical history and side effects with a clinician or pharmacist before starting. Do not use minoxidil as a substitute for assessing unexplained hair loss.',
          basis: 'guidance', source: 'hairLossTreatment',
        },
      ],
    },
  ],
  experiment: {
    id: 'ponytail-height', title: 'How high should the ponytail sit?',
    hypothesis: 'A slightly higher tail will give the crown more lift while keeping the neck clear.',
    variable: 'Compare the usual tie position with 3–5 cm higher. Keep the same front curls, tie and products.',
    prompt: 'Check the side profile, fullness at the temples and comfort after a few hours. Which height would you wear again?',
    stop: 'Loosen or remove the tie if it pulls or feels uncomfortable.',
  },
  escalation: 'Arrange a clinical scalp assessment for progressive thinning or a receding hairline, even without excess shedding. Seek help promptly for sudden, patchy or rapid loss, pain or persistent scalp irritation. Do not wait for severe loss before seeking advice.',
} satisfies CareModule<(typeof hairInventory)[number]['id']>;

const nailInventory = [
  { id: 'cream', title: 'Hand moisturizer', kind: 'Product' },
  { id: 'clippers', title: 'Nail clippers', kind: 'Equipment' },
  { id: 'file', title: 'Emery board', kind: 'Equipment' },
  { id: 'polish', title: 'Regular polish and coats', kind: 'Product' },
  { id: 'remover', title: 'Regular polish remover', kind: 'Product' },
] as const satisfies readonly Supply[];

const nails = {
  id: 'nails',
  title: 'Nails',
  subtitle: 'Care for your hands and nails, with room to try a finish you like.',
  inventory: nailInventory,
  routines: [
    {
      id: 'morning', timing: 'After washing your hands', steps: [
        {
          id: 'clean', title: 'Dry around the nails', kind: 'core',
          action: 'Dry your fingertips and around the nails after washing.',
          why: 'Keeping nails clean and dry is a basic part of nail hygiene.',
          basis: 'guidance', source: 'nails',
        },
      ],
    },
    {
      id: 'evening', timing: 'After your last hand wash', steps: [
        {
          id: 'moisturize', title: 'Moisturize hands and nails', kind: 'core',
          action: 'Massage a hand moisturizer around the nails and cuticles.',
          why: 'Moisturizing after washing helps with dryness.',
          basis: 'guidance', source: 'nails', supplies: ['cream'],
        },
      ],
    },
    {
      id: 'periodic', timing: 'When you want to trim or polish', steps: [
        {
          id: 'shape', title: 'Trim and smooth the edges', kind: 'conditional',
          action: 'Trim fingernails almost straight across and file snags.',
          why: 'Smooth edges are less likely to catch on fabric.',
          precaution: 'Leave cuticles intact. Avoid cutting or forcing them back.',
          basis: 'guidance', source: 'nails', supplies: ['clippers', 'file'],
        },
        {
          id: 'polish', title: 'Try one accent nail', kind: 'optional',
          action: 'Try ordinary black polish on the left little finger. Keep the other nine nails neatly filed and natural. Follow the label for base, colour and top coat.',
          why: 'A single dark nail can work with a T-shirt or a suit. Try cobalt to echo a hair ribbon, or burgundy for a softer accent.',
          precaution: 'Use ordinary polish as directed and stop if it irritates your skin.',
          basis: 'preference', supplies: ['polish'],
        },
      ],
    },
    {
      id: 'as-needed', timing: 'When you want to remove polish', steps: [
        {
          id: 'remove', title: 'Remove regular polish', kind: 'conditional',
          action: 'Follow the remover label, then moisturize.',
          why: 'Polish remover can dry out the nails. Moisturizing afterward helps with dryness.',
          precaution: 'Avoid scraping or peeling the polish off.',
          basis: 'guidance', source: 'manicure', supplies: ['remover', 'cream'],
        },
      ],
    },
  ],
  experiment: {
    id: 'nails-finish', title: 'One black nail or all natural?',
    hypothesis: 'A small black accent will feel like me even on a casual day.',
    variable: 'Leave all nails bare, then paint only the left little fingernail black.',
    prompt: 'Try the same hoodie in both photos. Which look feels right when writing, typing or holding a cup? How much upkeep does it take?',
    stop: 'Stop if a product causes irritation or discomfort.',
  },
  escalation: 'Ask a dermatologist about unexplained nail changes, swelling or pain.',
} satisfies CareModule<(typeof nailInventory)[number]['id']>;

const faceInventory = [
  { id: 'cleanser', title: 'Gentle cleanser', kind: 'Product' },
  { id: 'moisturizer', title: 'Face moisturizer', kind: 'Product' },
  { id: 'sunscreen', title: 'Broad-spectrum SPF 30+ sunscreen', kind: 'Product' },
  { id: 'towel', title: 'Soft face towel', kind: 'Equipment' },
  { id: 'acne-treatment', title: 'Basiron AC 5% gel (benzoyl peroxide)', kind: 'Product' },
  { id: 'pillowcase', title: 'Clean pillowcases', kind: 'Equipment' },
] as const satisfies readonly Supply[];

const face = {
  id: 'face',
  title: 'Face',
  subtitle: 'Gentle daily skincare, evidence-based acne treatment when needed, and realistic expectations for clear skin.',
  inventory: faceInventory,
  routines: [
    {
      id: 'morning', timing: 'Before heading out', steps: [
        {
          id: 'morning-cleanse', title: 'Cleanse gently', kind: 'core',
          action: 'Use a gentle cleanser and lukewarm water. Pat dry.',
          why: 'Gentle washing removes surface buildup. Scrubbing can irritate the skin.',
          basis: 'guidance', source: 'face', supplies: ['cleanser', 'towel'],
        },
        {
          id: 'morning-moisturize', title: 'Apply moisturizer', kind: 'core',
          action: 'Smooth moisturizer over skin that is still slightly damp.',
          why: 'Moisturizer helps hold water in the skin.',
          basis: 'guidance', source: 'skin', supplies: ['moisturizer'],
        },
        {
          id: 'protect', title: 'Apply sunscreen', kind: 'core',
          action: 'Before going outdoors, use broad-spectrum, water-resistant SPF 30 or higher on exposed skin.',
          why: 'Sunscreen helps protect against ultraviolet rays. Include the ears and neck if they are exposed.',
          precaution: 'Follow label directions and use shade or protective clothing as well.',
          basis: 'guidance', source: 'sun', supplies: ['sunscreen'],
        },
      ],
    },
    {
      id: 'evening', timing: 'At the end of the day', steps: [
        {
          id: 'evening-cleanse', title: 'Wash off the day', kind: 'core',
          action: 'Cleanse gently to remove sunscreen and daily buildup.',
          why: 'Cleansing removes surface buildup without the friction of scrubbing.',
          basis: 'guidance', source: 'face', supplies: ['cleanser', 'towel'],
        },
        {
          id: 'treat-acne', title: 'Apply acne treatment if needed', kind: 'conditional',
          action: 'Basiron-first routine for mild acne: apply a thin layer of Basiron AC 5% leave-on gel to clean, dry acne-affected skin once each evening, following the package instructions. Use every other evening if irritation requires a gentler start. This is for the gel, not the Wash formulation.',
          why: 'Benzoyl peroxide treats acne-associated bacteria and inflammation. An OTC trial can be a reasonable, lower-cost first option when a clinician considers it suitable.',
          precaution: 'Avoid eyes, lips and damaged skin. It may cause dryness and bleach hair or fabrics. Reduce frequency if irritated; stop and seek advice for severe reactions. Do not combine with Epiduo unless specifically directed by a clinician: Epiduo already contains benzoyl peroxide.',
          basis: 'guidance', source: 'acne', supplies: ['acne-treatment'],
        },
        {
          id: 'evening-moisturize', title: 'Moisturize after washing', kind: 'core',
          action: 'Once Basiron has dried, apply a lightweight, non-comedogenic moisturizer (such as CeraVe Moisturising Lotion). Moisturizer is generally compatible with Basiron and Epiduo; avoid irritating or pore-clogging products.',
          why: 'Moisturizer supports the skin barrier and helps manage treatment-related dryness.',
          basis: 'guidance', source: 'skin', supplies: ['moisturizer'],
        },
      ],
    },
    {
      id: 'periodic', timing: 'Every few days, weekly, or at treatment review', steps: [
        {
          id: 'change-pillowcase', title: 'Change pillowcases', kind: 'optional',
          action: 'Try a fresh pillowcase every 3–4 days, or sooner if sweaty or soiled. Ordinary cotton is fine; white fabric is convenient with benzoyl peroxide.',
          why: 'Hair-product residue and oil can accumulate on fabric. This interval is a practical hygiene preference, not a proven acne treatment or an evidence-based optimal frequency.',
          basis: 'preference', source: 'acneHair', supplies: ['pillowcase'],
        },
        {
          id: 'wash-linens', title: 'Refresh bedding and face towels', kind: 'optional',
          action: 'As a practical starting point, change sheets and duvet covers every 1–2 weeks and face towels every 2–3 days, or sooner if dirty.',
          why: 'Regular laundering removes sweat and product residue. There is limited evidence that extra laundering alone clears acne.',
          basis: 'preference', supplies: ['towel'],
        },
        {
          id: 'review-acne', title: 'Review acne progress', kind: 'conditional',
          action: 'Weeks 1–2: monitor tolerance. Week 4: compare the frequency of new pimples. Week 6: if there is no meaningful improvement, contact a healthcare centre. If improving, continue as directed and reassess at 8–12 weeks.',
          why: 'Acne treatment takes time. Occasional pimples can occur even after successful treatment; judge the overall trend rather than individual spots.',
          precaution: 'If Basiron is insufficient, discuss switching to prescription Epiduo (adapalene plus benzoyl peroxide) with a clinician rather than layering the two treatments. Seek help sooner for deep painful lesions, scarring or worsening acne.',
          basis: 'guidance', source: 'acneGuideline',
        },
      ],
    },
    {
      id: 'as-needed', timing: 'Outdoors, during breakouts or after clearance', steps: [
        {
          id: 'avoid-picking', title: 'Avoid picking or scrubbing', kind: 'conditional',
          action: 'Leave pimples alone, wash gently and keep oily hair products away from acne-prone skin. Choose non-comedogenic skin products.',
          why: 'Picking can increase inflammation and scarring. Some hair and skin products can contribute to breakouts.',
          basis: 'guidance', source: 'acneHabits',
        },
        {
          id: 'lifestyle-acne', title: 'Support skin health without extreme restrictions', kind: 'optional',
          action: 'Maintain balanced meals, adequate sleep and manageable stress. Avoid eliminating whole food groups solely to treat acne.',
          why: 'Acne involves oil production, blocked follicles, bacteria and inflammation. Lifestyle may influence it, but evidence is insufficient to recommend a specific acne diet; hygiene alone is not a substitute for treatment.',
          basis: 'guidance', source: 'acneGuideline',
        },
        {
          id: 'acne-maintenance', title: 'Reassess treatment once acne clears', kind: 'conditional',
          action: 'Aim for generally clear, comfortable skin rather than a lifetime with zero pimples. Discuss maintenance with a clinician if acne repeatedly returns.',
          why: 'Maintenance medication is not necessary for everyone after clearance; frequent relapses can justify continued treatment.',
          basis: 'guidance', source: 'acneGuideline',
        },
        {
          id: 'reapply', title: 'Reapply sunscreen outdoors', kind: 'conditional',
          action: 'Reapply about every two hours outdoors and after swimming or sweating.',
          why: 'Sunscreen wears off over time and can wash away with water or sweat.',
          basis: 'guidance', source: 'sun', supplies: ['sunscreen'],
        },
      ],
    },
  ],
  experiment: {
    id: 'face-routine-cue', title: 'An evening routine cue',
    hypothesis: 'Doing face care after brushing my teeth will make the routine easier to remember.',
    variable: 'The cue for starting the evening routine.',
    prompt: 'Compare how easy the cue was to remember and how well it fit your evening.',
    stop: 'Stop using the cue if it makes the routine harder to fit in.',
  },
  escalation: 'Contact a healthcare centre for acne that does not improve after six weeks of OTC treatment, deep painful lesions, scarring, significant distress, or persistent irritation. This routine is general information, not a diagnosis or personalized prescription.',
} satisfies CareModule<(typeof faceInventory)[number]['id']>;


const entInventory = [
  { id: 'rinse-device', title: 'Nasal rinse bottle or syringe', kind: 'Equipment' },
  { id: 'saline', title: 'Saline rinse solution or sachets', kind: 'Product' },
  { id: 'safe-water', title: 'Sterile, distilled or boiled and cooled water', kind: 'Product' },
] as const satisfies readonly Supply[];

const ent = {
  id: 'ent',
  title: 'Nose & sinuses',
  subtitle: 'Personal care for chronic rhinosinusitis and enlarged nasal turbinates. RF treatment on September and November 2026 improved breathing after each procedure; a right-sided adhesion was removed during the second treatment. By 23 December, congestion, sleep, fatigue and headaches had improved. Congestion still varies on both sides. Sinus pressure, reduced smell and recurrent nasal secretions remain concerns. My doctor advised continuing saline rinses and waiting another month or two. I’m seeking a second ENT opinion.',
  inventory: entInventory,
  routines: [
    {
      id: 'morning', timing: 'After waking, if recommended by your clinician', steps: [
        {
          id: 'morning-rinse', title: 'Rinse gently with saline', kind: 'core',
          action: 'Use saline and the recommended rinse technique. Prepare it with sterile or distilled water, or water that has been boiled and cooled. Follow the postoperative instructions if recovering from a procedure.',
          why: 'Saline irrigation can loosen mucus and crusts and relieve chronic nasal symptoms.',
          precaution: 'Do not force a rinse through an obstructed or painful nose. Clean and air-dry the device according to its instructions.',
          basis: 'guidance', source: 'rinse', supplies: ['rinse-device', 'saline', 'safe-water'],
        },
      ],
    },
    {
      id: 'evening', timing: 'Before bed, if recommended', steps: [
        {
          id: 'evening-rinse', title: 'Repeat the saline rinse', kind: 'core',
          action: 'Repeat gentle saline irrigation if the clinician recommends twice-daily rinsing.',
          why: 'Regular irrigation may help manage chronic rhinosinusitis symptoms.',
          precaution: 'Do not add medications, oils or other substances to the rinse unless prescribed.',
          basis: 'guidance', source: 'chronicSinus', supplies: ['rinse-device', 'saline', 'safe-water'],
        },
      ],
    },
    {
      id: 'periodic', timing: 'Weekly or before a scheduled clinical review', steps: [
        {
          id: 'symptom-review', title: 'Review the overall symptom trend', kind: 'optional',
          action: 'Briefly compare overall nasal breathing, tenderness or pressure, sense of smell and both types of secretion with the previous week: (1) colored, sometimes firm material mainly during rinsing or in the morning, which began after RF; (2) ordinary intermittent nasal mucus throughout the day, which was present before RF. There is currently no noticeable left-right difference; note any new persistent asymmetry if it develops.',
          why: 'Trends are more useful than repeatedly testing airflow throughout the day. Crusts and colored mucus alone do not prove infection, successful sinus drainage or recovery.',
          precaution: 'Avoid pressing on tender areas or pulling out crusts. Do not delay medical care to finish a monitoring period.',
          basis: 'preference', source: 'turbinate',
        },
        {
          id: 'ordinary-hygiene', title: 'Maintain ordinary indoor hygiene', kind: 'optional',
          action: 'Ventilate the bedroom, clean dust regularly and launder bedding as usual. Avoid smoke and irritating fragrances.',
          why: 'Reducing irritant exposure is different from rinsing out particles already in the nose. Special allergy equipment is not automatically needed.',
          basis: 'preference',
        },
      ],
    },
    {
      id: 'as-needed', timing: 'During recovery or at ENT follow-up', steps: [
        {
          id: 'vimera-response', title: 'Review the Vimera Lund reply', kind: 'conditional',
          action: 'Open the 14 December reply from Vimera Lund in 1177 and check for follow-up instructions. Keep this separate from the new referral to Vimera Skurup.',
          why: 'Review the response to both RF procedures, healing and remaining symptoms.',
          basis: 'preference',
        },
        {
          id: 'lund-provider-response', title: 'Check Lund’s reply about an independent assessment', kind: 'conditional',
          action: 'Check 1177 for a reply to the 23 December message. If there is no answer by 29 December, follow up with Lund. Record the provider and any appointment date before marking this complete.',
          why: 'A separate assessment can help clarify the underlying diagnosis and longer-term treatment options. The question left the Skurup referral in place.',
          basis: 'preference',
        },
        {
          id: 'bring-imaging', title: 'Bring previous sinus imaging', kind: 'conditional',
          action: 'Bring the June 2026 CT images or CD from Ukraine and the written radiology report if available. Ask the clinician to review these alongside the current examination.',
          why: 'The original written report was not available at the July 2026 visit; the reported dental contribution and cysts need clarification.',
          basis: 'preference',
        },
        {
          id: 'medication-review', title: 'Confirm the anti-inflammatory treatment plan', kind: 'conditional',
          action: 'Mometasone was previously used and then paused on the treating clinician’s instructions. Ask whether and when to restart it as part of the long-term anti-inflammatory plan; do not restart independently.',
          why: 'Nasal steroids can treat inflammation, while radiofrequency treatment primarily reduces turbinate volume.',
          basis: 'guidance', source: 'sinus',
        },
        {
          id: 'ent-review', title: 'Review persistent symptoms with ENT', kind: 'conditional',
          action: 'Discuss persistent variable congestion, pressure, reduced smell and both types of nasal secretions. Ask about healing, remaining turbinate enlargement, recurrent adhesions, crusting, polyps and visible inflammation or discharge. Ask whether nasal endoscopy is appropriate and what it shows.',
          why: 'Persistent symptoms can have several causes. Another radiofrequency procedure should depend on examination and expected benefit, not a predetermined number of treatments.',
          basis: 'guidance', source: 'turbinate',
        },
        {
          id: 'ct-review', title: 'Ask whether a new low-dose sinus CT is justified', kind: 'conditional',
          action: 'After clinical examination, ask whether a new low-dose sinus CT would clarify persistent symptoms, sinus inflammation, drainage pathways or the suspected dental origin and whether comparing it with the June 2026 scan would change management.',
          why: 'Endoscopy can assess the nasal cavity, whereas CT can show the sinuses. A repeat CT is not automatically needed after RF; the clinician should weigh benefit and radiation exposure.',
          basis: 'guidance', source: 'sinus',
        },
        {
          id: 'cause-review', title: 'Clarify the underlying cause before further treatment', kind: 'conditional',
          action: 'Previous Phadiatop screening was negative. A June 2026 sinus CT raised suspicion of right-sided dental-related sinusitis, but the cause is unconfirmed. A subsequent dental check found no decay, according to the patient. Discuss whether review of the existing imaging or targeted root assessment is warranted; a cavity check alone cannot exclude all root-related disease. Avoid repeating allergy tests or pursuing dental treatment without a clinical indication.',
          why: 'Long-term management depends on the underlying cause, and sinus disease may persist despite better nasal airflow.',
          basis: 'guidance', source: 'sinus',
        },
        {
          id: 'long-term-plan', title: 'Agree on a long-term treatment and follow-up plan', kind: 'conditional',
          action: 'Ask what the clinician thinks is causing the remaining symptoms, whether smell testing is useful, whether to continue twice-daily saline, whether a third RF or other treatment is justified, and when to review progress. Ask how to reduce recurrence and what to do if symptoms worsen.',
          why: 'Improved airflow does not establish that sinus inflammation has resolved. Long-term symptom control is the aim; permanent cure cannot be guaranteed.',
          basis: 'guidance', source: 'sinus',
        },
      ],
    },
  ],
  experiment: {
    id: 'ent-routine-cue', title: 'A consistent reminder for prescribed nasal care',
    hypothesis: 'Linking the prescribed rinse to an existing morning or evening habit will help me remember it.',
    variable: 'The reminder cue only; keep the prescribed treatment and frequency unchanged.',
    prompt: 'Compare how easy the reminder was to follow. Do not use this experiment to test medication changes or delay medical review.',
    stop: 'Stop the rinse and ask for advice if it causes significant pain or bleeding; follow the treating clinician’s instructions.',
  },
  escalation: 'Contact the ENT clinic promptly if postoperative pain, obstruction or bleeding increases, or fever develops. Seek urgent medical assessment for eye swelling, vision changes, severe headache, marked illness or heavy bleeding. Persistent one-sided symptoms or reduced smell warrant follow-up. This is general information, not an individualized treatment plan.',
} satisfies CareModule<(typeof entInventory)[number]['id']>;

export const modules: readonly CareModule[] = [hair, nails, face, ent];

