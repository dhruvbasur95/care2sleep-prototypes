/**
 * Module 9 — Setting the Stage for Sleep.
 *
 * Source: `3. Coaching modules/05. Modules/Module 9/Module 9.md` (the words) and
 * `Module 9.docx` (the formatting), transcribed verbatim. **Both are
 * read-only** — never edit them unless the user asks (the Module Brief's Core
 * skills were filled in both at their request, 2026-12-03); discrepancies are listed in `CONTENT_FLAGS` at
 * the foot of this file rather than corrected.
 *
 * Its own file for the same reason as Modules 5, 7 and 8: both checks scan the
 * whole file they are given.
 *
 *   python3 "06. verify-slides.py" "05. Modules/Module 9/Module 9.md" "../2. Platform/prototype/src/data/module9Content.ts"
 *   python3 "09. verify-transcription.py" "05. Modules/Module 9/Module 9.md" "../2. Platform/prototype/src/data/module9Content.ts"
 *
 * Both videos are embedded: slide 7's scenario video (2026-12-03) and slide
 * 12's knowledge video (2026-12-09). There is no `brief`/`script` — a
 * `<Video block>` is only its id, and an `<Image block>`'s description is a brief for the artist.
 *
 * Inline emphasis is kept as the source's own markdown and rendered by
 * `InlineText`; bold that formats a whole field is dropped. Paragraph breaks and
 * bullet lists come from the .docx (`\n\n`, `- `) — layout, not an edit.
 */

import type { ChapterContent, ModuleContent, ModuleSetup, Slide } from './moduleContent'

const SIX_COMPONENTS = [
  'S - Shared Understanding',
  'I - Implementation Intent',
  'P - Problem Identification',
  'T - Tailoring',
  'E - Emotion Navigation',
  'A - Action and Goals',
]

/** Chapters 2 and 3's "Sub skills covered" cell, one skill per entry. */
const SUB_SKILLS_CH2_CH3 = [
  'Active Listening',
  'Empathy',
  'Non-judgemental Communication',
  'Validation',
  'Normalisation',
  'Person-Centred Communication',
]

const M9_SETUP: ModuleSetup = {
  name: 'Module 9 - Setting the Stage for Sleep',
  coreMessage:
    'Prioritising self-care through relaxation, healthy sleep habits, and seeking support helps you manage stress and care for others.',
  // The Module Brief's "Core skills" cell was blank; filled on 2026-12-03 at
  // the user's instruction (in the .md and .docx too) with Modules 7-8's sentence.
  coreSkillsIntro: 'In this module, we\'ll look at all six parts of the SIPTEA framework:',
  coreSkills: SIX_COMPONENTS,
}

const M9_INTRO_SLIDE: Slide = {
  id: 's1-module-intro',
  navLabel: 'Module introduction',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'module-intro',
      title: 'Before you begin',
      expectationSetting:
        'This module explores the third ingredient in the Good Sleep Recipe: Calm Mind and Body. You will learn how stress, self-care, and sleep are connected, explore practical relaxation techniques and healthy sleep habits, and understand when and how to seek support.',
      transitionCopy: 'Here\'s what you can expect to hear from your clients:',
      quotes: [
        {
          text: 'I always put everyone else\'s needs first, and I feel guilty when I take time for myself.',
          attribution: 'Care partner',
        },
        {
          text: 'I used to think feeling tired all the time was just part of being a care partner.',
          attribution: 'Care partner',
        },
        {
          text: 'Sometimes I don\'t even know what support I need or where to start.',
          attribution: 'Person with lived experience',
        },
      ],
    },
  ],
}

const M9_OUTRO_SLIDE: Slide = {
  id: 's22-module-outro',
  navLabel: 'Module summary',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'chapter-outro',
      bannerArt: 'm09-s22-summary-banner',
      moduleSummary:
        'This module explored how calming the mind and body can support better sleep for people living with dementia and their care partners. It covered the relationship between stress and sleep, the importance of self-care, and practical relaxation strategies. It also introduced sleep hygiene practices and highlighted the importance of recognising when additional support may be needed to promote the wellbeing and quality of life of both members of the dyad.',
      comingUpNext: 'Module 10',
      nextModuleCopy:
        'In our next module, Module 10 - Understanding and Managing Fatigue, we will introduce practical ways to recognise fatigue, understand its impacts and develop strategies to manage energy throughout the day.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 1 — slides 2-9                                              */
/* ------------------------------------------------------------------ */

const M9_CHAPTER_1: ChapterContent = {
  number: 1,
  title: 'Calm Mind, Calm Body: Understanding the Stress-Sleep Connection',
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
          chapterTitle: 'Calm Mind, Calm Body: Understanding the Stress-Sleep Connection',
          heroArt: 'm09-ch1-cover',
          whatYouWillLearn:
            'In this chapter, you will explore the relationship between stress, sleep and wellbeing, including how stress and hyperarousal can affect sleep.',
          coreSkillsIntro: 'We\'ll look at two parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'E - Emotion Navigation',
            'Building Rapport — Attentiveness',
            'Empathy',
            'Reflective Listening — Paraphrasing/Rephrasing',
            'Non-judgemental Communication',
            'Validation',
            'Normalisation',
            'Open Questions',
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
            {
              text: 'How stress, hyperarousal and physical or emotional tension affect sleep and wellbeing.',
              icon: 'brain',
            },
            {
              text: 'How to recognise personal signs of stress and tension.',
              icon: 'activity',
            },
            {
              text: 'The importance of self-care in promoting relaxation, reducing stress and supporting wellbeing.',
              icon: 'heart-handshake',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I feel exhausted, but as soon as my head hits the pillow, my mind starts racing.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I didn\'t realise how much worrying during the day was carrying over into my nights.',
              attribution: 'Care partner',
            },
            {
              text: 'It\'s easy to overlook the little signs that you\'re not coping as well as you think.',
              attribution: 'Person with lived experience',
            },
          ],
          transition: 'Let\'s explore the stress-sleep connection.',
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
          title: 'A Calm Mind and Body',
          subtitle:
            'A calm mind and relaxed body help reduce stress, support restful sleep and improve overall wellbeing. But why can this sometimes feel so difficult? Read on to find out more.',
        },
        {
          tag: 'text-3',
          subtitle: 'When the Mind and Body Won\'t Switch Off',
          body:
            'As we introduced in Module 6 - The Building Blocks of Good Sleep, a busy mind or tense body can make it harder to fall asleep. This can happen when our internal alarm system, known as **hyperarousal**, remains switched on.\n\n' +
            '**Hyperarousal** is a heightened state of alertness that keeps the brain and body feeling on guard or ready for action. When this happens, it can be difficult to relax and drift off to sleep, even when we feel physically exhausted.\n\n' +
            'Remember the two natural processes that help regulate sleep? Sometimes, our internal alarm system can compete with these natural sleep signals, making it harder to fall asleep or stay asleep. So, even if we have built up enough sleep drive (Process S) and our body clock (Process C) is signalling that it is nighttime, our brain’s “alarm system” can keep us awake.',
        },
        { tag: 'image', image: 'm09-ch1-s04-awake-alert-mind' },
        {
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Worrying about sleep or not getting enough rest',
              body: 'The harder someone tries to fall asleep, the more pressure they can put on themselves, making it even harder to switch off.',
              image: 'm09-ch1-s04-worrying-about-sleep',
            },
            {
              subtitle: 'Stressful life events',
              body: 'When life feels overwhelming, the mind and body can remain on high alert, even when it\'s time to rest.',
              image: 'm09-ch1-s04-stressful-life-events',
            },
            {
              subtitle: 'Caregiving responsibilities and demands',
              body: 'Caring for others can leave individuals mentally "on call" long after they lie down.',
              image: 'm09-ch1-s04-caregiving-demands',
            },
            {
              subtitle: 'Racing thoughts or persistent worries',
              body: 'The mind keeps replaying, planning, and problem-solving instead of winding down.',
              image: 'm09-ch1-s04-racing-thoughts',
            },
            {
              subtitle: 'Feeling physically tense or restless',
              body: 'Tension in the jaw, shoulders or legs can make it harder for the body to relax and feel ready for sleep.',
              image: 'm09-ch1-s04-physical-tension',
            },
            {
              subtitle: 'Frequently checking the time',
              body: 'Watching the minutes tick by can create pressure to fall asleep quickly, increasing frustration and making sleep feel further away.',
              image: 'm09-ch1-s04-checking-the-time',
            },
            {
              subtitle: 'Being highly alert to noises or sensations',
              body: 'When someone is on high alert, even the smallest sounds or physical sensations can capture their attention and make it harder to relax.',
              image: 'm09-ch1-s04-alert-to-noises',
            },
          ],
        },
        {
          tag: 'style-1',
          heading: 'Key Message',
          subheading:
            'A tired body cannot always fall asleep if the mind and body are still on high alert. Calming our thoughts and relaxing the body before bed helps reduce this alarm response, allowing our natural sleep systems to do their job.',
        },
      ],
    },
    {
      id: 's5-ch1-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        { tag: 'image', image: 'm09-ch1-s05-stress-sleep-loop' },
        {
          tag: 'text-3',
          subtitle: 'Understanding the Stress–Sleep Connection',
          body:
            'For many people, stress and sleep can have a close, two-way relationship. This means that stress can affect how well we sleep, while poor sleep can make it harder to manage stress.\n\n' +
            'When we experience stress, our mind and body can remain alert, making it harder to switch off and fall asleep. We may find ourselves worrying, replaying events from the day or thinking about what needs to happen tomorrow.\n\n' +
            'On the other hand, when we don\'t get enough quality sleep, we may feel more irritable, emotionally sensitive, tired, and less able to cope with everyday challenges. This can make stressful situations feel even more overwhelming.\n\n' +
            'This can create a cycle:\n\n' +
            '**Stress → Poor sleep → Increased tiredness and difficulty coping → More stress**\n\n' +
            'Sleep can also serve as an important indicator of overall physical and mental health. Changes in sleep may sometimes reflect underlying physical health concerns, emotional distress, or changes in daily routines. At the same time, persistent sleep difficulties are associated with an increased risk of a range of adverse physical, cognitive, and emotional health outcomes.',
        },
        {
          tag: 'text-3',
          subtitle: 'Stress in the Dementia Context',
          body:
            'Stress is a common experience for both people living with dementia and their care partners. There can be many contributing factors, including changes in relationships, family responsibilities, financial pressures, uncertainty about the future and the everyday demands of caregiving.\n\n' +
            'These worries are often connected to **real and ongoing challenges** that come with living with, or supporting someone living with, dementia. Self-care and relaxation are not about ignoring these difficulties or pretending that everything is okay. Rather, they provide opportunities to acknowledge difficult experiences, reduce emotional and physical tension, and support personal wellbeing.\n\n' +
            'Everyone experiences stress from time to time. It is a normal response to challenging circumstances. However, when stress becomes prolonged, it can leave us feeling physically and emotionally on edge, affecting our mood, concentration, energy and sleep.',
        },
        {
          tag: 'text-3',
          subtitle: 'Recognising Signs of Stress',
          body:
            'Stress doesn\'t just affect our thoughts and emotions, it can also show up in our bodies.\n\n' +
            'Think about what happens physically when you feel stressed:\n\n' +
            '- Do your shoulders become tense?\n' +
            '- Do you clench your jaw or furrow your brow?\n' +
            '- Do you notice yourself holding your breath?\n' +
            '- Does your heart beat faster?\n' +
            '- Do you feel restless or find it difficult to sit still?\n\n' +
            'Our physical and emotional experiences are closely connected. Noticing these early signs can help to recognise when the internal alarm system is becoming activated.\n\n' +
            'Once individuals become more aware of their own signs of stress and tension, they can begin to use relaxation strategies to help calm their mind and body before stress becomes overwhelming. This will be part of your role.',
        },
        { tag: 'image', image: 'm09-ch1-s05-pause-mind-body-emotions' },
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
          title: 'Knowledge Check',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'What is hyperarousal, and how can it affect sleep?',
              selectMode: 'Select one',
              options: [
                'A. When the body becomes physically tired, making it easier to fall asleep.',
                'B. When the brain and body remain on high alert, making it harder to relax and fall asleep.',
                'C. When the body\'s internal clock signals that it is time to wake up.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'Hyperarousal occurs when the brain and body remain in a heightened state of alertness. Even when someone feels tired, this can make it difficult to switch off and fall asleep.',
              wrongMessage:
                'The correct answer is B. Hyperarousal is when the brain and body remain on high alert. This can compete with the body\'s natural sleep signals and make falling asleep more difficult.',
            },
            {
              type: 'MCQ',
              question: 'How do stress and sleep influence each other?',
              selectMode: 'Select one',
              options: [
                'A. Stress can disrupt sleep, while poor sleep can make it harder to cope with stress.',
                'B. Stress affects sleep, but sleep has no impact on stress levels.',
                'C. Getting less sleep always reduces stress because the body becomes more tired.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'Stress and sleep have a bidirectional relationship. Stress can make it harder to sleep, while poor sleep can affect mood, energy and our ability to manage everyday challenges.',
              wrongMessage:
                'Not quite. Stress and sleep influence each other in both directions. Poor sleep can increase our vulnerability to stress and make everyday challenges feel more difficult.',
            },
            {
              type: 'MCQ',
              question:
                'Which of the following best describes why stress can be common for people living with dementia and their care partners?',
              selectMode: 'Select one',
              options: [
                'A. Stress is only experienced during the early stages of dementia.',
                'B. Changes in relationships, family circumstances, finances, sleep and health, and caregiving demands can contribute to stress.',
                'C. Stress is mainly caused by difficulties with sleep.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'Well done! Stress can arise from many aspects of living with or supporting someone with dementia. Recognising these challenges helps us better understand the experiences of both the person living with dementia and their care partner.',
              wrongMessage:
                'Try again! Stress can arise from many aspects of living with or supporting someone with dementia. Recognising these challenges helps us better understand the experiences of both the person living with dementia and their care partner.',
            },
          ],
        },
      ],
    },
    {
      id: 's7-ch1-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'In this video, watch the sleep coach in a real conversation with their dyad and observe the skills they use as they discuss the stress-sleep connection.',
        },
        // Scenario video (embedded 2026-12-03); its dialogue script stays in
        // module.md.
        { tag: 'video', variant: 'scenario', youtubeId: 'D7PPD3VbyjE' },
      ],
    },
    {
      id: 's8-ch1-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Understanding the Body Clock and Sleep',
          subtitle:
            'Recognising how stress affects sleep, wellbeing and the dementia care experience',
          body:
            'Stress and sleep are closely connected. When the mind and body remain on high alert, it can be difficult to relax and get a restful night\'s sleep. In turn, poor sleep can make it harder to manage stress, regulate emotions and cope with everyday challenges. For people living with dementia and their care partners, the demands and changes associated with dementia can add to these pressures.\n\n' +
            'Understanding this connection helps us recognise the impact of stress on wellbeing, appreciate the importance of restful sleep and build awareness of when additional support may be needed.\n\n' +
            'Recognising what is happening is the first step towards finding ways to feel calmer, sleep better and support each other\'s wellbeing.',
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
          copy: 'Now that we understand how stress can affect sleep and wellbeing, let\'s explore practical ways to relax, manage stress and look after ourselves.',
          icon: 'wind',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 2 — slides 10-16                                            */
/* ------------------------------------------------------------------ */

const M9_CHAPTER_2: ChapterContent = {
  number: 2,
  title: 'Finding Your Calm',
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
          chapterTitle: 'Finding Your Calm',
          heroArt: 'm09-ch2-cover',
          whatYouWillLearn:
            'In this chapter, you will learn practical relaxation strategies, the importance of self-care, and when and how to seek support as a care partner and person living with dementia.',
          coreSkillsIntro: 'We\'ll look at two parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'T - Tailoring',
            'A - Action and Goals',
            ...SUB_SKILLS_CH2_CH3,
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
            {
              text: 'Understand the importance of self-care and supporting dyads to recognise their own needs.',
              icon: 'heart',
            },
            {
              text: 'Practical techniques to calm a busy mind and release physical tension, including deep breathing, worry journaling, self-talk and progressive muscle relaxation.',
              icon: 'wind',
            },
            {
              text: 'Explore a range of enjoyable activities and relaxation strategies to help manage stress and promote wellbeing.',
              icon: 'palette',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'My mind can feel so busy at night. Taking a few slow breaths helps me feel a little more settled.',
              attribution: 'Care partner',
            },
            {
              text: 'I\'m so used to putting everyone else first that I\'ve forgotten how important it is to look after myself, too.',
              attribution: 'Care partner',
            },
            {
              text: 'I thought I had to manage everything on my own.',
              attribution: 'Person with lived experience',
            },
          ],
          transition:
            'Everyone deserves time to relax, recharge and look after their wellbeing. Let’s explore some simple ways to make self-care part of everyday life and discover strategies to help calm the mind and body.',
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
          title: 'A Calm Mind and Body',
          subtitle:
            'A busy mind or tense body can make it harder to fall asleep. So, how can we teach dyads to switch off, unwind, and prepare for a restful night\'s sleep? Read on to learn more.',
        },
        {
          tag: 'text-3',
          subtitle: 'Finding Calm Before Sleep',
          body:
            'As we\'ve discussed, a calm mind and relaxed body are important ingredients for a good night\'s sleep. However, switching off isn\'t always easy.\n\n' +
            'For many people, bedtime may be one of the few quiet moments in the day when there\'s finally time to think. While this can feel like an opportunity to process the day, it can also lead to racing thoughts, worry and anxiety, making it harder to fall asleep. Worrying about not getting enough sleep can then add to the pressure, creating a cycle that makes it even harder to switch off.\n\n' +
            'People living with dementia may experience similar difficulties. Changes in thinking, memory and information processing can sometimes make thoughts feel harder to organise or settle, particularly when feeling tired, worried or overwhelmed.\n\n' +
            'Physical tension can also interfere with sleep. Discomfort, pain, changes in movement, or feeling unsettled can make it difficult for the body to relax. This can affect both care partners and people living with dementia.\n\n' +
            'Because the mind and body are closely connected, easing physical tension can often help quieten the mind and support the transition into sleep.',
        },
        {
          tag: 'text-3',
          subtitle: 'So, how can we help the mind slow down and the body unwind?',
          body:
            'Relaxation strategies can be useful tools for managing stress, reducing tension and preparing for sleep. There are many approaches to explore, from breathing exercises and muscle relaxation to writing down worries and practising more compassionate self-talk. Importantly, **the strategies outlined in this module have been shown to be helpful to combat stress and better sleep**.\n\n' +
            'Importantly, **there is no one-size-fits-all approach**. Different people may respond to different strategies depending on how they experience stress and relate to their thoughts.\n\n' +
            'This is particularly important when supporting someone living with dementia, as strategies may need to be adapted to suit their abilities, preferences, and experiences. For example, some people may enjoy guided relaxation exercises, while others may find greater comfort in familiar activities such as listening to calming music, gentle breathing or following a quiet bedtime routine.\n\n' +
            'The aim is to explore different approaches, find what feels comfortable and enjoyable, and identify strategies that can be used in everyday life to support relaxation, wellbeing and better sleep.',
        },
        // Knowledge video (Deep Breathing, Worry Journal, Self-Talk, Progressive
        // Muscle Relaxation). Embedded 2026-12-09 from an id the user supplied.
        { tag: 'video', variant: 'knowledge', youtubeId: '2p0l8zUJiq8' },
        {
          tag: 'text-3',
          subtitle: 'Different people find different things relaxing',
          body:
            'Remember, there is no one-size-fits-all approach to relaxation.\n\n' +
            'Encourage your dyad to explore these strategies and find what feels comfortable, enjoyable and works best for them. What helps one person relax may be different for another, so take time to discover what suits their individual needs, abilities and preferences.',
        },
      ],
    },
    {
      id: 's13-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'The Importance of Self-Care',
          body: 'Self-care is an intentional, conscious process of taking time to look after our own physical, emotional, and mental wellbeing. It doesn\'t have to involve big changes or take up lots of time. Often, small everyday activities can help us feel more relaxed, connected and like ourselves.',
        },
        // The source marks a bare "IMAGE" here rather than an <Image block>.
        { tag: 'image' },
        {
          tag: 'text-3',
          subtitle: 'Making Time for Self-Care',
          body:
            'Many care partners report that they feel like they don’t get a chance to focus on themselves while they’re caring for another. Their own needs and wellbeing can easily become sidelined as they prioritise the needs of the person they care for.\n\n' +
            'However, looking after oneself isn\'t selfish or a luxury. It is an important part of maintaining wellbeing and being able to continue supporting someone else. As the familiar saying goes, “You can\'t pour from an empty jug.” This is particularly relevant for care partners, whose physical, mental and emotional wellbeing can be affected by the demands of caregiving.\n\n' +
            'But the benefits of self-care can extend beyond the care partner. People living with dementia also benefit from opportunities to enjoy meaningful activities, maintain interests and feel connected to the people and things that matter to them. Activities that bring comfort, enjoyment or a sense of achievement can support wellbeing and provide moments of relaxation.',
        },
        {
          tag: 'text-3',
          subtitle: 'Finding What Brings Joy',
          body:
            'Self-care looks different for everyone. It might be something quiet and calming, something creative, spending time outdoors or connecting with someone you care about. Encourage your dyad to think about activities they enjoy, find meaningful or would like to do more often.\n\n' +
            'Some ideas include:',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Enjoying nature',
              body: 'Gardening, sitting outside, going for a walk or enjoying fresh air.',
              image: 'm09-ch2-s13-enjoying-nature',
            },
            {
              subtitle: 'Connecting with others',
              body: 'Spending time with family or friends, sharing a conversation or enjoying a familiar social activity.',
              image: 'm09-ch2-s13-connecting-with-others',
            },
            {
              subtitle: 'Being creative',
              body: 'Painting, drawing, knitting, writing, cooking or doing a puzzle.',
              image: 'm09-ch2-s13-being-creative',
            },
            {
              subtitle: 'Enjoying familiar comforts',
              body: 'Listening to favourite music, looking through photographs, spending time with a pet or reading.',
              image: 'm09-ch2-s13-familiar-comforts',
            },
            {
              subtitle: 'Moving the body',
              body: 'Gentle stretching, dancing, yoga, walking, or other movement that feels comfortable.',
              image: 'm09-ch2-s13-moving-the-body',
            },
            {
              subtitle: 'Making time to pause',
              body: 'Enjoying a cup of tea, practising mindfulness, having a quiet moment or simply resting.',
              image: 'm09-ch2-s13-time-to-pause',
            },
          ],
        },
        {
          tag: 'style-1',
          heading:
            'Taking time to care for oneself is an important part of navigating the caregiving journey.',
          subheading:
            'Even small moments of enjoyment or relaxation throughout the day can help create opportunities to pause, recharge and reconnect with oneself.',
        },
      ],
    },
    {
      id: 's14-ch2-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'Let’s explore how to coach dyads to practice and adapt relaxation strategies that feel comfortable and work best for them.',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays: '“I don’t know how to relax. I’m not used to taking time for myself”',
              youCanSay:
                'Some care partners may feel guilty prioritising their own wellbeing or may have spent so long focusing on others that relaxing feels unfamiliar.\n\n' +
                'Try:\n\n' +
                '- Reframe self-care as supporting your ability to continue caring for others.\n' +
                '- Start with small, realistic moments of enjoyment rather than large blocks of time.\n' +
                '- Identify activities that feel restorative rather than simply distracting.\n' +
                '- Schedule small periods of personal time where possible.',
            },
            {
              clientSays: '“I lie awake worrying about everything I need to do tomorrow”',
              youCanSay:
                'Planning and problem-solving at bedtime, whilst common, can increase alertness and make sleep more difficult.\n\n' +
                'Try:\n\n' +
                '- Create a transition period between caregiving/tasks and bedtime.\n' +
                '- Use a worry journal earlier in the evening: Write down concerns and possible next steps before getting into bed.\n' +
                '- Use calming self-talk (e.g., “I have written this down; I can return to it tomorrow”).',
            },
            {
              clientSays: '“Relaxation exercises make me feel more frustrated”',
              youCanSay:
                'Some people find structured relaxation difficult because they expect it to immediately make them sleepy or because focusing inward increases awareness of thoughts or sensations.\n\n' +
                'Try:\n\n' +
                '- Explain that relaxation is a skill that improves with practice.\n' +
                '- Encourage experimenting with different approaches.\n' +
                '- Focus on calming the body rather than forcing sleep.\n' +
                '- Try shorter practices (e.g., 2–5 minutes) before longer exercises.',
            },
          ],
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
                  who: 'coach',
                  text: 'We\'ve talked about how stress and tension can affect sleep. It can be helpful to explore small ways to relax during the day and before bedtime. What have you both found helpful when you feel worried or unsettled?',
                },
                {
                  who: 'carer',
                  text: 'I tend to lie awake thinking about everything I need to do.',
                },
                {
                  who: 'ple',
                  text: 'Sometimes I feel worried too, especially when I don\'t know what\'s happening.',
                },
              ],
              conversation:
                'Coach: We\'ve talked about how stress and tension can affect sleep. It can be helpful to explore small ways to relax during the day and before bedtime. What have you both found helpful when you feel worried or unsettled? Care partner: I tend to lie awake thinking about everything I need to do. Person living with dementia: Sometimes I feel worried too, especially when I don\'t know what\'s happening.',
              question: 'What would be the most helpful response from the coach?',
              selectMode: 'Select one',
              options: [
                'A. Explain that they should try not to think about their worries at bedtime.',
                'B. Acknowledge both experiences and explore what might help them feel more settled.',
                'C. Suggest that the care partner manage the worries on behalf of the person living with dementia.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Acknowledging both experiences helps the dyad feel heard and supported. Exploring what helps them feel settled encourages a person-centred approach to relaxation.',
              wrongMessage:
                'Not quite. Telling someone not to worry or expecting one person to manage the other\'s emotions may feel dismissive. Start by listening, validating their experiences and exploring what might help.',
              tags: ['S', 'I'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'It sounds like your mind can feel quite busy at night. Have either of you tried anything to help slow things down?',
                },
                {
                  who: 'carer',
                  text: 'The module suggested writing worries down might help, but I\'m not sure when to do it.',
                },
                { who: 'ple', text: 'I enjoy listening to music.' },
              ],
              conversation:
                'Coach: It sounds like your mind can feel quite busy at night. Have either of you tried anything to help slow things down? Care partner: The module suggested writing worries down might help, but I\'m not sure when to do it. Person living with dementia: I enjoy listening to music.',
              question: 'What could the coach suggest?',
              selectMode: 'Select one',
              options: [
                'A. Encourage the care partner to write down worries just before going to sleep, regardless of how it makes them feel.',
                'B. Suggest that both people use the same relaxation technique every evening.',
                'C. Explore setting aside time earlier in the day for journaling and incorporating familiar music into their routine.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'Exactly! Worry journaling can help organise thoughts, but doing it earlier in the day may prevent it from increasing alertness close to bedtime. Familiar music may also provide comfort and relaxation.',
              wrongMessage:
                'Not quite. Relaxation strategies should be adapted to individual preferences and needs. Journaling too close to bedtime may increase alertness, and not every technique will suit both people.',
              tags: ['S', 'I', 'T'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'We\'ve explored a few different approaches today. What do you think you might like to try first?',
                },
                {
                  who: 'carer',
                  text: 'I could try writing down my worries earlier in the evening.',
                },
                { who: 'ple', text: 'I\'d like to listen to my favourite music with you.' },
                {
                  who: 'coach',
                  text: 'That\'s great! There are also simple breathing exercises that may help the body relax. Would you be interested in trying one together?',
                },
                { who: 'carer', text: 'Yes, I think that could help me unwind.' },
                { who: 'ple', text: 'I might need someone to guide me…' },
              ],
              conversation:
                'Coach: We\'ve explored a few different approaches today. What do you think you might like to try first? Care partner: I could try writing down my worries earlier in the evening. Person living with dementia: I\'d like to listen to my favourite music with you. Coach: That\'s great! There are also simple breathing exercises that may help the body relax. Would you be interested in trying one together? Care partner: Yes, I think that could help me unwind. Person living with dementia: I might need someone to guide me…',
              question: 'How should the coach introduce the exercise?',
              selectMode: 'Select one',
              options: [
                'A. Guide them through slow, comfortable breathing, offering gentle prompts and allowing each person to participate at their own pace.',
                'B. Ask them to take very deep breaths and hold each one for as long as possible.',
                'C. Tell them to download an app if they want to try it.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right! Gentle guidance, reassurance and flexibility can make breathing exercises more accessible. The aim is to create comfort and calm, not to perform the exercise perfectly.',
              wrongMessage:
                'Not quite. Breathing should never feel forced. Gentle prompts and supportive guidance can help the dyad practise at a pace that feels right for them. Apps can also support this, but should not replace coaching first.',
              tags: ['S', 'I', 'T', 'A'],
            },
          ],
        },
      ],
    },
    {
      id: 's15-ch2-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title:
            'Creating Calm: Relaxation Strategies for Care Partners and People Living With Dementia',
          subtitle:
            'Small moments of calm can support wellbeing for both the person living with dementia and the person caring for them.',
          body:
            'Relaxation is not a luxury or an extra task to fit in after everything else. For carers, it is a practical way to ease stress and protect their own wellbeing . For people living with dementia, calm and familiar relaxation activities can help reduce anxiety and agitation and create a greater sense of safety and predictability.\n\n' +
            'Relaxation looks different for everyone. Some people prefer breathing exercises or gentle stretching, while others find music, reading, prayer, being outdoors or simply sitting quietly restorative. The goal is not to complete a technique perfectly. It is to notice what helps each person feel more settled, and to build those small moments into the day.',
        },
      ],
    },
    {
      id: 's16-ch2-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'You have explored simple ways to bring calm into the day. Next, we look at sleep hygiene and how small changes to the routine can support better rest.',
          icon: 'moon',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 3 — slides 17-21                                            */
/* ------------------------------------------------------------------ */

const M9_CHAPTER_3: ChapterContent = {
  number: 3,
  title: 'Setting Yourself Up for Sleep Success',
  scenarioCount: 1,
  slides: [
    {
      id: 's17-ch3-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 3',
          chapterTitle: 'Setting Yourself Up for Sleep Success',
          heroArt: 'm09-ch3-cover',
          whatYouWillLearn:
            'In this chapter, you will explore healthy lifestyle and environmental factors that promote the optimal conditions for sleep.',
          coreSkillsIntro: 'We\'ll look at all six parts of the SIPTEA framework:',
          coreSkills: [...SIX_COMPONENTS, ...SUB_SKILLS_CH2_CH3],
        },
      ],
    },
    // The source puts the <Chapter opening block> on slide 17 with the chapter
    // intro, with no <Slide start block> between them; every other chapter
    // gives each its own slide. Built as its own slide, as Module 5's slide 14
    // was (see CONTENT_FLAGS).
    {
      id: 's17b-ch3-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            {
              text: 'What sleep hygiene means and identify lifestyle and environmental factors that can support better sleep.',
              icon: 'bed',
            },
            {
              text: 'How to create a comfortable, familiar sleep environment and a predictable bedtime routine that supports relaxation and reassurance.',
              icon: 'moon',
            },
            {
              text: 'To recognise when sleep difficulties are ongoing or affecting daily life, and understand the importance of seeking additional support.',
              icon: 'life-buoy',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I’m drinking coffee late just to keep going.',
              attribution: 'Care partner',
            },
            {
              text: 'I don’t know what support is available',
              attribution: 'Person with lived experience',
            },
            {
              text: 'The bedroom is always bright because it was also the spare room. I haven’t thought much about what that might be doing to our sleep',
              attribution: 'Care partner',
            },
          ],
          transition:
            'Let\'s turn our attention to the everyday habits and environments that shape sleep.',
        },
      ],
    },
    {
      id: 's18-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Building Healthy Sleep Habits',
          subtitle:
            'In this last chapter, explore ***Sleep Hygiene Therapy***, an approach to improving sleep by developing healthy habits and creating an environment that supports good-quality, consistent sleep.',
        },
        {
          tag: 'text-3',
          subtitle: 'Optimising the Sleep Environment',
          body:
            '***Sleep Hygiene Therapy*** refers to a set of healthy lifestyle and environmental factors that promote the optimal conditions for sleep.\n\n' +
            'Sleep hygiene strategies are not a "one-size-fits-all" solution. However, they can support healthier sleeping patterns and improve sleep quality by focusing on identifying and modifying behaviours and lifestyle factors that may interfere with sleep.\n\n' +
            '**Some common sleep hygiene strategies include:**',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Avoid caffeine, alcohol and nicotine 4-6-hours before bed.',
              body: 'Caffeine and nicotine are stimulants that can increase alertness and make it harder to fall asleep. Alcohol may initially cause drowsiness but can disrupt sleep quality and cause more frequent waking during the night. Together they can make it harder to fall or stay asleep.',
              image: 'm09-ch3-s18-avoid-stimulants',
            },
            {
              subtitle: 'Manage food and fluid intake.',
              body: 'Try not to go to bed hungry or too full. The same for liquids. Hunger can make it difficult to fall asleep, while a heavy meal may cause discomfort or indigestion, while drinking too much fluid before bed can increase the need to wake up during the night to use the bathroom.',
              image: 'm09-ch3-s18-food-and-fluids',
            },
            {
              subtitle:
                'Create a comfortable sleep environment with dim lighting, cool temperature, and minimal noise.',
              body:
                'A dark, quiet and comfortably cool environment supports the body\'s natural sleep processes and helps minimise disturbances that may interrupt sleep.\n\n' +
                'A familiar and calming environment can also be helpful for people living with dementia, who may experience increased confusion or sensitivity to changes in their surroundings.',
              image: 'm09-ch3-s18-sleep-environment',
            },
            {
              subtitle: 'Establish a consistent bedtime routine.',
              body:
                'A relaxing bedtime routine helps signal to the brain and body that it is time to wind down, promoting relaxation and making it easier to fall asleep.\n\n' +
                'Suggest your dyads find something relaxing to do before bed and repeat each evening. This routine may include some of the things they identified earlier in this module or in earlier modules. They may also need to experiment with different activities until they find something that works for them. Repeating familiar routines can also provide reassurance and create predictable cues that support sleep.',
              image: 'm09-ch3-s18-bedtime-routine',
            },
          ],
        },
        {
          tag: 'text-3',
          subtitle: 'Other Factors That Support Healthy Sleep',
          body:
            'Other important sleep hygiene practices include:\n\n' +
            '- Maintaining a consistent sleep schedule\n' +
            '- Managing screen time before bed, and\n' +
            '- Incorporating regular physical activity and natural sunlight exposure into your daily routine.\n\n' +
            'These strategies are explored in more detail in earlier modules and are equally important in supporting healthy sleep patterns.',
        },
      ],
    },
    {
      id: 's19-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'style-1',
          heading: 'Knowing When to Seek Support',
          subheading:
            'Caring for oneself involves recognising when and how to reach out for support.',
        },
        {
          tag: 'text-3',
          subtitle: 'They Don\'t Have to Do It Alone',
          body:
            'Support from friends, family, health professionals and the wider community is important in ensuring both members of the dyad have access to the care, assistance and resources they need.\n\n' +
            'For people living with dementia, reaching out for support can be an important part of adapting to changes, maintaining independence and finding strategies that make everyday life easier. Asking for help is not a sign of failure; rather, it is a way of ensuring they have the appropriate support and resources to maintain their wellbeing.\n\n' +
            'Sleep difficulties can be complex, and it is okay to seek extra support if problems are ongoing, affecting daily life, or becoming difficult to manage.',
        },
      ],
    },
    {
      id: 's20-ch3-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle: 'Applying Sleep Hygiene Strategies in Practice',
        },
        {
          tag: 'text-3',
          subtitle: 'Coaching for the Optimal Conditions for Sleep',
          body:
            'The goal of relaxation strategies and healthy sleep habits is not to create a perfect bedtime routine. It is to reduce barriers to sleep and create conditions where the body and mind are more prepared for rest. For people living with dementia and their care partners, the most effective strategies are those that are realistic, sustainable, and fit within the realities of their daily lives.\n\n' +
            'During your coaching session you might ask:\n\n' +
            '- What helps you feel calm or unwind at the moment?\n' +
            '- What do you enjoy that helps you switch off, even a little?\n' +
            '- Have you tried any relaxation strategies before? What was that like?\n' +
            '- What does your intake of caffeine, alcohol, or nicotine look like in the evening? Do you feel like these might be affecting your sleep?\n' +
            '- Have you noticed how going to bed too hungry or too full affects your sleep?\n' +
            '- What is your current sleep environment like (light, temperature, noise, clock watching)?\n' +
            '- Do you currently have a wind-down or bedtime routine?\n' +
            '- What helps signal to your body that it’s time to sleep?\n' +
            '- How comfortable do you feel reaching out when things are difficult?\n' +
            '- How might support look for you or the person you’re caring for?',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays: '“I use alcohol to help me sleep”',
              youCanSay:
                'Some people use alcohol because it helps them feel relaxed or fall asleep initially. However, alcohol can reduce sleep quality and contribute to waking during the night.\n\n' +
                'Try:\n\n' +
                '- Provide more information about how alcohol increases sleep fragmentation and reduces sleep quality.\n' +
                '- Explore what the person is hoping alcohol will provide (relaxation, stress relief, sleep onset) and identify alternative ways to meet that need.\n' +
                '- Consider starting with reducing the amount or timing of alcohol close to bedtime.',
            },
            {
              clientSays: '“I need coffee in the afternoon because I am so tired”',
              youCanSay:
                'Caffeine can be an important coping strategy for managing daytime fatigue, particularly for care partners experiencing disrupted sleep.\n\n' +
                'Try:\n\n' +
                '- Explore timing rather than focusing only on stopping caffeine.\n' +
                '- Consider moving caffeine earlier in the day where possible.\n' +
                '- Use other strategies for daytime tiredness, such as natural light, movement, and brief rest breaks.\n' +
                '- If the individual enjoys the routine associated with a hot drink, consider changing the type (e.g., herbal teas, decaf options, etc.).',
            },
            {
              clientSays: '“I wake up during the night because of a need for the bathroom”',
              youCanSay:
                'Night-time waking can be influenced by fluid intake, medications, health conditions, or normal changes with ageing.\n\n' +
                'Try:\n\n' +
                '- Avoid large amounts of fluid close to bedtime where possible.\n' +
                '- Plan regular hydration earlier in the day.\n' +
                '- Discuss ongoing concerns with a healthcare professional if night-time waking is frequent or distressing.\n' +
                '- Consider safety needs when navigating at night (lighting, clear pathways).\n' +
                '- When returning to bed, try focusing on rest or using a relaxing strategy, to avoid thinking or worrying about getting back to sleep.',
            },
            {
              clientSays: '“My sleep environment is not ideal because of the person I support”',
              youCanSay:
                'Care partners may share a room, respond to night-time needs, or have limited control over noise, light, or temperature.\n\n' +
                'Try:\n\n' +
                '- Identify the biggest environmental barrier and focus on one change.\n' +
                '- Use practical solutions such as:\n' +
                '- Eye masks\n' +
                '- Earplugs or white noise (if appropriate)\n' +
                '- Comfortable bedding\n' +
                '- Dim night lighting for safety\n' +
                '- Balance sleep needs with safety and caregiving responsibilities.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'The coaching process',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question: 'How would you support the dyad to introduce sleep hygiene strategies?',
              // In the correct order; `YourTurnRanking` reads the order from position.
              options: [
                'Explore the dyad\'s current sleep habits, including bedtime routines, caffeine and alcohol intake, evening activities and sleep environment.',
                'Discuss relevant sleep hygiene strategies, such as limiting caffeine before bed, managing food and fluid intake, creating a comfortable sleep environment and establishing a relaxing bedtime routine.',
                'Work with the dyad to select one or two realistic sleep hygiene changes that suit their needs, preferences and daily routines.',
                'Encourage the dyad to monitor how the changes affect their sleep and review their progress in the next coaching session, making adjustments where needed.',
              ],
              correctMessage:
                'Well done! Effective sleep hygiene coaching involves understanding existing habits, providing relevant recommendations and supporting the dyad to introduce realistic and sustainable changes to their sleep routines.',
              wrongMessage:
                'Not quite! Think about how you would introduce sleep hygiene strategies when working with a dyad. It is important to first understand their current sleep habits and challenges before recommending changes.',
            },
          ],
        },
      ],
    },
    {
      id: 's21-ch3-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Supporting Better Sleep and Knowing When to Seek Help',
          subtitle:
            'Small changes and the right support can make a meaningful difference to the wellbeing of both members of the dyad.',
          body:
            'Introducing healthy sleep hygiene practices can help establish more consistent sleep patterns and create an environment that supports better rest. Equally important is recognising when sleep difficulties persist or become difficult to manage, and knowing when to seek additional support from health professionals, family or community services.\n\n' +
            'By working together, making achievable changes and reaching out for support when needed, both members of the dyad can be better supported to maintain their health, wellbeing and quality of life.',
        },
      ],
    },
  ],
}

export const MODULE_9: ModuleContent = {
  moduleId: 'setting-stage-sleep',
  setup: M9_SETUP,
  introSlide: M9_INTRO_SLIDE,
  chapters: [M9_CHAPTER_1, M9_CHAPTER_2, M9_CHAPTER_3],
  outroSlide: M9_OUTRO_SLIDE,
}

/**
 * Discrepancies in `Module 9.md`, raised rather than corrected (the source is
 * read-only). Everything above is transcribed as authored.
 */
export const CONTENT_FLAGS: string[] = [
  'Slide 17 holds both the <Chapter intro block> and the <Chapter opening block>, with no <Slide start block> between them. Built as two slides (as every other chapter is, and as Module 5\'s slide 14 was): `s17-ch3-intro` and `s17b-ch3-opening`.',
  'Slide 8\'s Know Why title is "Understanding the Body Clock and Sleep" — Module 8\'s topic, on a slide about stress and sleep. Probably carried over from Module 8.',
  'Slides 4 and 12 have the same Know What title, "A Calm Mind and Body".',
  'Slide 10 says "We\'ll look at two parts of the SIPTEA framework:" and then lists four (S, I, T, A).',
  'Slide 13 has a bare "IMAGE" line instead of an <Image block>. Built as an image placeholder.',
  'Slide 14, case 3 has no case number.',
  'Slide 15\'s Know Why body has a stray space: "their own wellbeing ." ',
  'Slide 20, You Might Also Hear row 4: "Use practical solutions such as:" has four sub-bullets in the .docx. The list renders one level deep, so they show as siblings.',
  'The Click to reveal blocks (slides 14 and 20) name the speaker in their Topic / concept column ("Dyad might say…"). The block does not render that column.',
  'The source gives neither video block a YouTube id. Slide 7 (scenario) was embedded from an id the user supplied (2026-12-03); slide 12 (knowledge) was embedded the same way (2026-12-09).',
]
