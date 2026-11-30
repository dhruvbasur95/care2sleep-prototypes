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
  {
    // Hosts the real Module 6 content for review — see `DEMO_PLAYER_REDIRECTS`
    // in `pathway.ts` for why this card and not module 2's, and why the id
    // stays `portal-orientation` while the copy does not.
    id: 'portal-orientation',
    // Both strings are the source's own, from `05. Modules/Module 6/Module 6.md`'s MODULE
    // SETUP table — the description from "Core message". They are NOT written
    // here: a first pass invented a hero sub-line and it was caught.
    //
    // The TITLE carries a "(sample module)" suffix, added 2026-10-08 on direct
    // instruction. Without it this card and `building-blocks-good-sleep` in the
    // Sleep group read as the same module listed twice — the source's own title
    // carries a leading "The", which is a one-word difference nobody spots. The
    // duplication is real and deliberate: this slot hosts Module 6's content so
    // a reviewer meets it first, while the Sleep-group entry is the curriculum's
    // own slot for that topic and has no content yet. The suffix says which is
    // which. Drop it when the content moves to its proper slot.
    //
    // 2026-11-20 (direct instruction): the suffix names the module number —
    // "(Module 6)" — now that card 2 hosts Module 7 the same way.
    title: 'The Building Blocks of Good Sleep (Module 6)',
    description:
      'Understand the key foundations of good, consistent sleep, what sleep drive is, and simple ways to strengthen your body\u2019s natural drive for sleep.',
    // `not-started`, not `completed`: the card is the way into content a
    // reviewer is meant to actually play, and `livePlayerStatus()` overrides
    // this from the real store the moment they do. Leaving it `completed`
    // showed a finished module nobody had opened.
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
    // Hosts the real Module 7 content for review, exactly as card 1 hosts
    // Module 6 (direct instruction, 2026-11-20: "add the new module 7 after
    // The Building Blocks of Good Sleep … the next one will be module 7"; card 2
    // replaced, unlocked). `DEMO_PLAYER_REDIRECTS` in `pathway.ts` points it at
    // `retraining-brain-sleep`. The id stays: it is code, keyed on by curriculum
    // order and the research seed. "Your coaching toolkit" is off the list
    // until Module 7 moves to its proper slot.
    id: 'population-understanding',
    // Title from `Module 7.md`'s Module name row; description is its Core
    // message, verbatim.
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
    // Hosts the real Module 8 content for review, exactly as cards 1 and 2 host
    // Modules 6 and 7 (direct instruction, 2026-11-27: "add it to the modules
    // and show it after module 7"). `DEMO_PLAYER_REDIRECTS` in `pathway.ts`
    // points it at `resetting-body-clock`. The id stays; "SIPTEA framework" is
    // off the list until Module 8 moves to its proper slot.
    id: 'program-structure-onboarding',
    // Title from `Module 8.md`'s Module name row; description is its Core
    // message, verbatim.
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
    id: 'siptea-framework-v2',
    title: 'Onboarding and getting set up',
    description:
      "Get comfortable with the platform interface and the tools you'll use throughout your training.",
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#e9f2ec', '#6fa88a', '#e8c9a0'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/siptea-framework-v2-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'understanding-sleep',
    title: 'Understanding Sleep',
    description:
      'Core concepts of sleep science, sleep cycles, and what healthy sleep looks like.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#f3e4e2', '#c97b6e', '#e8b98f'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/understanding-sleep-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'building-blocks-good-sleep',
    title: 'Building Blocks of Good Sleep',
    description:
      'Foundational habits and behaviours that support consistent, quality sleep.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#f2e6c8', '#e0a458', '#6b5b45'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/building-blocks-good-sleep-cover.webp`,
    },
    estimatedMinutes: 35,
  },
  {
    id: 'retraining-brain-sleep',
    title: 'Retraining Your Brain Where to Sleep',
    description:
      'Techniques for strengthening the association between the bed and sleep.',
    status: 'not-started',
    progress: 0,
    cover: {
      colors: ['#dce8ec', '#5a8ca3', '#a7c4b8'],
      // Module cover, generated with Nano Banana Pro in the series'
      // established watercolour-and-ink style and recurring cast. 1600x893,
      // the exact size of `building-blocks-cover.webp`, which is the
      // reference this set was matched to. `colors` stays as the wash
      // behind it — `moduleArt()` layers the image OVER the gradient, so it
      // is still what paints while the image loads.
      image: `${import.meta.env.BASE_URL}illustrations/modules/retraining-brain-sleep-cover.webp`,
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
 * module were removed on direct instruction, so 4 + 7 = 11 modules total.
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
    moduleIds: [
      'portal-orientation',
      'population-understanding',
      'program-structure-onboarding',
      'siptea-framework-v2',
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
    moduleIds: [
      'understanding-sleep',
      'building-blocks-good-sleep',
      'retraining-brain-sleep',
      'resetting-body-clock',
      'setting-stage-sleep',
      'managing-fatigue',
      'keeping-sleep-on-track',
    ],
  },
]

// `PRACTICE_MODULE_ID` was removed with the Practice tier (Round 29). Its two
// readers — `ModuleTimeline`'s standalone `PracticeModuleCard` and the Research
// Dashboard's module-engagement accordion — were removed with it, so both the
// coach's and the researcher's view of the curriculum stay in agreement.
