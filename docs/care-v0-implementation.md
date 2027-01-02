# ESHKERE Care v0 implementation

Care is a static Astro workspace at `/care/` under the configured base path. Its entry in Universe is **Health Core → Physical → ESHKERE Care**. The WebGL map and the text index use the same destination. The return link goes to the Universe homepage, where the existing view switcher is available. The route, styles and client enhancement live within the Care feature. The Universe renderer and Current Source pipeline use their existing code paths.

## Routine maps

Hair, Nails and Face use the same four cadence lanes. Source order drives the sequence. Text identifies core, optional and as-needed steps, and a dashed connector leads to the next optional step. Each step offers a short rationale and, where applicable, a supply list, precautions and a public source. Health guidance and preferences use distinct labels. Face starts with general care and directs persistent or specific concerns to a dermatologist.

The content model holds stable module, cadence, step, supply and experiment IDs. A step's supply IDs refer to that module's inventory. Astro renders all three modules and native disclosures in HTML. JavaScript adds active-module navigation with shareable fragments, completion controls and inventory status. Without JavaScript, module links jump to readable maps and templates.

## Hair continuity · 2027-01-02

Use [Hair](https://vaigotakuthescientist.github.io/eshkere/care/#hair) for the daily routine and [Frizz & hold](https://vaigotakuthescientist.github.io/eshkere/care/#hair-hold) for styling, troubleshooting and the Swedish salon request. This is a public reference. Keep original screenshots and personal trial photos out of new commits unless requested.

- **Observed / reported, 25–28 December.** Light, long waves with stronger curls underneath. The crown and temples show more flyaways while the lower curls can already look defined. He detangles with conditioner and already avoids dry brushing. Flyaways alone do not establish damage. Preserve volume at the roots.
- **Preference, 1 January.** Adapt Юечка’s silhouette to his own waves. Of the five new screenshots, the third shows the airy, separated fringe and the fourth shows the overall outline. Keep the crown rounded, sweep out around the cheekbones, narrow at the neck and taper the ends gently. Preserve enough length for one low ponytail and the Chinese Prince half-up style. Allow for shrinkage, especially at the fringe. Show the Swedish text with the reference at the salon.
- **Long, low-volume option, 2 January.** He especially likes the long, low-volume hair in the [latest illustrations](https://vaigotakuthescientist.github.io/eshkere/care/gallery/#blue). He describes his current hair as shorter and fuller. For future illustrations, let the waves fall close to the sides with a little movement at the fringe. Keep this option alongside the fuller Юечка look. A low tie gathers the hair in Prism, so compare with On repeat to see the loose shape.
- **[One cut to try](https://vaigotakuthescientist.github.io/eshkere/care/#hair-plan), 2 January.** He sees the same haircut in [Paper crane](../public/care/gallery/paper-crane.png), [Kinetic](../public/care/gallery/kinetic.png) and [Night signal](../public/care/gallery/night-signal.png). Count them as a single long-hair option. The styling changes between silver clips, a low tie with a burgundy ribbon and a blue ribbon. Aim for long, softly falling waves, less width at the sides, slight crown lift and an airy fringe around the brows. The illustrations leave the exact layers and back view open. The plan includes Swedish wording for this option separately from the fuller Юечка styling.
- **[Long-to-short plan](https://vaigotakuthescientist.github.io/eshkere/care/#hair-plan), 2 January.** The long phase includes Юечка and Chinese Prince. He wants to try both Тёмный Принц and Влад at roughly the same intermediate length by his estimate. Compare the fringe, temples and nape before advising which to try first. MACAN is one possible shorter reference. No cut or order is final.
- **Влад, 2 January.** The user selected [frame 4](../public/care/hair/vlad-frame-4.webp) for the plan. Its crop shows the crown, fringe and neck without the stream chat or ad overlays. Keep the other three frames off the site unless requested. Frame 3 shows the longer nape in profile. Use “short wolf cut with a longer nape” as a visual description. The exact layering and back outline are unclear. Swedish wording is in the plan.
- **Visuals for every hairstyle.** Include at least one photo, illustration or sketch beside every current and future look in [the plan](https://vaigotakuthescientist.github.io/eshkere/care/#hair-plan). Link to the larger version and distinguish camera images from generated studies. The sketches for Тёмный Принц and MACAN illustrate possible interpretations using [Forbes](https://30-under-30.forbes.ru/2026/557865-artem-bondarev-temnyj-princ) and [Celeb Rental](https://celebrental.ru/katalog-artistov/artistyi/macan/) as visual references. These specific versions are suggestions.
- **Options discussed.** Natural waves for everyday wear. For occasional closer styling, start with a round brush on the front pieces. A flat iron or a styled wig was a possibility he asked about. No purchase or regular straightening plan was agreed.
- **Routine.** One towel at the gym, gentle blotting, then style at home after the five-minute walk. Mousse, heat protectant and a diffuser have come up before. Verify product labels if exact hold or application matters. Clips, gel, flexible spray and satin accessories are options, with ownership unconfirmed.
- **Open question.** What loses shape first and when? Start with a little mousse at the fringe and on the outer waves. Change one thing at a time. Try gel on damp sections if the waves unravel, or flexible spray on the dry fringe if only the lift drops. Compare right after drying, after four hours and the next morning. No results reported yet.

### [Vaigotaku the Scientist](https://vaigotakuthescientist.github.io/eshkere/care/#hair-scientist) · 1 January 2027

The user wants a sweet, serious young scientist look. Start with the suits Cillian Murphy wore as Thomas Shelby and Oppenheimer, soften the fit and add anime styling with a restrained cyberpunk accent. Keep long, deliberately tousled waves with controlled lift, translucent smoke-grey or brightly coloured frames, a blue stripe under one eye and optional ribbon. A full suit may have to wait until after summer work. Try the styling first.

The [first study](../public/care/hair/scientist-cobalt.png) is a look he would wear. He found it cooler than his original idea and the illustrated legs longer than his own. The [softer study](../public/care/hair/scientist-soft.png) explores a bow and a knitted waistcoat. Both are illustrations. The original Russian wording is preserved verbatim in a collapsed footnote in [Scientist.astro](../src/components/care/Scientist.astro).

For a separate Shelby cosplay, keep his own long curls with the cap and three-piece suit. A short cut was never the goal of that request. Keep the Юечка reference and a tentative result on his own texture distinct.

### [Style gallery](https://vaigotakuthescientist.github.io/eshkere/care/gallery/)

Keep the gallery on its own page with a single quiet link in Scientist. It collects the generated looks from this series, including the initial short-haired Shelby costume study and the two Юечка portraits. The short-haired version is costume reference only. The new scientist variations explore burgundy velvet and tweed, cream and sage tailoring, and midnight pinstripes. They are proposals. The user has not selected a favourite or committed to a purchase.

The gallery uses lightweight WebP previews and links to original PNG files. Keep the two existing illustrated originals in their current paths. Add future looks to the appropriate group in [gallery.astro](../src/pages/care/gallery.astro).

### Everyday clothes first · 1 January 2027

He liked all three earlier variations (Reading room, Glasshouse and After the lecture). The guiding idea is **classic + anime**. Colour, era and level of formality can vary. Cyberpunk touches, the scientist theme and a blue cheek line are optional.

- Current priority is a few soft, comfortable, cute, understated everyday T-shirts and zip hoodies. He may browse second-hand for tailored pieces later, possibly after summer work. No shopping deadline, fixed budget or monitoring schedule was set.
- He is considering a simple signature manicure. Try the left little fingernail in black with the other nine neat and natural. The hand is a working interpretation of his example. This is an idea to test, not a confirmed habit. [Preview colours](https://vaigotakuthescientist.github.io/eshkere/care/#hair-accent) and see [Nails](https://vaigotakuthescientist.github.io/eshkere/care/#nails-periodic).
- Start with one change at a time, such as a pair of small silver slides at one temple, one ribbon over a soft hair tie or an accent nail. Compare with the same everyday outfit. When browsing, use the fit of the brown pinstriped Weekday Nate trousers he tried as a reference. Check measurements and the full cost before buying.
- [Three new studies](https://vaigotakuthescientist.github.io/eshkere/care/gallery/#classics) explore an everyday zip hoodie, a plum waistcoat for evening and a rolled-sleeve shirt for studying. These are ideas to compare. The user has not selected or bought an outfit.

### [Gray suit studies](https://vaigotakuthescientist.github.io/eshkere/care/gallery/#gray)

The user picked the soft Observatory illustration as the reference for a gray suit. Keep the chestnut waves, cobalt ribbon, round glasses and blue cheek accent consistent for comparison. Silver mist keeps the powder-blue knitted vest. Dove gray pairs checked tailoring with a rose tie and tuning-fork pin. Graphite eclipse pairs charcoal double-breasted tailoring with a black velvet bow and Saturn pin. These are exploratory variations. No favorite shade or purchase has been confirmed.

### [Cobalt details](https://vaigotakuthescientist.github.io/eshkere/care/gallery/#blue)

Use clearly blue eyes in future portraits. Earlier illustrations got the eye color wrong. Keep the glasses transparent enough to see the irises. In Prism, charcoal herringbone frames a baby-blue knit and a low ribbon. On repeat translates the look to a cream zip cardigan, two blue clips and loose waves for everyday wear. Aurora prince revisits the Chinese prince hairstyle with a silver hairpin and long ribbons. Treat these as experiments.

### [Full length](https://vaigotakuthescientist.github.io/eshkere/care/gallery/#full-length)

For future full-body illustrations, use his stated height of 182 cm as a guide and keep leg length natural. Winter tram and Lunar lab show the entire outfit from a level viewpoint. These are stylized interpretations. Exact body proportions cannot be inferred from height alone.

Three more full-length looks explore different settings. Paper crane pairs a zip hoodie with pleated trousers for everyday wear. Kinetic repeats the burgundy of the knitted vest in the hair ribbon. Night signal brings the cobalt trim and the musician persona into a recording studio. These are styling ideas to compare.

## Decisions for review

- **When should completion roll over?** The brief leaves timing and scheduling open. In this version, people uncheck steps or clear a cadence when they want to start again. There is no automatic day boundary.
- **Should an experiment last across visits?** An editable template and a storage boundary limited to completion and ownership leave cross-visit experiment continuity open. Each module has one editable page draft, with a hypothesis, one changed variable, qualitative observations, an evaluation date and stop criteria. A future decision about continuity needs to address where observations can live and who can access them.

Only step completion and owned/planned inventory choices go into `eshkere.care.v0` in browser storage. Saved choices are keyed by module and authored ID. The page explains shared-browser visibility and offers a confirmed reset for Care state. If storage is unavailable, a visitor can use the controls for the current page. Experiment fields have no submission or storage path in the app.

## Verification

Run `npm run check`, `npm run build` and `npm run test:source`. Then run `npm run preview` and `npm run test:care` in a separate terminal. `BASE_URL` defaults to `http://localhost:4321/eshkere`. Set `SCREENSHOT_DIR` to capture review images. `npm run test:ui` exercises the existing site and Universe against the same server.

The focused browser check covers keyboard interaction, disclosures, module history, saved choices and scoped/global reset, draft isolation, blocked storage, mobile layout, readable maps without JavaScript, and navigation via the WebGL and no-WebGL Universe maps. Desktop and mobile scenarios use Chromium with reduced motion.

Review run passed `check`, `build`, `test:source`, `test:care` and the full `test:ui` suite. A separate `BASE_PATH=/` build confirmed that the Care entry and Universe return links work at the site root.

After the Universe camera update, `test:care` also checks that orbit, pan and wheel depth move the Care label while keeping Health Core → Physical selected, then opens Care and verifies completion persists. `test:orbit` separately verifies the camera against the development server.

## Screenshots

- [Hair on desktop, with a completed step and an open rationale](screenshots/care/hair-desktop.jpg)
- [Nails on desktop, with inventory and the editable experiment](screenshots/care/nails-template.jpg)
- [Face on mobile, with sunscreen guidance expanded](screenshots/care/face-mobile.jpg)

## Health notes

The separate [health page](../src/pages/care/health.astro) has six hash-addressable views. Plan opens by default. Swedish phone and booking text can be copied one message at a time. The Swedish visit checklist is printable and intentionally has no persistent storage. History, the Russian preparation questions and referral drafts remain available without JavaScript. Keep the older fragment redirects in [Care](../src/pages/care.astro) working.

The [continuity notes](care-health.md) are the dated GitHub reference requested for future conversations. Both the repository and the site are public. The personal health notes are an explicit user-requested exception to the original generic v0 prototype. This is not a private medical archive. Keep medical documents, personal correspondence, identifying numbers and new private logs out of the build. No page sends a message, records clinical outcomes or books an appointment.
