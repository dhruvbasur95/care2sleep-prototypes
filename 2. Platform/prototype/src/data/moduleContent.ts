/**
 * Round 47 — the module player's content model, rebuilt around the
 * clinician-authored `module.md` block vocabulary.
 *
 * ## What changed and why
 * The previous model (Round 7, Module 4 "Understanding Sleep") baked one
 * fixed chapter shape into its types: `learnVideos`, exactly 3 `cases`,
 * exactly 5 `knowledgeCheck` questions, 5 `whatToExpect` rows. That shape
 * does not exist in the real authoring format. `Coaching modules master/`
 * defines modules as an ordered run of **tagged blocks** grouped into
 * **slides**, where:
 *
 * - a chapter repeats its Know How / You Might Also Hear / Your turn /
 *   Transition unit once per **scenario**, and a chapter can have 1, 2 or 3
 *   scenarios (Module 6: 1, 1, 2);
 * - a slide's block order is only guaranteed stable when module.md marks it
 *   `{keep this slide structure same}` — every other slide is read fresh
 *   from that instance (workflow §2a). Module 6 Chapter 3's second Know How
 *   really does omit the `<Intro block_2>` its first one has.
 *
 * So the model here is literal: a module is slides, a slide is an ordered
 * `Block[]`, and a `Block` is a discriminated union keyed by its module.md
 * tag. Nothing counts blocks or assumes positions. Adding a scenario to a
 * chapter is adding four slides to an array, not a type change.
 *
 * ## Source
 * `3. Coaching modules/05. Modules/Module 6/Module 6.md`, transcribed verbatim.
 * **That file is read-only** — never edit it; flag discrepancies in
 * conversation instead. Known content flags for this module are listed in
 * `CONTENT_FLAGS` at the foot of this file rather than silently corrected.
 *
 * ## Two rules that are easy to get wrong
 * 1. **One `<Video block>` is exactly ONE video**, however many rows its
 *    content table carries. Chapter 1's Know What table has five rows; that
 *    is the brief for a single video, not five videos.
 * 2. **Scenario dialogue scripts are production material, not learner
 *    copy.** They are carried here for whoever shoots the video and are
 *    never rendered in the player.
 */

import type { SipteaInitial } from './siptea'
import { MODULE_5 } from './module5Content'
import { MODULE_7 } from './module7Content'
import { MODULE_8 } from './module8Content'
import { MODULE_9 } from './module9Content'
import { MODULE_10 } from './module10Content'
import { MODULE_11 } from './module11Content'

/** One attributed quote — the `Quotes_` atom (`2584:1049`). */
export interface Quote {
  text: string
  /** e.g. "Care partner" / "Person with lived experience". */
  attribution: string
}

/**
 * One row of an `<Accordion with image block>` (`2697:25053`).
 *
 * Deliberately the same `subtitle` + `body` shape as a `text-3` block, because
 * that is exactly what these are: consecutive `<Text block_3>` items from
 * module.md, grouped for presentation rather than re-authored.
 */
export interface AccordionImageItem {
  subtitle: string
  body: string
  /**
   * The row's own image — per-item by design (direct instruction): the pane
   * holds its position and its *contents* cross-fade as drawers open.
   *
   * Populated 2026-09-18 from the four subjects supplied directly. Stored as a
   * bare asset **STEM**; `illustrations/module/accordion/<stem>.webp` is
   * composed in `AccordionWithImage`.
   *
   * ⚠️ This note used to say the verifier's `authored` tuple would need
   * `image` adding to it when the field was first populated. **It does not**,
   * and no change was made: `09. verify-transcription.py` skips pure kebab-case
   * literals *before* it applies the 25-character rule, so a stem is exempt on
   * its own. That also means `strengthening-sleep-drive` — exactly 25 chars —
   * passes. Storing a path or an extension would break both exemptions, which
   * is the same reason `heroArt` and `RevisionTerm.art` store stems. Verified:
   * still PASS at 337 strings / 253 literals, unchanged.
   */
  image?: string
}

/** A row of a Know What knowledge-video content table. The whole table is
 *  the brief for ONE video (see the header note) — these rows are never
 *  rendered, they exist so whoever produces the video has the source. */
export interface KnowledgeVideoRow {
  topic: string
  content: string
  notes?: string
  //
  // ⚠️ `format` is GONE (2026-09-28). It mirrored the source's
  // "Format — select all that apply" column, which the module revision
  // removed outright. Nothing ever read it — a `<Video block>` is only its
  // YouTube id, and `brief` is production material for whoever shoots the
  // film (CLAUDE.md). Do not reintroduce it.
}

/** The three `<Interactive block>` patterns. None has a Figma template, so
 *  all three render as a **bare** labelled placeholder (direct instruction,
 *  2026-09-15, overriding workflow §3a's "preserve the content in the
 *  stub"). The content below is still carried in full so the real
 *  components can be built straight from it without re-parsing module.md. */
export type InteractivePattern = 'revision' | 'you-might-also-hear' | 'your-turn'

/**
 * The glyph shown above a transition slide's line of copy.
 *
 * **Per slide, not per block type** (direct instruction: the transition icon
 * has to be content-relevant). A transition slide says what was just covered
 * and where it leads, and those differ every time — one fixed glyph across all
 * four of Module 6's transitions said nothing about any of them.
 *
 * ⚠ **This is the one field on a block that module.md does not supply.** The
 * authoring format has no icon column, so the choice is made here, against the
 * slide's own copy, and is a build-side design decision rather than
 * transcribed content. `09. verify-transcription.py` therefore must not check it —
 * it is excluded as an authored field. If the authoring template ever gains an
 * icon field, this should read from it instead (see the workflow doc §6.1).
 *
 * Names map to `lucide-react` components in `blocks/BlockRenderer.tsx`. Keep
 * the union small and meaning-bearing; do not add a glyph without a slide that
 * needs it.
 */
export type TransitionIcon =
  | 'blocks'
  | 'search'
  | 'scale'
  | 'sun-moon'
  | 'bed'
  | 'moon'
  | 'sun'
  | 'footprints'
  | 'wind'
  // Module 10: into managing energy (Ch1 -> Ch2).
  | 'battery-charging'
  // Module 11: into planning for each zone (Ch2 -> Ch3).
  | 'clipboard-list'

/** Know What revision — glossary term/definition pairs, click to reveal. */
/**
 * The back-of-card glyph for one revision term.
 *
 * ⚠️ **No authoring column** — module.md's Revision row is bold-term/definition
 * pairs and nothing else, so this is chosen in the build against each term's own
 * meaning, like the transition slide's and the chapter-opening topics'.
 * `09. verify-transcription.py` excludes any key named `icon`, which is why the
 * check still passes with these present.
 */
export type RevisionIcon =
  | 'cooking-pot'
  | 'gauge'
  | 'clock'
  | 'wind'
  | 'zap'
  | 'flask-conical'
  | 'blocks'
  // Chapter 2's terms, added 2026-09-18 when its revision block was populated.
  // `gauge` and `flask-conical` are REUSED there rather than duplicated: its
  // "Sleep Drive" and "Adenosine" are the same two terms chapter 1 defines, so
  // they share both the glyph and the artwork. A second drawing of the same
  // concept would read as two different things.
  | 'activity'
  | 'trending-up'
  | 'sun-moon'
  | 'thermometer'
  | 'utensils'
  | 'hourglass'
  // Module 7 Chapter 2's four stimulus control strategies (`clock` reused).
  | 'bed'
  | 'moon'
  | 'armchair'
  // Module 5's sleep terms, day/evening/night and sleep metrics (`moon`,
  // `thermometer`, `hourglass` and `clock` reused).
  | 'repeat'
  | 'layers'
  | 'feather'
  | 'battery-charging'
  | 'eye'
  | 'eye-closed'
  | 'alarm-clock'
  | 'sun'
  | 'sunset'
  | 'timer'
  | 'hash'
  | 'percent'
  | 'star'

export interface RevisionTerm {
  term: string
  definition: string
  /** Optional so a revision block with no glyphs chosen yet still renders —
   *  chapter 2's is deliberately untouched, this round being scoped to chapter
   *  1 ("only update chapter 1 know what revision section for now"). The card
   *  falls back to a neutral mark rather than crashing or leaving a hole. */
  icon?: RevisionIcon
  /** Watercolour art shown INSIDE the front card's pillow, as a bare asset
   *  STEM — `illustrations/module/revision/<stem>.webp` is composed in
   *  `RevisionFlipCards`. Same rule as `heroArt`: store the stem, never the
   *  path or the extension, so `09. verify-transcription.py`'s 25-character rule
   *  and its kebab-case skip both keep passing.
   *
   *  It depicts the same subject as `icon` — the glyph on the flip side — drawn
   *  in the generated-artwork style (direct instruction, 2026-09-18: blue and
   *  light purple hues). Optional: a term without one shows the plain pillow,
   *  which is what chapter 2's still-untouched revision block does.
   */
  art?: string
}

export interface RevisionContent {
  /** Verbatim run of bold-term/definition pairs from the source's single
   *  "Revision" row, split into terms for the flip cards. */
  terms: RevisionTerm[]
}

/** You Might Also Hear — a realistic client line paired with coach guidance. */
export interface HearPair {
  clientSays: string
  youCanSay: string
}

/** Your turn — one question. `interactionType` is chosen per scenario in
 *  module.md, not per question. */
/**
 * One case in a `<Case scenario block_1>` — a short slice of coach/client
 * conversation, then one question about the skills the coach just used.
 *
 * It **extends** `YourTurnQuestion` rather than redeclaring its fields, because
 * the question half is the same question a Your turn MCQ asks and is graded by
 * the same component. The two additions are the whole delta: the conversation
 * the learner reads first, and the SIPTEA components the case teaches, which
 * the outcome panel shows back as chips once the answer is in.
 */
/** One line of a case's conversation, attributed. */
export interface ConversationTurn {
  /** `ple` — the person with lived experience — added with Module 7, whose
   *  first block_2 case is a coach talking to them rather than the carer. */
  who: 'coach' | 'carer' | 'ple'
  text: string
}

export interface CaseScenarioCase extends YourTurnQuestion {
  /** The conversation for this case, verbatim from module.md's `Case copy`.
   *
   *  ⚠️ This is the copy that will be **set as artwork** — the image block
   *  renders a rendered conversation, not live text (direct instruction,
   *  2026-09-28: *"in the image block, we will need to show image ... just keep
   *  it as placeholder block for now"*). It is held here so the artwork brief
   *  and the slide cannot disagree about what the conversation says, and so the
   *  placeholder has something real to stand in with. */
  conversation: string
  /** Asset STEM for the conversation artwork once it exists, the same
   *  convention `chapter-intro`'s hero uses. Absent everywhere today — every
   *  case renders the placeholder. */
  image?: string
  /**
   * The conversation split by speaker, for a case rendered as a LIVE chat
   * rather than artwork (`variant: 'block-2'`).
   *
   * Block_1's cases have `image` instead: their 1-3 turn conversations are
   * bespoke compositions and work as one flattened export. Chapter 3's run to
   * eight turns, where an export's type ends up at 0.725 scale — so those are
   * components, and this is the structure they need.
   */
  turns?: ConversationTurn[]
  /**
   * The lead-in line above this case's question — the title row of the
   * `<Interactive block>` that follows each `<Case_Scenario_text block _Sub
   * title>` in the newer authoring format (Module 6, 2026-11-30: "Let's choose
   * which skills the coach is demonstrating, and see why."). Optional: the
   * `<Case scenario block_1/_2>` tables have no per-case title.
   */
  prompt?: string
  /** The SIPTEA components this case teaches — module.md's own `Tags` column,
   *  shown as `Skills covered:` chips in the answer outcome. */
  tags: SipteaInitial[]
}

export interface YourTurnQuestion {
  type: string
  question: string
  selectMode?: string
  options?: string[]
  /** ⚠️ Optional since 2026-09-28. The revised source removed the "Model
   *  answer" column from the Chapter 3 free-text table, so a free-text
   *  question now has no model answer to carry. Multiple-choice and ranking
   *  questions still require one in practice — the looseness is for free text
   *  alone. */
  correctAnswer?: string
  correctMessage: string
  /** ⚠️ Optional since 2026-09-28, for the same reason as `correctAnswer`:
   *  free text has no wrong answer, and the source stopped carrying the
   *  placeholder column that used to say so. */
  wrongMessage?: string
}

export type Block =
  | {
      tag: 'module-intro'
      title: string
      expectationSetting: string
      transitionCopy: string
      quotes: Quote[]
    }
  | {
      tag: 'chapter-intro'
      chapterNumber: string
      chapterTitle: string
      whatYouWillLearn: string
      coreSkillsIntro: string
      coreSkills: string[]
      /** Per-chapter hero art for the photo band, as a bare asset STEM —
       *  `illustrations/module/<stem>.webp` is composed in `BlockRenderer`.
       *  Optional: a chapter without one falls back to the shared
       *  `chapter-intro-hero.webp`, so other modules are untouched.
       *
       *  ⚠️ Store the stem, never the path or the extension. This is the same
       *  trap as the YouTube ids: `09. verify-transcription.py` reports any string
       *  literal of 25+ characters that is not in module.md, and it skips pure
       *  kebab-case, which a `.webp` suffix breaks. A stem is short and
       *  kebab-case, so the check stays untouched.
       *
       *  These are generated artwork, not authored content — module.md has no
       *  row for them, the same as the five icon fields (workflow §6.1 item 5).
       */
      heroArt?: string
    }
  | {
      tag: 'chapter-opening'
      keyTopicsIntro: string
      keyTopics: KeyTopic[]
      quotesIntro: string
      quotes: Quote[]
      transition: string
    }
  /** `<Text block_2>` and `<Intro block_2>` — identical field shape
   *  (Label + Title + Sub-title); the block reference resolves the latter by
   *  reusing the former's component, so they share one tag here. */
  | { tag: 'text-2'; label: string; title: string; subtitle: string }
  /** `<Text block_3>` / `<Text block _Style 2>` — Sub-heading + Body,
   *  repeatable on one slide. Module 7 authors some with the Body left empty
   *  (`''`); the renderer then draws the sub-heading alone. */
  | { tag: 'text-3'; subtitle: string; body: string }
  /**
   * `<Text block _Style 1>` — Heading copy + Sub-heading copy, 8px apart
   * (builder tool `text-style-1`; Figma `4271:733`). First authored in
   * Module 7. The Sub-heading is optional in practice: Module 7 leaves it
   * empty three times, and an empty line is not drawn.
   */
  | { tag: 'style-1'; heading: string; subheading?: string }
  /**
   * `<Image block>` — one image, full slide width, 16px radius (builder tool
   * `image`; Figma `4553:741`). First authored in Module 7.
   *
   * The source's Image description and Reference link are a brief for whoever
   * makes the artwork, exactly as a `<Video block>`'s table is for the film
   * crew, so neither is carried here: they stay in module.md. `image` is the
   * asset STEM once artwork exists (`illustrations/module/<stem>.webp`);
   * absent, the block renders its placeholder — every Module 7 image today.
   */
  | { tag: 'image'; image?: string }
  /**
   * `<Accordion with image block>` — Figma `2697:25053`. A **run** of
   * `<Text block_3>` items (the same Sub-title + Body shape, hence the same
   * field names) presented as one single-open accordion beside a per-item image
   * pane, rather than as a stack of paragraphs.
   *
   * This is a presentation choice made in the build, not new content: the items
   * are the source's own consecutive `<Text block_3>` blocks, verbatim.
   * module.md has no tag for it — the same way the transition slide's glyph and
   * the chapter intro's second lead line are build-side (workflow §6.1).
   */
  | { tag: 'accordion-image'; items: AccordionImageItem[] }
  /** `<Text block _Sub title>` — one labelled line of copy. The source's own
   *  field name varies (Introduction / Transition / Sub-title copy) and is
   *  authoring metadata, not rendered. */
  | {
      tag: 'sub-title'
      copy: string
      icon?: TransitionIcon
      /** Optional, transition slides only (feedback, 2026-10-19: a transition
       *  must not be a block of text). Rendered left-aligned in the sub-heading
       *  font under the centred line. Absent → the slide is the line alone,
       *  exactly as before. Ignored mid-slide. */
      bullets?: string[]
    }
  /** `<Text block _Body>` — one long-form paragraph. */
  | { tag: 'body'; copy: string }
  | {
      tag: 'video'
      /** Knowledge video (Know What) or scenario video (Know How). */
      variant: 'knowledge' | 'scenario'
      /** Know What only — the multi-row content brief for this ONE video. */
      brief?: KnowledgeVideoRow[]
      /** Know How only — the full SIPTEA-tagged dialogue. Production
       *  material; never rendered. */
      script?: string
      /** Know How only — "Dyad" / "Carer supporting" / "Carer's own issue". */
      scenario?: string
      /**
       * The YouTube video id for this block — the 11 characters after
       * `youtu.be/`, not the whole share link.
       *
       * Present = a real embed replaces the placeholder. Absent = the
       * placeholder, which is still every other video in the module: the
       * project rule is that video blocks stay placeholders until a real asset
       * exists, and this field is how one arrives, not an exception to it.
       *
       * **The id rather than the URL is deliberate, and it keeps
       * `09. verify-transcription.py` untouched.** That check reads every string
       * literal of 25+ characters and requires it to appear verbatim in
       * module.md; a full share link is 28+ and would be reported as a
       * transcription failure, forcing an exclusion to be added to the
       * verifier itself. An 11-character id falls under the threshold and is
       * skipped on its own — the build's own vocabulary stays out of the check
       * without the check having to be told about it.
       *
       * (`YouTubeEmbed` still parses full `youtu.be` / `watch?v=` / `/embed/`
       * URLs, so pasting one here works — it would just need that exclusion.)
       */
      youtubeId?: string
    }
  | {
      tag: 'interactive'
      pattern: InteractivePattern
      /** The source's own Title row. Three are unfilled in Module 6 — see
       *  `CONTENT_FLAGS`. Kept verbatim rather than invented. */
      title: string
      revision?: RevisionContent
      hearPairs?: HearPair[]
      /** Your turn only — the one interaction type selected for this
       *  scenario. Unmarked in module.md; derived from each question row's
       *  own Type/Select columns and flagged where they disagree. */
      interactionType?: string
      questions?: YourTurnQuestion[]
    }
  | {
      /**
       * Know What's own block (2026-09-16, direct instruction) — a replica of
       * `know-how`, differing only in the eyebrow's glyph and word. Same shape,
       * same three deltas from `<Text block_2>`, and no body: a Know What slide
       * is this intro followed by its own framing copy and knowledge video.
       *
       * Its icon is a build-side choice — module.md has no icon column. See
       * workflow §6.1.
       */
      tag: 'know-what'
      label: string
      title: string
      subtitle: string
    }
  | {
      /**
       * Know How's own block (2026-09-16, direct instruction). `<Text block_2>`
       * plus an icon, a larger label and the wider Label -> Title gap — exactly
       * the three things that distinguish `know-why`, and nothing else. It has
       * **no body**: a Know How slide is a Label/Title/Sub-title intro followed
       * by its own separate scenario video block.
       *
       * Like `know-why`, its icon is a build-side choice — module.md has no
       * icon column. See workflow §6.1.
       */
      tag: 'know-how'
      label: string
      title: string
      subtitle: string
    }
  | {
      /**
       * `<Case scenario block_1>` (2026-09-28, direct instruction) — the Know
       * How slide's interaction, built from frames `3214:3164` (default) and
       * `3214:19765` (answer submitted).
       *
       * It is the Your turn multiple-choice block plus exactly two things: an
       * image above each question, and the SIPTEA skills the case teaches shown
       * inside the answer outcome. So it renders through `YourTurnMcq` with two
       * additive props rather than forking 478 lines of grading, focus and
       * scroll handling that took three rounds to get right.
       *
       * It is its own tag rather than another `interactive` pattern because it
       * is not a `Your turn`: it replaces the **scenario video** on a Know How
       * slide (direct instruction: *"swap the video only block below the know
       * how block"*), and Chapter 2's Know How therefore has no transcript any
       * more — the conversation is what the learner reads, case by case.
       */
      tag: 'case-scenario'
      /**
       * Which of the two authored blocks this is.
       *
       * `block-1` (the default) is Chapter 2's: read the conversation, then
       * answer which skills the coach used. `block-2` is Chapter 3's "what
       * would you say" — the coach's next line is missing and the learner picks
       * it, so the options are things a coach could *say* and render as chat
       * bubbles rather than answer pills.
       *
       * One tag with a variant rather than two tags: the image, the question,
       * the grading, the SIPTEA chips, the gate and the footer are all the same
       * block. Only the option chrome differs.
       */
      variant?: 'block-1' | 'block-2'
      /** The eyebrow above the image, numbered per case: `Case scenario 3/8`. */
      label: string
      cases: CaseScenarioCase[]
    }
  | {
      /**
       * Know Why's own block (2026-09-16, direct instruction). Previously a
       * `text-2` plus a separate `body` block, which put the body in its own
       * 40px box a 40px gap away; the section reads as one thought, so the
       * body moves up under the sub title with 24px between them.
       *
       * Its `icon` is the second field in this file that module.md does not
       * supply — the transition slide's is the first. See workflow §6.1.
       */
      tag: 'know-why'
      label: string
      title: string
      subtitle: string
      body: string
    }
  | {
      tag: 'chapter-outro'
      /** The summary banner's art as an asset STEM in `illustrations/module-outro/`.
       *  Optional: a module without its own banner shows the shared
       *  `summary-band`. Build-side, not transcribed (module.md has no field). */
      bannerArt?: string
      moduleSummary: string
      /** Optional: the last module in the curriculum has no next module, so
       *  the Module complete screen shows no "Coming up next" card for it
       *  (Module 11, direct instruction 2026-12-09). */
      comingUpNext?: string
      nextModuleCopy?: string
    }

/**
 * The glyph a Chapter-opening key topic carries.
 *
 * ⚠️ Like the transition slide's, this field has **no authoring column** —
 * module.md lists key topics as bare lines of copy. So the choice is made in
 * the build against each topic's own words, and `09. verify-transcription.py`
 * excludes any key named `icon` for exactly this reason. See workflow §6.1.
 */
export type TopicIcon =
  | 'cooking-pot'
  | 'layers'
  | 'puzzle'
  | 'workflow'
  | 'gauge'
  | 'clipboard-list'
  | 'dumbbell'
  | 'sliders-horizontal'
  | 'route'
  // Module 7's key topics.
  | 'link'
  | 'bed'
  | 'brain'
  | 'tv'
  | 'moon'
  | 'heart-handshake'
  // Module 8's key topics.
  | 'clock'
  | 'alarm-clock-off'
  | 'sun'
  | 'sunrise'
  | 'footprints'
  | 'calendar-clock'
  // Module 5's key topics.
  | 'hourglass'
  | 'scale'
  | 'pill'
  // Module 9's key topics.
  | 'activity'
  | 'heart'
  | 'wind'
  | 'palette'
  | 'life-buoy'
  // Module 10's key topics.
  | 'battery-low'
  | 'battery-charging'
  | 'coffee'
  // Module 11's key topics (the green and amber zones).
  | 'circle-check'
  | 'triangle-alert'

export interface KeyTopic {
  text: string
  icon: TopicIcon
}

export interface Slide {
  id: string
  /** The outline rail's sub-step label. **A fixed set of seven names, one
   *  per slide type in a chapter, carrying no numbers at all** (direct
   *  instruction, 2026-09-16): Opening topic · Know what · Know how · You
   *  might also hear · Your turn - recall and apply · Transition · Know why.
   *  A chapter with two scenarios repeats four of them verbatim rather than
   *  suffixing "1"/"2" — the rail is a list of *kinds* of slide, and the
   *  chapter's order already says which pass a row belongs to.
   *
   *  This was previously the source's own slide label ("1.2 Know What —
   *  Learn"); slide *numbers* have never been shown to the learner and the
   *  qualifying phrases ("— learn", "— skills in scenario", "— support the
   *  client") went with them. */
  navLabel: string
  /** `{keep this slide structure same}` in the source — a fixed-template
   *  slide whose block order is locked across modules (workflow §2a).
   *  Recorded so a future module's parse can be cross-checked, not used to
   *  branch any rendering. */
  fixedTemplate: boolean
  blocks: Block[]
}

export interface ChapterContent {
  number: number
  title: string
  /** Read from the source's own numbered slide labels ("3.3 Know How 1",
   *  "3.5 Know How 2"), never inferred by counting blocks. */
  scenarioCount: 1 | 2 | 3
  slides: Slide[]
}

/** The "MODULE SETUP" / "Module brief" table, which sits outside the slide
 *  sequence. Not a slide: it is the source for the **module overview
 *  page**, the page outside the player. */
export interface ModuleSetup {
  name: string
  coreMessage: string
  coreSkillsIntro: string
  coreSkills: string[]
}

export interface ModuleContent {
  moduleId: string
  setup: ModuleSetup
  introSlide: Slide
  chapters: ChapterContent[]
  outroSlide: Slide
}

/* ------------------------------------------------------------------ */
/* Module 6 — The Building Blocks of Good Sleep                        */
/* Source: `3. Coaching modules/05. Modules/Module 6/Module 6.md` (read-only).   */
/* ------------------------------------------------------------------ */

const M6_SETUP: ModuleSetup = {
  name: 'Module 6 - The Building Blocks of Good Sleep',
  coreMessage:
    'Understand the key foundations of good, consistent sleep, what sleep drive is, and simple ways to strengthen your body’s natural drive for sleep.',
  coreSkillsIntro: 'In this module, we\'ll look at all six parts of the SIPTEA framework:',
  coreSkills: [
    'S - Shared Understanding',
    'I - Implementation Intent',
    'P - Problem Identification',
    'T - Tailoring',
    'E - Emotion Navigation',
    'A - Action and Goals',
  ],
}

const M6_INTRO_SLIDE: Slide = {
  id: 's1-module-intro',
  navLabel: 'Module introduction',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'module-intro',
      title: 'Before you begin',
      expectationSetting:
        'This module introduces the three foundations of healthy sleep: sleep drive, the body clock, and a calm mind. You’ll learn what sleep drive is, why it matters for good, consistent sleep, and practical strategies for strengthening your body’s natural drive for sleep, including how to tackle common difficulties that individuals may experience when using these strategies.',
      transitionCopy: 'Here\'s what you can expect to hear from your clients:',
      quotes: [
        {
          text: 'It suits me that she stays in bed all day - she’s not at fall risk. I know how that sounds, but I’m just so tired.',
          attribution: 'Care partner',
        },
        {
          text: 'I feel like I should be able to sleep. I don’t know why I can’t.',
          attribution: 'Person with lived experience',
        },
        {
          text: 'My sleep times are all over the place. I never seem to have a consistent routine.',
          attribution: 'Care partner',
        },
      ],
    },
  ],
}

const M6_OUTRO_SLIDE: Slide = {
  id: 's28-module-outro',
  navLabel: 'Module summary',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'chapter-outro',
      bannerArt: 'm06-s28-summary-banner',
      moduleSummary:
        'In this module, you’ve learned how sleep drive builds and decreases across the day, and how it works alongside the body clock to regulate sleep and wakefulness. You’ve explored practical ways to protect and strengthen sleep drive, including keeping a consistent wake time, managing daytime naps, and avoiding going to bed before they feel sleepy. You’ve also considered how to explore sleep and wake patterns and adapt these strategies to the individual needs, routines, and caring responsibilities of your client.',
      comingUpNext: 'Module 7',
      nextModuleCopy:
        'Retraining the Brain Where to Sleep, where we will introduce Stimulus Control and understand how our brain learns to connect the bed with sleep.',
    },
  ],
}

const M6_CHAPTER_1: ChapterContent = {
  number: 1,
  title: 'The Foundations of Good Sleep',
  scenarioCount: 1,
  slides: [
    {
      id: 's2-ch1-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 1',
          heroArt: 'm06-ch1-cover',
          chapterTitle: 'The Foundations of Good Sleep',
          whatYouWillLearn:
            'In this chapter, you\'ll learn about the three ingredients behind healthy sleep and how they work together.',
          coreSkillsIntro: 'We\'ll look at three parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'T - Tailoring',
            'E - Emotion Navigation',
            'Building Rapport — Positivity, Coordination',
            'Open Questions',
            'Reflective Listening — Paraphrasing',
            'Validation',
            'Normalisation',
            'Empathy',
            'Communication — Clear, simple language',
            'Person-Centred Communication',
          ],
        },
      ],
    },
    {
      id: 's3-ch1-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            { text: 'The Good Sleep Recipe', icon: 'cooking-pot' },
            { text: 'Each ingredient in the Good Sleep Recipe', icon: 'layers' },
            { text: 'How these ingredients work together to support good quality sleep', icon: 'puzzle' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'The problem is getting to sleep. Once I’m asleep, I don’t wake up.',
              attribution: 'Care partner',
            },
            {
              text: 'He just sleeps, constantly. It’s me that can’t sleep.',
              attribution: 'Care partner',
            },
            {
              text: 'The brain’s not tired. It can’t switch off.',
              attribution: 'Person with lived experience',
            },
          ],
          transition:
            'None of these come down to one thing going wrong. For one person, it\'s getting to sleep in the first place. For another, it\'s watching their partner drop straight off while they\'re still lying there wide awake. For someone else, it\'s a mind that just won\'t switch off. Sleep isn\'t something you can just try harder at. It depends on three things lining up together. That\'s what this chapter introduces: the Good Sleep Recipe, three ingredients that work together to help someone fall asleep and stay asleep.\n\n' +
            'Now you\'ll learn about the science behind the Good Sleep Recipe.',
        },
      ],
    },
    {
      id: 's4-ch1-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'The Ingredients for Good Sleep',
          subtitle:
            'Good sleep depends on a few key ingredients that work together to help individuals fall asleep and stay asleep. Watch this video as it introduces the Good Sleep Recipe.',
        },
        {
          tag: 'video',
          variant: 'knowledge',
          // Chapter 1's Know What video — the first real asset in the
          // module; every other video block is still a placeholder.
          youtubeId: 'cFzVSt6Dbsc',
          brief: [
            {
              topic: 'The Good Sleep Recipe',
              content:
                'One of the core messages of the Care2Sleep program is that good sleep depends on a few key ingredients that work together to help individuals fall asleep and stay asleep. These include building sleep drive, keeping the body clock in sync, and calming the mind and body before bed.',
              notes: 'Optional',
            },
            {
              topic: 'Video_K1_Sleep Drive',
              content:
                'This is our hunger for sleep. From the moment we wake, this drive (or hunger) gradually builds, getting stronger the longer we stay awake. The more it builds, the easier it is to fall asleep. Ideally, we want to be very “hungry” for sleep when we get into bed each night!',
              notes:
                'If an image or graphic is used for the three ingredients, then I would suggest the same visual be used across modules (e.g., Body Clock in Module 8, Calm, Mind and Body in Module 9, etc.',
            },
            {
              topic: 'Video_K1_Body Clock',
              content:
                'Also known as our circadian rhythms. This is the part of our brain that sends our body signals when it is time to be awake and when it is time to be asleep. Our body clock is mainly regulated by light and keeps us in tune with the outside world on a roughly 24-hour routine.',
              notes:
                'If an image or graphic is used for the three ingredients, then I would suggest the same visual be used across modules (e.g., Body Clock in Module 8, Calm, Mind and Body in Module 9, etc.',
            },
            {
              topic: 'Video_K1_Calm Mind and Body',
              content:
                'A busy mind or tense body can make it hard to fall asleep. Think of it like an internal alarm system. Stress, worry, and heightened alertness can interfere with sleep by keeping the brain and body in a state of “readiness”. This is sometimes called hyperarousal - when the mind and body remain more activated than is helpful for sleep.',
              notes:
                'If an image or graphic is used for the three ingredients, then I would suggest the same visual be used across modules (e.g., Body Clock in Module 8, Calm, Mind and Body in Module 9, etc.',
            },
            {
              topic: 'Video_K1_Bringing the ingredients together',
              content:
                'These three ingredients work together so that sleep is best when we: Are hungry for sleep Sleep at a time consistent with our body clock Have a calm mind and body',
              notes:
                'The initial part could be part of the video, together with the three ingredients above, but then the rest of this content (e.g., From',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle:
            'Throughout this program, every strategy is designed to strengthen one or more of these three ingredients.',
          body:
            'Some strategies help build sleep drive, others strengthen the body clock, while others calm the mind and body. Together, they create the best conditions for healthy sleep.\n\n' +
            'However, we know that sleep challenges and the circumstances surrounding them are unique to each person. As your client progresses through these modules, some strategies may feel general in nature or not immediately suitable for them.\n\n' +
            'As the coach it will be your role to discuss how these strategies may be adapted, prioritised, and applied in a way that best fits their individual circumstances, needs, and preferences. The goal is to find strategies and routines that are realistic and sustainable, rather than aiming for perfection!',
        },
        {
          tag: 'interactive',
          pattern: 'revision',
          title: 'Now that you\'ve watched the video, let\'s revise some of the key words. Tap on each card to reveal more information.',
          revision: {
            terms: [
              {
                term: 'Good Sleep Recipe',
                icon: 'cooking-pot',
                art: 'm06-ch1-s04-flip-good-sleep-recipe',
                definition:
                  'Good sleep depends on three ingredients: sleep drive, body clock, and a calm mind and body.',
              },
              {
                term: 'Sleep Drive',
                icon: 'gauge',
                art: 'm06-ch1-s04-flip-sleep-drive',
                definition:
                  'The body\'s natural, increasing need or hunger for sleep that builds the longer we remain awake. The longer we are awake, the stronger it gets.',
              },
              {
                term: 'Body Clock',
                icon: 'clock',
                art: 'm06-ch1-s04-flip-body-clock',
                definition:
                  'Also known as our circadian rhythms. The part of the brain that signals when it\'s time to be awake and when it\'s time to sleep. Mainly regulated by light, and keeps us in tune with the outside world on a roughly 24-hour routine.',
              },
              {
                term: 'Calm Mind and Body',
                icon: 'wind',
                art: 'm06-ch1-s04-flip-calm-mind-body',
                definition:
                  'A busy mind or tense body can make it hard to fall asleep. Stress, worry, and heightened alertness interfere with sleep by keeping the brain and body in a state of "readiness”.',
              },
              {
                term: 'Hyperarousal',
                icon: 'zap',
                art: 'm06-ch1-s04-flip-hyperarousal',
                definition:
                  'When the mind and body remain more activated than is helpful for sleep (the state caused by stress, worry, or heightened alertness working against a calm mind and body).',
              },
              {
                term: 'The Three Ingredients Working Together',
                icon: 'blocks',
                art: 'm06-ch1-s04-flip-three-together',
                definition:
                  'Sleep is best when someone is: hungry for sleep, sleeping at a time consistent with their body clock, and has a calm mind and body.',
              },
            ],
          },
        },
        {
          tag: 'text-3',
          subtitle:
            'Knowing the three ingredients is one thing, using them in an actual conversation is another.',
          body:
            'In this next section, see what this sounds like in practice: a coach walking a dyad through the Good Sleep Recipe, and the kinds of questions that tend to come up along the way.',
        },
      ],
    },
    {
      id: 's5-ch1-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'Watch the sleep coach in a real conversation with their dyad, and notice which skills they use. In this video, the coach explains the three sleep ingredients to a dyad.',
        },
        {
          tag: 'video',
          variant: 'scenario',
          // Chapter 1's Know How scenario video ('Dyad'). Re-shot; link
          // replaced 2026-09-28. The 11-character id, never the share URL —
          // `09. verify-transcription.py` checks every 25+ character literal
          // against module.md, and a share link is 28+ and would be reported
          // as a transcription failure (CLAUDE.md). The `si=` parameter is
          // dropped for the same reason it always is: it identifies the share,
          // not the video.
          youtubeId: 'PY2yDVoYUWg',
          scenario: 'Dyad',
          script:
            'Coach (S - Shared Understanding; Open Questions): This week your module talked about the Good Sleep Recipe. I thought we could spend a few minutes just checking in on it together. How did you find that part of the module? / Care Partner: I remember there were three things, but I can’t remember all of them. / Person Living with Dementia: Something about sleep hunger and the body clock, but I’m not sure about the third one. / Coach (S - Shared Understanding; Building Rapport - Positivity, Coordination): That’s a great start! There’s quite a bit of information in the modules, let’s go over the three ingredients now. / Coach: So, the three ingredients are sleep drive, your body clock, and a calm mind and body. They each play a part in helping us get ready for and maintain sleep. / Coach (S - Shared Understanding; Open Questions): Thinking about those three, what do you remember what sleep drive means? / Care Partner: Is that how tired you are? / Coach (S - Shared Understanding; Building Rapport - Positivity, Coordination): Yes, that’s a good way of thinking about it. Sleep drive is like our hunger for sleep. It builds the longer we’re awake, helping us feel ready to sleep. / Coach (S - Shared Understanding; Communication - Clear, simple language): The second ingredient is the body clock. This is our internal timing system that helps tell our body when it’s time to be awake and when it’s time to sleep. Light is one of the main things that helps keep that clock in sync. / Person Living with Dementia: And the third one is keeping calm? / Coach (S - Shared Understanding; Building Rapport - Positivity, Coordination): Exactly. The third ingredient is a calm mind and body. If we’re worried, stressed or physically tense, our brain and body can stay more alert, which can make it harder to settle into sleep. / Care Partner: I do tend to worry about things once I get into bed. / Coach (S - Shared Understanding; E - Emotion Navigation; Validation, Normalisation, Empathy): That makes sense. It’s very common for worries to feel stronger at bedtime, when the day quiets down and there’s more space to notice what’s on your mind. / Coach: So, the three ingredients work together: We want to build up enough hunger for sleep, have our sleep occurring at a time that fits with our body clock, and help the mind and body settle for sleep. / Coach (S - Shared Understanding; I - Implementation Intent; T - Tailoring; Open Questions, Person-Centred Communication): Looking at those three ingredients, which one do you think might be most relevant to what you’ve been experiencing with sleep? / Care Partner: Probably the calm mind and body one. I seem to start worrying as soon as I get into bed. / Coach (S Shared Understanding; Reflective Listening - Paraphrasing): It sounds like your body is ready for bed, but your mind can still be quite active, making it hard to settle into sleep. / Coach: That gives us somewhere useful to start. We’ll keep coming back to these three ingredients throughout the program and explore which strategies might help strengthen one or more of them.',
        },
      ],
    },
    {
      id: 's6-ch1-you-might-also-hear',
      navLabel: 'You might also hear',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          // The source leaves this title empty; the block falls back to its
          // pattern name ("You Might Also Hear") — flagged.
          title: '',
          hearPairs: [
            {
              clientSays:
                'I\'m tired all day, so surely I should sleep as soon as my head hits the pillow.',
              youCanSay:
                'In this case, you explain that sleepiness alone isn\'t the whole story. Sleep drive can be high while the mind and body remain alert or it’s not at a time that fits with the body clock. Try to reinforce the fact that in this program each strategy is designed to strengthen one or more of the Good Sleep Recipe ingredients.',
            },
            {
              clientSays: 'So which one of these do we need to fix?',
              youCanSay:
                'Here, you could explain that the three ingredients are a framework for understanding sleep, rather than three things that necessarily need to be “fixed”. Together, explore which ingredient, or ingredients, may be most relevant. Let them know that each ingredient will be covered in the modules.',
            },
            {
              clientSays:
                'I know all of this already… we just need something that will actually help. We\'ve tried everything and nothing works.',
              youCanSay:
                'In this scenario, validate the frustration and avoid promising a quick fix. Acknowledge that they have already covered the information and avoid repeating it unnecessarily. Shift towards exploring the first set of strategies, covered later in this module.',
            },
            {
              clientSays: 'Their sleep is completely different every night.',
              youCanSay:
                'You want to look for patterns rather than expecting perfection. Ask about daytime sleep, timing, light/activity and what happens before bed.',
            },
          ],
        },
      ],
    },
    {
      id: 's7-ch1-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title:
            'Now that you\'ve learned about the Good Sleep Recipe and watched coaching in action, let’s recall the key ingredients:',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'What are the three ingredients in the Good Sleep Recipe?',
              selectMode: 'Select multiple',
              options: [
                'A. Sleep time',
                'B. Sleep drive',
                'C. Body clock',
                'D. Good hygiene',
                'E. Calm mind and body',
                'F. Melatonin',
              ],
              correctAnswer: 'B + C + E',
              correctMessage:
                'That’s right. These three ingredients work together to create the best conditions for sleep.',
              wrongMessage:
                'Not quite. The three ingredients are sleep drive, body clock, and calm mind and body.',
            },
            {
              type: 'MCQ',
              question: 'What happens to sleep drive as we stay awake throughout the day?',
              selectMode: 'Select one',
              options: [
                'A. It gradually builds, increasing our need for sleep.',
                'B. It decreases, making us less likely to feel sleepy.',
                'C. It stays the same throughout the day.',
                'D. It only increases when we exercise.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right! Sleep drive builds the longer we\'re awake and reduces while we sleep. This helps create the natural pressure we need to fall asleep.',
              wrongMessage:
                'Not quite! Sleep drive builds the longer we\'re awake, helping us feel increasingly ready for sleep.',
            },
            {
              type: 'MCQ',
              question: 'What is the main role of the body clock in sleep?',
              selectMode: 'Select one',
              options: [
                'A. To determine how many hours of sleep we need.',
                'B. To regulate when we feel alert and when we feel sleepy.',
                'C. To make sure we sleep through the night without waking.',
                'D. To control how much deep sleep we get.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Our body clock helps regulate our natural sleep-wake rhythm, influencing when we feel alert and when we\'re ready for sleep.',
              wrongMessage:
                'Not quite. The body clock helps coordinate our natural daily rhythm, including when we feel awake and when we feel sleepy.',
            },
            {
              type: 'MCQ',
              question:
                'A person with lived experience says, "I\'m exhausted, but when I get into bed, I just can\'t switch off." Which ingredients of the Good Sleep Recipe might be relevant?',
              selectMode: 'Select one',
              options: [
                'A. Sleep drive only.',
                'B. The body clock only.',
                'C. A calm mind only.',
                'D. Sleep drive, the body clock and a calm mind.',
              ],
              correctAnswer: 'D',
              correctMessage:
                'That\'s right! Sleep drive, the body clock and a calm mind all work together. Even when someone feels tired, mental alertness or the timing of their body clock may make it harder to fall asleep.',
              wrongMessage:
                'Not quite! Remember that the three ingredients work together. Feeling tired is only one part of being ready for sleep.',
            },
          ],
        },
      ],
    },
    {
      id: 's8-ch1-know-why',
      navLabel: 'Know why',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why the Good Sleep Recipe Matters',
          subtitle: 'Why this matters for the clients you\'ll be working with',
          body:
            'For the clients you\'ll work with, sleep difficulties rarely have one simple cause. Someone may be tired but not sleepy at bedtime because their sleep drive has been reduced by daytime sleep. Someone else may be sleeping at times that don\'t fit well with their body clock. Another person may have plenty of sleep drive but find that worry, stress or the demands of caring keep their mind and body on alert.\n\n' +
            'The Good Sleep Recipe gives you a simple way to make sense of these different experiences without suggesting that there is one solution that works for everyone.\n\n' +
            'As a coach, your role is not to expect people to get all three ingredients “right”. It is to help them notice what may be contributing to their sleep difficulties, identify what matters most to them, and find changes that fit their circumstances.',
        },
      ],
    },
    {
      id: 's9-ch1-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy:
            'The Good Sleep Recipe provides a simple framework for understanding the core strategies in Care2Sleep.\n\n' +
            'As we move into the practical skills, remember that the aim is not to apply every strategy at once, but to consider which ingredients are most relevant to the person’s circumstances and which changes are realistic and sustainable for them.',
          icon: 'blocks',
        },
      ],
    },
  ],
}

const M6_CHAPTER_2: ChapterContent = {
  number: 2,
  title: 'Understanding Sleep Drive and Our Hunger for Sleep',
  scenarioCount: 1,
  slides: [
    {
      id: 's10-ch2-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 2',
          heroArt: 'm06-ch2-cover',
          chapterTitle: 'Understanding Sleep Drive and Our Hunger for Sleep',
          whatYouWillLearn:
            'In this chapter, you\'ll learn about the science of sleep drive and what can quietly wear it down before bedtime.',
          coreSkillsIntro: 'We\'ll look at five parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'P - Problem Identification',
            'T - Tailoring',
            'E - Emotion Navigation',
            'Active Listening',
            'Reflective Listening — Paraphrasing, Summarising, Checking understanding',
            'Open Questions',
            'Closed Questions',
            'Clarifying Questions',
            'Empathy',
            'Validation',
            'Non-judgemental Communication',
          ],
        },
      ],
    },
    {
      id: 's11-ch2-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            { text: 'The Two-Process Model of Sleep Regulation', icon: 'workflow' },
            { text: 'What Sleep Drive (Process S) is, and how it creates the natural “hunger for sleep”', icon: 'gauge' },
            { text: 'How to assess and identify factors that influence sleep drive', icon: 'clipboard-list' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'Everyone says don’t have naps, don’t have naps… but with everything that’s wrong with my head and I get so tired, I probably do still need that nap.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'If she’s slept too much during the day, we’ve tried to wake her up more.',
              attribution: 'Care partner',
            },
            {
              text: 'I go to bed early because I\'m exhausted, but then I lie awake for ages.',
              attribution: 'Person with lived experience',
            },
          ],
          transition:
            'Behind patterns like these is one of the three ingredients from the Good Sleep Recipe: sleep drive. In this chapter, we’ll look more closely at what sleep drive actually is, how it builds across the day, and what can quietly wear it down before bedtime.',
        },
      ],
    },
    {
      id: 's12-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'What Builds (and Drains) Sleep Drive',
          subtitle:
            'Sleep drive is our body\'s natural need for sleep, which builds the longer we\'re awake. It\'s an important ingredient in getting a good night\'s rest.',
        },
        {
          // The source leaves this Style 2 block's Sub-heading empty; the
          // body renders on its own.
          tag: 'text-3',
          subtitle: '',
          body:
            'In the last module, we explored what sleep is, why it’s important for physical and mental health, and what can happen when we don’t get enough of it. But this raises an important question: how does the body know when it is time to be awake and when it is time to sleep?\n\n' +
            'That is where one of our good sleep ingredients comes into play: **Sleep Drive**\n\n' +
            'Let\'s watch a video to learn more about how it works and how to strengthen it.',
        },
        {
          tag: 'video',
          variant: 'knowledge',
          // Chapter 2's Know What knowledge video — `Care2Sleep_Module6_Chapter2_K`.
          youtubeId: 'tmoqVH0eIXk',
          brief: [
            {
              topic: 'Understand the link between what sleep is and how it is regulated',
              content:
                'In the last module, we explored what sleep is, why it’s important for physical and mental health, and what can happen when we don’t get enough of it. But this raises an important question: how does the body know when it is time to be awake and when it is time to sleep? That is where one of our good sleep ingredients comes into play: Sleep Drive. Sleep Drive is one of two key processes integral to the Two-Process Model of Sleep Regulation.',
              notes: 'Optional',
            },
            {
              topic: 'Video_K2_Two-Process Model of Sleep Regulation',
              content:
                'Developed more than 40 years ago, the Two-Process Model of Sleep Regulation describes how sleep is controlled by two interacting systems: Process S (sleep drive), which builds the longer we stay awake, and Process C (the body clock or circadian rhythm), which helps determine the timing of sleep and wakefulness across the 24-hour day. Together, these two processes interact to influence when we feel sleepy, when we wake up, and how alert we feel during the day. Understanding how sleep drive and the body clock work together can help explain many common sleep difficulties, and guide the strategies you\'ll support your client to try throughout this program. In this module, we will focus on Process S (sleep drive). For more information about Process C (the body clock or circadian rhythm), visit Module 8 - Resetting the Body Clock.',
              notes: 'Optional',
            },
            {
              topic: 'Video_K2_Process S (Sleep Drive)',
              content:
                'Process S refers to homeostatic sleep pressure, or as it’s also known as, Sleep Drive. Sleep drive is the body\'s natural, increasing need for sleep that builds the longer we remain awake. It works much like hunger: the longer we go without food, the hungrier we become, and once we eat, that hunger is satisfied. Similarly, from the moment we wake up, our sleep drive gradually builds throughout the day, reaching its peak by bedtime, before decreasing again while we sleep. This process is driven in part by the gradual build-up of a naturally occurring chemical in the brain, called adenosine. As adenosine accumulates, our drive for sleep becomes stronger, making us feel increasingly sleepy the longer we stay awake. For most people, around 16 hours of wakefulness will build up enough sleep drive to be able to sleep for around 8 hours. However, that means that reducing “sleep hunger” during the day, such as by napping, going to bed too early, or sleeping in, can lower the amount of sleep drive someone has at bedtime. Ideally, we want “sleep hunger” to be at its highest when a person gets into bed, so that falling and staying asleep is easier.',
              notes: 'Optional',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle:
            'Supporting someone to protect their sleep drive for bedtime, will involve understanding a) their typical routines and b) where sleep-related habits and routines may be influencing the rate or amount of “sleep hunger” has accumulated over the day.',
          body:
            'The sleep assessment you do with your dyad should help you understand some of this background information. For more information on how to do a sleep assessment, see Module 12 - Sleep Assessment.\n\n' +
            'During your coaching session, it might look like:\n\n' +
            '- Understanding how regular their sleep and wake times are from day to day.\n' +
            '- Asking about naps or periods of daytime sleep, including when they happen, how long they last, and how often.\n' +
            '- Exploring how long they are awake before going to bed and whether they tend to go to bed because they are sleepy or because it is their usual bedtime.\n' +
            '- Understanding how the caring role affects their sleep and wake patterns, including whether they need to wake during the night or adjust their routine around the person they support.\n' +
            '- Exploring what sleep and wake patterns seem to work for the person they are caring for, and what feels realistic to maintain.',
        },
      ],
    },
    {
      id: 's13-ch2-revision',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'revision',
          title: 'Let’s take closer look at sleep drive:',
          revision: {
            terms: [
              {
                term: 'Sleep Drive',
                icon: 'gauge',
                art: 'm06-ch1-s04-flip-sleep-drive',
                definition:
                  'The body\'s natural, increasing need for sleep that builds the longer we remain awake. The longer we are awake, the stronger it gets.',
              },
              {
                term: 'Two-Process Model of Sleep Regulation',
                icon: 'activity',
                art: 'm06-ch2-s13-flip-two-process-model',
                definition:
                  'A model (developed more than 40 years ago) describing how sleep is controlled by two interacting systems: Process S (sleep drive) and Process C (body clock).',
              },
              {
                term: 'Process S',
                icon: 'trending-up',
                art: 'm06-ch2-s13-flip-process-s',
                definition:
                  'Also known as homeostatic sleep pressure or sleep drive. Reflects our natural, building need for sleep; the longer we are awake, the stronger it gets.',
              },
              {
                term: 'Process C',
                icon: 'sun-moon',
                art: 'm06-ch2-s13-flip-process-c',
                definition:
                  'The body clock or circadian rhythm. Helps determine the timing of sleep and wakefulness across the 24-hour day.',
              },
              {
                term: 'Adenosine',
                icon: 'flask-conical',
                art: 'm06-ch2-s13-flip-adenosine',
                definition:
                  'A naturally occurring chemical in the brain that gradually builds up the longer we\'re awake. As it accumulates, our drive for sleep becomes stronger, making us feel increasingly sleepy.',
              },
              {
                term: 'Sleep Hunger',
                icon: 'utensils',
                art: 'm06-ch2-s13-flip-sleep-hunger',
                definition:
                  'An informal, everyday way of describing sleep drive. It is used to explain why napping, going to bed too early, or sleeping in can lower how much sleep drive is left by bedtime.',
              },
              {
                term: '16 Hours / 8 Hours',
                icon: 'hourglass',
                art: 'm06-ch2-s13-flip-sixteen-eight',
                definition:
                  'Roughly about 16 hours of wakefulness builds enough sleep drive for around 8 hours of sleep.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 's14-ch2-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Now let’s put your Sleep Drive knowledge to the test!',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'What happens to sleep drive as we stay awake throughout the day?',
              selectMode: 'Select one',
              options: [
                'A. It increases only in the evening',
                'B. It says constant over the day',
                'C. It gradually increases',
                'D. It gradually decreases',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That’s right. Sleep drive builds progressively the longer we remain awake, increasing our natural need for sleep.',
              wrongMessage:
                'Not quite. Sleep drive starts building from the time we wake up and continues to increase throughout the day. It doesn\'t only build in the evening or decrease.',
            },
            {
              type: 'MCQ',
              question: 'What role does adenosine play in sleep drive?',
              selectMode: 'Select one',
              options: [
                'A. It controls the timing of our body clock',
                'B. It accumulates while we\'re awake and contributes to sleepiness',
                'C. It builds up during sleep and increases alertness',
                'D. It prevents sleep drive from building during the day',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Adenosine gradually accumulates in the brain while we\'re awake, contributing to increasing sleep pressure and feelings of sleepiness.',
              wrongMessage:
                'Not quite! Adenosine is a naturally occurring chemical that builds up while we\'re awake and contributes to our increasing need for sleep.',
            },
            {
              type: 'MCQ',
              question: 'Which of the following habits can reduce the build-up of sleep drive by bedtime?',
              selectMode: 'Select multiple',
              options: [
                'A. Sleeping in later than usual',
                'B. Having a long nap during the afternoon',
                'C. Going to bed much earlier than usual',
                'D. Maintaining a consistent wake-up time',
              ],
              correctAnswer: 'A + B + C',
              correctMessage:
                'That\'s right! Long daytime naps, going to bed too early and sleeping in can all reduce the build-up of sleep drive by bedtime. Understanding these habits can help identify opportunities to support better sleep.',
              wrongMessage:
                'Not quite! Think about which habits reduce the amount of time someone spends awake or allow them to sleep during the day, reducing the sleep pressure that builds before bedtime.',
            },
          ],
        },
      ],
    },
    {
      /**
       * Chapter 2's Know How. The conversation is read one slice at a time
       * (`<Case_Scenario_text block _Sub title>` + an `<Interactive block>`
       * question per slice, 2026-11-30 source), which is exactly the shape the
       * `case-scenario` block already renders — so the slices are its cases.
       *
       * Cases 1-3 and 5-7 keep their conversation artwork (`case-N`), whose
       * text is unchanged. **Case 4 is the old cases 4 and 5 merged into one
       * slice** in the revised source; no artwork shows both, so it renders as
       * live chat (`turns`), where coach lines are highlighted the same way.
       * The old case-4/5 images were deleted and 6-8 renumbered to 5-7
       * (2026-11-30), so file numbers match the steps.
       */
      id: 's15-ch2-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'Sleep drive is an important part of sleep regulation, but your dyad won\'t talk about Process S or adenosine. They\'ll describe everyday concerns, such as not feeling sleepy at bedtime or napping during the day. In the next section, you\'ll learn how to use your understanding of sleep drive to ask the right questions and explore what\'s influencing their sleep.',
        },
        {
          tag: 'text-3',
          subtitle: 'Recognising coaching skills in practice',
          body:
            'A care partner is concerned that the person they support no longer seems sleepy at bedtime. You\'ll follow their conversation with the coach in short sections. After each section, you\'ll identify the coaching skill being used and learn why it\'s important.',
        },
        {
          tag: 'case-scenario',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              image: 'case-1',
              conversation:
                'Care partner: They just don’t seem tired at bedtime anymore. Some nights they’re awake for ages before they finally fall asleep. Coach: It sounds like bedtime has become quite difficult, particularly when they’re not seeming sleepy.',
              prompt: 'Let\'s choose which skills the coach is demonstrating, and see why.',
              question:
                'Which skills is the coach using in the highlighted line? Select all that apply.',
              selectMode: 'Select multiple',
              options: [
                'A. Open question',
                'B. Clarifying question',
                'C. Reflective listening',
                'D. Validation and empathy',
                'E. Non-judgemental communication',
              ],
              correctAnswer: 'C. Reflective listening D. Validation and empathy',
              correctMessage:
                'That\'s right! The coach uses reflective listening by paraphrasing the care partner\'s concern, showing they\'ve heard and understood. They also demonstrate validation and empathy by acknowledging how difficult the situation has become.',
              wrongMessage:
                'Not quite. The correct answers are C and D: reflective listening, and validation and empathy. By reflecting the care partner\'s concern in their own words, the coach shows they\'ve listened and understood. Acknowledging that the situation is difficult also validates the care partner\'s experience.',
              tags: ['S', 'E'],
            },
            {
              type: 'Case scenario',
              image: 'case-2',
              conversation:
                'Coach: I’d like to understand a little more about what happens across their whole day, because what happens during the day can affect how much sleep hunger builds by bedtime. What does a typical day and night look like for them at the moment? Care partner: They usually get up around 8, have breakfast, and then sit in their chair for most of the morning. After lunch they usually fall asleep for a while.',
              prompt: 'Let’s follow along…',
              question: 'What skills do you think the coach is using in this interaction?',
              selectMode: 'Select multiple',
              options: [
                'A. Open question',
                'B. Clarifying question',
                'C. Reflective listening',
                'D. Person-centred communication',
                'E. Active listening',
              ],
              correctAnswer: 'A. Open question',
              correctMessage:
                'That\'s right! The coach uses an open question to invite the care partner to share their thoughts and experiences in their own words. Explaining why they\'re asking also helps the care partner understand the purpose of the question.',
              wrongMessage:
                'Not quite. The correct answer is A: open question. The coach invites the care partner to share their thoughts freely, rather than leading them towards a particular response. Explaining why they\'re asking also helps make the conversation clear and purposeful.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              image: 'case-3',
              conversation:
                'Coach: Hmm, okay. And when they fall asleep after lunch, roughly what time does that happen and how long would they usually sleep for? Care partner: Probably around 1:30. Sometimes it’s half an hour, sometimes it’s two hours.',
              prompt: 'Let\'s choose which skills the coach is showing, and see why.',
              question: 'Select the skills the coach is using here',
              selectMode: 'Select multiple',
              options: [
                'A. Person-centred communication',
                'B. Clarifying question',
                'C. Reflective listening',
                'D. Validation and empathy',
                'E. Active listening',
              ],
              correctAnswer: 'B. Clarifying questions E. Active listening',
              correctMessage:
                'That\'s right! The coach uses active listening by picking up on the vague phrase \'for a while\' and asking for more detail. The follow-up questions clarify when the naps happen and how long they last, helping build a clearer picture of the sleep pattern.',
              wrongMessage:
                'Not quite. The correct answers are B and E: clarifying questions and active listening. The coach notices the vague phrase \'for a while\' and asks for specific details about when the naps happen and how long they last. This helps clarify the care partner\'s response and better understand the sleep pattern.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'So there’s quite a bit of variation in both the timing and length of that daytime sleep. And what time would they usually go to bed in the evening?' },
                { who: 'carer', text: 'Around 8pm. That’s always been their bedtime.' },
                { who: 'coach', text: 'And at 8pm, do they usually seem sleepy and ready to go to bed, or is it more that it’s their usual routine?' },
                { who: 'carer', text: 'Usually they’re not that sleepy. We put them to bed because it’s 8 o’clock, but then they can be awake until 10.' },
              ],
              conversation:
                'Coach: So there’s quite a bit of variation in both the timing and length of that daytime sleep. And what time would they usually go to bed in the evening? Care partner: Around 8pm. That’s always been their bedtime. Coach: And at 8pm, do they usually seem sleepy and ready to go to bed, or is it more that it’s their usual routine? Care partner: Usually they’re not that sleepy. We put them to bed because it’s 8 o’clock, but then they can be awake until 10.',
              prompt: 'Recognising skills in practice. What can you identify in this conversation?',
              question:
                'Which skills is the coach using in the highlighted lines? Select all that apply.',
              selectMode: 'Select multiple',
              options: [
                'A. Non-judgemental communication',
                'B. Clarifying question',
                'C. Reflective listening',
                'D. Validation and empathy',
                'E. Active listening',
              ],
              correctAnswer: 'B. Clarifying question C. Reflective listening',
              correctMessage:
                'That\'s right! The coach uses reflective listening to acknowledge and summarise what the care partner has shared. The clarifying question then checks their understanding and gathers more detail about the situation.',
              wrongMessage:
                'Not quite. The correct answers are B and C: clarifying questions and reflective listening. The coach reflects back what they\'ve heard and asks a follow-up question to check their understanding and explore the situation further.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              image: 'case-5',
              conversation:
                'Coach: That helps me understand the pattern. They may be spending quite a long time in bed before they’re actually ready to sleep, and the daytime sleep may also be reducing some of the sleep hunger that would otherwise build by the evening. Care partner: I hadn’t thought about the nap affecting bedtime. I thought they needed it because they were tired. Coach: That makes sense. The nap may well be meeting a genuine need for rest, so I wouldn’t want to assume it needs to be removed.',
              prompt: 'Let\'s identify the coaching skills being used and explore why they matter.',
              question:
                'The care partner is demonstrating some growing insight into the factors influencing sleep drive. How has the coach responded?',
              selectMode: 'Select multiple',
              options: [
                'A. Clarifying questions',
                'B. Reflective listening',
                'C. Validation and empathy',
                'D. Active listening',
                'E. Non-judgemental communication',
              ],
              correctAnswer: 'C. Validation and empathy E. Non-judgemental communication',
              correctMessage:
                'That\'s right! The coach uses validation and empathy to reassure the care partner that they haven\'t done anything wrong. Their non-judgemental response helps reduce any feelings of blame and keeps the conversation supportive and collaborative.',
              wrongMessage:
                'Not quite. The correct answers are C and E: validation and empathy, and non-judgemental communication. The coach acknowledges the care partner\'s experience without making them feel responsible or at fault. This helps maintain trust and keeps the conversation supportive.',
              tags: ['E', 'T'],
            },
            {
              type: 'Case scenario',
              image: 'case-6',
              conversation:
                'Coach: Before we think about changing anything, I’d also like to understand what the caring role looks like overnight. Do you need to wake them, or change your own routine around them? Care partner: Yes, sometimes they’re awake at 2 or 3 in the morning, and I’m up with them. It can be so exhausting. Coach: That sounds important. Their sleep pattern isn’t happening in isolation, what happens overnight affects you both, and your routines need to be realistic around the care you’re providing.',
              prompt: 'Let\'s choose which skills the coach is showing, and see why.',
              question:
                'Which coaching skills does the coach demonstrate in the highlighted line? Select all that apply..',
              selectMode: 'Select multiple',
              options: [
                'A. Clarifying questions',
                'B. Reflective listening',
                'C. Validation and empathy',
                'D. Active listening',
                'E. Non-judgemental communication',
              ],
              correctAnswer: 'B. Reflective listening C. Validation and empathy',
              correctMessage:
                'That\'s right! The coach uses reflective listening to summarise how the sleep patterns affect both people. They also demonstrate validation and empathy by acknowledging the care partner\'s exhaustion and recognising the impact of their caring role.',
              wrongMessage:
                'Not quite. The correct answers are B and C: reflective listening, and validation and empathy. The coach reflects on how sleep difficulties affect both people while acknowledging the care partner\'s exhaustion and experience.',
              tags: ['S', 'P', 'E'],
            },
            {
              type: 'Case scenario',
              image: 'case-7',
              conversation:
                'Coach: From what you’ve described, there are a few things we could keep an eye on: the variable daytime naps, the long period between getting into bed and actually falling asleep, and how consistently they wake and go to bed. We can use that information to work out what, if anything, is worth changing.',
              prompt: 'Finally, the coach is summarising what they have learnt. What skills did you notice them use?',
              // The source cell opens with a stray line, "another question
              // option", above the question — an authoring note, left out and
              // flagged.
              question:
                'How does the coach demonstrate a person-centred approach in the highlighted line? Select all that apply.',
              selectMode: 'Select multiple',
              options: [
                'A. Clarifying questions',
                'B. Reflective listening',
                'C. Person-centred communication',
                'D. Active listening',
                'E. Non-judgemental communication',
              ],
              correctAnswer: 'B. Reflective listening C. Person-centred communication',
              correctMessage:
                'That\'s right! The coach uses reflective listening to acknowledge what the care partner has shared and person-centred communication by inviting them to decide whether a change feels right for their circumstances. This supports their autonomy and recognises their knowledge of their own situation.',
              wrongMessage:
                'Not quite. The correct answers are B and C: reflective listening and person-centred communication. The coach acknowledges what the care partner has shared while leaving the decision about making a change with them. This helps the care partner feel heard and involved in decisions about their approach to sleep.',
              tags: ['E', 'T'],
            },
          ],
        },
      ],
    },
    {
      id: 's16-ch2-you-might-also-hear',
      navLabel: 'You might also hear',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title:
            'What other sleep concerns might your dyads raise that relate to sleep drive? Read on to explore some common examples.',
          hearPairs: [
            {
              clientSays:
                'Some days they sleep for three hours and other days they don\'t nap at all.',
              youCanSay:
                'Try to normalise differences day to day, based on physical and cognitive load. Also, explore what is different on those days (e.g., activity, fatigue, appointments, overnight sleep or routine), and whether the variation corresponds with differences in night-time sleep.',
            },
            {
              clientSays:
                'They\'re in bed for 12 hours, but I don\'t think they\'re actually asleep for all of that.',
              youCanSay:
                'It might be important to explore how much time is spent awake, resting or unsettled in bed. This can help distinguish time in bed from actual sleep. Consider whether quiet, relaxing, rest time can be shifted out of the bed.',
            },
            {
              clientSays:
                'I can\'t really keep their routine consistent because of my caring responsibilities.',
              youCanSay:
                'Avoid framing consistency as something they must achieve perfectly. Explore what aspects of the routine are realistically within their control and where small amounts of regularity might be possible.',
            },
          ],
        },
      ],
    },
    {
      id: 's17-ch2-know-why',
      navLabel: 'Know why',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Looking Beyond Bedtime',
          subtitle:
            'Why understanding what happens throughout the day matters when supporting better sleep',
          body:
            'For the dyads you\'ll work with, understanding sleep drive starts with understanding what happens across the whole day. A person living with dementia may nap because they are genuinely tired, spend long periods resting, or have an irregular sleep-wake pattern. A care partner may adjust their own routine around overnight care, sleep in after a difficult night, or go to bed earlier because they are worried about being exhausted the next day. These responses are understandable, but they can also change how much sleep hunger has built by bedtime.\n\n' +
            'A good assessment helps you look for these patterns without assuming that any one behaviour is the problem. A long daytime nap, for example, may be important recovery time for the person, while an early bedtime may be the only way a care partner feels they can manage after a difficult night. The important question is how these patterns relate to what happens at night and what the client wants to change.',
        },
      ],
    },
    {
      id: 's18-ch2-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'Once you can recognise the patterns that may be influencing sleep drive, the next step is to use that information to work with the client on changes that are realistic, meaningful and sustainable.',
          icon: 'search',
        },
      ],
    },
  ],
}

/**
 * Chapter 3 — one scenario since the 2026-11-30 source. The second
 * ("Carer's own issue": its video, You Might Also Hear, Your turn and
 * Transition) is gone; its one You Might Also Hear pair moved to slide 24 and
 * its quiz to slide 25.
 */
const M6_CHAPTER_3: ChapterContent = {
  number: 3,
  title: 'Strengthening Sleep Drive',
  scenarioCount: 1,
  slides: [
    {
      id: 's19-ch3-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 3',
          heroArt: 'm06-ch3-cover',
          chapterTitle: 'Strengthening Sleep Drive',
          whatYouWillLearn:
            'In this chapter, you will learn about practical strategies for strengthening sleep drive, and how to adapt them to each client’s circumstances.',
          coreSkillsIntro: 'We\'ll look at all six parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'P - Problem Identification',
            'T - Tailoring',
            'E - Emotion Navigation',
            'A - Action and Goals',
            'Active Listening',
            'Reflective Listening — Paraphrasing, Rephrasing, Summarising, Checking understanding',
            'Building Rapport — Positivity, Coordination',
            'Open Questions',
            'Empathy',
            'Validation',
            'Normalisation',
            'Communication — Clear, simple language',
            'Person-Centred Communication',
            'Non-judgemental Communication',
            'Goal-Setting',
          ],
        },
      ],
    },
    {
      id: 's20-ch3-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            { text: 'Identify practical strategies for strengthening sleep drive', icon: 'dumbbell' },
            { text: 'Applying sleep drive strategies to individual circumstances', icon: 'sliders-horizontal' },
            { text: 'Recognise common barriers to using sleep drive strategies and ways to adapt strategies', icon: 'route' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I tend to sleep in after a bad night because I feel like I need to catch up on sleep.',
              attribution: 'Care partner',
            },
            {
              text: 'I spend most of the day sitting at home. By bedtime, I\'m tired, but I don\'t always feel ready to sleep.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I\'m so tired during the day that I often have a nap, but then I\'m wide awake when it\'s time for bed.',
              attribution: 'Care partner',
            },
          ],
          transition:
            'Once you understand what\'s influencing someone\'s sleep drive, the next step is exploring practical ways to support it. In this chapter, we’ll walk through three practical strategies for protecting and strengthening sleep drive, and how to adapt them when a client’s routine or caring responsibilities make them harder to follow.',
        },
      ],
    },
    {
      id: 's21-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Learn about the different ways to build stronger Sleep Drive',
          subtitle:
            'There are several practical, everyday strategies that can help dyads strengthen their sleep drive. Let\'s explore how these can be used to support better sleep.',
        },
        {
          // Five rows since 2026-11-30. The fifth, "Strategies to manage
          // daytime sleepiness", got its art the same day in the new clean
          // style; rows 1-4 are still the older detailed set.
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Strengthening Sleep Drive',
              image: 'm06-ch3-s21-strengthening-sleep-drive',
              body:
                'Building a strong sleep drive involves protecting our hunger for sleep.\n\n' +
                'Many factors can affect sleep for people living with dementia and the people who support them at home. These factors can sometimes make it harder to build enough sleep pressure for a good night’s sleep.\n\n' +
                'Reducing “sleep hunger” during the day, such as by **napping**, **going to bed too early**, or **sleeping in**, can lower the amount of sleep drive that has built by bedtime. Ideally, we want our sleep hunger to be at its highest when we get into bed, so that falling and staying asleep is easier.\n\n' +
                'Strengthening sleep drive is one strategy that may help support a more regular sleep pattern.',
            },
            {
              subtitle: 'Keep a consistent wake-up time',
              image: 'm06-ch3-s21-consistent-wake-time',
              body:
                'Waking up at the same time each day helps the body build sleep pressure at a predictable rate, making it easier to feel sleepy at night.\n\n' +
                'For people living with dementia, a regular wake time can also provide structure and routine, which may support more consistent sleep-wake patterns.\n\n' +
                'Aim to wake within a consistent window (for example, within 30-minutes of their usual wake time) in order to create regularity to support sleep without needing to follow an exact schedule.\n\n' +
                'The best wake-up time will depend on the person’s sleep needs, daily activities, health, and individual circumstances. Work with them to determine the routine that will work best for them, rather than aiming for perfection.',
            },
            {
              subtitle: 'Avoid or limit daytime naps',
              image: 'm06-ch3-s21-limit-daytime-naps',
              body:
                'Napping reduces our “sleep hunger,” which can make it harder to fall asleep at bedtime.\n\n' +
                'However, we know that sometimes daytime rest can be important, especially if someone is experiencing poor-quality sleep, increased fatigue, or reduced energy due to dementia and/or caregiving responsibilities. Similarly, for people living with dementia, naps may also be an important source of rest and help to limit agitation and confusion, particularly in the afternoons and evenings.\n\n' +
                'In these situations, shorter naps or “micro-breaks” may help reduce excessive sleepiness while still protecting nighttime sleep.\n\n' +
                'Therefore, where possible, protect sleep hunger by avoiding naps. However, if naps are unavoidable, consider taking shorter naps earlier in the day (20-30-minutes or less) which won’t chip away at sleep drive. Longer naps or stretches of sleep, particularly in the late afternoon or evening, can make it hard to get to sleep or stay asleep at night.\n\n' +
                'The aim is to find a balance that supports daytime well-being while maintaining enough sleep drive for night-time sleep.',
            },
            {
              subtitle: 'Avoid going to bed too early',
              image: 'm06-ch3-s21-not-too-early-to-bed',
              body:
                'Going to bed before we feel sleepy can weaken sleep drive. This means there may not be enough sleep drive to get us to sleep or to keep us asleep over the night.\n\n' +
                'It may also lead to more time lying awake in bed. Spending long periods awake in bed can also create frustration and make the bed feel associated with wakefulness rather than sleep.',
            },
            {
              subtitle: 'Strategies to manage daytime sleepiness',
              image: 'm06-ch3-s21-daytime-sleepiness',
              body:
                'When using strategies aimed at protecting their sleep drive, people may initially feel sleepier during the day while their sleep pattern adjusts. It’s important to help them manage this safely without undoing the strategies.\n\n' +
                'Here are some practical strategies you could suggest:\n\n' +
                '- Get some daylight: Spend time outside in natural light, particularly in the morning, or open curtains and let natural light into the home.\n' +
                '- Keep their body moving: Take short walks or do some gentle movement throughout the day. Also break up long periods of sitting by changing the activity when they start to feel drowsy.\n' +
                '- Stay mentally engaged and take breaks as needed: Plan enjoyable or meaningful activities during the day and alternate quieter activities with more engaging ones.\n' +
                '- Prioritise safety: Avoid driving, operating machinery or undertaking activities where sleepiness could put you or others at risk.',
            },
          ],
        },
      ],
    },
    {
      id: 's22-ch3-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'These strategies can be straightforward to explain, but not always straightforward to put into practice, especially when a nap feels necessary, or a bad night makes an early bedtime tempting. Let’s look at how you might respond in these situations.',
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'But first, let\'s revisit the key takeaways:',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'Which information would be most useful when assessing whether daytime routines may be impacting sleep drive?',
              selectMode: 'Select multiple',
              options: [
                'A. When they nap and how long they sleep during the day.',
                'B. Whether they spend long periods resting or dozing during the day.',
                'C. Their favourite evening television programs.',
                'D. What time they usually go to bed and whether they are sleepy at that time.',
                'E. Whether the bedroom furniture has recently changed.',
              ],
              correctAnswer: 'A + B + D',
              correctMessage:
                'That\'s right. Understanding daytime sleep, activity, bedtime and how sleepy they are at bedtime helps you build a picture of how much sleep hunger may have accumulated.',
              wrongMessage:
                'Not quite. We want to know what sleep routines or patterns may influence sleep drive.',
            },
            {
              type: 'MCQ',
              question:
                'A care partner says, “They sleep for two hours after lunch, then we put them to bed at 8pm even though they don\'t seem tired.” What should you do next?',
              selectMode: 'Select one',
              options: [
                'A. Ask when the nap happens, how long it lasts, whether this varies, and how sleepy they are at bedtime.',
                'B. Recommend immediately stopping the nap so they will definitely sleep at night.',
                'C. Tell them to put the person to bed even earlier so they have more opportunity to sleep.',
                'D. Focus only on what happens during the night, because daytime routines don\'t affect sleep drive.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right. Before recommending a change, explore the pattern. The timing and length of the nap, along with how sleepy they are at bedtime, can help you understand whether daytime sleep may be reducing sleep hunger.',
              wrongMessage:
                'Not quite. The coach should first understand the pattern rather than assuming the nap needs to stop or that an earlier bedtime will help. The assessment helps identify which, if any, part of the routine may be influencing sleep drive.',
            },
          ],
        },
      ],
    },
    {
      /**
       * "To nap or not to nap…" — the coach's next line is missing and the
       * learner picks it, so `variant: 'block-2'` (chat-bubble options) with
       * live-chat `turns`, as before. Opened by a Style 1 heading rather than a
       * Know How block in the 2026-11-30 source.
       */
      id: 's23-ch3-to-nap',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'style-1',
          heading: 'To nap or not to nap…',
          subheading:
            'Continuing to follow our care partner whose loved one naps for two hours, let\'s explore what happens next. Read each section and choose what you think the coach should say. After each choice, you\'ll see how the conversation unfolds before moving on.',
        },
        {
          tag: 'case-scenario',
          variant: 'block-2',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'Tell me a little more about what the naps look like.' },
                { who: 'carer', text: 'They\'re exhausted by lunchtime, so I let them sleep. Sometimes an hour or two. If they don\'t nap they\'re really irritable. But then at night they can take ages to fall asleep.' },
                { who: 'coach', text: 'That sounds frustrating, when the nap helps during the day but the night becomes more difficult.' },
                { who: 'coach', text: 'Sleep drive is like a hunger for sleep. It builds the longer we\'re awake. A longer or later nap takes some of that away, so they may have less sleep drive at bedtime.' },
                { who: 'carer', text: 'So are you saying they shouldn\'t nap at all?' },
              ],
              conversation:
                'Coach: Tell me a little more about what the naps look like. Care partner: They\'re exhausted by lunchtime, so I let them sleep. Sometimes an hour or two. If they don\'t nap they\'re really irritable. But then at night they can take ages to fall asleep. Coach: That sounds frustrating, when the nap helps during the day but the night becomes more difficult. Coach: Sleep drive is like a hunger for sleep. It builds the longer we\'re awake. A longer or later nap takes some of that away, so they may have less sleep drive at bedtime. Care partner: So are you saying they shouldn\'t nap at all?',
              prompt: 'Let\'s choose what the coach should say next:',
              question:
                'The care partner has heard this as an instruction to stop the naps. What would you say?',
              selectMode: 'Select one',
              options: [
                'A. “Not necessarily. A nap isn\'t automatically a problem.”',
                'B. “Ideally yes. Cutting it is the quickest way to build sleep drive.”',
                'C. “That\'s completely up to you.”',
              ],
              correctAnswer: 'A. “Not necessarily. A nap isn\'t automatically a problem.”',
              correctMessage:
                'That\'s right! A nap isn\'t automatically a problem, particularly when it helps the person feel more settled during the day. By acknowledging the care partner\'s reasons without judgement, you help them feel heard and avoid making them feel they need to defend their choices. This creates an opportunity to explore whether any adjustments might support better sleep at night, without assuming the nap needs to stop.',
              wrongMessage:
                'Not quite. The best answer is A. A nap isn\'t automatically a problem, particularly when it helps the person feel more settled during the day. Non-judgemental communication means acknowledging the care partner\'s reasons for the nap rather than making them feel they\'ve done something wrong. This helps build trust and creates space to explore whether any small adjustments to the timing or length of the nap might support better sleep at night.',
              tags: ['I', 'T'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'What we\'re interested in is whether the timing and length might be affecting their sleep at night.' },
                { who: 'carer', text: 'Usually around one or two o\'clock, for one to two hours. If they\'ve had a bad night I let them sleep longer. But if I think about it, if they have a really long nap, they\'re more likely to be awake at night.' },
              ],
              conversation:
                'Coach: What we\'re interested in is whether the timing and length might be affecting their sleep at night. Care partner: Usually around one or two o\'clock, for one to two hours. If they\'ve had a bad night I let them sleep longer. But if I think about it, if they have a really long nap, they\'re more likely to be awake at night.',
              prompt: 'How should the coach respond to this comment from the care partner?',
              question:
                'The care partner has just made the connection between naps and less sleep drive at bedtime. What would you say?',
              selectMode: 'Select one',
              options: [
                'A. “Exactly. So let\'s cut it to twenty minutes.”',
                'B. “That\'s what the research shows too.”',
                'C. “That\'s useful. It suggests the longer nap might sometimes be reducing their sleep drive at bedtime.”',
              ],
              correctAnswer:
                'C. “That\'s useful. It suggests the longer nap might sometimes be reducing their sleep drive at bedtime.”',
              correctMessage:
                'That\'s right! The care partner has made the connection themselves. By reflecting this back in your own words, you\'re using paraphrasing and active listening to acknowledge their observation and reinforce their understanding. Rather than jumping straight to a solution, give them space to explore what this might mean for their sleep.',
              wrongMessage:
                'Not quite. The best answer is C. The care partner has made an important connection, and the coach can acknowledge this by reflecting it back in their own words. This demonstrates active listening and paraphrasing, while allowing the care partner to develop their own understanding. Avoid jumping straight to a specific change before exploring the situation further.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'We don\'t need to assume that every nap needs changing, though. If the nap is helping them feel better and participate in the day, that matters too. If you\'re comfortable, you could experiment with some small changes and see what happens.' },
                { who: 'carer', text: 'I wouldn\'t want to stop them resting altogether.' },
                { who: 'coach', text: 'It sounds like making sure they get the rest they need is really important to you.' },
                { who: 'coach', text: 'If that\'s the case, based on what you\'ve noticed, one option we could try is reducing the daytime nap, or on some days seeing whether they can manage without a nap, to give more sleep drive a chance to build by bedtime. How would that feel for you?' },
                { who: 'carer', text: 'I don\'t know if I could do that. They\'re so exhausted by lunchtime, and if they don\'t sleep they\'re really irritable.' },
              ],
              conversation:
                'Coach: We don\'t need to assume that every nap needs changing, though. If the nap is helping them feel better and participate in the day, that matters too. If you\'re comfortable, you could experiment with some small changes and see what happens. Care partner: I wouldn\'t want to stop them resting altogether. Coach: It sounds like making sure they get the rest they need is really important to you. Coach: If that\'s the case, based on what you\'ve noticed, one option we could try is reducing the daytime nap, or on some days seeing whether they can manage without a nap, to give more sleep drive a chance to build by bedtime. How would that feel for you? Care partner: I don\'t know if I could do that. They\'re so exhausted by lunchtime, and if they don\'t sleep they\'re really irritable.',
              prompt: 'Looks like the coach was met with some resistance. Let’s explore this further:',
              question: 'The care partner has just said no to the suggestion. How might you respond?',
              selectMode: 'Select one',
              options: [
                'A. That sounds difficult. I can understand why stopping it altogether might not feel realistic.',
                'B. It\'s hard for the first few days, but it usually settles.',
                'C. That\'s fine, let\'s look at the evening routine instead.',
              ],
              correctAnswer:
                'A. That sounds difficult. I can understand why stopping it altogether might not feel realistic.',
              correctMessage:
                'That\'s right! Acknowledging the care partner\'s concern demonstrates empathy and validation. Reflecting their perspective back shows you\'ve listened and helps them feel understood, creating space to explore an approach that feels manageable.',
              wrongMessage:
                'Not quite. The best answer is A. Acknowledge the care partner\'s concern before offering reassurance or moving on. Empathy and validation help them feel heard rather than judged or dismissed.',
              tags: ['P', 'E'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'What do you think would happen if we tried a shorter nap, or tried keeping them awake on a day when they seem a little less tired?' },
                { who: 'carer', text: 'I think a shorter nap might be possible, but I wouldn\'t want to stop it completely. Maybe even bring it a little earlier and see what happens.' },
                { who: 'coach', text: 'So keeping some daytime rest feels important, but you might be comfortable experimenting with reducing the amount of sleep rather than removing the nap altogether.' },
                { who: 'carer', text: 'Yeah, I think so.' },
                { who: 'coach', text: 'That sounds like a good place to start. It\'s about finding a balance that gives them the rest they need while allowing enough sleep drive to build for the night.' },
                { who: 'coach', text: 'What do you think would be a realistic change to start with: shortening the nap, bringing it a little earlier, or trying one day without a nap when they\'re not as tired?' },
                { who: 'carer', text: 'Maybe we could try making it earlier first.' },
              ],
              conversation:
                'Coach: What do you think would happen if we tried a shorter nap, or tried keeping them awake on a day when they seem a little less tired? Care partner: I think a shorter nap might be possible, but I wouldn\'t want to stop it completely. Maybe even bring it a little earlier and see what happens. Coach: So keeping some daytime rest feels important, but you might be comfortable experimenting with reducing the amount of sleep rather than removing the nap altogether. Care partner: Yeah, I think so. Coach: That sounds like a good place to start. It\'s about finding a balance that gives them the rest they need while allowing enough sleep drive to build for the night. Coach: What do you think would be a realistic change to start with: shortening the nap, bringing it a little earlier, or trying one day without a nap when they\'re not as tired? Care partner: Maybe we could try making it earlier first.',
              prompt:
                'The coach and care partner are starting to put a plan in place. How might you support them to decide on the best course of action?',
              question:
                'The care partner is open to making a change but isn\'t sure what would work best. How might you help them decide on a realistic approach?',
              selectMode: 'Select one',
              options: [
                'A. Great. Let\'s start by setting an 11 am nap time from tomorrow.',
                'B. I can see why you\'d want to let them rest when they\'re that tired, particularly if the nap helps them get through the day. What do you think would be a realistic time for a nap on a usual day?',
                'C. Great. Let\'s aim for about 20 to 30 minutes, since that\'s the length we usually recommend.',
              ],
              correctAnswer:
                'B. I can see why you\'d want to let them rest when they\'re that tired, particularly if the nap helps them get through the day. What do you think would be a realistic time for a nap on a usual day?',
              correctMessage:
                'That\'s right! Asking an open question helps the care partner decide what feels realistic for their circumstances. This supports collaboration and helps them take ownership of a plan that fits their daily routine.',
              wrongMessage:
                'Not quite. The best answer is B. Rather than prescribing a specific time or nap length, use an open question to help the care partner decide what feels realistic. This supports collaboration and helps create a plan that works for them.',
              tags: ['I', 'A'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'carer', text: 'Maybe around 12 o\'clock rather than 1:30 or 2.' },
                { who: 'coach', text: 'That sounds like a reasonable place to start. We could try an earlier nap for the next week and see whether it changes how sleepy they are at bedtime, while also keeping an eye on how they manage during the day.' },
                { who: 'coach', text: 'And, what might a shorter nap look like in practice? How long do you think would feel manageable for them?' },
                { who: 'carer', text: 'Maybe 30 minutes. I think they could manage that.' },
                { who: 'coach', text: 'Okay. And when would be the easiest time to try that?' },
                { who: 'carer', text: 'Around 12 o\'clock would probably work.' },
                { who: 'coach', text: 'So, for the next week, you\'ll aim for a 30-minute nap around 12 o\'clock, rather than letting them sleep for one or two hours.' },
                { who: 'carer', text: 'Yes, I think we could try that. And you know, if they\'re coping okay, maybe we try no nap at all.' },
              ],
              conversation:
                'Care partner: Maybe around 12 o\'clock rather than 1:30 or 2. Coach: That sounds like a reasonable place to start. We could try an earlier nap for the next week and see whether it changes how sleepy they are at bedtime, while also keeping an eye on how they manage during the day. Coach: And, what might a shorter nap look like in practice? How long do you think would feel manageable for them? Care partner: Maybe 30 minutes. I think they could manage that. Coach: Okay. And when would be the easiest time to try that? Care partner: Around 12 o\'clock would probably work. Coach: So, for the next week, you\'ll aim for a 30-minute nap around 12 o\'clock, rather than letting them sleep for one or two hours. Care partner: Yes, I think we could try that. And you know, if they\'re coping okay, maybe we try no nap at all.',
              prompt: 'What should the coach say next?',
              question:
                'The care partner suggests trying a day without a nap if the first change goes well. How might you respond?',
              selectMode: 'Select one',
              options: [
                'A. Let\'s not get ahead of ourselves. Stick to the plan we\'ve agreed for now.',
                'B. That\'s great. Let\'s book a nap-free day for week two, and if that goes well we can bring the 30 minutes down further as well.',
                'C. That\'s a good thought. We could see how they manage with the earlier and shorter nap first, and if they\'re coping well during the day, we can consider whether trying a day without a nap might be useful.',
              ],
              correctAnswer:
                'C. That\'s a good thought. We could see how they manage with the earlier and shorter nap first, and if they\'re coping well during the day, we can consider whether trying a day without a nap might be useful.',
              correctMessage:
                'That\'s right! The coach acknowledges the care partner\'s idea and encourages them to explore it without committing to another change straight away. Focusing on one change at a time makes it easier to understand what\'s working and adjust the approach based on how both people are managing.',
              wrongMessage:
                'Not quite. The best answer is C. Acknowledge the care partner\'s suggestion and keep it as a possibility to explore later. Focusing on one change at a time supports realistic goal setting and helps you understand whether the first change is making a difference.',
              tags: ['S', 'A', 'I'],
            },
          ],
        },
      ],
    },
    {
      id: 's24-ch3-you-might-also-hear',
      navLabel: 'You might also hear',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might also hear your clients say things like…',
          hearPairs: [
            {
              clientSays: 'If I don\'t let them nap, they\'re miserable for the rest of the day.',
              youCanSay:
                'Validate the carer\'s concern, and explore what happens when the person doesn\'t nap rather than suggesting they stop napping altogether. Check whether naps help or worsen night-time sleep, and adjust timing or length accordingly. Aim for earlier, shorter naps (20-30 minutes) instead of late afternoon or evening, paired with a consistent wake-up time to support sleep drive.',
            },
            {
              clientSays: 'They fall asleep whenever they sit down. I can\'t keep them awake.',
              youCanSay:
                'Avoid framing daytime sleep as something the carer must prevent or as their failure. Explore when it happens, how long it lasts, and whether a pattern exists across the day. Look for small, realistic changes to timing or length rather than eliminating it entirely. Also consider what "rest" looks like, since certain activities, like sitting in a favourite chair watching TV, may make it easier to drift off, and whether that activity needs to change.',
            },
            {
              clientSays:
                'It’s not just the person I care for. I need a nap during the day because I am exhausted.',
              youCanSay:
                'Validate the care partner\'s own need for rest, and note that the same sleep drive principle applies to them too. If a nap is needed, keep it short (around 20-30 minutes) and earlier in the day rather than late afternoon or evening. Consider alternatives like quiet rest, relaxation, or a brief walk, focusing on improving night-time sleep.',
            },
            {
              clientSays: 'These strategies are difficult because of my caring role.',
              youCanSay:
                'Focus on small, achievable changes rather than perfection (e.g., consistent wake-up time within a 30-minute window). Also identify the most influential change (e.g., adjusting the timing or duration of naps, maintaining a consistent wake time, or changing bedtime routines).\n\n' +
                'Adapt strategies to the caregiver’s and care recipient’s needs or consider support options that allow the caregiver opportunities for recovery.',
            },
          ],
        },
      ],
    },
    {
      id: 's25-ch3-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'The coaching process',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'How would you respond to a carer who told you that the person they support needs to nap during the day?',
              selectMode: 'Rank 1-4',
              // In the correct order. The source now numbers the ranks in their
              // own column rather than prefixing each step, so the steps carry
              // no number and `YourTurnRanking` reads the order from position.
              options: [
                'Assess whether the nap is actually affecting night-time sleep. If it is helping the person rest and participate in the day, it may not need to change.',
                'If the nap appears to be reducing sleep drive at bedtime and affecting night-time sleep, consider whether avoiding the nap altogether is appropriate and realistic.',
                'If naps are unavoidable, attempt small changes such as making it shorter or moving it earlier in the day.',
                'If night-time sleep continues to be affected despite other adjustments, consider whether reducing or eliminating daytime sleep is appropriate and realistic for this person.',
              ],
              correctMessage:
                'That’s right. Start by assessing whether daytime sleep is impacting sleep at night. When rest is needed, limiting the nap or moving it earlier can help preserve sleep drive for the night.',
              wrongMessage:
                'Not quite. The aim isn’t to eliminate naps automatically. First consider whether the person needs daytime sleep. If they do, look for ways to limit or adjust the nap so they can still rest while allowing sleep drive to build for the night.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title:
            'Now that you\'ve explored practical ways to strengthen sleep drive and seen how a coach can put these strategies into practice, let\'s check your understanding.',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'Which of the following best explains why keeping a consistent wake-up time can support sleep?',
              selectMode: 'Select one',
              options: [
                'A. It means the person will always feel tired at the same time each evening.',
                'B. It helps sleep drive build at a more predictable rate, supporting sleepiness at night.',
                'C. It allows the person to recover any sleep they lost the night before.',
                'D. It reduces the need for daytime rest altogether.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That’s right. A consistent wake-up time helps sleep drive build predictably across the day, which can support sleep at night.',
              wrongMessage:
                'Not quite. The key idea is that a regular wake-up time helps sleep drive build across the day. It isn’t about recovering lost sleep or eliminating the need for rest.',
            },
            {
              type: 'MCQ',
              question:
                'A care partner says, “We had a terrible night, so I’m going to sleep in for a few hours and go to bed early tonight.” What would be the most helpful response?',
              selectMode: 'Select one',
              options: [
                'A. Try to get up within about 30 minutes of your usual wake-up time, even after a poor night, so that sleep drive can build again during the day.',
                'B. Stay in bed until you feel fully rested, as getting enough sleep is more important than keeping a regular wake-up time.',
                'C. Go to bed much earlier that evening to make up for the sleep you lost.',
                'D. Avoid any daytime rest or activity so that you are tired enough to sleep that night.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'Exactly. Keeping your wake-up time reasonably consistent helps rebuild sleep drive for the following night.',
              wrongMessage:
                'Not quite. After a poor night, it can be tempting to stay in bed or go to bed much earlier, but this can reduce the sleep drive that builds during the day. A more helpful approach is to return to your usual wake-up time as much as possible.',
            },
            {
              type: 'MCQ',
              question:
                'Another care partner comes to you worried about their sleep. “I’m exhausted after a bad night, so I’m worried I won’t make it through the day. What could I try?!”',
              selectMode: 'Select one',
              options: [
                'A. Stay in bed or take a long nap so you can recover as much sleep as possible during the day.',
                'B. Go to bed much earlier that night, even if you don\'t feel sleepy yet.',
                'C. Use light exposure, some light activity or a brief rest break to help manage tiredness while allowing sleep drive to build.',
                'D. Push through the tiredness without resting at all, because any daytime rest will interfere with sleep that night.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s right. Daytime strategies such as light exposure, light activity and brief rest breaks can help you manage tiredness without relying on long periods of daytime sleep. This gives sleep drive a chance to build for the next night.',
              wrongMessage:
                'Not quite. The aim isn\'t to ignore tiredness or to compensate for a poor night with lots of extra sleep. Instead, use manageable daytime strategies to get through the day while allowing sleep drive to build again.',
            },
          ],
        },
      ],
    },
    {
      id: 's26-ch3-know-why',
      navLabel: 'Know why',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why Building Sleep Drive Matters',
          subtitle:
            'Sleep drive can be affected by what happens across the whole day, not just by what happens at bedtime.',
          body:
            'Understanding sleep drive helps the coach explain why changes to naps, wake-up times and bedtime timing may affect the following night, rather than presenting them as absolute rules to follow.\n\n' +
            'Your role is to help the dyad notice these patterns and understand the possible trade-offs, then identify the smallest change that is realistic for them. For some, this might mean moving a nap earlier or making it shorter. For others, it might be returning to a usual wake-up time after a poor night, or using light activity and brief rest breaks to manage daytime tiredness. The most useful strategy is the one that strengthens sleep drive without creating an unrealistic burden for the person or their care partner.',
        },
      ],
    },
    {
      id: 's27-ch3-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'You\'ve explored how sleep drive builds throughout the day and the practical strategies that can help strengthen it, from managing daytime naps to supporting consistent daily routines. How could you use this knowledge and these strategies to support your dyads?',
          icon: 'sun-moon',
        },
      ],
    },
  ],
}

export const MODULE_CONTENT: Record<string, ModuleContent> = {
  'building-blocks-good-sleep': {
    moduleId: 'building-blocks-good-sleep',
    setup: M6_SETUP,
    introSlide: M6_INTRO_SLIDE,
    chapters: [M6_CHAPTER_1, M6_CHAPTER_2, M6_CHAPTER_3],
    outroSlide: M6_OUTRO_SLIDE,
  },
  // Module 7 lives in its own file so each module's verifiers
  // (`06. verify-slides.py`, `09. verify-transcription.py`) read one module
  // only — both scan the whole .ts they are given.
  'retraining-brain-sleep': MODULE_7,
  // Module 5 (2026-12-02), hosted on card 1 ahead of Module 6.
  'understanding-sleep': MODULE_5,
  'resetting-body-clock': MODULE_8,
  // Module 9 (2026-12-03), hosted on card 5, the first card after Module 8.
  'setting-stage-sleep': MODULE_9,
  // Module 10 (2026-12-08), hosted on the card after Module 9.
  'managing-fatigue': MODULE_10,
  // Module 11 (2026-12-08), hosted on the card after Module 10.
  'keeping-sleep-on-track': MODULE_11,
}

/**
 * Discrepancies found in `Module 6.md` while transcribing. **The source
 * file is read-only** — these are raised here (and in conversation) rather
 * than silently corrected, per `Coaching modules master/CLAUDE.md`'s ground
 * rule. Nothing below has been "fixed" in the data above; it is transcribed
 * exactly as authored.
 */
export const CONTENT_FLAGS: string[] = [
  // Against the 2026-11-30 source (`05. Modules/Module 6/Module 6.md`).
  'Slide 11\'s tag reads "Chapter opening block>" with no opening "<", so `06. verify-slides.py` sees slide 11 as empty. Confirmed a slip for <Chapter opening block> (2026-11-30); built as one.',
  'Slide 6 (You Might Also Hear) has an empty Title; the block falls back to its pattern name, "You Might Also Hear". ON HOLD: updated copy to come (2026-11-30).',
  'Slide 11, quote 2 closes a quote mark it never opens ("If she’s slept too much during the day, we’ve tried to wake her up more.”).',
  'Slide 13 title: "Let’s take closer look at sleep drive:" (missing "a").',
  'Slide 14, question 1, option B: "It says constant over the day" (probably "stays").',
  'Slide 15, case 6 question ends with two full stops ("Select all that apply..").',
  'Slide 15, case 7 question cell opens with a stray line, "another question option", above the real question. Left out of the build. ON HOLD: updated copy to come (2026-11-30).',
  'Slide 15, case 4 merges what used to be cases 4 and 5. No conversation artwork shows both, so it renders as live chat; the other six cases keep their artwork.',
  'Slide 15 and 23 use a new tag, <Case_Scenario_text block _Sub title> + an <Interactive block> per section, which is not in the block vocabulary (03 reference, builder tool, Figma). Built on the existing case-scenario block, with each section\'s title as the case `prompt`. ON HOLD: the author is converting these to <Case scenario block_1> / <Case scenario block_2> (2026-11-30).',
  'No "Scenarios used in this Chapter" or "Interaction type for this scenario" selection is marked in any chapter. Each chapter is one pass; types are read from each table\'s own Type column.',
  'The Figma <Chapter intro block> template carries a "Key items to look out for — Keywords" list that module.md has no field for. Left empty and not rendered rather than invented.',
]

/**
 * `CONTENT_FLAGS` records what is wrong in a module's **source**, which is
 * read-only — so the build can never fix these, only remember them. That made
 * them easy to forget: the array had **zero readers**, so thirteen real content
 * problems sat in a file nobody opens.
 *
 * A dev-only warning is the cheapest thing that stops that. It is deliberately
 * not a UI surface: these are notes for whoever edits the module.md, not for a
 * coach mid-lesson. Stripped from production by `import.meta.env.DEV`.
 */
if (import.meta.env.DEV && CONTENT_FLAGS.length > 0) {
  console.warn(
    `[module content] ${CONTENT_FLAGS.length} unresolved source flag(s) — these are ` +
      `problems in the authored module.md that the build transcribed verbatim:\n` +
      CONTENT_FLAGS.map((f, i) => `  ${i + 1}. ${f}`).join('\n'),
  )
}

