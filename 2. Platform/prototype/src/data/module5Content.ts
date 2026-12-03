/**
 * Module 5 — Understanding Sleep.
 *
 * Source: `3. Coaching modules/05. Modules/Module 5/Module 5.md` (the words) and
 * `Module 5.docx` (the formatting), transcribed verbatim. **Both are
 * read-only** — never edit them; discrepancies are listed in `CONTENT_FLAGS` at
 * the foot of this file rather than corrected.
 *
 * Its own file for the same reason as Modules 7 and 8: both checks scan the
 * whole file they are given.
 *
 *   python3 "06. verify-slides.py" "05. Modules/Module 5/Module 5.md" "../2. Platform/prototype/src/data/module5Content.ts"
 *   python3 "09. verify-transcription.py" "05. Modules/Module 5/Module 5.md" "../2. Platform/prototype/src/data/module5Content.ts"
 *
 * Built 2026-12-02 (direct instruction: "add it before module 6"). Both videos
 * are embedded (2026-12-03): slide 4's knowledge video and slide 15's scenario
 * video. There is no `brief`/`script` — a `<Video block>` is only its id. Flip cards (18) and accordion rows (18,
 * slides 11/12/13/22/24/26, 2026-12-02), the module cover, the three
 * chapter covers, the six image blocks and the summary banner have their
 * artwork.
 *
 * Inline emphasis is kept as the source's own markdown and rendered by
 * `InlineText`; bold that formats a whole field is dropped. Paragraph breaks and
 * bullet lists come from the .docx (`\n\n`, `- `) — layout, not an edit. The
 * sleep-metric flip cards keep the .docx's one-line-per-rating breaks as `\n`.
 *
 * The `<Case scenario block_2>` table carries `turns`, so its conversation
 * renders as live chat (`ConversationChat`).
 */

import type { ChapterContent, ModuleContent, ModuleSetup, Slide } from './moduleContent'

const M5_SETUP: ModuleSetup = {
  name: 'Module 5 - Understanding Sleep',
  coreMessage:
    'Understand the basics of how sleep works and why it is essential for health and wellbeing.',
  // Stops at the colon: the component names after it are labels (CLAUDE.md,
  // "Transcribing and auditing" rule 2).
  coreSkillsIntro: 'In this module, we\'ll look at two parts of the SIPTEA framework:',
  coreSkills: ['S - Shared Understanding', 'E - Emotion Navigation'],
}

const M5_INTRO_SLIDE: Slide = {
  id: 's1-module-intro',
  navLabel: 'Module introduction',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'module-intro',
      title: 'Before you begin',
      expectationSetting:
        'This module provides basic psychoeducation about sleep, including how sleep works, why it is essential for health and wellbeing, and how sleep can be affected by dementia and the caring role. Coaches will learn the key factors that influence healthy sleep and how to apply this understanding when supporting people living with dementia and their care partners.',
      transitionCopy: 'Here\'s what you can expect to hear from your clients:',
      quotes: [
        {
          text: 'I don\'t really care about all the different types of sleep. I just want to get more deep sleep.',
          attribution: 'Care partner',
        },
        {
          text: 'I don\'t think I sleep that badly. I just wake up sometimes and then I have a little sleep during the day.',
          attribution: 'Person with lived experience',
        },
        {
          text: 'I\'ve been taking sleeping tablets for years. Should I stop them?',
          attribution: 'Care partner',
        },
      ],
    },
  ],
}

const M5_OUTRO_SLIDE: Slide = {
  id: 's32-module-outro',
  navLabel: 'Module summary',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'chapter-outro',
      bannerArt: 'm05-s32-summary-banner',
      moduleSummary:
        'In this module, you’ve explored how sleep works, why it matters for health and wellbeing, and how sleep changes with ageing and dementia. You’ve learned about the factors that influence sleep, common sleep difficulties such as sleep deprivation and insomnia, the role of sleep and health medications, and what good sleep can look like.\n\n' +
        'Together, these foundations will help you better understand sleep concerns in people living with dementia and their carers and support conversations about healthy, sustainable sleep.',
      comingUpNext: 'Module 6',
      nextModuleCopy:
        'In our next module, Module 6 - The Building Blocks of Good Sleep, we will introduce the three foundations of healthy sleep (sleep drive, the body clock, and a calm mind), before taking a closer look at sleep drive, what it is, and how you can strengthen your body’s natural drive for sleep.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 1 — slides 2-8                                              */
/* ------------------------------------------------------------------ */

const M5_CHAPTER_1: ChapterContent = {
  number: 1,
  title: 'Sleep 101: Understanding How Sleep Works',
  // No "Scenarios used in this Chapter" selection; one pass, as Modules 7-8.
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
          heroArt: 'm05-ch1-cover',
          chapterTitle: 'Sleep 101: Understanding How Sleep Works',
          whatYouWillLearn:
            'In this chapter, you’ll explore how sleep works, the science behind sleep stages, and how sleep patterns and needs naturally change as we age.',
          coreSkillsIntro: 'We\'ll look at one part of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'Building Rapport — Attentiveness, Coordination, Positivity',
            'Active Listening',
            'Empathy',
            'Reflective Listening — Paraphrasing/Rephrasing',
            'Communication — Clear, simple language',
            'Non-judgemental Communication',
            'Checking Understanding',
            'Validation',
            'Normalisation',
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
            { text: 'What is sleep?', icon: 'moon' },
            {
              text: 'Understanding sleep architecture and nighttime awakenings',
              icon: 'layers',
            },
            { text: 'What happens to sleep as we age?', icon: 'hourglass' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I definitely don\'t sleep like I used to when I was younger.',
              attribution: 'Care partner',
            },
            {
              text: 'If I wake up, does that mean my sleep is bad?',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I just assumed everyone over a certain age experienced poor sleep.',
              attribution: 'Care partner',
            },
          ],
          transition:
            'Many people expect a good night\'s sleep to mean switching off completely and staying asleep until morning. In reality, sleep is a much more active process. Let’s explore the science of sleeping further.',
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
          title: 'Getting to Know Your Sleep',
          subtitle:
            'Sleep is more than simply switching off. Let’s watch a short video to discover what happens in your brain and body as you move through the different stages of sleep each night.',
        },
        { tag: 'video', variant: 'knowledge', youtubeId: 'NSy98Z4ZcaU' },
        {
          tag: 'interactive',
          pattern: 'revision',
          title:
            'Now that you\'ve watched the video, let\'s recap some key words. Tap each card to reveal more information.',
          revision: {
            terms: [
              {
                term: 'Sleep',
                art: 'm05-ch1-s04-flip-sleep',
                icon: 'moon',
                definition:
                  'An essential, reversible state of reduced consciousness, physical activity and sensory input. It is also an active process that our body and brain work hard to regulate every day.',
              },
              {
                term: 'Sleep Cycles',
                art: 'm05-ch1-s04-flip-sleep-cycles',
                icon: 'repeat',
                definition:
                  'A night of sleep is made up of cycles of about 90 minutes, repeating 4 to 6 times on average. Early cycles are usually shorter than later ones, and each cycle gets closer to waking as the night goes on.',
              },
              {
                term: 'NREM Sleep',
                art: 'm05-ch1-s04-flip-nrem-sleep',
                icon: 'eye-closed',
                definition:
                  'Non-rapid eye movement sleep, where we spend most of the night. It consists of three stages, during which brain activity gradually slows and the body relaxes. It supports memory consolidation, learning and cognitive restoration.',
              },
              {
                term: 'NREM Stage 1',
                art: 'm05-ch1-s04-flip-nrem-stage-1',
                icon: 'feather',
                definition:
                  'The brief, light transition from wake to sleep, when we are easily woken. Sudden muscle jerks or a feeling of falling (hypnagogic jerks) are common in this stage.',
              },
              {
                term: 'NREM Stage 2',
                art: 'm05-ch1-s04-flip-nrem-stage-2',
                icon: 'thermometer',
                definition:
                  'Body temperature drops, heart rate slows and breathing deepens. This stage makes up the largest portion of sleep.',
              },
              {
                term: 'NREM Stage 3',
                art: 'm05-ch1-s04-flip-nrem-stage-3',
                icon: 'battery-charging',
                definition:
                  'Also known as slow wave sleep. The deepest, most restorative stage, supporting physical repair and immune functioning.',
              },
              {
                term: 'REM Sleep',
                art: 'm05-ch1-s04-flip-rem-sleep',
                icon: 'eye',
                definition:
                  'The last stage, where vivid dreaming happens. The brain is active like when awake, but the muscles are still. It supports memory and emotional health.',
              },
              {
                term: 'Nighttime Awakenings',
                art: 'm05-ch1-s04-flip-night-awakenings',
                icon: 'alarm-clock',
                definition:
                  'Brief awakenings are normal and usually go unnoticed. They become a concern if someone is awake for more than 30 minutes or their daytime functioning is affected.',
              },
              {
                term: 'Sleep and Ageing',
                art: 'm05-ch1-s04-flip-sleep-ageing',
                icon: 'hourglass',
                definition:
                  'With age, sleep gets lighter, shifts earlier and is interrupted more often. Despite this, the need for sleep stays the same.',
              },
            ],
          },
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Test Your Knowledge',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'Arrange the sleep stages in the order they occur, starting with the transition from wakefulness to sleep.',
              // In the correct order; `YourTurnRanking` reads the order from position.
              options: ['NREM Stage 1', 'NREM Stage 2', 'NREM Stage 3', 'REM Sleep'],
              correctMessage:
                'That\'s right! Stage 1 marks the transition from wakefulness to sleep, followed by Stage 2 as the body relaxes further. Stage 3 is the deepest stage of sleep, followed by REM sleep.',
              wrongMessage:
                'Not quite. Sleep begins with NREM Stage 1, the transition from wakefulness to sleep. This is followed by NREM Stage 2 and then deep sleep (NREM Stage 3). Finally, we enter REM sleep.',
            },
          ],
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
            'In this next part, learn how to provide clear, practical information that helps dyads better understand sleep and feel more informed about their sleep experiences.',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'Let\'s explore how clients judge whether their sleep is a problem:',
          hearPairs: [
            {
              clientSays: '“I wake up several times, so I must have insomnia.”',
              youCanSay:
                'Avoid labelling the problem based on awakenings alone. Explore how long they remain awake and whether the awakenings affect daytime functioning.',
            },
            {
              clientSays: '“My sleep tracker says I only got 20 minutes of deep sleep.”',
              youCanSay:
                'Validate and acknowledge the concern but avoid treating consumer sleep-stage estimates as a definitive measure of sleep architecture. Let the person know that consumer trackers are not always accurate and instead focus on the person\'s experience and functioning.',
            },
            {
              clientSays:
                '“I used to be such a night owl, but now I go to bed early and wake up early. Is that because I\'m getting older?”',
              youCanSay:
                'Explain that earlier sleep and wake timing is a common age-related change. Consider exploring whether the timing is caused by something specific, and if the change is resulting in nighttime difficulties or affecting daytime functioning.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Put your response in the right order:',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'A care partner says, "If I wake up during the night, I\'ve ruined my sleep." How would you respond?',
              options: [
                'Normalise brief awakenings as a natural part of sleep.',
                'Explore whether the awakenings are brief or involve long periods awake.',
                'Ask whether the awakenings affect how they feel and function during the day.',
              ],
              correctMessage:
                'That\'s right! Start by normalising brief awakenings, then explore how long they last, and finally check whether they affect daytime functioning.',
              wrongMessage:
                'Not quite. Start by reassuring the person that brief awakenings are normal. Then explore how long they stay awake and whether this affects their day.',
            },
          ],
        },
      ],
    },
    {
      id: 's6-ch1-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Now that you\'ve explored how sleep works, let\'s put your knowledge to the test!',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'True or false: Sleep is a passive state in which the brain and body simply switch off.',
              selectMode: 'Select one',
              options: ['A. True', 'B. False'],
              correctAnswer: 'B',
              correctMessage:
                'Correct! Sleep may look like a period of rest, but it is an active, dynamic process that the brain and body work to regulate.',
              wrongMessage:
                'Not quite. Sleep is not simply the brain and body switching off. It is an active, dynamic process that is regulated by the body and brain.',
            },
            {
              type: 'MCQ',
              question: 'Which two features best describe sleep?',
              selectMode: 'Select multiple',
              options: [
                'A. An essential, reversible state.',
                'B. Involves reduced consciousness, physical activity and sensory input.',
                'C. A state where the brain completely switches off.',
                'D. A permanent reduction in awareness.',
              ],
              correctAnswer: 'A + B',
              correctMessage:
                'That\'s right. Sleep involves reduced awareness, sensory input and physical activity, but it is not simply the brain and body switching off. Sleep is an active, dynamic process that is regulated by the brain and body.',
              wrongMessage:
                'Not quite. Sleep does involve reduced consciousness, physical activity and sensory input, but it is not a complete “switching off.” Sleep is a reversible state that is actively regulated by the brain and body.',
            },
            {
              type: 'MCQ',
              question:
                'A care partner says, “If I wake up during the night, I\'ve ruined my sleep.” What would you say?',
              selectMode: 'Select one',
              options: [
                'A. Yes, waking during the night interrupts your sleep, so we should try to prevent it.',
                'B. If you wake several times, it means you probably aren\'t getting enough deep sleep.',
                'C. Waking during the night can be a normal part of sleep. What’s more important is whether you’re awake for long periods or whether it’s affecting you during the day.',
                'D. As long as you fall back asleep eventually, waking during the night is never a concern.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That’s right. Brief awakenings are a normal part of sleep. It’s your role to explore whether the person is awake for prolonged periods or experiencing daytime effects, rather than treating every awakening as a problem.',
              wrongMessage:
                'Not quite. Waking during the night doesn’t necessarily mean sleep has been ruined. Brief awakenings are normal - what matters is whether they become prolonged or affect daytime functioning.',
            },
            {
              type: 'MCQ',
              question:
                'What would you say if a carer told you that deep sleep was the only stage that matters?',
              selectMode: 'Select one',
              options: [
                'A. That’s right. Deep sleep is the most restorative stage, so the main goal is to get as much of it as possible.',
                'B. Deep sleep is important, but it’s only one part of healthy sleep. NREM and REM sleep both have important roles, so we want to look at the overall pattern of sleep rather than focus on one stage.',
                'C. As we get older, deep sleep naturally decreases, so there isn’t much we can do about your sleep.',
                'D. If you’re waking during the night, that probably means you’re not getting enough deep sleep.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That’s right. Deep sleep is important, but healthy sleep involves different NREM and REM stages, which each contribute to different aspects of physical, cognitive and emotional health.',
              wrongMessage:
                'Not quite. Avoid reinforcing the idea that deep sleep is the only stage that matters. The different sleep stages each have important roles, so the focus should be on healthy sleep overall.',
            },
          ],
        },
      ],
    },
    {
      id: 's7-ch1-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why understanding sleep matters',
          subtitle:
            'Understanding how sleep works helps you respond confidently when clients have concerns about their sleep.',
          body:
            'Understanding what sleep is and how sleep stages work helps you respond when a care partner becomes worried about their sleep or focuses on one aspect of it, such as deep sleep or waking during the night.\n\n' +
            'For the dyads you\'ll work with, sleep may not always look the way they expect it to. They may believe that waking during the night means they have “lost” their sleep, or that getting older and having less deep sleep means their sleep is no longer restorative. Understanding normal sleep architecture gives you a way to explain these experiences without unnecessarily turning normal variations in sleep into problems.\n\n' +
            'This knowledge also helps you\'ve more useful conversations about what can actually be changed. Rather than trying to “get more deep sleep”, you can help the dyad focus on supporting healthy sleep overall, and identify the sleep patterns or behaviours that may be contributing to difficulties. The next chapter will help you to explore this in more detail.',
        },
      ],
    },
    {
      id: 's8-ch1-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'Now that you’ve explored how to respond to common sleep concerns, let’s look at the bigger picture - how health, biological, psychological and social factors influence sleep, particularly in the context of dementia.',
          icon: 'search',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 2 — slides 9-19                                             */
/* ------------------------------------------------------------------ */

const M5_CHAPTER_2: ChapterContent = {
  number: 2,
  title: 'So why do we need sleep?',
  scenarioCount: 1,
  slides: [
    {
      id: 's9-ch2-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 2',
          heroArt: 'm05-ch2-cover',
          chapterTitle: 'So why do we need sleep?',
          whatYouWillLearn:
            'In this chapter, you\'ll learn why we need sleep, how sleep and health affect each other, and the many factors that shape how well we sleep. We will also take a closer look at how sleep can change for people living with dementia and the people who support them at home.',
          coreSkillsIntro: 'We\'ll look at two parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'E - Emotion Navigation',
            'Building Rapport — Attentiveness, Coordination, Positivity',
            'Active Listening',
            'Empathy',
            'Reflective Listening — Paraphrasing/Rephrasing/Summarising',
            'Communication — Clear, simple language',
            'Non-judgemental Communication',
            'Checking Understanding',
            'Validation',
            'Normalisation',
            'Person-Centred Communication',
            'Open Questions',
          ],
        },
      ],
    },
    {
      id: 's10-ch2-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            { text: 'Interactions between sleep and health', icon: 'link' },
            { text: 'Biopsychosocial influences on sleep quality', icon: 'puzzle' },
            { text: 'Sleep in the dementia context', icon: 'brain' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'Since my partner\'s dementia has progressed, their sleep seems to have changed.',
              attribution: 'Care partner',
            },
            {
              text: 'I don\'t like knowing that I\'m keeping them awake.',
              attribution: 'Person with lived experience',
            },
            { text: 'Yes, I\'m exhausted most days…', attribution: 'Care partner' },
          ],
          transition:
            'Sleep affects far more than how tired we feel. For people living with dementia and the people who support them, sleep and health influence each other, and many different factors shape how well each person sleeps.',
        },
      ],
    },
    {
      id: 's11-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'More than just a good night\'s rest',
          subtitle:
            'Discover why sleep matters, the factors that influence sleep quality, and how dementia can affect sleep for both the person living with dementia and those supporting them.',
        },
        {
          tag: 'text-3',
          subtitle: 'What is the purpose of sleep?',
          body: 'While the exact function of sleep is still unknown, current evidence suggests sleep serves a restorative function and is crucial for physical and mental health. For example, sleep contributes to memory consolidation, skill learning, and emotion regulation, as well as “housekeeping” functions that support physical repair, boost immune function, help clear waste products, and support cognitive performance.',
        },
        { tag: 'image', image: 'm05-ch2-s11-purpose-of-sleep' },
        {
          tag: 'text-3',
          subtitle: 'What happens when we don\'t get enough sleep?',
          body: 'We also know that not getting sleep can be extremely debilitating. Without sufficient sleep, the body cannot function optimally, leading to impaired judgement, reduced coordination, and long-term health consequences.',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch2-s11-pillar-of-health',
              subtitle: 'Sleep as a pillar of good health',
              body: 'Sleep can be considered one of the three pillars of good health, alongside diet and exercise.',
            },
            {
              image: 'm05-ch2-s11-life-spent-sleeping',
              subtitle: 'How much of our lives do we spend sleeping?',
              body:
                'You may have heard the saying that we spend a third of our lives sleeping? That’s true! Each of us spend a big proportion of our lives sleeping:\n\n' +
                '- Children: Approximately 40%\n' +
                '- Adults: Approximately 33%',
            },
            {
              image: 'm05-ch2-s11-disrupted-sleep-impact',
              subtitle: 'The impact of disrupted sleep',
              body:
                'What’s more, sleep disruptions are associated with:\n\n' +
                '- Poorer mental health\n' +
                '- Impaired mood regulation\n' +
                '- Increased fatigue and tiredness\n' +
                '- Difficulties with cognition (concentration, attention, memory, decision making, etc.)\n' +
                '- Impaired balance and higher fall risks\n' +
                '- Lowered pain thresholds and increased pain sensitivity\n' +
                '- Health risks (obesity, diabetes, heart disease, etc.)',
            },
          ],
        },
      ],
    },
    {
      id: 's12-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'What\'s keeping us up at night? Biopsychosocial influences on sleep quality',
          body:
            'Many factors influence how well we sleep. These factors often interact with one another, meaning that sleep difficulties usually have more than one cause.\n\n' +
            'One helpful way of understanding sleep is through a biopsychosocial framework, which considers biological, psychological, behavioural, social and environmental influences.',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch2-s12-biological-factors',
              subtitle: 'Biological Factors',
              body:
                'Things happening in the body that affect sleep.\n\n' +
                'Examples:\n\n' +
                '- Ageing\n' +
                '- Dementia-related brain changes\n' +
                '- Pain\n' +
                '- Chronic health conditions\n' +
                '- Sleep disorders (sleep apnoea, restless legs syndrome)\n' +
                '- Medications\n' +
                '- Hormonal changes\n' +
                '- Needing to use the bathroom overnight',
            },
            {
              image: 'm05-ch2-s12-psychological-factors',
              subtitle: 'Psychological Factors',
              body:
                'Our thoughts, emotions, and stress levels.\n\n' +
                'Examples:\n\n' +
                '- Stress\n' +
                '- Anxiety\n' +
                '- Depression\n' +
                '- Worrying about sleep\n' +
                '- Grief\n' +
                '- Caregiver stress\n' +
                '- Hyperarousal\n' +
                '- Rumination',
            },
            {
              image: 'm05-ch2-s12-behavioural-factors',
              subtitle: 'Behavioural Factors',
              body:
                'The things we do each day that influence sleep.\n\n' +
                'Examples:\n\n' +
                '- Napping\n' +
                '- Irregular bedtimes\n' +
                '- Sleeping in\n' +
                '- Screen use before bed\n' +
                '- Caffeine\n' +
                '- Alcohol\n' +
                '- Physical activity\n' +
                '- Spending long periods awake in bed',
            },
            {
              image: 'm05-ch2-s12-social-environmental-factors',
              subtitle: 'Social and Environmental Factors',
              body:
                'The people and responsibilities around us.\n\n' +
                'Examples:\n\n' +
                '- Caring responsibilities\n' +
                '- Night-time caregiving\n' +
                '- Living with another person\n' +
                '- Loneliness\n' +
                '- Family stress\n' +
                '- Work schedules\n' +
                '- Shift work\n' +
                '- Bedroom temperature\n' +
                '- Light\n' +
                '- Noise\n' +
                '- Partner movements\n' +
                '- Pets\n' +
                '- Bedroom safety',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle: 'Changing what we can, supporting what we can’t',
          body: 'Although some sleep influences listed here (such as ageing or dementia-related brain changes) cannot be changed, many behavioural and environmental factors are modifiable. This program will teach practical strategies to target these areas.',
        },
        { tag: 'image', image: 'm05-ch2-s12-sleep-factors-wheel' },
      ],
    },
    {
      id: 's13-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'Sleep in the Dementia Context',
          body: 'For many individuals with cognitive decline and their care partners, recurrent disruptions to their sleep and circadian rhythms are common and debilitating. Indeed, sleep disturbances are experienced by 90% of people with dementia and approximately 75% of those who support them at home.',
        },
        {
          tag: 'interactive',
          pattern: 'revision',
          title:
            'Tap each card to see how sleep can change across the day and night for people living with dementia:',
          revision: {
            terms: [
              {
                term: 'Daytime',
                art: 'm05-ch2-s13-flip-daytime',
                icon: 'sun',
                definition: 'Nap more during the day, report daytime sleepiness and fatigue',
              },
              {
                term: 'Evening',
                art: 'm05-ch2-s13-flip-evening',
                icon: 'sunset',
                definition: 'Experience circadian changes & sundowning',
              },
              {
                term: 'Night',
                art: 'm05-ch2-s13-flip-night',
                icon: 'moon',
                definition:
                  'Wake up many times at night; Experience lighter, less restful sleep; Experience vivid or distressing dreams.',
              },
            ],
          },
        },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch2-s13-brain-changes',
              subtitle: 'Brain changes',
              body: 'We know that some of the things that impact sleep in people living with dementia are brain changes that directly affect the parts of the brain that regulate sleep. This may be related to degeneration in areas of the brain that control the sleep-wake cycle, neurochemical imbalances (e.g., changes in dopamine), or reduced melatonin production.',
            },
            {
              image: 'm05-ch2-s13-unmet-needs',
              subtitle: 'Unmet needs or problems',
              body: 'Others may be related to unmet needs or problems, such as pain, other health conditions, needing to go to the toilet, and/or depression and anxiety.',
            },
            {
              image: 'm05-ch2-s13-sleep-and-dementia',
              subtitle: 'Sleep as a factor in dementia',
              body: 'The relationship between sleep and dementia is bidirectional. Sleep disturbances have been linked to cognitive decline, including memory impairments and difficulties with attention and concentration. They are also known to exacerbate daytime symptoms commonly experienced by people living with dementia, such as agitation, fatigue, and daytime napping. Some people may even have sleep disorders, such as sleep apnoea and restless legs syndrome.',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle: 'When sleep and dementia intersect',
          body: 'All of these factors can significantly impact quality of life, and increase the risk of falls and poor health outcomes. Sleep disruptions can also dramatically increase the risk of cognitive decline, institutionalisation, morbidity, and mortality for these individuals.',
        },
        {
          tag: 'text-3',
          subtitle: 'But what about the care partners?',
          body:
            'Care partners also commonly report poor sleep quality, sleep loss, and insomnia.\n\n' +
            'Some of these complaints can be linked to their care recipients’ sleep challenges, and the need to attend to their care recipients’ nighttime needs, monitor for disturbances, and provide support during sleep hours.',
        },
        { tag: 'image', image: 'm05-ch2-s13-care-partner-at-night' },
        {
          tag: 'text-3',
          subtitle: 'But what about the care partners?',
          body: 'Beyond their care giving role, sleep difficulties in care partners can be precipitated and perpetuated by stress, anxiety, guilt, depression, and/or limited awareness of healthy sleep practices. Irregular routines or reduced opportunities for rest can further affect sleep quality. Like anyone else, carer partners can also have their own sleep challenges due to factors such as personal health, lifestyle, or pre-existing sleep disorders.',
        },
        {
          tag: 'style-1',
          heading: 'Understanding sleep from both sides of the caring relationship',
          subheading:
            'Supporting sleep means looking beyond the individual to understand how sleep patterns, challenges, and needs interact across the caring relationship.',
        },
      ],
    },
    {
      // Slide 14's <Slide start block> was deleted from the source by accident
      // (confirmed 2026-12-02); its Slide Number table survives. A real slide —
      // see `CONTENT_FLAGS`.
      id: 's14-ch2-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title:
            'What factors can disrupt a good night\'s sleep? Choose the factors that belong in each group.',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'Which of these are biological factors?',
              selectMode: 'Select multiple',
              options: [
                'A. Pain',
                'B. Anxiety',
                'C. Medications',
                'D. Napping',
                'E. Needing to use the bathroom overnight',
                'F. Noise',
              ],
              correctAnswer: 'A + C + E',
              correctMessage:
                'That\'s right! Pain, medications and needing to use the bathroom overnight are biological influences on sleep. Remember, these factors can interact with behavioural and psychological influences too.',
              wrongMessage:
                'Not quite! Biological factors relate to what\'s happening in the body, such as pain, medication effects and physical symptoms. Try again and think about which options fit this category.',
            },
            {
              type: 'MCQ',
              question: 'Which of these are psychological factors?',
              selectMode: 'Select multiple',
              options: [
                'A. Caffeine',
                'B. Worrying about sleep',
                'C. Bedroom temperature',
                'D. Caregiver stress',
                'E. Anxiety',
                'F. Pain',
              ],
              correctAnswer: 'B + D + E',
              correctMessage:
                'That\'s right! Worrying about sleep, caregiver stress and anxiety can all influence sleep psychologically. Stress, emotional demands and persistent worries can make it harder to fall asleep and stay asleep.',
              wrongMessage:
                'Not quite! Psychological influences include our thoughts, feelings and emotional experiences. Consider which options relate to worry, stress or emotional wellbeing.',
            },
            {
              type: 'MCQ',
              question: 'Which of these are behavioural factors?',
              selectMode: 'Select multiple',
              options: [
                'A. Napping',
                'B. Night-time caregiving',
                'C. Caffeine',
                'D. Medications',
                'E. Screen use before bed',
                'F. Worrying about sleep',
              ],
              correctAnswer: 'A + C + E',
              correctMessage:
                'That\'s right! Napping, caffeine use and screen time before bed are behavioural factors that can influence sleep. Our daily habits and routines can play an important role in sleep quality.',
              wrongMessage:
                'Not quite! Behavioural factors relate to our habits, actions and daily routines. Think about which options involve things we do that may influence our sleep.',
            },
            {
              type: 'MCQ',
              question: 'Which of these are social and environmental factors?',
              selectMode: 'Select multiple',
              options: [
                'A. Night-time caregiving',
                'B. Caregiver stress',
                'C. Bedroom temperature',
                'D. Screen use before bed',
                'E. Pain',
                'F. Noise',
              ],
              correctAnswer: 'A + C + F',
              correctMessage:
                'That\'s right! Night-time caregiving, bedroom temperature and noise are social and environmental influences on sleep. Our surroundings and responsibilities can shape how well we sleep.',
              wrongMessage:
                'Not quite! Social and environmental factors relate to our surroundings, relationships and responsibilities. Think about which options reflect the environment we sleep in or the demands placed on us.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Sleep and health - fact or fiction?',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'Sleep is described as one of the three pillars of good health. What are the other two?',
              selectMode: 'Select one',
              options: [
                'A. Diet and exercise',
                'B. Diet and hydration',
                'C. Exercise and medication',
                'D. Social contact and diet',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right. Sleep can be considered one of the three pillars of good health, alongside diet and exercise.',
              wrongMessage:
                'Not quite. Sleep is one of the three pillars of good health, alongside diet and exercise.',
            },
            {
              type: 'MCQ',
              question:
                'Approximately what proportion of people living with dementia experience sleep disturbances?',
              selectMode: 'Select one',
              options: ['A. 25%', 'B. 50%', 'C. 75%', 'D. 90%'],
              correctAnswer: 'D',
              correctMessage:
                'That\'s right. Sleep disturbances are experienced by 90% of people with dementia and approximately 75% of those who support them at home.',
              wrongMessage:
                'Not quite. Sleep disturbances are experienced by 90% of people with dementia, and approximately 75% of those who support them at home.',
            },
          ],
        },
      ],
    },
    {
      id: 's15-ch2-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'Watch how the sleep coach works with a care dyad to explore their sleep concerns. Notice how they help the dyad recognise that their sleep difficulties may be interconnected and explore the patterns and factors contributing to sleep changes for both of them.',
        },
        { tag: 'video', variant: 'scenario', youtubeId: 'DKB78R3cPZU' },
        {
          tag: 'text-3',
          subtitle: 'Coaching for Sleep Disturbances',
          body:
            'Coaching for sleep disturbances aims to help identify and understand the factors contributing to sleep difficulties and explore strategies to improve sleep for both members of the dyad. It is important to understand their individual sleep concerns, patterns and experiences, including any changes in health, mood, behaviour or nighttime routines that may be affecting sleep.\n\n' +
            'During your coaching session you might ask:\n\n' +
            '- What are the main sleep concerns you would like help with?\n' +
            '- What would you most like to change about sleep?\n' +
            '- What tends to keep you awake or wakes you up during the night?\n' +
            '- Have there been any recent changes in health, mood, memory, or behaviour that may have affected sleep?\n' +
            '- Do you/they experience any pain or discomfort, particularly at night?\n' +
            '- Do you/they have difficulty getting comfortable or need help repositioning during the night?\n' +
            '- Have you noticed signs of anxiety, sadness, worry, or distress that seem to affect your/their sleep?\n' +
            '- Do you/they snore loudly, stop breathing during sleep, or appear to have disturbed breathing at night?\n' +
            '- Do you/they wake during the night to use the toilet? How often does this occur?\n' +
            '- When you/they wake during the night, what usually happens?\n' +
            '- Do they become confused, agitated, frightened, or distressed overnight?\n' +
            '- Have you/they noticed nightmares, vivid dreams, or hallucinations around bedtime or during the night?\n' +
            '- Do they seem to confuse night and day or have difficulty recognising when it is time to sleep or wake?\n' +
            '- Are there particular times of day when their confusion or distress is worse (for example, late afternoon or evening)?',
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'The coaching process',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'Think about the conversation you just watched. What steps did the coach take, and in what order?',
              options: [
                'Reflect back that sleep has changed for both of them.',
                'Explore the pattern, such as bedtimes, night waking and daytime sleep.',
                'Acknowledge the impact on both of them, without blame.',
                'Explain that the first step is understanding what is happening for each of them.',
                'Agree to start with a small, manageable change.',
              ],
              correctMessage:
                'That\'s right! The coach first established a shared understanding of the sleep concerns, explored the pattern and its impact on both people, and then worked with them to agree on a small, manageable change.',
              wrongMessage:
                'Not quite. Think about how the coach moved from understanding the sleep concerns, to exploring their impact on both people, and finally agreeing on a manageable change.',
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
          title: 'Let\'s explore other concerns your dyads may raise:',
          hearPairs: [
            {
              clientSays: 'We both seem to be sleeping differently since the dementia started.',
              youCanSay:
                'Validate and normalise that dementia and the caring role can both affect sleep. Explore each person\'s experience separately, while considering how their sleep patterns may be influencing one another.',
            },
            {
              clientSays:
                'They never used to sleep during the day, but now they’re napping most afternoons.',
              youCanSay:
                'Acknowledge the change and explore when the napping occurs, how long it lasts, and whether it is affecting night-time sleep. Consider whether this represents a change in their sleep-wake pattern or something else that may need attention.',
            },
            {
              clientSays: 'They seem to get more confused and unsettled in the evening.',
              youCanSay:
                'Acknowledge that changes in alertness and behaviour can occur later in the day. Provide validation and empathy for any challenges these changes bring about for the person living with dementia and/or the carepartner. Explore when this tends to happen and whether there is a consistent pattern or anything that appears to trigger it.',
            },
            {
              clientSays: 'I’m exhausted because I have to get up whenever they wake.',
              youCanSay:
                'Validate that changes in sleep will impact the dyad. Gently emphasise that the care partner\'s sleep matters too. Explore how the person\'s nighttime sleep affects the carer\'s sleep and whether there are opportunities for support or recovery.',
            },
            {
              clientSays: 'I don\'t know what their normal sleep is anymore.',
              youCanSay:
                'Avoid expecting a perfect routine. Help the dyad identify the broad pattern of sleep and wake times and what seems to be changing from day to day.',
            },
          ],
        },
      ],
    },
    {
      id: 's17-ch2-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          // The source title ends "…let's recall some of it.  improve this" —
          // "improve this" is an author's note, left out (see `CONTENT_FLAGS`).
          title:
            'Now that you\'ve learned about why we need sleep and watched coaching in action, let\'s recall some of it.',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'Which of the following can be common changes in sleep for a person living with dementia?',
              selectMode: 'Select one',
              options: [
                'A. Increased daytime napping',
                'B. More frequent night-time awakenings',
                'C. Lighter or less restful sleep',
                'D. Daytime sleepiness',
                'E. All of the above',
              ],
              correctAnswer: 'E',
              correctMessage:
                'That\'s right. Dementia can be associated with changes across the whole sleep-wake pattern, including more daytime sleepiness, napping and disrupted night-time sleep.',
              wrongMessage: 'Not quite. Dementia can affect sleep in several ways.',
            },
            {
              type: 'MCQ',
              question:
                'A care partner says, “They\'ve started waking several times during the night and sleeping more during the day. I think they\'re just being difficult.” What would be the most appropriate response?',
              selectMode: 'Select one',
              options: [
                'A. Yes, they’re probably doing it deliberately to make things harder for you.',
                'B. The best thing to do is keep them awake all day, no matter how tired or distressed they become.',
                'C. Just ignore the daytime sleeping completely. It doesn’t have anything to do with what happens at night.',
                'D. It sounds like their sleep-wake pattern has changed. Let’s look at when they are sleeping and awake across the day and night, and explore whether anything might be contributing to the change.',
                'E. If they wake during the night, make sure they stay awake until bedtime the next day so they learn not to wake up.',
              ],
              correctAnswer: 'D',
              correctMessage:
                'That\'s right. Rather than assuming the behaviour is deliberate, explore the pattern and consider factors such as dementia-related changes, health needs, sleep-related routines and habits, daytime activity and the caring environment.',
              wrongMessage:
                'Not quite. Sleep changes in dementia are not simply a matter of choice or behaviour. First understand the pattern and consider what may be contributing to the change.',
            },
          ],
        },
      ],
    },
    {
      id: 's18-ch2-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why Understanding Changes in Sleep Matters',
          subtitle:
            'Understanding how dementia and the caring role can change sleep helps you look beyond the night alone and consider the person\'s whole sleep-wake pattern.',
          body:
            'Changes in sleep may look very different from person to person. A person living with dementia may become sleepier during the day, wake more often overnight, or gradually shift towards a different sleep-wake pattern. At the same time, the care partner may be losing sleep because they are responding to nighttime needs, worrying about the person they support, or having their own routine disrupted.\n\n' +
            'Understanding these changes helps you avoid treating every disrupted night as a simple sleep habit that needs fixing. Instead, you can look at the whole pattern to give you a better starting point for deciding what support or strategies might actually be helpful and realistic for the dyad.',
        },
      ],
    },
    {
      id: 's19-ch2-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          // Two paragraphs in the .docx; a transition line is one heading, so
          // they are joined with a space.
          copy: 'In this chapter, you\'ve explored how dementia and the caring role can affect sleep for both the person living with dementia and their care partner. Building on this understanding, the next chapter looks at what good sleep really means, how to recognise sleep problems, and how medications may influence sleep.',
          icon: 'moon',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 3 — slides 20-31                                            */
/* ------------------------------------------------------------------ */

const M5_CHAPTER_3: ChapterContent = {
  number: 3,
  title: 'What does “good sleep” really mean? Understanding sleep health vs. sleep problems',
  scenarioCount: 1,
  slides: [
    {
      id: 's20-ch3-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 3',
          heroArt: 'm05-ch3-cover',
          chapterTitle:
            'What does “good sleep” really mean? Understanding sleep health vs. sleep problems',
          whatYouWillLearn:
            'In this chapter, you\'ll learn what good sleep really means, how sleep deprivation differs from insomnia, how medications can affect sleep, and how to stay within your coaching role when conversations turn to medication.',
          coreSkillsIntro: 'We\'ll look at one part of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'Building Rapport — Coordination',
            'Active Listening',
            'Empathy',
            'Validation',
            'Reflective Listening — Rephrasing',
            'Communication — Clear, simple language',
            'Non-judgemental Communication',
            'Person-Centred Communication',
          ],
        },
      ],
    },
    {
      id: 's21-ch3-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            { text: 'Differences between Sleep Deprivation and Insomnia', icon: 'scale' },
            { text: 'The use and impact of medications', icon: 'pill' },
            { text: 'What constitutes good sleep?', icon: 'gauge' },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I\'m constantly being woken up during the night to help Mum. I\'m exhausted, but I don\'t know if this is just part of being a carer.',
              attribution: 'Care partner',
            },
            {
              text: 'I\'ve started taking medication, but I\'m not sure if it\'s affecting my sleep.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I only get about four hours of sleep, but I feel fine during the day. Is that enough?',
              attribution: 'Care partner',
            },
          ],
          transition:
            'A good night\'s sleep does not have to be a perfect, uninterrupted eight hours, and not every sleep problem has the same cause.',
        },
      ],
    },
    {
      id: 's22-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Understanding sleep health vs. sleep problems',
          subtitle:
            'Explore what good sleep looks like, the difference between sleep deprivation and insomnia, and how medications can influence sleep.',
        },
        {
          tag: 'text-3',
          subtitle: 'Differences between Sleep Deprivation and Insomnia',
          body:
            'Not all sleep problems are the same. Sometimes people simply aren\'t getting enough opportunity to sleep, while at other times they have difficulty sleeping even when they have the chance. Understanding the difference between sleep deprivation and insomnia can help you make sense of what\'s happening for the person living with dementia and their care partner.\n\n' +
            '*So, what are the different types of sleep issues?*\n\n' +
            'One type is ***sleep deprivation*** which is when external things get in the way of sleeping.\n\n' +
            'Another type of sleep problem is ***insomnia***. This is when someone has the chance to sleep but has problems in getting to sleep, staying asleep, getting up too early in the morning, or a combination of all three.',
        },
        { tag: 'image', image: 'm05-ch3-s22-deprivation-vs-insomnia' },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch3-s22-sleep-deprivation',
              subtitle: 'Sleep Deprivation',
              body:
                'In ***Sleep Deprivation,*** people aren\'t getting enough opportunity to sleep. For example, needing to go to the toilet, pain, snoring, pets, noise, nighttime care, or too much light where they sleep.\n\n' +
                'It can also be caused by behavioural choices and routines, including demanding work schedules, a busy lifestyle, or overbooked routines where individuals simply choose or are forced to sacrifice sleep.',
            },
            {
              image: 'm05-ch3-s22-insomnia',
              subtitle: 'Insomnia',
              body:
                'In ***Insomnia***, the person has the opportunity to sleep but experiences difficulty falling asleep, staying asleep or waking earlier than intended.\n\n' +
                'Insomnia is often related to unhelpful sleep habits and worries, such as worrying about not getting enough sleep, or worrying about whether they can fall asleep.',
            },
            {
              image: 'm05-ch3-s22-dementia-sleep-challenges',
              subtitle: 'Recognising different sleep challenges in dementia',
              body:
                'In the dementia context, it is likely that people living with dementia, and the persons who support them at home, are experiencing some of each at different times. The ability to differentiate between sleep deprivation and insomnia is crucial because they can have completely different root causes, requiring completely different approaches to supporting sleep.\n\n' +
                'However, sleep deprivation and insomnia are not the only causes of sleep difficulties. Other sleep disorders, such as sleep apnoea, restless legs syndrome, and circadian rhythm disorders, can also affect sleep. While these are not covered in detail in these modules, coaches should be aware of them and know when further assessment or support from a healthcare professional may be appropriate.\n\n' +
                'If you suspect your client has another type of sleep problem, or would like more information about recognising and responding to specific sleep disorders, please contact the project lead.',
            },
          ],
        },
      ],
    },
    {
      id: 's23-ch3-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'How would you classify each of these sleep concerns?',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'Which of these are examples of sleep deprivation?',
              selectMode: 'Select multiple',
              options: [
                'A. Needing to get up to use the toilet',
                'B. Having difficulty falling asleep',
                'C. Noise in the sleeping environment',
                'D. Being woken to provide care during the night',
                'E. Worrying about not being able to sleep',
                'F. A demanding work schedule',
              ],
              correctAnswer: 'A + C + D + F',
              correctMessage:
                'That\'s right! Sleep deprivation occurs when something limits the opportunity to get enough sleep. Toileting, noise, nighttime caregiving, and demanding work schedules can all reduce the time available for sleep.',
              wrongMessage:
                'Not quite. Ask whether something is getting in the way of the chance to sleep (sleep deprivation), or whether the person has the chance to sleep but has difficulty getting to sleep or staying asleep (insomnia).',
            },
            {
              type: 'MCQ',
              question: 'Which of the following could be signs of insomnia?',
              selectMode: 'Select multiple',
              options: [
                'A. Having difficulty staying asleep',
                'B. Waking earlier than intended and being unable to get back to sleep',
                'C. Too much light in the sleeping environment',
                'D. Worrying about being unable to fall asleep',
                'E. Being woken to provide care during the night',
                'F. Having difficulty falling asleep',
              ],
              correctAnswer: 'A + B + D + F',
              correctMessage:
                'That\'s right! Insomnia involves difficulty falling asleep, staying asleep or waking earlier than intended, even when there\'s enough opportunity to sleep. Worrying about sleep can also contribute to these difficulties.',
              wrongMessage:
                'Not quite. Think about whether the person has the opportunity to sleep but struggles to fall asleep, stay asleep or return to sleep after waking.',
            },
          ],
        },
      ],
    },
    {
      id: 's24-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'Sleep Medications',
          body: 'Sleep medications may sometimes be prescribed by a doctor or purchased over the counter at a pharmacy.',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch3-s24-where-help',
              subtitle: 'Where can they help?',
              body: 'They can be helpful for short-term insomnia, or in situations where other treatments have not worked.',
            },
            {
              image: 'm05-ch3-s24-watch-for',
              subtitle: 'What to watch for?',
              body:
                'Sleep medications generally do not address the underlying factors contributing to sleep difficulties, such as changes in sleep routines, body clock regulation, health conditions, stress, or dementia-related changes.\n\n' +
                'They may also come with side effects, such as next-day drowsiness, falls, confusion, or memory problems, particularly in older adults and people living with dementia.\n\n' +
                'While they often work quickly, they can become less effective over time, which is why many sleep medications are recommended for short-term use and should be reviewed regularly if used for longer periods.',
            },
            {
              image: 'm05-ch3-s24-learn-more',
              subtitle: 'Where can I learn more?',
              body:
                'Module 12 - Sleep Assessment of this training will provide you with more information about how to ask about medications and common interactions between sleep and medication-use.\n\n' +
                'If the dyad you are supporting are currently taking sleep medications or are thinking about using them, it is important that they discuss this with their doctor or healthcare professional to ensure it is safe and appropriate for their situation.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Where does your role start and stop?',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'Which of the following actions are within your role as a sleep coach?',
              selectMode: 'Select multiple',
              options: [
                'A. Finding out what medications the person is taking',
                'B. Finding out when and how medications are taken',
                'C. Noting any changes to medications over time',
                'D. Recommending that a person stops or changes a medication',
                'E. Advising someone to adjust their medication dose',
                'F. Supporting the person to raise medication-related concerns with their prescriber',
              ],
              correctAnswer: 'A + B + C + F',
              correctMessage:
                'That\'s right. Your role includes understanding what medications the person takes, when they take them and whether anything has changed. You can also support them to discuss any concerns with their prescriber. Recommending or making medication changes is outside your coaching role.',
              wrongMessage:
                'Not quite. Think about the difference between gathering information and supporting someone to discuss medication concerns with their prescriber, versus recommending or making changes to their medication.',
            },
            {
              type: 'MCQ',
              question:
                'Which of the following actions are the responsibility of a doctor or other healthcare provider?',
              selectMode: 'Select multiple',
              options: [
                'A. Recommending that a person stops a medication or treatment',
                'B. Finding out when medications are taken',
                'C. Assessing whether medication doses, timing or combinations may be affecting sleep',
                'D. Recommending a change to a medication',
                'E. Noting any changes to medications over time',
              ],
              correctAnswer: 'A + C + D',
              correctMessage:
                'That\'s right! Doctors and other healthcare providers are responsible for assessing medication effects and recommending changes to treatment. As a coach, you can gather information about medications and support the person to discuss any concerns with their prescriber.',
              wrongMessage:
                'Not quite. Think about which actions require clinical judgement or decisions about treatment, rather than gathering information and helping someone communicate with their healthcare provider.',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle: 'Sleep Strategies Alongside Medication',
          body:
            'The evidence-based sleep recommendations outlined in these modules can be effective for improving sleep and may be used alongside current medications. These approaches focus on addressing the factors that maintain sleep difficulties and supporting long-term improvements in sleep.\n\n' +
            'Should you have any questions about the medications your client is taking, please contact the project lead. They will be happy to provide guidance and help direct you to appropriate resources or supports where needed.',
        },
        { tag: 'image', image: 'm05-ch3-s24-medication-and-sleep-strategies' },
      ],
    },
    {
      id: 's25-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'What constitutes good sleep?',
          body:
            'The bidirectional relationship between sleep and health outcomes underscores the need for sleep health solutions. Encouragingly, in addition to supporting health, cognition, and general functioning, there is strong evidence to suggest that treatments for sleep and circadian rhythms may reduce risk and delay the rate of decline in dementia and related conditions.\n\n' +
            'In this way, good sleep health is an important early prevention strategy in people living with mild cognitive impairment or dementia, and in supporting people caring for them at home. However, the idea of good quality sleep is individual, and broadly comes down to an individual\'s subjective experience. That is, does the person feel refreshed, energised, and functional upon waking.',
        },
        { tag: 'image', image: 'm05-ch3-s25-how-much-sleep' },
        {
          tag: 'text-3',
          subtitle: 'How much sleep is good enough?',
          body:
            'Sleep needs depend on age and individual circumstances. For example, healthy adults need at least 7 hours of sleep, whereas babies, toddlers, children, and teens need even more sleep to support their growing minds and bodies. Another important thing to keep in mind is that people\'s ideas of good sleep are formed as part of their social experience (e.g. how their family talks about sleep).\n\n' +
            'Many people are under the impression that “good sleep” means an uninterrupted 8-hours of sleep, however that is often not the case. Sleep naturally varies from night to night, and having an occasional poor night of sleep is normal and does not necessarily mean something is wrong.\n\n' +
            'While it is important to identify and treat sleep disorders (things like insomnia, sleep apnea, restless leg syndrome), sleep health is not simply the absence of these conditions. Instead, determining what is the “right” amount of sleep for an individual will involve a broader view of sleep health, including sleep duration, continuity and regularity, timing, alertness and daytime functioning, and overall satisfaction with sleep.\n\n' +
            'The following sleep metrics have been developed for **adults 18-65yrs**. Use these as a guide, alongside how the person feels and functions. For dyads older than 65yrs, please ask your project lead for more appropriate metrics.',
        },
        {
          tag: 'interactive',
          pattern: 'revision',
          title:
            'Below you\'ll find key sleep metrics to use as a guide, alongside how the person feels and functions. Tap each card to learn more.',
          revision: {
            terms: [
              {
                term: 'Sleep Onset Latency (SOL)',
                art: 'm05-ch3-s25-flip-sleep-onset',
                icon: 'timer',
                definition:
                  'How long does it take you to fall asleep?\nGood: 0–30 minutes\nUnclear: 31–45 minutes\nPoor: 46+ minutes',
              },
              {
                term: 'Wake After Sleep Onset (WASO)',
                art: 'm05-ch3-s25-flip-wake-after-onset',
                icon: 'alarm-clock',
                definition:
                  'Time spent awake during night.\nGood: 0–20 minutes\nUnclear: 21–40 minutes\nPoor: 41+ minutes',
              },
              {
                term: 'Number of Awakenings',
                art: 'm05-ch3-s25-flip-awakenings',
                icon: 'hash',
                definition:
                  'How many times the person wakes up during the night?\nGood: 0–1 per night\nUnclear: 2–3 per night\nPoor: 4+ per night',
              },
              {
                term: 'Sleep Efficiency (SE)',
                art: 'm05-ch3-s25-flip-sleep-efficiency',
                icon: 'percent',
                definition:
                  'Proportion of time spent in bed actually sleeping\nGood: 85% or higher\nUnclear: 75–84%\nPoor: 74% or lower',
              },
              {
                term: 'Total Sleep Time (TST)',
                art: 'm05-ch3-s25-flip-total-sleep-time',
                icon: 'clock',
                definition:
                  'How long were you asleep?\nGood: 7-9 hours\nUncertain: Between 6-7 or 9-10 hours (may be appropriate for some)\nPoor: Less than 6 hours',
              },
              {
                term: 'Sleep Quality',
                art: 'm05-ch3-s25-flip-sleep-quality',
                icon: 'star',
                definition:
                  'How would you rate your overall sleep quality?\nGood: Feel refreshed and rested on waking.\nUnclear: Sleep quality varies or feels inconsistent.\nPoor: Frequently wake feeling tired or unrefreshed.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 's26-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'style-1',
          heading: 'Recognising Signs of Good Sleep',
          subheading:
            'Feeling tired when you first wake up doesn\'t necessarily mean you\'ve had a poor night\'s sleep. Let\'s explore why this happens and when daytime sleepiness may be a sign of a sleep problem.',
        },
        {
          tag: 'text-3',
          subtitle: 'Understanding Daytime Sleepiness',
          body: 'Below you\'ll find key sleepiness indicators. Tap each card to learn more.',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              image: 'm05-ch3-s26-sleep-inertia',
              subtitle: 'Just after waking',
              body:
                'Another misconception is that feeling tired upon waking is an immediate sign that an individual hasn’t slept well. However, research suggests the initial feeling of brain fog in the morning is better explained by ***sleep inertia***.\n\n' +
                '***Sleep inertia*** refers to a temporary state of grogginess, impaired cognitive performance, and reduced alertness felt immediately upon waking, and can take up to 2-hours to dissipate.\n\n' +
                'Often caused by waking during deep sleep, symptoms of sleep inertia can include mental fog and slow reaction times. It is therefore important not to judge how well an individual slept based only on their first impressions after waking up - that might be the sleep inertia talking!',
            },
            {
              image: 'm05-ch3-s26-persistent-sleepiness',
              subtitle: 'Still very tired well after waking',
              body:
                'Persistent or excessive daytime sleepiness is different.\n\n' +
                'If someone continues to feel very tired or unrefreshed well beyond the initial period of waking, particularly if this affects their daytime functioning, mood, cognition, or safety, this may indicate that their sleep is not meeting their needs or that an underlying sleep or health problem may be contributing.',
            },
          ],
        },
      ],
    },
    {
      id: 's27-ch3-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title:
            'Now that you\'ve explored what good sleep looks like and the different types of sleep problems, let\'s put your knowledge into practice.',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'Which of the following best describes the difference between sleep deprivation and insomnia?',
              selectMode: 'Select one',
              options: [
                'A. Sleep deprivation occurs when something limits the opportunity to sleep, whereas insomnia involves difficulty sleeping despite having the opportunity to sleep.',
                'B. Sleep deprivation means getting less than eight hours, whereas insomnia means waking more than twice.',
                'C. Sleep deprivation only affects care partners, whereas insomnia mainly affects people living with dementia.',
                'D. There is no meaningful difference; both terms describe the same type of sleep problem.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right. Sleep deprivation is when something prevents or limits the opportunity to get enough sleep. Insomnia involves difficulty falling or staying asleep when there is an opportunity to sleep.',
              wrongMessage:
                'Not quite. The key distinction is whether something is limiting the opportunity to sleep, or whether the person has difficulty sleeping despite having the opportunity.',
            },
            {
              type: 'MCQ',
              question:
                'What might you say to a care partner if they said, “I am the reason for their sleep problems”?',
              selectMode: 'Select one',
              options: [
                'A. You probably are contributing to it, so you\'ll need to change your routine.',
                'B. Don\'t worry about it, their sleep problems have nothing to do with you.',
                'C. It sounds like you\'re feeling responsible for what they\'re experiencing, but there can be many factors affecting sleep, including dementia-related changes, health, routines, and the caring environment.',
                'D. You need to be more consistent with the sleep strategies so their sleep improves.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s correct. Acknowledge the care partner\'s feelings without reinforcing blame. Sleep difficulties can have many interacting causes, and the coach can help identify realistic changes without making the carer responsible for fixing the person\'s sleep.',
              wrongMessage:
                'Not quite. Avoid either blaming the care partner or dismissing their concern. Acknowledge how they feel, then explore the different factors that may be affecting sleep and what changes are realistic.',
            },
          ],
        },
      ],
    },
    {
      id: 's28-ch3-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'In the following scenario, a care partner is concerned about long-term use of sleep medication and asks the coach whether they should stop taking it.\n\n' +
            'Read through the conversation one section at a time. At each step, choose what you think the coach should say next. You\'ll then see how your response might shape the conversation before moving on to the next section.',
        },
        {
          tag: 'case-scenario',
          variant: 'block-2',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'carer',
                  text: 'I\'ve been taking sleeping tablets for years. Should I stop them?',
                },
                {
                  who: 'coach',
                  text: 'It sounds like you\'re wondering whether the medication is still the right option for you, especially after taking it for such a long time.',
                },
              ],
              conversation:
                'Care partner: I\'ve been taking sleeping tablets for years. Should I stop them? Coach: It sounds like you\'re wondering whether the medication is still the right option for you, especially after taking it for such a long time.',
              question:
                'The care partner replies, "Yes. I don\'t want to be dependent on them, but I\'m also worried I won\'t sleep without them." What would you say next?',
              selectMode: 'Select one',
              options: [
                'A. If you\'re worried about being dependent, it\'s best to start cutting down gradually.',
                'B. What have you noticed about your sleep while taking them, and what has made you think about stopping now?',
                'C. Lots of people feel that way. Most people find they sleep fine once they stop.',
                'D. We can’t talk about that in our sessions.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! An open question gives the care partner space to share their experience and explore what\'s prompting them to consider stopping. This helps you understand their concerns without making assumptions or giving medication advice.',
              wrongMessage:
                'The best response is B. Start by exploring the care partner\'s experience and concerns with an open question. Avoid recommending how to reduce or stop medication, or making promises about what will happen to their sleep. These decisions should be discussed with their prescriber.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'What have you noticed about your sleep while taking them, and what has made you think about stopping now?',
                },
                {
                  who: 'carer',
                  text: 'They do help me get to sleep, but I feel groggy in the morning sometimes.',
                },
              ],
              conversation:
                'Coach: What have you noticed about your sleep while taking them, and what has made you think about stopping now? Care partner: They do help me get to sleep, but I feel groggy in the morning sometimes.',
              question:
                'The care partner says, "They do help me get to sleep, but I feel groggy in the morning sometimes." What would you say?',
              selectMode: 'Select one',
              options: [
                'A. Grogginess is a common side effect, so it is probably time to stop them.',
                'B. So, the medication seems to help you fall asleep, but you\'re concerned about the morning grogginess and whether you still need it.',
                'C. Lots of people feel groggy in the morning. It is nothing to worry about.',
                'D. I’m not a doctor so I can’t help you with grogginess.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Reflecting back what the care partner has shared acknowledges both the benefits and concerns they\'ve noticed. It also checks that you\'ve understood their experience before exploring what support they might need.',
              wrongMessage:
                'The best response is B. Reflecting back what the care partner has said shows you\'ve heard their concerns and helps check your understanding. Avoid recommending that they stop the medication or dismissing their grogginess. Medication concerns should be discussed with their prescriber.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'That makes sense, as we know that sleep medications can sometimes help with sleep, but they don\'t necessarily address the things that may be contributing to sleep difficulties. Some can also cause side effects such as next-day drowsiness, confusion or problems with balance, particularly in older adults.',
                },
                { who: 'carer', text: 'So should I stop taking them?' },
              ],
              conversation:
                'Coach: That makes sense, as we know that sleep medications can sometimes help with sleep, but they don\'t necessarily address the things that may be contributing to sleep difficulties. Some can also cause side effects such as next-day drowsiness, confusion or problems with balance, particularly in older adults. Care partner: So should I stop taking them?',
              question: 'The care partner asks, “So should I stop taking them?” What would you say?',
              selectMode: 'Select one',
              options: [
                'A. That\'s up to you. You know your own body best, so try stopping for a few nights and see how you go.',
                'B. Yes. If they leave you groggy, stopping them is probably the best idea.',
                'C. It\'s important not to stop or change your medication on your own. Your doctor or pharmacist can review what you\'re taking, how long you\'ve been taking it, how it\'s affecting you, and whether any changes would be appropriate.',
                'D. You should stop taking them and see if you feel better.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s right! The coach doesn\'t recommend stopping or continuing the medication. Instead, they support the care partner to seek advice from their doctor or pharmacist.',
              wrongMessage:
                'The answer is C. Coaches should not advise anyone to start, stop or change medication. The coach\'s role is to support the person to discuss it with their doctor or pharmacist.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'It\'s important not to stop or change your medication on your own. Your doctor or pharmacist can review what you\'re taking, how long you\'ve been taking it, how it\'s affecting you, and whether any changes would be appropriate.',
                },
                { who: 'carer', text: 'Okay. I suppose I could ask my doctor about it.' },
              ],
              conversation:
                'Coach: It\'s important not to stop or change your medication on your own. Your doctor or pharmacist can review what you\'re taking, how long you\'ve been taking it, how it\'s affecting you, and whether any changes would be appropriate. Care partner: Okay. I suppose I could ask my doctor about it.',
              question:
                'The care partner says, “Okay. I suppose I could ask my doctor about it.” What would you say?',
              selectMode: 'Select one',
              options: [
                'A. That would be a good next step. In the meantime, we can also look at your sleep patterns and the things that may be making sleep easier or harder for you.',
                'B. Good. Once you\'ve seen your doctor, come back and we can start on your sleep.',
                'C. That\'s a good idea. Until then, there isn\'t much more we can do about your sleep.',
                'D. Until you speak to your doctor about that there\'s not much more I can say.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'Correct. The coach supports the plan to speak to the doctor and keeps the sleep work moving, so the care partner doesn\'t have to wait for the medication conversation before anything else happens.',
              wrongMessage:
                'The answer is A. Supporting the plan to see the doctor is right, but holding back the sleep work until after the appointment isn\'t necessary. The coach can look at sleep patterns in the meantime.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'That would be a good next step. In the meantime, we can also look at your sleep patterns and the things that may be making sleep easier or harder for you.',
                },
                {
                  who: 'carer',
                  text: 'So I can work on my sleep without having to stop the tablets first?',
                },
              ],
              conversation:
                'Coach: That would be a good next step. In the meantime, we can also look at your sleep patterns and the things that may be making sleep easier or harder for you. Care partner: So I can work on my sleep without having to stop the tablets first?',
              question:
                'The care partner asks, “So I can work on my sleep without having to stop the tablets first?” What would you say?',
              selectMode: 'Select one',
              options: [
                'A. No. The strategies work best once the tablets have been stopped.',
                'B. Exactly. The sleep strategies we cover can be worked on alongside your current treatment. Any decision about changing your medication is something to make with your healthcare professional.',
                'C. Yes, and as you improve you can cut the tablets down by yourself.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! The care partner can start exploring sleep strategies while continuing their current treatment. There\'s no need to wait until medication decisions have been made. Any changes to medication should be discussed with their healthcare professional.',
              wrongMessage:
                'The best response is B. Sleep strategies can be explored alongside current medication. The coach can support changes to sleep habits and routines, but should leave decisions about stopping or reducing medication to the person\'s healthcare professional.',
              tags: ['S'],
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Test Your Sleep Coaching Knowledge',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'When the care partner asked about stopping their sleep medications, in what order did the coach respond?',
              options: [
                'Ask an open question about their experience of the tablets.',
                'Reflect back what they noticed, including the morning grogginess.',
                'Explain that decisions about stopping or changing medication sit with their doctor or pharmacist.',
                'Confirm they can work on their sleep alongside their current treatment.',
              ],
              correctMessage:
                'That\'s right! The coach first explored the care partner\'s experience, then reflected their concerns to check understanding. They kept medication decisions with the healthcare professional while reassuring the care partner that they could continue working on their sleep alongside current treatment.',
              wrongMessage:
                'Not quite. Think about how the coach moved through the conversation: first exploring the care partner\'s experience, then reflecting their concerns, clarifying who is responsible for medication decisions, and finally confirming that sleep strategies can be used alongside current treatment.',
            },
          ],
        },
      ],
    },
    {
      id: 's29-ch3-you-might-also-hear',
      navLabel: 'You might also hear',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'Coaching for Sleep Disturbances',
          body:
            'Exploring what good sleep means to the person, their sleep patterns and daytime experiences, and the factors or strategies influencing their sleep helps identify what\'s contributing to their sleep difficulties and where support may be helpful.\n\n' +
            'You might ask:\n\n' +
            '- What does ‘good sleep’ mean to you?\n' +
            '- Do you usually have enough opportunity to sleep, or are there things that interrupt or limit your sleep?\n' +
            '- Are there things outside your control that make it difficult to get enough sleep?\n' +
            '- How do you usually feel when you first wake up, and how do you feel later in the morning?\n' +
            '- How does your sleep affect you during the day?\n' +
            '- How do you decide whether you\'ve had a good or bad night\'s sleep?\n' +
            '- What are you currently doing to help yourself sleep?\n' +
            '- What are you currently taking to help with sleep, and how does it seem to affect you?\n' +
            '- Have you had a chance to discuss your current sleep medication with your doctor or pharmacist recently?',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'Let\'s explore other concerns your dyads may raise:',
          hearPairs: [
            {
              clientSays:
                'They\'ve been snoring loudly and seem to stop breathing at night. What sleep strategy should I try?',
              youCanSay:
                'Recognising that this may indicate sleep apnoea or another sleep disorder. Further assessment and health-professional support is appropriate.',
            },
            {
              clientSays:
                'They have a terrible night\'s sleep once or twice a week, so we need to fix their sleep.',
              youCanSay:
                'Try normalising night-to-night variation and helping the dyad look at the overall pattern rather than treating every poor night as a problem.',
            },
            {
              clientSays:
                'If they don\'t get eight hours of completely uninterrupted sleep, they must have had a bad night\'s sleep.',
              youCanSay:
                'Challenge rigid beliefs about what constitutes good sleep. Instead shift towards subjective experience, functioning, regularity and overall sleep health.',
            },
            {
              clientSays: 'I have plenty of time to sleep, but I lie awake worrying that I won\'t sleep.',
              youCanSay:
                'Recognise that this is potentially a feature of insomnia: Opportunity but unable to sleep. Explore the worry and how it affects their sleep. Ask what happens when they are lying awake and whether concerns about sleep are making it harder to settle. Learn more about their routines.',
            },
            {
              clientSays: 'I woke up feeling exhausted, so I obviously slept terribly.',
              youCanSay:
                'Explain that some morning grogginess can be sleep inertia and doesn\'t necessarily mean they slept poorly. Explore how they feel and function once they have been awake for a while, rather than judging the whole night by the first few minutes of the morning.',
            },
            {
              clientSays: 'I only slept seven hours, so something must be wrong.',
              youCanSay:
                'Avoid treating a specific number of hours as the definition of good sleep. Explore whether their sleep feels restorative, how they function during the day, and whether their sleep duration is appropriate for their individual circumstances.',
            },
          ],
        },
      ],
    },
    {
      id: 's30-ch3-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why understanding good sleep and sleep problems matters',
          subtitle:
            'Good sleep is about meeting each person\'s needs, not a perfect eight hours.',
          body:
            'As a coach, your role is to help the person and their care partner make sense of what may be affecting their sleep, recognise when further assessment or professional support may be needed, and identify practical changes that fit their circumstances.\n\n' +
            'It is also important to move away from the idea that “good sleep” means a perfect, uninterrupted eight hours. Sleep naturally varies, and what matters is whether the person\'s sleep is meeting their individual needs and supporting their daytime functioning, wellbeing and quality of life. This broader view can help dyads focus on meaningful improvements rather than becoming anxious about individual awakenings, sleep duration or how they feel in the first few minutes after waking.',
        },
      ],
    },
    {
      id: 's31-ch3-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'Understanding different kinds of sleep problems, and where they originate, can help you avoid treating every sleep problem in the same way. It can also help you provide emotional support for the concerns that people living with dementia and their care partners may bring to a session.',
          icon: 'bed',
        },
      ],
    },
  ],
}

export const MODULE_5: ModuleContent = {
  moduleId: 'understanding-sleep',
  setup: M5_SETUP,
  introSlide: M5_INTRO_SLIDE,
  chapters: [M5_CHAPTER_1, M5_CHAPTER_2, M5_CHAPTER_3],
  outroSlide: M5_OUTRO_SLIDE,
}

/**
 * Discrepancies found in `Module 5.md` while transcribing. The source is
 * read-only — these are built as written (or left out where noted), never
 * corrected in the source.
 */
export const CONTENT_FLAGS: string[] = [
  'Slide 14 has its "Slide Number 14" table but no <Slide start block> above it, so `06. verify-slides.py` reads the source as 31 slides (13 then 15) and fails. Confirmed (2026-12-02): the tag was deleted by accident and slide 14 is real. Built as its own slide — 32 slides.',
  'Slide 17 title ends "…let\'s recall some of it.  improve this" — "improve this" reads as an author\'s note and is left out of the build.',
  'Slide 7 (Know Why) body: "This knowledge also helps you\'ve more useful conversations" (probably "you have").',
  'Slide 16, third pair: "carepartner" (one word); slide 13: "carer partners".',
  'Slide 13 has two consecutive Style 2 blocks both headed "But what about the care partners?".',
  'Slide 24, "Where can I learn more?": points to "Module 12 - Sleep Assessment", but the curriculum has 11 modules.',
  'Slide 25: "sleep apnea" and "restless leg syndrome", where the rest of the module says "apnoea" and "restless legs".',
  'Slide 25 flip cards: Total Sleep Time\'s middle rating is "Uncertain"; the other five cards say "Unclear".',
  'Slide 26: "Understanding Daytime Sleepiness" says "Tap each card to learn more", but what follows is an accordion, not cards.',
  'Slide 29, first pair: "Recognising that this may indicate sleep apnoea…" is a fragment where the other answers are instructions ("Recognise…").',
  'No "Scenarios used in this Chapter" or "Interaction type for this scenario" selection is marked. Each chapter is one pass; types are read from each table\'s own Type column.',
]
