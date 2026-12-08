/**
 * Round 8 (direct UI update, Coach Training Portal Option B home page
 * redesign) — an Option-B-only real curriculum dataset, entirely separate
 * from `data/portal.ts`'s shared `modules` array.
 *
 * Why a separate file: `pathway.ts`'s old `PATHWAY_MODULES` sliced the first
 * 6 entries off the shared `modules` array, which `/training` (Option A)
 * also reads directly. Expanding that shared array to 11 items would have
 * changed Option A's module count too — a real behavior change to a portal
 * version this project has a hard standing rule never to touch. This file
 * gives Option B its own entry list (id/title/description/
 * estimatedMinutes/status/progress/cover colors) with no `slides` field —
 * this card style doesn't show slide composition, so there's nothing to
 * derive it from.
 *
 * New round — retitled/regrouped to match the project's updated curriculum
 * overview (3 named tiers: Foundational modules, Sleep modules, Practice
 * module), replacing the earlier flat 11-item list with 12 items in the same
 * relative order (the 7 Sleep-modules titles already matched the curriculum
 * doc exactly; only the first 4 — now the Foundational tier — needed
 * retitling, and a new 12th entry was added for the Practice tier). Ids on
 * the first 4 entries are intentionally left unchanged from their pre-rename
 * values (`portal-orientation`, `population-understanding`, etc.) even
 * though they no longer match their new titles verbatim — `pathway.ts`'s
 * `DEMO_PLAYER_REDIRECTS` keys off `population-understanding` specifically,
 * and renaming ids purely for cosmetic id/title symmetry risked silently
 * breaking that redirect for no real benefit (ids are internal keys, never
 * shown to a coach). See `MODULE_GROUPS` below for the tier grouping itself.
 *
 * Module 5 ("Understanding Sleep") is keyed `'understanding-sleep'` — the
 * one module Round 7 already built a full content player for for (previously
 * the Round 1-era `'sleep-basics'` id in `data/portal.ts`). See
 * `MODULE_PLAYER_ID` in `pathway.ts` and `MODULE_CONTENT` in
 * `data/moduleContent.ts`, both re-keyed to match.
 *
 * Demo status spread (forced-linear, `moduleState()` in `pathway.ts` derives
 * "current"/"upcoming" dynamically from whichever module is
 * first-incomplete — the `status` values below are the one source of truth
 * that drives it, not a hardcoded per-card visual state): module 1 ("Know
 * the project, know your client") completed; module 2 ("Your coaching
 * toolkit") not-started, making it the one reachable "current" module (the
 * first incomplete one); every module after it not-started, all
 * locked/upcoming since they sit after the first incomplete module.
 *
 * Consequence worth flagging: this puts module 5 ("Understanding Sleep" —
 * the one module Round 7 built a full content player for) behind the
 * forced-linear lock by default. It only becomes reachable once a coach
 * progresses through the rest of the Foundational tier first (or someone
 * manually adjusts demo status/localStorage) — not a bug, just where the
 * module currently sits in the real curriculum order per direct instruction.
 */

export type TrainingModuleV2Status = 'not-started' | 'in-progress' | 'completed'

export interface TrainingModuleV2 {
  id: string
  title: string
  description: string
  status: TrainingModuleV2Status
  /** 0–100; only meaningful for in-progress modules. */
  progress: number
  /** [wash, top-left bloom, bottom-right bloom] — same `moduleArt()` gradient
   *  wash technique every other module card in this app uses.
   *
   *  `image` is a real generated cover illustration where one exists, painted
   *  over the gradient rather than instead of it (see `moduleArt`). Only the
   *  one module with authored player content has one; the other ten keep the
   *  wash, which is deliberate — a cover invented for a module whose content
   *  does not exist yet would be the fabricated photography this app's own
   *  rules forbid. */
  cover: {
    colors: readonly [string, string, string]
    image?: string
    /** CSS `background-position` for the module overview's wide hero only,
     *  which shows a ~4:1 slice of a 16:9 cover. Set it when the centred slice
     *  would clip a face (never allowed, 2026-11-30); cards ignore it. */
    heroPosition?: string
  }
  estimatedMinutes: number
}

export const PATHWAY_MODULES_V2: TrainingModuleV2[] = [
  // ── The four review-hosting cards (Foundational tier) ──────────────────
  // Each hosts one real coaching module for review, in module order, through
  // `DEMO_PLAYER_REDIRECTS` in `pathway.ts`. The ids stay where they are:
  // they are code, keyed on by curriculum order, `moduleState()` and the
  // research seed; the titles, copy and covers move with the content.
  //
  // 2026-12-02 (direct instruction: "add it before module 6, remove any one
  // dummy module after 8"): Module 5 took card 1, Modules 6-8 moved down one
  // card each, and the last placeholder in this tier ("Onboarding and getting
  // set up") went, so the count stays 11. Every module still to come takes the
  // next placeholder after the last real card.
  {
    // Module 5 (`05. Modules/Module 5/Module 5.md`). Title from its Module
    // name row; description is its Core message, verbatim.
    id: 'portal-orientation',
    title: 'Understanding Sleep (Module 5)',
    description:
      'Understand the basics of how sleep works and why it is essential for health and wellbeing.',
    // `not-started`, not `completed`: the card is the way into content a
    // reviewer is meant to actually play, and `livePlayerStatus()` overrides
    // this from the real store the moment they do.
    status: 'not-started',
    progress: 0,
    cover: {
      // Redrawn 2026-12-02 with Module 5's cast, the father and his
      // daughter, standing at a window at dusk (the file is shared with the
      // Sleep-group `understanding-sleep` card).
      colors: ['#f3e4e2', '#c97b6e', '#e8b98f'],
      image: `${import.meta.env.BASE_URL}illustrations/modules/understanding-sleep-cover.webp`,
      // Faces sit at 26-50% of the height; a centred 4:1 slice cut the hair.
      heroPosition: 'center 30%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 6 (`05. Modules/Module 6/Module 6.md`), on card 1 until
    // 2026-12-02. Both strings are the source's own, from its MODULE SETUP
    // table — the description from "Core message". The "(Module N)" suffix
    // (2026-10-08, renamed 2026-11-20) says which card hosts the content and
    // which is the curriculum's own Sleep-group slot for the topic.
    id: 'population-understanding',
    title: 'The Building Blocks of Good Sleep (Module 6)',
    description:
      'Understand the key foundations of good, consistent sleep, what sleep drive is, and simple ways to strengthen your body\u2019s natural drive for sleep.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#1c2b4a', '#5b7fa6', '#f0d9a8'],
      image: `${import.meta.env.BASE_URL}illustrations/modules/building-blocks-cover.webp`,
      // Faces sit in the upper third; a centred 4:1 slice cut them at 1512px.
      heroPosition: 'center 18%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 7 (`05. Modules/Module 7/`), on card 2 from 2026-11-20 until
    // 2026-12-02. Title from its Module name row; description is its Core
    // message, verbatim.
    id: 'program-structure-onboarding',
    title: 'Retraining Your Brain Where to Sleep (Module 7)',
    description:
      'Explore how sleep associations develop through classical conditioning and how stimulus control strategies can strengthen the bed-sleep connection and support calm responses to nighttime awakenings.',
    status: 'not-started',
    progress: 0,
    cover: {
      // Redrawn 2026-11-30 with Module 7's pair A cast (the file is shared
      // with the Sleep-group `retraining-brain-sleep` card).
      colors: ['#dce8ec', '#5a8ca3', '#a7c4b8'],
      image: `${import.meta.env.BASE_URL}illustrations/modules/retraining-brain-sleep-cover.webp`,
      // Faces sit in the upper third; a centred 4:1 slice cut them at 1512px.
      heroPosition: 'center 13%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 8 (`05. Modules/Module 8/`), on card 3 from 2026-11-27 until
    // 2026-12-02. Title from its Module name row; description is its Core
    // message, verbatim.
    id: 'siptea-framework-v2',
    title: 'Resetting Your Body Clock (Module 8)',
    description:
      'A consistent body clock, supported by regular light exposure, physical activity and daily routines, helps regulate sleep and wakefulness and improve sleep quality, particularly for people living with dementia.',
    status: 'not-started',
    progress: 0,
    cover: {
      // Redrawn 2026-11-30 with Module 8's cast, the mother and her son (the
      // file is shared with the Sleep-group `resetting-body-clock` card).
      colors: ['#232838', '#4a6fa1', '#7fd1c9'],
      image: `${import.meta.env.BASE_URL}illustrations/modules/resetting-body-clock-cover.webp`,
      // Faces sit in the upper third; a centred 4:1 slice cut them at 1512px.
      heroPosition: 'center 15%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 9 (`05. Modules/Module 9/`), from 2026-12-03 (direct instruction:
    // "add new one after module 8", then "under foundational modules"). It
    // takes the next placeholder card, and `MODULE_GROUPS` moves this card
    // into the Foundational tier as its fifth card. Title from its Module name row;
    // description is its Core message, verbatim. The id stays (code, keyed by
    // position and the research seed).
    id: 'understanding-sleep',
    title: 'Setting the Stage for Sleep (Module 9)',
    description:
      'Prioritising self-care through relaxation, healthy sleep habits, and seeking support helps you manage stress and care for others.',
    status: 'not-started',
    progress: 0,
    cover: {
      // Redrawn 2026-12-03 with Module 9's cast, the father and his son,
      // winding down on the sofa in the evening (the file is shared with the
      // Sleep-group `setting-stage-sleep` card).
      colors: ['#c9c3e0', '#c79a3e', '#6f8fb5'],
      image: `${import.meta.env.BASE_URL}illustrations/modules/setting-stage-sleep-cover.webp`,
      // The son's hair top sits at row 77 of 893; at 8% the 1512px hero
      // starts 38px down the image, leaving 35px above it.
      heroPosition: 'center 8%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 10 (`05. Modules/Module 10/`), from 2026-12-08 (direct
    // instruction: "add them after module 9"). It takes the next placeholder
    // card, card 6, the first card of the Sleep tier (user, the same day: "move
    // them to sleep modules"). Title from its Module
    // name row; description is its Core message, verbatim. The cover file is
    // the curriculum's own `managing-fatigue` card's, redrawn 2026-12-08.
    // The id stays (code, keyed by position and the research seed);
    // it is also Module 6's CONTENT id, which `curriculumCardFor()` handles.
    id: 'building-blocks-good-sleep',
    title: 'Understanding and Managing Fatigue (Module 10)',
    description:
      'Managing fatigue is about recognising changes in energy levels, understanding personal limits, and finding practical ways to conserve and replenish energy throughout the day.',
    status: 'not-started',
    progress: 0,
    cover: {
      // Kept as this card's own wash: `VideoPlaceholder` and the image
      // placeholder read their colours from this card (`MODULE_PLAYER_ID`),
      // so changing them would repaint every module's placeholders.
      colors: ['#f2e6c8', '#e0a458', '#6b5b45'],
      // Redrawn 2026-12-08 with Module 10's cast, the mother and her son,
      // resting on the sofa with a cup of tea (the file is shared with the
      // Sleep-group `managing-fatigue` card).
      image: `${import.meta.env.BASE_URL}illustrations/modules/managing-fatigue-cover.webp`,
      // The son's hair top sits at row 61 of 893; keep the hero near the top.
      heroPosition: 'center 5%',
    },
    estimatedMinutes: 35,
  },
  {
    // Module 11 (`05. Modules/Module 11/`), from 2026-12-08 (direct
    // instruction: "add them after module 9"). It takes card 7, the next
    // placeholder after Module 10, second in the Sleep tier. Title from its Module name row;
    // description is its Core message, verbatim. The cover file is the
    // curriculum's own `keeping-sleep-on-track` card's, redrawn 2026-12-09. The id
    // stays (code, keyed by position and the research seed); it is also
    // Module 7's CONTENT id, which `curriculumCardFor()` handles.
    id: 'retraining-brain-sleep',
    title: 'Keeping Sleep on Track (Module 11)',
    description:
      'Change is inevitable, and progress is not always linear. The focus is on helping dyads reflect on how far they’ve come and adapt with compassion as their circumstances evolve.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#1e2f2b', '#3f6d5e', '#a8d8c9'],
      // Redrawn 2026-12-09 with Module 11's cast, the older man and his
      // carer, looking through a photo album on the sofa (the file is shared
      // with the Sleep-group `keeping-sleep-on-track` card).
      image: `${import.meta.env.BASE_URL}illustrations/modules/keeping-sleep-on-track-cover.webp`,
      // The man's hair top sits at row 50 of 893; keep the hero near the top.
      heroPosition: 'center 5%',
    },
    estimatedMinutes: 35,
  },
  {
    id: 'resetting-body-clock',
    title: 'Resetting Your Body Clock',
    description:
      'Strategies for aligning circadian rhythms and improving sleep-wake timing.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#232838', '#4a6fa1', '#7fd1c9'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/resetting-body-clock-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'setting-stage-sleep',
    title: 'Setting the Stage for Sleep',
    description:
      'Creating the right environment and routine to prepare for restful sleep.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#eef0e6', '#8a9a5b', '#d8c7a1'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/setting-stage-sleep-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'managing-fatigue',
    title: 'Understanding and Managing Fatigue',
    description:
      'Recognising fatigue, its impact, and practical management strategies for carers.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#f0e2e6', '#b4728f', '#e8c9a8'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/managing-fatigue-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'keeping-sleep-on-track',
    title: 'Keeping Sleep on Track',
    description:
      'Maintaining progress, troubleshooting setbacks, and sustaining healthy sleep habits.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#1e2f2b', '#3f6d5e', '#a8d8c9'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/keeping-sleep-on-track-cover.webp`,
    },
    estimatedMinutes: 35,
  },
]
// Round 29, direct instruction: "there is no more any practice module". The
// 12th entry (`sleep-modules-practice`) and the Practice tier it belonged to
// are gone, so the curriculum is 11 modules — 4 Foundational + 7 Sleep, which
// is what `MODULE_GROUPS` below already sums to. The Figma frame still reads
// "1/12 modules complete" beside tier counts of 1/4 and 0/7; that arithmetic
// only worked while Practice existed, so the live count is 11 and the frame's
// total is stale.

/**
 * The 2 named curriculum tiers with more than one module (Foundational
 * modules / Sleep modules), per this project's curriculum overview doc —
 * grouping metadata only; `moduleIds` order within each tier must match each
 * module's actual position in `PATHWAY_MODULES_V2` above, since the
 * forced-linear lock state (`pathway.ts`'s `moduleState()`) is computed from
 * that flat array's index, not from anything tier-relative. Consumed by
 * `ModuleTimeline.tsx` to render one canvas per tier. Round 29: these two
 * tiers are now the *whole* curriculum — the Practice tier and its single
 * module were removed on direct instruction, so 4 + 7 = 11 modules total
 * (5 + 6 since 2026-12-03, when card 5 moved into Foundational to host Module 9;
 * 4 + 7 again since 2026-12-08: the seven real modules, cards 1-7, are the
 * Sleep tier, and Foundational holds the four placeholder cards as dummies).
 */
export interface ModuleGroup {
  key: string
  title: string
  subtitle?: string
  moduleIds: string[]
}

export const MODULE_GROUPS: ModuleGroup[] = [
  {
    key: 'foundational',
    title: 'Foundational modules',
    // Rewritten via a real /design:ux-copy pass to match Sleep's own
    // subtitle voice below, per direct instruction ("yes i want copy tone
    // to be consistent") after Sleep's copy was rewritten for a separate,
    // unrelated jargon complaint and the two no longer read as one pair.
    // Old copy ("Essential knowledge to begin coaching, module by module.")
    // was dry/descriptive, third-person-ish — a content-category label, not
    // something addressed to the coach. Rewritten to the same "The [what]
    // you'll [verb] to/before [outcome]" construction Sleep's subtitle
    // uses, speaking directly to the coach about what this tier sets them
    // up to do rather than just naming the content category. "Shared
    // language" is a deliberate, accurate callback to this project's own
    // established SIPTEA terminology (CLAUDE.md: "used as the shared
    // language across all training, assessment, feedback, and
    // supervision"), not an invented phrase — this tier's 4 modules are
    // Portal Orientation, Population Understanding, Program Structure &
    // Technical Onboarding, and the SIPTEA Framework itself, so "orientation
    // and shared language" accurately covers all 4 without listing them.
    // "...module by module" kept verbatim, still the shared phrase tying
    // both subtitles together as one sequence.
    subtitle: "The orientation and shared language you'll need before you start coaching, module by module.",
    // 2026-12-08 (direct instruction: "foundational modules become dummy",
    // "move all 11 to sleep"): every real coaching module (Modules 5-11,
    // cards 1-7) is in the Sleep tier, and this tier holds the four
    // remaining placeholder cards as dummies. Still 4 + 7 = 11.
    moduleIds: [
      'resetting-body-clock',
      'setting-stage-sleep',
      'managing-fatigue',
      'keeping-sleep-on-track',
    ],
  },
  {
    key: 'sleep',
    title: 'Sleep modules',
    // Rewritten via a real /design:ux-copy pass — direct feedback that the
    // previous copy ("Core curriculum... The chapter structure (Opening,
    // Know What, Know How, Know Why) applies to this tier only.") exposed
    // the content team's own internal instructional-design chapter-naming
    // scheme to coaches who don't need it, reading like content-design
    // documentation instead of orientation copy ("too technical... what
    // should I expect from these modules"). Rewritten to answer that
    // question directly — what this tier actually covers and why it
    // matters — with zero mention of "chapters," "Opening/Know What/Know
    // How/Know Why," or any other internal naming. Still reuses "module by
    // module" from the Foundational tier's own subtitle for the same
    // consistency reason as before, but the surrounding register shifted
    // from dry/descriptive to benefit-oriented ("what you'll use to help
    // consumers") — flagged back as its own open question (not silently
    // applied) whether Foundational's own subtitle should get a matching
    // tone pass now that the two no longer share a register, just a phrase.
    subtitle: "The science and techniques you'll use to help consumers sleep better, module by module.",
    // Cards 1-7, hosting Modules 5-11 in module order (2026-12-08: "move all
    // 11 to sleep"). Their flat order in `PATHWAY_MODULES_V2` is unchanged.
    moduleIds: [
      'portal-orientation',
      'population-understanding',
      'program-structure-onboarding',
      'siptea-framework-v2',
      'understanding-sleep',
      'building-blocks-good-sleep',
      'retraining-brain-sleep',
    ],
  },
]

// `PRACTICE_MODULE_ID` was removed with the Practice tier (Round 29). Its two
// readers — `ModuleTimeline`'s standalone `PracticeModuleCard` and the Research
// Dashboard's module-engagement accordion — were removed with it, so both the
// coach's and the researcher's view of the curriculum stay in agreement.
