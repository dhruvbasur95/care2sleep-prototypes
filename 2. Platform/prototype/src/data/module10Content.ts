/**
 * Module 10 — Understanding and Managing Fatigue.
 *
 * Source: `3. Coaching modules/05. Modules/Module 10/Module 10.md` (the words)
 * and `Module 10.docx` (the formatting), transcribed verbatim. **Both are
 * read-only** — never edit them; discrepancies are listed in `CONTENT_FLAGS` at
 * the foot of this file rather than corrected.
 *
 * Its own file for the same reason as Modules 5, 7, 8 and 9: both checks scan
 * the whole file they are given.
 *
 *   python3 "06. verify-slides.py" "05. Modules/Module 10/Module 10.md" "../2. Platform/prototype/src/data/module10Content.ts"
 *   python3 "09. verify-transcription.py" "05. Modules/Module 10/Module 10.md" "../2. Platform/prototype/src/data/module10Content.ts"
 *
 * Both videos are embedded from ids the user supplied: the scenario video
 * 2026-12-08, the knowledge video 2026-12-09. Art (cast: mother + son): the
 * module cover and the three chapter covers were drawn 2026-12-08; the image
 * blocks, accordion art and summary banner are still placeholders. There is no `brief`/`script` — a `<Video block>` is only
 * its id, and an `<Image block>`'s description is a brief for the artist.
 *
 * Inline emphasis is kept as the source's own markdown and rendered by
 * `InlineText`; bold that formats a whole field is dropped. Paragraph breaks and
 * bullet lists come from the .docx (`\n\n`, `- `) — layout, not an edit.
 *
 * The `<Case scenario block_1>` on slide 8 carries `turns`, so its
 * conversations render as live chat (`ConversationChat`), as Module 8's do.
 */

import type { ChapterContent, ModuleContent, ModuleSetup, Slide } from './moduleContent'

const M10_SETUP: ModuleSetup = {
  name: 'Module 10 - Understanding and Managing Fatigue',
  coreMessage:
    'Managing fatigue is about recognising changes in energy levels, understanding personal limits, and finding practical ways to conserve and replenish energy throughout the day.',
  // Stops at the colon: the component names after it are labels (CLAUDE.md,
  // "Transcribing and auditing" rule 2). The five entries below are the ones
  // that sentence names, one "X - Name" each.
  coreSkillsIntro: 'In this module, we\'ll look at five parts of the SIPTEA framework:',
  coreSkills: [
    'S - Shared Understanding',
    'I - Implementation Intent',
    'T - Tailoring',
    'E - Emotion Navigation',
    'A - Action and Goals',
  ],
}

const M10_INTRO_SLIDE: Slide = {
  id: 's1-module-intro',
  navLabel: 'Module introduction',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'module-intro',
      title: 'Before you begin',
      expectationSetting:
        'This module explores how to recognise, manage and reduce fatigue by understanding energy levels, pacing daily activities, taking breaks, and prioritising self-care for both people living with dementia and their care partners.',
      transitionCopy: 'Here\'s what you can expect to hear from your clients:',
      quotes: [
        {
          text: 'Things might take longer now, but that doesn\'t mean I can\'t still enjoy doing them.',
          attribution: 'Person with lived experience',
        },
        {
          text: 'I didn\'t realise how much everyday activities were taking out of me.',
          attribution: 'Care partner',
        },
        {
          text: 'I don\'t know what gives me joy anymore.',
          attribution: 'Person with lived experience',
        },
      ],
    },
  ],
}

const M10_OUTRO_SLIDE: Slide = {
  id: 's24-module-outro',
  navLabel: 'Module summary',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'chapter-outro',
      bannerArt: 'm10-s24-summary-banner',
      moduleSummary:
        'In this module, you have explored what fatigue is, how to recognise its signs, and practical strategies to manage energy, reduce exhaustion and support overall wellbeing.',
      comingUpNext: 'Module 11',
      nextModuleCopy:
        'We\'ll bring together what we\'ve explored throughout the program and look at how the Traffic Light of Wellbeing can help dyads recognise changes, respond to early warning signs, and plan for ongoing support beyond the program.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 1 — slides 2-10                                             */
/* ------------------------------------------------------------------ */

const M10_CHAPTER_1: ChapterContent = {
  number: 1,
  title: 'Understanding Fatigue',
  // No "Scenarios used in this Chapter" selection; one pass, as Modules 7-9.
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
          chapterTitle: 'Understanding Fatigue',
          heroArt: 'm10-ch1-cover',
          whatYouWillLearn:
            'In this chapter, you will learn what fatigue is, how it differs from sleepiness, and how to recognise its signs and impact on everyday life.',
          coreSkillsIntro: 'We\'ll look at four parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'T - Tailoring',
            'E - Emotion Navigation',
            'Building Rapport — Attentiveness, Positivity',
            'Active Listening',
            'Empathy',
            'Communication — Clear, simple language',
            'Non-judgemental Communication',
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
            {
              text: 'What fatigue is and how it differs from sleepiness.',
              icon: 'battery-low',
            },
            {
              text: 'How dementia and caregiving responsibilities can contribute to physical, mental and emotional fatigue.',
              icon: 'heart-handshake',
            },
            {
              text: 'How to recognise personal signs and early warning signals of fatigue.',
              icon: 'activity',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'Some days I have more energy than others.',
              attribution: 'Care partner',
            },
            {
              text: 'Even the simplest things can feel overwhelming when my energy is running low.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I\'ve started noticing when I become irritable or lose concentration, which tells me I might need to slow down.',
              attribution: 'Care partner',
            },
          ],
          transition:
            'Let\'s explore how fatigue can affect everyday activities, mood, motivation, and overall wellbeing.',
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
          title: 'Getting to Know Fatigue',
          subtitle: 'More than just feeling tired: Understanding fatigue and its impact',
        },
        { tag: 'image', image: 'm10-ch1-s04-drained-low-energy' },
        {
          tag: 'style-1',
          heading: 'Getting to Know Fatigue',
          subheading:
            'Fatigue is very common among people living with dementia and those who support them. But what exactly is fatigue?',
        },
        {
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Fatigue is more than simply feeling tired',
              image: 'm10-ch1-s04-more-than-tired',
              body: 'It is a state of complete **physical, mental or emotional exhaustion** that can leave someone feeling drained, overwhelmed or as though they have little energy left.',
            },
            {
              subtitle: 'Fatigue can look and feel different for everyone',
              image: 'm10-ch1-s04-different-for-everyone',
              body:
                'For people living with dementia, everyday activities that were once straightforward may require extra effort and concentration. Changes in thinking, memory and communication, managing symptoms, and adapting to changes over time can all contribute to feeling fatigued.\n\n' +
                'For care partners, fatigue can arise from the ongoing demands of supporting someone with dementia. This may include the physical and emotional demands of providing care, as well as the mental effort involved in planning, problem-solving, managing appointments and constantly being alert to another person\'s needs.',
            },
            {
              subtitle: 'Fatigue can also change over time',
              image: 'm10-ch1-s04-changes-over-time',
              body:
                'Some people may notice that their energy levels fluctuate throughout the day, or vary day to day, or from one week to another. Fatigue can be **acute (short-term) or chronic (long-term)** and may build up over time.\n\n' +
                'Worries, stress and changes associated with dementia, such as restlessness, distress, changes in mood or disrupted routines, can also contribute to fatigue. For example, nighttime wandering may leave care partners feeling particularly exhausted, while the uncertainty and unpredictability of dementia can be emotionally draining for both the person living with dementia and their care partner.',
            },
            {
              subtitle: 'The relationship between fatigue and sleep',
              image: 'm10-ch1-s04-tired-after-sleep',
              body: 'Poor sleep is a common contributor to fatigue. When someone begins sleeping better, they may naturally start to feel less fatigued. However, fatigue does not always disappear simply because someone has had a good night\'s sleep. This is because fatigue can have several contributing factors and may take time to improve.',
            },
          ],
        },
      ],
    },
    {
      id: 's5-ch1-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'style-1',
          heading: 'Fatigue vs. Sleepiness',
          subheading: 'Fatigue and sleepiness can overlap and may be difficult to separate.',
        },
        // Knowledge video (fatigue vs. sleepiness). Embedded 2026-12-09 from an
        // id the user supplied.
        { tag: 'video', variant: 'knowledge', youtubeId: 'P0ijiUmkbT4' },
      ],
    },
    {
      id: 's6-ch1-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'Recognising Fatigue Signals',
          body:
            'One way to help your dyads understand fatigue is to use the analogy of a mobile phone battery. Just as a phone battery gradually loses charge throughout the day and needs regular recharging, our own physical, mental, and emotional energy is constantly being depleted and replenished.\n\n' +
            'Encourage your dyad to reflect on how they **recognise when their own "battery" is running low**.\n\n' +
            'Our body and mind often provide early signs of fatigue, but these can be easy to overlook. This may be particularly true for care partners who are focused on the needs of someone else. For people living with dementia, changes in memory or communication may also make it harder to recognise or explain feelings of fatigue. Care partners may notice changes in the person\'s behaviour, mood or engagement that could signal they are becoming fatigued.',
        },
        {
          tag: 'text-3',
          subtitle: 'Identifying Personal Signs of Fatigue',
          body:
            'Recognising personal signs of fatigue can help dyads identify when their energy is running low and create opportunities to pause, rest, and recharge before becoming completely exhausted.\n\n' +
            'Encourage your dyads to think about their own early warning signs. You might ask:\n\n' +
            '**What do you notice when your energy starts to run low?**\n\n' +
            'For example:\n\n' +
            '- *"My concentration goes out the window. It\'s hard for me to focus and I forget words."*\n' +
            '- *"I get grumpy and moody. I don\'t want to see anyone or do anything."*\n' +
            '- *"I feel heavy in my body, like my limbs weigh a tonne. My muscles feel sore too."*\n' +
            '- *"I lose the motivation to do anything. Everything takes more effort."*',
        },
        { tag: 'image', image: 'm10-ch1-s06-energy-battery' },
        {
          tag: 'text-3',
          subtitle: 'Monitoring Personal Signs of Fatigue',
          body:
            'Some people find it helpful to regularly check in with their energy levels. This can help them recognise when their energy is starting to run low and identify when they might need a break.\n\n' +
            'Dyads may relate to thinking about the percentage remaining in their "battery" at different points in the day. Alternatively, a simple energy rating scale can help dyads keep track of how they are feeling.\n\n' +
            '**The goal is not to maintain a "full battery" all the time**, but to help dyads become more aware of when their energy is running low and consider what small actions might help replenish it. For care partners in particular, this can support earlier self-care, rather than waiting until they are completely exhausted before taking a break.',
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
          title: 'Fatigue vs. Sleepiness: Put your knowledge to the test!',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'Which statement best describes fatigue?',
              selectMode: 'Select one',
              options: [
                'A. A strong urge to fall asleep at any moment',
                'B. Physical, mental or emotional exhaustion',
                'C. Feeling tired only after physical activity',
                'D. Feeling sleepy because of poor sleep',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Fatigue is more than feeling tired. It can involve physical, mental or emotional exhaustion, leaving someone feeling drained or overwhelmed.',
              wrongMessage:
                'Not quite. Fatigue is a state of physical, mental or emotional exhaustion. It doesn\'t necessarily mean someone feels sleepy.',
            },
            {
              type: 'MCQ',
              question: 'What is an important difference between fatigue and sleepiness?',
              selectMode: 'Select one',
              options: [
                'A. Someone can feel fatigued without feeling they could fall asleep',
                'B. Fatigue and sleepiness always happen together',
                'C. Sleepiness can be relieved by taking a short walk',
                'D. Fatigue always improves after a full night\'s sleep',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right! Someone can feel physically, mentally or emotionally exhausted without feeling sleepy or as though they could fall asleep.',
              wrongMessage:
                'Not quite. Fatigue and sleepiness are different experiences. Someone can feel exhausted but not have the urge to fall asleep.',
            },
            {
              type: 'MCQ',
              question:
                'Which of the following could be an early warning sign that someone\'s energy is running low?',
              selectMode: 'Select one',
              options: [
                'A. Feeling more energetic and socially engaged',
                'B. Improved concentration and motivation',
                'C. Difficulty concentrating, irritability or a heavy feeling in the body',
                'D. Feeling physically stronger and more alert',
              ],
              correctAnswer: 'C',
              correctMessage:
                'Well done! Difficulty concentrating, irritability and feeling physically heavy can all be signs that someone\'s energy is running low.',
              wrongMessage:
                'Not quite. Early signs of fatigue can include difficulty concentrating, changes in mood, reduced motivation and physical heaviness.',
            },
          ],
        },
      ],
    },
    {
      id: 's8-ch1-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'How might a coach explain the differences between sleepiness and fatigue? Let’s explore further!',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'Talking About Fatigue',
          hearPairs: [
            {
              clientSays: '“I could sleep all night and still wake up feeling tired.”',
              youCanSay:
                '“That must be disappointing, especially when you\'ve had a full night\'s sleep and still don\'t feel refreshed. Fatigue can sometimes linger even after a good night\'s sleep.”',
            },
            {
              clientSays:
                '“I get so irritable when I\'m tired. Little things suddenly feel like a big deal.”',
              youCanSay:
                '“It sounds like things become much harder to manage when your energy is low. Have you noticed any early signs that tell you it\'s time to take a break?”',
            },
            {
              clientSays: '“I keep nodding off in the chair. I just can\'t keep my eyes open.”',
              youCanSay:
                '“It sounds like you\'re finding it hard to stay awake. Have you been getting enough sleep lately, or has this been happening even when you\'ve slept well?”',
            },
          ],
        },
        { tag: 'image', image: 'm10-ch1-s08-coach-and-dyad-chat' },
        {
          tag: 'style-1',
          heading: 'How might these conversations play out in practice?',
          subheading: 'Explore below how a coach might respond in each scenario:',
        },
        {
          tag: 'case-scenario',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'How have you been feeling lately?' },
                {
                  who: 'carer',
                  text: 'I could sleep all night and still wake up feeling tired.',
                },
                {
                  who: 'coach',
                  text: 'That must be disappointing, especially when you\'ve had a full night\'s sleep and still don\'t feel refreshed. Fatigue can sometimes linger even after a good night\'s sleep.',
                },
              ],
              conversation:
                'Coach: “How have you been feeling lately?” Care partner: “I could sleep all night and still wake up feeling tired.” Coach: “That must be disappointing, especially when you\'ve had a full night\'s sleep and still don\'t feel refreshed. Fatigue can sometimes linger even after a good night\'s sleep.”',
              question: 'What would be a helpful next response from the coach?',
              selectMode: 'Select one',
              options: [
                'A. “Perhaps you should try going to bed even earlier.”',
                'B. “What do you notice about your energy as the day goes on? Are there times when you feel more refreshed?”',
                'C. “You might just need to get used to feeling tired.”',
                'D. “Try keeping yourself busy so you don\'t focus on feeling tired.”',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! The coach acknowledges the person\'s experience and gently explores their energy patterns.',
              wrongMessage:
                'Not quite. Rather than jumping straight to advice, the coach can gently explore the person\'s experience. This helps them feel heard and encourages greater awareness of their energy levels.',
              tags: ['S', 'I', 'T', 'E'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'Have you noticed any changes in how you feel when your energy is running low?',
                },
                {
                  who: 'carer',
                  text: 'I get so irritable when I\'m tired. Little things suddenly feel like a big deal.',
                },
                {
                  who: 'coach',
                  text: 'It sounds like things become much harder to manage when your energy is low. Have you noticed any early signs that tell you it\'s time to take a break?',
                },
              ],
              conversation:
                'Coach: “Have you noticed any changes in how you feel when your energy is running low?” Care partner: “I get so irritable when I\'m tired. Little things suddenly feel like a big deal.” Coach: “It sounds like things become much harder to manage when your energy is low. Have you noticed any early signs that tell you it\'s time to take a break?”',
              question:
                'The care partner says to you: “I suppose I tend to notice that I\'m getting irritable when I\'m already exhausted. By then, I feel like I have nothing left to give.” How might you respond?',
              selectMode: 'Select one',
              options: [
                'A. “You need to put your own needs first. You can\'t keep worrying about everything else.”',
                'B. “I understand, but you really need to make time for yourself.”',
                'C. “It\'s understandable to feel that way when there is so much to do. Taking a little time for yourself is also an important part of caring. What is one small thing you might enjoy doing for yourself during the day?”',
                'D. “Could someone else take over your responsibilities so you have more free time?”',
              ],
              correctAnswer: 'C',
              correctMessage:
                'Well done! This response acknowledges the carer\'s feelings without dismissing their concerns. It gently reinforces the importance of self-care and invites them to identify a small, achievable step towards looking after their own wellbeing.',
              wrongMessage:
                'Not quite. It\'s important to acknowledge that carers may feel guilty about taking time for themselves, particularly when they have many responsibilities. A person-centred response validates these feelings while gently encouraging them to consider their own needs and what might help.',
              tags: ['S', 'I', 'T', 'E'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'How do you usually feel during the day?' },
                {
                  who: 'carer',
                  text: 'I keep nodding off in the chair. I just can\'t keep my eyes open.',
                },
                {
                  who: 'coach',
                  text: 'It sounds like you\'re finding it hard to stay awake. Have you been getting enough sleep lately, or has this been happening even when you\'ve slept well?',
                },
              ],
              conversation:
                'Coach: “How do you usually feel during the day?” Care partner: “I keep nodding off in the chair. I just can\'t keep my eyes open.” Coach: “It sounds like you\'re finding it hard to stay awake. Have you been getting enough sleep lately, or has this been happening even when you\'ve slept well?”',
              question:
                'The care partner replies: “I\'m sleeping pretty well, but I probably only get about five hours a night. There\'s just so much to do, and I often stay up late catching up on things.” What would be the most helpful next response from the coach?',
              selectMode: 'Select one',
              options: [
                'A. “It sounds like you\'ve got a lot on your plate, and you\'re managing on quite little sleep. It\'s understandable that you\'re finding it hard to stay awake during the day.”',
                'B. “It sounds like you\'re experiencing fatigue from all the things you have to manage.”',
                'C. “Perhaps you need to find more activities to keep yourself occupied during the day.”',
                'D. “You should try to push through the tiredness until bedtime.”',
              ],
              correctAnswer: 'A',
              correctMessage:
                'That\'s right! The carer describes a strong urge to fall asleep and difficulty staying awake. These are signs of sleepiness, which may be linked to not getting enough sleep. Recognising this helps distinguish sleepiness from fatigue, which involves physical, mental or emotional exhaustion.',
              wrongMessage:
                'Not quite. The carer describes struggling to stay awake and getting only around five hours of sleep each night. These are signs of sleepiness associated with insufficient sleep, rather than simply feeling physically, mentally or emotionally exhausted.',
              tags: ['S', 'E'],
            },
          ],
        },
      ],
    },
    {
      id: 's9-ch1-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Understanding Fatigue',
          subtitle: 'More than just feeling tired',
          body: 'Exploring what fatigue is, why it happens and how it affects people living with dementia and care partners will help your dyads recognise their own experiences and early warning signs, empowering them to take the first steps towards understanding and managing fatigue.',
        },
      ],
    },
    {
      id: 's10-ch1-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'Now that we\'ve explored what fatigue is, why it happens and how to recognise its signs, let\'s look at some practical strategies to help your dyads manage their energy and make everyday life more manageable.',
          icon: 'battery-charging',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 2 — slides 11-17                                            */
/* ------------------------------------------------------------------ */

const M10_CHAPTER_2: ChapterContent = {
  number: 2,
  title: 'Managing Fatigue',
  scenarioCount: 1,
  slides: [
    {
      id: 's11-ch2-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 2',
          chapterTitle: 'Managing Fatigue',
          heroArt: 'm10-ch2-cover',
          whatYouWillLearn:
            'In this chapter, you will explore practical strategies, such as pacing, planning, and prioritising, to conserve and manage energy.',
          coreSkillsIntro: 'We\'ll look at five parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'T - Tailoring',
            'E - Emotion Navigation',
            'A - Action and Goals',
            'Building Rapport — Attentiveness, Positivity',
            'Empathy',
            'Reflective Listening — Paraphrasing/Rephrasing',
            'Non-judgemental Communication',
            'Validation',
            'Normalisation',
            'Person-Centred Communication',
          ],
        },
      ],
    },
    {
      id: 's12-ch2-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            {
              text: 'How to use the 3 P’s to conserve energy and make everyday tasks more manageable.',
              icon: 'battery-charging',
            },
            {
              text: 'How to work with energy levels by scheduling activities at the right times and building in regular breaks.',
              icon: 'calendar-clock',
            },
            {
              text: 'How to reduce overwhelm by identifying what matters most, what can wait, and where support may be helpful.',
              icon: 'clipboard-list',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'Some days we have to change our plans, depending on how we\'re both feeling.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I find it hard to ask for help because I\'m used to doing everything myself.',
              attribution: 'Care partner',
            },
            {
              text: 'Sometimes I need to remind myself that I don\'t have to do everything today.',
              attribution: 'Person with lived experience',
            },
          ],
          transition:
            'Let\'s look at some practical ways to help conserve energy and make the day feel more manageable.',
        },
      ],
    },
    {
      id: 's13-ch2-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Managing and Reducing Fatigue',
          subtitle:
            'While fatigue can be challenging, there are practical strategies that can help dyads to manage fatigue and use energy more effectively throughout the day.',
        },
        {
          tag: 'text-3',
          subtitle: 'The 3 Ps: Pace, Plan and Prioritise',
          body:
            'Pacing, planning, and prioritising are three practical self-management strategies that can help dyads conserve their energy, reduce overwhelm, and make day-to-day responsibilities feel more manageable.\n\n' +
            'Together, the 3 Ps can help dyads work with their energy levels rather than pushing themselves to do too much at once.',
        },
        {
          // Flip cards. The source's Topic / concept cell ("The 3 Ps: Pace, Plan
          // and Prioritise") is not rendered by the block (see CONTENT_FLAGS).
          tag: 'interactive',
          pattern: 'revision',
          title: 'Getting to Know the 3 Ps',
          revision: {
            terms: [
              {
                term: 'Pace',
                art: 'm10-ch2-s13-flip-pace',
                icon: 'battery-charging',
                definition:
                  'Break activities into smaller steps and take regular breaks to avoid becoming exhausted.',
              },
              {
                term: 'Plan',
                art: 'm10-ch2-s13-flip-plan',
                icon: 'clock',
                definition:
                  'Spread activities throughout the day or week, scheduling more demanding tasks when energy levels are highest.',
              },
              {
                term: 'Prioritise',
                art: 'm10-ch2-s13-flip-prioritise',
                icon: 'star',
                definition:
                  'Focus on what matters most, identify what can wait and consider what can be delegated or shared with others.',
              },
            ],
          },
        },
        {
          tag: 'text-3',
          subtitle: 'Pace: Take it one step at a time',
          body:
            'Pacing involves avoiding the cycle of doing too much at once, becoming exhausted, and then needing extended recovery time.\n\n' +
            'Encourage dyads to think about how they can break larger activities into smaller, more manageable steps. Taking regular breaks before becoming exhausted is also an important part of pacing.\n\n' +
            'For people living with dementia, tasks that once felt easy may sometimes require more concentration or effort. Building in extra time, reducing distractions, and allowing breaks can help prevent energy from running too low.\n\n' +
            'A useful reminder for care partners and people living with dementia is that **even overwhelming tasks become more manageable when approached one step at a time**.',
        },
        { tag: 'image', image: 'm10-ch2-s13-pace-stepping-stones' },
        {
          tag: 'text-3',
          subtitle: 'Plan: Make time for what matters',
          body:
            'Planning activities throughout the day or week can help dyads spread tasks out, instead of having too much on a given day. This can reduce the likelihood of having particularly demanding days followed by periods of exhaustion. It can also help maintain a regular routine and gentle engagement.\n\n' +
            'Encourage dyads to think about when they generally have the most energy. Where possible, they may choose to schedule more physically or mentally demanding tasks during these times. It can also be helpful to consider the energy levels of the person they support. Some activities may be easier or more enjoyable at certain times of the day when both of them have more energy available.\n\n' +
            'Some people also find it helpful to plan their day as though they are functioning at around 70% of their available energy, rather than filling every part of the day. This can leave room for unexpected events or additional caregiving demands without becoming completely depleted. Routines can be adjusted as needs, energy levels, and circumstances change.',
        },
        { tag: 'image', image: 'm10-ch2-s13-plan-weekly-planner' },
        {
          tag: 'text-3',
          subtitle: 'Prioritise: Focus on what\'s important',
          body:
            'Prioritising means doing only what is necessary and leaving what is not.\n\n' +
            'Care partners often feel responsible for completing everything themselves, which can contribute to stress and fatigue. Prioritising involves identifying **what matters most, deciding what can wait, and recognising when tasks can be shared or delegated.**\n\n' +
            'Encourage dayds to reflect on questions such as:\n\n' +
            '- *“What is necessary for me to do today?”*\n' +
            '- *“What can be saved for later?”*\n' +
            '- *“Am I the only person who can do this?”*\n' +
            '- *“Who else can help me?”*',
        },
        { tag: 'image', image: 'm10-ch2-s13-prioritise-to-do-list' },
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
            'In this video, the sleep coach introduces the 3 Ps and explores how these fatigue management strategies can be used in the dyad’s everyday life.',
        },
        // Scenario video (embedded 2026-12-08); its dialogue script stays in
        // module.md.
        { tag: 'video', variant: 'scenario', youtubeId: 'fIM7k2INndc' },
      ],
    },
    {
      id: 's15-ch2-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'text-3',
          subtitle: 'Coaching for Fatigue Management',
          body:
            'Many care partners are accustomed to putting their own needs last and may view rest as something that is "earned" only after everything else has been completed.\n\n' +
            'It can be helpful to normalise that, in caregiving, there will rarely be a point where everything is finished. Instead, encourage care partners to view pacing, planning, and prioritising as strategies that help them sustain their energy over the long term, enabling them to continue caring for both themselves and the person they support.\n\n' +
            'Also remember that these strategies are relevant for both members of the dyad. While much of the discussion may focus on supporting the care partner\'s wellbeing, people living with dementia can also benefit from pacing activities, planning their day, taking regular rest breaks, and focusing on activities that bring enjoyment and meaning. Adapting these strategies to the person\'s abilities and preferences can help support their energy, independence, and quality of life.\n\n' +
            'You might ask:\n\n' +
            '- How do you know that you are feeling fatigued? What are your personal signs?\n' +
            '- How do you usually manage your tasks and energy across the day?\n' +
            '- What activities tend to leave you feeling completely drained?\n' +
            '- Could these activities be broken into smaller steps?\n' +
            '- Do you tend to push through or pace yourself?\n' +
            '- Are there tasks that could be moved to a different time?\n' +
            '- Does your schedule allow for regular breaks or periods of rest? What do they look like?\n' +
            '- How do you know when you need a break?',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays: '"I have more energy one day and then crash the next"',
              youCanSay:
                'It is common for people to do as much as possible on a "good day," only to feel exhausted afterwards.\n\n' +
                'Try:\n\n' +
                '- Reinforce the concept of pacing.\n' +
                '- Encourage leaving some energy in reserve rather than using it all.\n' +
                '- Spread larger tasks across several days where possible.\n' +
                '- Plan regular breaks before fatigue becomes overwhelming.',
            },
            {
              clientSays: '"Everything feels urgent"',
              youCanSay:
                'Dyads often feel there is never enough time to get everything done, making it difficult to decide where to start.\n\n' +
                'Try:\n\n' +
                '- Help them distinguish between what is good to have vs. need to have? Or what is urgent vs. what is important?\n' +
                '- Encourage choosing one or two priorities for the day rather than trying to complete everything.\n' +
                '- Explore whether any tasks can wait, be simplified, or be shared with someone else.',
            },
            {
              clientSays: '"Things never go according to plan"',
              youCanSay:
                'Dementia can be unpredictable. Changes in mood, health, or behaviour may disrupt even the best-planned day.\n\n' +
                'Try:\n\n' +
                '- Encourage dyads to view plans as flexible guides rather than fixed schedules.\n' +
                '- Build buffer time into the day.\n' +
                '- Focus on adapting rather than abandoning the whole plan.',
            },
            {
              clientSays: '"I don\'t want to burden anyone"',
              youCanSay:
                'Many care partners worry about asking for help because they don\'t want to inconvenience others. Similarly, people living with dementia may avoid asking for support because they want to maintain their independence, feel concerned about being a burden, or worry about losing control over decisions that affect their lives.\n\n' +
                'Try:\n\n' +
                '- Explore whether they would want a loved one to ask them for help in the same situation.\n' +
                '- Encourage starting with one small request.\n' +
                '- Reinforce that accepting support can help them continue in their caring role.\n' +
                '- Be creative about how tasks can be broken down into smaller parts to allow the person living with dementia to be able to complete on their own.',
            },
            {
              clientSays: '"I skip meals because I\'m too busy"',
              youCanSay:
                'Caregiving demands can make regular eating difficult, contributing to fatigue.\n\n' +
                'Try:\n\n' +
                '- Explore easy meal or snack options.\n' +
                '- Encourage preparing food ahead of time where possible.\n' +
                '- Pair meals with existing routines.\n' +
                '- Keep simple, nutritious snacks easily available.',
            },
          ],
        },
      ],
    },
    {
      id: 's16-ch2-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why the 3 Ps Matter for Managing Fatigue',
          subtitle:
            'Small changes to how we pace, plan and prioritise can help make everyday life more manageable.',
          body:
            'Fatigue can make everyday activities and responsibilities feel more demanding. Pacing, planning and prioritising (the 3 Ps) can help dyads use their energy more effectively, reduce feelings of overwhelm and avoid becoming exhausted. Breaking tasks into smaller steps, spreading activities throughout the day or week, and focusing on what matters most can make it easier to manage daily demands.\n\n' +
            'Working collaboratively with the dyad helps identify strategies that suit their individual needs, energy levels and circumstances, while allowing flexibility as these change over time.',
        },
      ],
    },
    {
      id: 's17-ch2-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'sub-title',
          copy: 'Now that we\'ve explored the 3 Ps – pacing, planning and prioritising – the next chapter will introduce some additional ways to manage fatigue.',
          icon: 'footprints',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 3 — slides 18-23                                            */
/* ------------------------------------------------------------------ */

const M10_CHAPTER_3: ChapterContent = {
  number: 3,
  title: 'Caring for Yourself Along the Way',
  scenarioCount: 1,
  slides: [
    {
      id: 's18-ch3-intro',
      navLabel: 'Chapter introduction',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-intro',
          chapterNumber: 'Chapter 3',
          chapterTitle: 'Caring for Yourself Along the Way',
          heroArt: 'm10-ch3-cover',
          whatYouWillLearn:
            'In this chapter, you will discover the importance of self-care, seeking support, and making time for meaningful activities and everyday joys to support overall wellbeing.',
          coreSkillsIntro: 'We\'ll look at five parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'P - Problem Identification',
            'T - Tailoring',
            'E - Emotion Navigation',
            'Building Rapport — Attentiveness, Positivity',
            'Reflective Listening — Paraphrasing/Rephrasing',
            'Non-judgemental Communication',
            'Validation',
            'Normalisation',
            'Person-Centred Communication',
          ],
        },
      ],
    },
    {
      id: 's19-ch3-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          keyTopics: [
            {
              text: 'How regular breaks can help dyads rest and recharge throughout the day.',
              icon: 'coffee',
            },
            {
              text: 'How to make time for everyday joys and meaningful activities that support wellbeing.',
              icon: 'heart',
            },
            {
              text: 'How to keep expectations realistic, reduce unnecessary pressure and recognise when to ask for support.',
              icon: 'life-buoy',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'Sometimes I just need a bit of quiet time to myself.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I used to be able to manage everything. Now I get frustrated when I can\'t keep up.',
              attribution: 'Care partner',
            },
            {
              text: 'People often say to let them know if I need anything, but I never know what to ask for.',
              attribution: 'Person with lived experience',
            },
          ],
          transition:
            'Managing fatigue is about more than how we organise our day. It\'s also about recognising when we need to pause, being kinder to ourselves, accepting support, and making time for the things we enjoy. Let\'s explore some ways to put this into practice.',
        },
      ],
    },
    {
      id: 's20-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Making Space for Rest and Wellbeing',
          subtitle:
            'Beyond the 3 Ps, explore other ways to manage fatigue and support your wellbeing.',
        },
        {
          tag: 'text-3',
          subtitle: 'Taking Breaks',
          body:
            'Taking regular breaks throughout the day can help break up activities. It can also give your dyads an opportunity to rest and recharge their energy “battery”.\n\n' +
            'A break doesn\'t have to mean stopping completely. It can take many different forms, depending on what feels restful or enjoyable for each person. For example, a break might involve:\n\n' +
            '- Taking a few deep breaths\n' +
            '- Having a cup of tea or a snack\n' +
            '- Doing something relaxing\n' +
            '- Listening to music\n' +
            '- Resting and taking some time away from devices\n' +
            '- Going for a short walk\n' +
            '- Spending time outdoors\n' +
            '- Connecting with someone they care about\n' +
            '- Doing something creative\n' +
            '- Simply sitting quietly and doing nothing at all!\n\n' +
            'Encourage dyads to think about what helps them feel rested and refreshed. Even a short pause can make a difference, particularly when breaks are taken before they become completely exhausted.',
        },
        {
          tag: 'text-3',
          subtitle: 'Keeping Realistic Expectations',
          body:
            'Care partners often have many responsibilities. Alongside providing care to a loved one, they may be juggling work, family commitments, friendships and their own physical and mental wellbeing. This can create pressure to keep pushing through, manage everything themselves or ignore signs of fatigue. Some may feel they need to be almost \'superhuman\' to keep up with it all.\n\n' +
            'People living with dementia may also put pressure on themselves to keep doing things as they always have, or feel frustrated when everyday tasks become more difficult.\n\n' +
            'Unrealistic or very high expectations can add extra pressure on dyads, contributing to feelings of stress, guilt, or failure when they are unable to meet them. This can create the sense that they are always falling behind or should be doing more, even when they are already doing their best.\n\n' +
            '**Adjusting expectations isn’t about giving up. It is about recognising that circumstances have changed and finding ways to work within them.**\n\n' +
            'As a coach, it is important to approach these conversations with compassion and work with where the dyad is currently at, rather than encouraging changes that feel overwhelming or unsustainable. Encourage dyads to reflect on whether their expectations are realistic given their current circumstances. For some, this may involve letting go of expectations about how or when tasks should be completed, or recognising that "good enough" is sometimes the most appropriate goal. Exploring these expectations can help identify opportunities to reduce pressure while continuing to focus on what matters most.\n\n' +
            'You might want to encourage them to ask themselves:\n\n' +
            '- *“What would I say to someone else in my position right now?”*\n' +
            '- *“Would this be reasonable for someone else to do?”*',
        },
        {
          tag: 'text-3',
          subtitle: 'A Helping Hand',
          body:
            'In the last module we also highlighted how reaching out to support is an important way of sharing the load. We might call this a **Helping Hand**.\n\n' +
            'For each finger on their hand, can your dyads think of a friend, family member, or formal support service that they could reach out to when they need the extra support?',
        },
        {
          tag: 'text-3',
          subtitle: 'Making Time for a Daily Joy',
          body:
            'The final strategy is to **make time for something that brings a little joy, peace or fun into the day**. It doesn\'t need to be a big activity or take a lot of time. It could be something as simple as enjoying a cup of tea in the garden, listening to a favourite song, spending time with a loved one or doing something creative.\n\n' +
            'What brings joy will be different for everyone, so encourage dyads to think about the activities and experiences that feel meaningful to them.\n\n' +
            'Personal time can sometimes feel difficult to prioritise, but maintaining activities and relationships that bring meaning and enjoyment can help protect against exhaustion. Additionally, for people living with dementia, continuing to engage in enjoyable activities can support identity, confidence, and quality of life.\n\n' +
            'Encourage dyads to think about one small thing they could make time for each day, just for the enjoyment it brings.',
        },
        { tag: 'image', image: 'm10-ch3-s20-wellbeing-strategies' },
      ],
    },
    {
      id: 's21-ch3-your-turn',
      navLabel: 'Your turn - recall and apply',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'Test Your Understanding',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question: 'Why is it helpful to take regular breaks throughout the day?',
              selectMode: 'Select one',
              options: [
                'A. To avoid doing activities that require effort.',
                'B. To give yourself opportunities to rest, recharge and manage your energy.',
                'C. To make sure you have enough time to finish every task.',
                'D. To catch up on sleep whenever you feel tired.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Regular breaks provide opportunities to pause, rest and recharge. A break doesn\'t have to mean sleeping or stopping completely. It could be as simple as having a cup of tea, listening to music or taking a few deep breaths.',
              wrongMessage:
                'Not quite. Taking breaks is about giving yourself opportunities to rest and recharge throughout the day. Breaks can take many different forms and don\'t have to involve stopping completely.',
            },
            {
              type: 'MCQ',
              question: 'What is one way to help manage fatigue by keeping expectations realistic?',
              selectMode: 'Select one',
              options: [
                'A. Trying to complete everything each day, even when energy is low.',
                'B. Avoiding activities that have become more difficult.',
                'C. Recognising that some things can wait and that doing your best is enough.',
                'D. Continuing to do things exactly as you always have.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s right! Keeping expectations realistic means recognising that circumstances and energy levels can change. It\'s okay to adjust how or when things get done, let some things wait, and recognise that \'good enough\' is sometimes enough.',
              wrongMessage:
                'Not quite. Keeping expectations realistic isn\'t about giving up or trying to do everything. It\'s about recognising your current circumstances, being kind to yourself and focusing on what matters most.',
            },
            {
              type: 'MCQ',
              question:
                'What is the main difference between taking a break and making time for a daily joy?',
              selectMode: 'Select one',
              options: [
                'A. Taking a break is about sleeping, while daily joy is about keeping busy.',
                'B. Taking a break helps you pause and recharge, while daily joy involves doing something meaningful or enjoyable.',
                'C. Taking a break is only for care partners, while daily joy is for people living with dementia.',
                'D. Both strategies are about avoiding activities that use energy.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Taking a break provides an opportunity to rest and recharge, while a daily joy is about making time for activities that bring happiness, connection or meaning. Some activities might overlap and both are important for supporting wellbeing.',
              wrongMessage:
                'Not quite. Although some activities might overlap, the purpose is different. Breaks help you pause and restore your energy, while daily joys help you stay connected to the things you enjoy and find meaningful.',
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
            'Many people are accustomed to putting their own needs last and may view rest as something that is "earned" only after everything else has been completed. Read on for how a coach might navigate this topic with their dyad.',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays: '"I don\'t have time to take breaks"',
              youCanSay:
                'Try:\n\n' +
                '- Be creative about what a "break" might look like - it doesn\'t have to be long or involve leaving the house.\n' +
                '- Encourage short, regular breaks rather than waiting until exhaustion sets in.\n' +
                '- Pair breaks with existing routines or likes/dislikes (e.g., having a cup of tea, sitting outside for five minutes, listening to music).\n' +
                '- Remind care partners that taking breaks can help them continue caring over the long term.',
            },
            {
              clientSays: '"I feel guilty doing something for myself"',
              youCanSay:
                'Try:\n\n' +
                '- Reframe self-care as an important part of supporting each other and providing sustainable care.\n' +
                '- Reinforce that looking after themselves also benefits the person they support.\n' +
                '- Encourage dyads to start with small activities that feel manageable.\n' +
                '- Pair breaks with existing routines or likes/dislikes (e.g., having a cup of tea, sitting outside for five minutes, listening to music).',
            },
            {
              clientSays: '"I don\'t know what gives me joy anymore"',
              youCanSay:
                'Some care partners have spent so much time caring for others that they struggle to identify activities they enjoy. Similarly, people living with dementia face challenges to their identity post-diagnosis.\n\n' +
                'Try:\n\n' +
                '- Explore hobbies or interests they enjoyed in the past.\n' +
                '- Think about moments that bring comfort rather than excitement.\n' +
                '- Encourage trying small enjoyable activities each day.\n' +
                '- Remind participants that joy can come from simple experiences, such as sitting in the sun, listening to music, or talking with a friend.',
            },
            {
              clientSays: '"I ask for help, but I don\'t get much"',
              youCanSay:
                'Try:\n\n' +
                '- Explore what kind of support would be most helpful.\n' +
                '- Discuss different sources of support (family, friends, respite, community groups, health professionals).\n' +
                '- Encourage making specific requests rather than general ones.\n' +
                '- Acknowledge that not everyone has the same support network and discuss services that may be available.',
            },
            {
              clientSays: '"I know what I should do, but I don\'t do it"',
              youCanSay:
                'Try:\n\n' +
                '- Explore what gets in the way.\n' +
                '- Focus on one achievable change rather than many.\n' +
                '- Start with just a few minutes.\n' +
                '- Try reminders or alarms that build these strategies into their routines.\n' +
                '- Combine with enjoyable activities, time outdoors, or movement, supporting the other strategies suggested in this program.\n' +
                '- Celebrate progress rather than expecting perfection.',
            },
            {
              clientSays: '"I keep waiting until things settle down before looking after myself"',
              youCanSay:
                'Many individuals hope that there will eventually be a quieter time to focus on themselves. However, the dementia experience often remains unpredictable.\n\n' +
                'Try:\n\n' +
                '- Explore whether there has ever been a "perfect" time.\n' +
                '- Encourage incorporating self-care into everyday routines rather than waiting for free time.\n' +
                '- Reinforce that even small moments of rest or enjoyment have value.\n' +
                '- Help participants identify one small change they could make this week.',
            },
          ],
        },
        {
          tag: 'interactive',
          pattern: 'your-turn',
          title: 'A dyad is discussing how difficult it can be to make time for themselves.',
          interactionType: 'Ranking question',
          questions: [
            {
              type: 'Ranking',
              question:
                'The coach has several possible responses. Rank the following responses in the order you think would be most appropriate for the coach to use.',
              // In the correct order; `YourTurnRanking` reads the order from position.
              options: [
                'Acknowledge and validate both individuals\' feelings, recognising the guilt, frustration and pressure they are experiencing.',
                'Explore their experiences further by asking an open-ended question about what makes it difficult to take breaks or adjust expectations.',
                'Gently reframe self-care as an important part of looking after each other and making caregiving sustainable.',
                'Work collaboratively with the dyad to identify one small, realistic way they could support each other\'s wellbeing.',
              ],
              correctMessage:
                'Well done! A good coach first acknowledges the dyad\'s feelings, explores their experiences, gently reframes the importance of looking after their own wellbeing, and works collaboratively with them to identify realistic changes.',
              wrongMessage:
                'Not quite! Consider how the coach can help both individuals feel heard and understood before moving towards solutions. Effective coaching involves acknowledging feelings, exploring experiences and working collaboratively to identify realistic changes, rather than jumping straight into advice or suggestions.',
            },
          ],
        },
      ],
    },
    {
      id: 's23-ch3-know-why',
      navLabel: 'Know why',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-why',
          label: 'Know Why',
          title: 'Why Looking After Your Wellbeing Matters',
          subtitle:
            'Small acts of care can make a meaningful difference to how we feel and manage fatigue.',
          body:
            'Managing fatigue involves more than conserving energy. It\'s also about recognising when we need to pause, being realistic about what we can manage, accepting support, and making time for activities that bring joy and meaning.\n\n' +
            'As a coach, encouraging dyads to explore these strategies can help them find small, achievable ways to look after themselves and each other. The aim isn\'t to do everything perfectly, but to find what works for them and make their everyday lives a little more manageable.',
        },
      ],
    },
  ],
}

export const MODULE_10: ModuleContent = {
  moduleId: 'managing-fatigue',
  setup: M10_SETUP,
  introSlide: M10_INTRO_SLIDE,
  chapters: [M10_CHAPTER_1, M10_CHAPTER_2, M10_CHAPTER_3],
  outroSlide: M10_OUTRO_SLIDE,
}

/**
 * Discrepancies in `Module 10.md`, raised rather than corrected (the source is
 * read-only). Everything above is transcribed as authored.
 */
export const CONTENT_FLAGS: string[] = [
  'Slide 13, "Prioritise" body: "Encourage dayds to reflect…" — probably "dyads".',
  'Slide 4\'s Know What title and its Text block _Style 1 heading are the same line, "Getting to Know Fatigue", one above the other.',
  'Slide 8, case 3 has no case number.',
  'Slide 22, You Might Also Hear rows 1 and 2 end on the same bullet: "Pair breaks with existing routines or likes/dislikes (e.g., having a cup of tea, sitting outside for five minutes, listening to music)."',
  'The Module Brief names five components (S, I, T, E, A) with no Problem Identification, but Chapter 3\'s intro lists P - Problem Identification. The module overview\'s skills card follows the Brief, so it shows no P disc.',
  'Slide 12\'s key topic spells "the 3 P’s"; everywhere else the module writes "3 Ps".',
  'Slide 3, quote 1 opens with a straight quote and closes with a curly one ("Some days I have more energy than others.”). Not visible: quote marks are not carried into the quote text.',
  'Slide 13\'s Flip cards row has a Topic / concept cell, "The 3 Ps: Pace, Plan and Prioritise". The revision block renders the Title row and the terms, not that column.',
  'The Click to reveal blocks (slides 8, 15 and 22) name the speaker in their Topic / concept column ("Dyad might say…"). The block does not render that column.',
  'The source gives neither video block a YouTube id. Slide 14 (scenario) was embedded from an id the user supplied (2026-12-08); slide 5 (knowledge) was embedded the same way (2026-12-09).',
]
