/**
 * Module 11 — Keeping Sleep on Track.
 *
 * Source: `3. Coaching modules/05. Modules/Module 11/Module 11.md` (the words)
 * and `Module 11.docx` (the formatting), transcribed verbatim. **Both are
 * read-only** — never edit them; discrepancies are listed in `CONTENT_FLAGS` at
 * the foot of this file rather than corrected.
 *
 * Its own file for the same reason as Modules 5, 7, 8, 9 and 10: both checks
 * scan the whole file they are given.
 *
 *   python3 "06. verify-slides.py" "05. Modules/Module 11/Module 11.md" "../2. Platform/prototype/src/data/module11Content.ts"
 *   python3 "09. verify-transcription.py" "05. Modules/Module 11/Module 11.md" "../2. Platform/prototype/src/data/module11Content.ts"
 *
 * ⚠️ `06. verify-slides.py` FAILS on this source, by the source's own
 * numbering: the Slide Numbers skip 10, and slide 20 has its Slide Number table
 * but no `<Slide start block>`. Slide 20 is built as its own slide, as Module
 * 5's slide 14 was — see `CONTENT_FLAGS`.
 *
 * Both videos are embedded from ids the user supplied (scenario and
 * knowledge, both 2026-12-09). Art (cast: the grey-bearded older
 * man living with dementia and the curly-haired woman as his carer, user
 * 2026-12-09: "Male + female carer"; the coach is Module 10's) was drawn
 * 2026-12-09: module cover, three chapter covers, image blocks on slides 4, 5
 * and 19, both accordions, the flip cards and the summary banner. Slide 4's
 * Module 6 accordion picture reuses Module 6's own three ingredient images,
 * as its Visual style asks. There is no `brief`/`script` — a `<Video block>` is only
 * its id, and an `<Image block>`'s description is a brief for the artist, as
 * is the accordion's Visual style column.
 *
 * Inline emphasis is kept as the source's own markdown and rendered by
 * `InlineText`; bold that formats a whole field is dropped. Paragraph breaks and
 * bullet lists come from the .docx (`\n\n`, `- `) — layout, not an edit.
 *
 * Every `<Case scenario block_1/_2>` carries `turns`, so its conversations
 * render as live chat (`ConversationChat`), as Modules 8-10's do.
 */

import type { ChapterContent, ModuleContent, ModuleSetup, Slide } from './moduleContent'

const M11_SETUP: ModuleSetup = {
  name: 'Module 11 - Keeping Sleep on Track',
  coreMessage:
    'Change is inevitable, and progress is not always linear. The focus is on helping dyads reflect on how far they’ve come and adapt with compassion as their circumstances evolve.',
  // Stops at the colon: the component names after it are labels (CLAUDE.md,
  // "Transcribing and auditing" rule 2). The six entries below are the ones
  // that sentence names, one "X - Name" each.
  coreSkillsIntro: 'In this module, we\'ll look at six parts of the SIPTEA framework:',
  coreSkills: [
    'S - Shared Understanding',
    'I - Implementation Intent',
    'P - Problem Identification',
    'T - Tailoring',
    'E - Emotion Navigation',
    'A - Action and Goals',
  ],
}

const M11_INTRO_SLIDE: Slide = {
  id: 's1-module-intro',
  navLabel: 'Module introduction',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'module-intro',
      title: 'Before you begin',
      expectationSetting:
        'This module explores how to guide dyads through reflecting on their progress, recognising changes in wellbeing, and developing practical plans to adapt strategies and access support as dementia circumstances evolve.',
      transitionCopy: 'Here\'s what you can expect to hear from your clients:',
      quotes: [
        {
          text: 'Things aren\'t perfect, but I feel better equipped to manage.',
          attribution: 'Care partner',
        },
        {
          text: 'I can\'t control everything, but I can focus on what helps.',
          attribution: 'Person with lived experience',
        },
        {
          text: 'We’ll take things as they come and adjust when we need to.',
          attribution: 'Care partner',
        },
      ],
    },
  ],
}

const M11_OUTRO_SLIDE: Slide = {
  id: 's24-module-outro',
  navLabel: 'Module summary',
  fixedTemplate: true,
  blocks: [
    {
      tag: 'chapter-outro',
      bannerArt: 'm11-s24-summary-banner',
      moduleSummary:
        'This module explored how dyads can use the Traffic Light of Wellbeing to recognise changes in wellbeing, reflect on their progress, and plan for future challenges.',
      // No "Coming up next": Module 11 is the last module (direct
      // instruction, 2026-12-09: "module 11 will not have any next module").
      // The source's "Coming up next: Module 12" row is deliberately left out.
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 1 — slides 2-9                                              */
/* ------------------------------------------------------------------ */

const M11_CHAPTER_1: ChapterContent = {
  number: 1,
  title: 'Learning, Growing, and Adapting',
  // No "Scenarios used in this Chapter" selection; one pass, as Modules 7-10.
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
          heroArt: 'm11-ch1-cover',
          chapterTitle: 'Learning, Growing, and Adapting',
          whatYouWillLearn:
            'In this chapter, you’ll reflect on the key learnings from the program and recognise that sleep, wellbeing, and caregiving are constantly evolving, requiring ongoing reflection, flexibility and self-compassion.',
          coreSkillsIntro: 'We\'ll look at three parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'T - Tailoring',
            'E - Emotion Navigation',
            'Active Listening',
            'Empathy',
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
              text: 'Sleep and fatigue are influenced by multiple factors, and the strategies explored throughout the program can support better sleep and wellbeing.',
              icon: 'layers',
            },
            {
              text: 'Changes in caregiving, dementia progression, and personal circumstances can bring new challenges.',
              icon: 'route',
            },
            {
              text: 'How to recognise when things change, draw on existing strengths and strategies, and adapt with self-compassion.',
              icon: 'heart',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I\'ve realised that what works for us now might not always work in the future.',
              attribution: 'Care partner',
            },
            {
              text: 'I\'ve realised how much we\'ve learned and how far we\'ve come.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I understand a lot more about sleep now, and why some nights are harder than others.',
              attribution: 'Care partner',
            },
          ],
          // Bold on the whole field in the source — styling, dropped.
          transition: 'Let\'s explore the key learnings from the Care2Sleep program.',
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
          title: 'Looking Back',
          subtitle: 'What We\'ve Learned Along the Way',
        },
        { tag: 'image', image: 'm11-ch1-s04-journey-pathway' },
        {
          tag: 'text-3',
          subtitle: 'Coming to the End of the Program',
          body: 'As your dyads approach the end of the program, this module provides an opportunity to look back on what they\'ve learned, recognise the progress they\'ve made, and reflect on the strategies they can continue to draw on moving forward.',
        },
        {
          // The Visual style column is a brief for the artist, so it is not
          // carried; each row's image renders the placeholder.
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Module 5: Understanding Sleep',
              image: 'm11-ch1-s04-m05-sleep-cycle',
              body:
                '**Sleep is an active process that occurs in roughly 90-minute cycles** and involves different stages (NREM and REM), each supporting functions such as memory, learning, physical repair, and overall health. Brief awakenings during the night are normal.\n\n' +
                '**Sleep is influenced by multiple interacting factors.** Dementia-related changes, health, stress, behaviours, routines and the caring environment can all affect sleep for both the person living with dementia and their care partner.\n\n' +
                '**Not all sleep difficulties are the same.** Sleep deprivation occurs when external factors interrupt sleep, while insomnia occurs when there is an opportunity to sleep but difficulty falling or staying asleep.\n\n' +
                '**Good sleep isn\'t about achieving a perfect eight hours.** It is about whether sleep meets an individual\'s needs and supports their daytime functioning and wellbeing.',
            },
            {
              subtitle: 'Module 6: The Building Blocks of Good Sleep',
              image: 'm11-ch1-s04-m06-three-ingredients',
              body:
                '**Good sleep relies on three key ingredients**: Strong sleep drive, a well-aligned body clock, and a calm mind and body before bed. Difficulties with sleep may relate to one or more of these ingredients.\n\n' +
                '**Sleep drive builds the longer we are awake and decreases while we sleep.** Daytime naps, sleeping in and going to bed too early can reduce the sleep pressure that has built by bedtime.\n\n' +
                '**Understanding daytime patterns is essential.** Exploring wake-up times, naps, periods of rest, activity and bedtime routines can help coaches identify factors that may be influencing sleep drive.\n\n' +
                '**Practical strategies can help strengthen sleep drive.** These include maintaining a consistent wake-up time, managing the timing and length of naps, and going to bed when sleepy rather than simply following the clock.',
            },
            {
              subtitle: 'Module 7: Retraining Your Brain Where to Sleep',
              image: 'm11-ch1-s04-m07-cosy-bed',
              body:
                '**Sleep associations develop through learning and repetition.** Spending long periods awake in bed can teach the brain to link the bed with wakefulness, worry, or frustration, rather than sleep. This is known as conditioned arousal.\n\n' +
                '**Trying harder to sleep can make sleep more difficult.** Pressure, clock-watching and worrying about the consequences of a poor night\'s sleep can increase alertness and reinforce the cycle of wakefulness.\n\n' +
                '**Stimulus control strategies can help rebuild the bed-sleep connection.** Use the bed mainly for sleep and intimacy, go to bed when sleepy, take a calming break from bed when unable to sleep, and avoid watching the clock.\n\n' +
                '**Night-time awakenings can be a normal part of sleep, but may be more frequent or distressing in dementia.** Calm, empathetic responses can help people feel safe and supported. Try to acknowledge their feelings, offer reassurance and familiar activities, and create a quiet, comfortable environment.',
            },
            {
              subtitle: 'Module 8: Resetting Your Body Clock',
              image: 'm11-ch1-s04-m08-body-clock',
              body:
                '**The body clock helps regulate when we feel awake and sleepy.** This internal 24-hour rhythm influences sleep timing, alertness and other bodily functions. It works alongside sleep drive to determine when we feel ready for sleep.\n\n' +
                '**Dementia can disrupt the body\'s natural sleep-wake rhythm.** Changes in the brain can weaken body clock signals, contributing to irregular sleep patterns, daytime sleepiness and experiences such as sundowning.\n\n' +
                '**Light is one of the strongest signals for the body clock.** Morning and daytime light help promote alertness and reinforce the difference between day and night, while reducing bright light in the evening can help the body prepare for sleep.\n\n' +
                '**Physical activity and regular routines support a healthy sleep-wake rhythm.** Around 30-minutes of enjoyable movement during the day, combined with consistent daily habits, can support sleep, mood and wellbeing.\n\n' +
                '**Timing and consistency matter.** Avoid bright light and intense exercise close to bedtime, as these can stimulate the body and make it harder to fall asleep.',
            },
            {
              subtitle: 'Module 9: Setting the Stage for Sleep',
              image: 'm11-ch1-s04-m09-calm-mind-body',
              body:
                '**Stress and sleep influence each other.** Stress can keep the mind and body on high alert, making it harder to fall or stay asleep. Poor sleep can then increase tiredness, irritability and difficulty coping, creating a cycle that can affect both members of the dyad.\n\n' +
                '**Self-care supports wellbeing.** Taking time to look after physical, emotional and mental health is not selfish or a luxury. Small, meaningful activities can help both care partners and people living with dementia relax, recharge and maintain a sense of connection and enjoyment.\n\n' +
                '**Relaxation strategies should be personalised.** Deep breathing, worry journaling, compassionate self-talk, and progressive muscle relaxation can help calm the mind and release tension.\n\n' +
                '**Healthy sleep habits create better conditions for rest.** Managing caffeine and alcohol, considering food and fluid intake, creating a comfortable sleep environment, and establishing a predictable bedtime routine can support better sleep.\n\n' +
                '**Knowing when to seek support matters.** Encourage dyads to reach out to health professionals, family, and community services, reinforcing that asking for help is a positive step towards maintaining wellbeing.',
            },
            {
              subtitle: 'Module 10: Understanding and Managing Fatigue',
              image: 'm11-ch1-s04-m10-battery',
              body:
                '**Fatigue is a state of mental, physical, or emotional exhaustion.** It can fluctuate across the day, week, or over longer periods, and may persist even after a good night\'s sleep.\n\n' +
                '**Fatigue is different from sleepiness.** Sleepiness means the body needs sleep, whereas fatigue is feeling drained and needing rest or recovery.\n\n' +
                '**Recognising personal signs of fatigue can help individuals pause and recharge** before their energy becomes too depleted.\n\n' +
                '**The 3 Ps help conserve energy.** Pacing activities into smaller steps, planning tasks around periods of higher energy, and prioritising what matters most can reduce overwhelm and make everyday responsibilities more manageable.\n\n' +
                '**Self-care includes adjusting expectations and accepting support.** Help dyads recognise that looking after themselves may mean adjusting expectations, prioritising what matters, and accepting help with tasks or caring responsibilities.',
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
          tag: 'text-3',
          subtitle: 'Tuning into Personal Signs',
          body:
            '**Caregiving, dementia progression, and sleep are not linear journeys.** There will naturally be periods when things feel manageable and rewarding, as well as periods that feel challenging, uncertain, or overwhelming.\n\n' +
            'You can support your dyads by normalising these fluctuations and helping them recognise that difficult periods do not mean they have failed or are not coping.',
        },
        { tag: 'image', image: 'm11-ch1-s05-coach-and-dyad-coffee' },
        {
          // Same sub-heading as the block above, as authored (see CONTENT_FLAGS).
          tag: 'text-3',
          subtitle: 'Tuning into Personal Signs',
          body:
            'In times of stress, people might find themselves slipping into unhelpful ways of coping and thinking. They might blame themselves, feel hopeless or out of control, and they might think that they’re a failure. It is important to validate these experiences, while helping dyads reconnect with the strategies, resources, and strengths they have developed throughout the program.\n\n' +
            'It is also important to acknowledge that caregiving circumstances, dementia progression, health, routines, and sleep patterns are likely to change over time. **The goal of this program is not to create a permanent “fix”.** Instead, we hope that these strategies are not only helpful for maintaining good sleep, but can be adapted to new and evolving circumstances.\n\n' +
            'Sleep and wellbeing naturally fluctuate due to factors such as stress, ageing, physical health, mental health, and changes in caregiving responsibilities. Coaches can help dyads view these changes as opportunities to adjust and problem-solve, rather than as signs that they have gone backwards. Being aware of this can help your dyads respond with flexibility and self-compassion.',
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
          title: 'Let’s test your knowledge of the Care2Sleep program:',
          interactionType: 'Multiple-choice question',
          questions: [
            {
              type: 'MCQ',
              question:
                'A dyad is experiencing a difficult period with sleep, and the care partner feels they have failed. What is the most helpful response from the coach?',
              selectMode: 'Select one',
              options: [
                'A. Reassure them that the strategies should have permanently resolved the sleep difficulties.',
                'B. Normalise that progress is not always linear, validate their feelings and explore what might help now.',
                'C. Encourage them to keep following the original strategies without making changes.',
                'D. Remind them that setbacks are a normal part of the program and should be expected.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Coaches can help dyads by normalising that progress is not always linear, validating their feelings and exploring what might help during this difficult period.',
              wrongMessage:
                'Not quite. It\'s important to reassure dyads that difficult periods do not mean they have failed. Coaches can validate their feelings and help them reconnect with useful strategies and supports.',
            },
            {
              type: 'MCQ',
              question: 'Why is it important to help dyads adapt their sleep strategies over time?',
              selectMode: 'Select one',
              options: [
                'A. Sleep strategies become less effective once the program ends.',
                'B. Dyads should aim to use a different strategy every week.',
                'C. Sleep difficulties are always caused by changes in caregiving routines.',
                'D. Dementia, health, caregiving circumstances, routines and sleep patterns can change over time.',
              ],
              correctAnswer: 'D',
              correctMessage:
                'That\'s right! Dementia, health, caregiving circumstances, routines and sleep patterns can change over time, so strategies may need to be adapted to meet changing needs.',
              wrongMessage:
                'Not quite. There is no one-size-fits-all or permanent solution. Helping dyads adapt their strategies as circumstances change supports ongoing sleep and wellbeing.',
            },
            {
              type: 'MCQ',
              question:
                'What is an important message for dyads as they finish the Care2Sleep program?',
              selectMode: 'Select one',
              options: [
                'A. The strategies they have learned should prevent future sleep difficulties.',
                'B. They should expect their sleep and wellbeing to improve steadily over time.',
                'C. They have developed strategies and strengths they can continue to draw on and adapt as circumstances change.',
                'D. They should continue using every strategy, even if their needs or circumstances change.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s right! The program equips dyads with strategies and strengths they can continue to draw on and adapt as their circumstances change.',
              wrongMessage:
                'Not quite. Sleep and caregiving circumstances can change over time, so it\'s important for dyads to remain flexible and adapt the strategies to their changing needs.',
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
          // The source's tag line reads "Know how block>" (no opening `<`);
          // the table is the Know how block's own (see CONTENT_FLAGS).
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'The final session with your dyads will be an opportunity to celebrate the successes of the program and plan for the future.',
        },
        {
          tag: 'text-3',
          subtitle: 'Program Review',
          body:
            'You might ask:\n\n' +
            '- Looking back, what stands out to you from the program?\n' +
            '- Which strategies have worked best for you?\n' +
            '- Were there any that didn’t quite fit?\n' +
            '- What have you learned about yourself (or the person you’re caring for)?\n' +
            '- What tends to get in the way of using these strategies?\n' +
            '- How have you managed those moments so far?\n' +
            '- What are the key strategies you want to keep using?\n' +
            '- What feels realistic to maintain in your routine?\n' +
            '- What’s one or two things you want to prioritise moving forward?\n' +
            '- What are you most proud of from this program?\n' +
            '- What gives you confidence going forward?',
        },
        {
          tag: 'case-scenario',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'It sounds like things have been more difficult with sleep lately. How are you feeling about that?',
                },
                {
                  who: 'carer',
                  text: 'Honestly, I feel like I\'ve gone backwards. I thought we had things under control.',
                },
              ],
              conversation:
                'Coach: It sounds like things have been more difficult with sleep lately. How are you feeling about that? Care partner: Honestly, I feel like I\'ve gone backwards. I thought we had things under control.',
              question: 'What is the most helpful response from the coach?',
              selectMode: 'Select one',
              options: [
                'A. Remind the care partner that they should be using the strategies consistently.',
                'B. Reassure them that difficult periods are normal and do not mean they have failed.',
                'C. Suggest starting the program again from the beginning.',
                'D. Explain that sleep should become easier over time.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Progress is not always linear. Validating feelings and normalising difficult periods can help dyads feel supported rather than discouraged.',
              wrongMessage:
                'Not quite. Sleep and caregiving journeys naturally have ups and downs. Difficult periods do not mean a dyad has failed or lost the progress they have made.',
              tags: ['E'],
            },
            {
              type: 'Case scenario',
              turns: [
                { who: 'coach', text: 'Have you noticed any changes in your sleep recently?' },
                {
                  who: 'carer',
                  text: 'Yes. We had a good routine for a while, but lately there have been more night awakenings.',
                },
              ],
              conversation:
                'Coach: Have you noticed any changes in your sleep recently? Care partner: Yes. We had a good routine for a while, but lately there have been more night awakenings.',
              question: 'What might explain these changes in sleep?',
              selectMode: 'Select multiple',
              options: [
                'A. Changes in dementia progression.',
                'B. Changes in physical or mental health.',
                'C. Changes in stress or caregiving responsibilities.',
                'D. The sleep strategies have permanently stopped working.',
              ],
              correctAnswer: 'A + B + C',
              correctMessage:
                'That\'s right! Sleep can be influenced by many factors, including dementia, health, stress and caregiving circumstances.',
              wrongMessage:
                'Not quite. Sleep patterns can change for many reasons. This does not necessarily mean the strategies have stopped working or that progress has been lost.',
              tags: ['S'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'coach',
                  text: 'Are there any strategies from the program that you still find helpful?',
                },
                {
                  who: 'ple',
                  text: 'Getting morning sunlight and keeping a consistent wake-up time have helped us. But our evening routine has become harder to maintain.',
                },
              ],
              conversation:
                'Coach: Are there any strategies from the program that you still find helpful? Person with lived experience: Getting morning sunlight and keeping a consistent wake-up time have helped us. But our evening routine has become harder to maintain.',
              question: 'What should the coach encourage the dyad to do?',
              selectMode: 'Select one',
              options: [
                'A. Stop using all strategies and try something completely new.',
                'B. Continue the strategies that are helpful and explore ways to adapt the evening routine.',
                'C. Focus only on the evening routine and disregard the other strategies.',
                'D. Return to their original routine, regardless of their current circumstances.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That\'s right! Dyads can continue using strategies that work while adjusting others to suit their changing needs.',
              wrongMessage:
                'Not quite. Strategies do not need to be used rigidly. Encourage dyads to keep what works and adapt what may no longer suit their circumstances.',
              tags: ['S', 'T'],
            },
          ],
        },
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
          title: 'Supporting Dyads Beyond the Program',
          subtitle: 'Helping dyads recognise their progress and navigate future challenges',
          body:
            'As a coach, it is important to help your dyads understand that the end of the Care2Sleep program does not mean the end of their sleep or caregiving journey. Sleep, dementia and caregiving circumstances can continue to change, and strategies that work well today may need to be adjusted in the future.\n\n' +
            'Your role is to help dyads recognise the knowledge, skills and strengths they have developed throughout the program, so they feel more confident managing future challenges. By normalising setbacks, encouraging flexibility and promoting self-compassion, you can help them see that difficult periods do not mean they have failed or lost their progress.\n\n' +
            'Ultimately, the goal is not to promise a permanent solution to sleep difficulties, but to equip dyads with practical strategies and the confidence to adapt as their needs and circumstances evolve.',
        },
      ],
    },
    {
      id: 's9-ch1-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          // Bullet points {optional} is blank in the source, so the slide is
          // the line alone.
          tag: 'sub-title',
          copy: 'As dyads move forward, ongoing reflection and awareness will be important. In the next chapter, we’ll explore how a self-monitoring system can help dyads track changes in sleep and wellbeing, recognise patterns, and identify when strategies may need adjusting.',
          icon: 'search',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 2 — slides 11-16 (the source has no slide 10)               */
/* ------------------------------------------------------------------ */

const M11_CHAPTER_2: ChapterContent = {
  number: 2,
  title: 'The Traffic Light of Wellbeing',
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
          heroArt: 'm11-ch2-cover',
          chapterTitle: 'The Traffic Light of Wellbeing',
          whatYouWillLearn:
            'In this chapter, we will introduce the Traffic Light of Wellbeing, a self-monitoring tool that helps dyads recognise when they are coping well, identify early warning signs, and know when additional support may be needed.',
          // As authored — no count in the sentence (see CONTENT_FLAGS).
          coreSkillsIntro: 'We\'ll look at parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'T - Tailoring',
            'E - Emotion Navigation',
            'A - Action and Goals',
            'Empathy',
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
              text: 'How to support dyads to recognise signs of coping well, early warning signs and significant difficulty.',
              icon: 'gauge',
            },
            {
              text: 'Identify what helps them stay in the green zone.',
              icon: 'circle-check',
            },
            {
              text: 'Recognise when to take action in the amber zone, before challenges become overwhelming.',
              icon: 'triangle-alert',
            },
            {
              text: 'Know when additional support may be needed in the red zone.',
              icon: 'life-buoy',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'I know what helps me get through the difficult days.',
              attribution: 'Person with lived experience',
            },
            {
              text: 'I had a bad night and now I’m worried everything will fall apart',
              attribution: 'Care partner',
            },
            {
              text: 'I feel like everything is becoming too much, and I\'m not sure how to manage anymore.',
              attribution: 'Person with lived experience',
            },
          ],
          // Bold on the whole field in the source — styling, dropped.
          transition: 'Let\'s explore the Traffic Light of Wellbeing.',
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
          title: 'The Importance of Self-Monitoring',
          subtitle:
            'It can be common for people to be unaware when things are slipping or beginning to decline. Self-monitoring can help dyads recognise early warning signs and take action before challenges become overwhelming.',
        },
        {
          tag: 'text-3',
          subtitle: 'The Traffic Light of Wellbeing',
          body: 'The traffic light framework is one tool that can help dyads recognise when they are coping well, beginning to struggle, or may need additional support. Let\'s explore what each zone looks like and how dyads can recognise their own signs of wellbeing and when they may need to take action.',
        },
        // Knowledge video (the Traffic Light of Wellbeing), embedded 2026-12-09
        // from an id the user supplied; its narration brief stays in module.md.
        { tag: 'video', variant: 'knowledge', youtubeId: 'ebuPCjmwROk' },
        {
          // Flip cards. The source's Topic / concept cell ("Revision") is not
          // rendered by the block.
          tag: 'interactive',
          pattern: 'revision',
          title: 'The Traffic Light of Wellbeing',
          revision: {
            terms: [
              {
                term: 'Green – Coping Well',
                art: 'm11-ch2-s13-flip-green',
                icon: 'sun',
                definition:
                  'Things feel generally manageable, with routines, strategies and supports helping maintain wellbeing.',
              },
              {
                term: 'Amber – Early Warning Signs',
                art: 'm11-ch2-s13-flip-amber',
                icon: 'eye',
                definition:
                  'Stress, fatigue or changes in daily functioning suggest things may be becoming more difficult and early action may help.',
              },
              {
                term: 'Red – Significant Difficulty',
                art: 'm11-ch2-s13-flip-red',
                icon: 'gauge',
                definition:
                  'Challenges feel overwhelming, usual coping strategies may no longer be enough, and additional support may be needed.',
              },
            ],
          },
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
            'The Traffic Light of Wellbeing helps dyads recognise their own signs, identify helpful strategies and supports, and develop a plan for responding when things begin to change. Explore more below.',
        },
        {
          tag: 'text-3',
          subtitle: 'Coaching for the Future',
          body:
            'Encourage your dyads to personalise the Traffic Light of Wellbeing by reflecting on what each zone looks and feels like for them.\n\n' +
            'You might ask:\n\n' +
            '- **Green – Coping well:** What does “being on track” look like for you?\n' +
            '- **Amber – Early warning signs:** What are the first signs that things are becoming harder (e.g. changes in sleep, mood or fatigue)?\n' +
            '- **Red – Significant difficulty:** What are the signs that things feel overwhelming or off track?\n\n' +
            'Follow up with:\n\n' +
            '- What would help you respond at each stage?\n' +
            '- Who or what can support you moving forward?\n' +
            '- What will you do if things start to slip?\n' +
            '- How will you check in with yourself over time?',
        },
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays: '“The strategies were working, but they have stopped helping”',
              youCanSay:
                'It is common for people to feel discouraged when strategies that were previously helpful become less effective. However, caregiving circumstances, dementia progression, health, routines, and stress levels can change over time, meaning strategies may need to be revisited or adapted.\n\n' +
                'Try:\n\n' +
                '- Validate the frustration and acknowledge that change is expected.\n' +
                '- Explore what has changed since the strategies were working well.\n' +
                '- Revisit which parts of the strategy were helpful and whether they can be adjusted.',
            },
            {
              clientSays: '“I feel like I’m back at the beginning”',
              youCanSay:
                'When challenges return, dyads may interpret this as failure or believe that all their progress has been lost. This can lead to frustration, hopelessness, or giving up on strategies altogether. The core message needs to be that difficult periods do not erase previous progress. The goal is to recognise what is happening and reconnect with helpful supports.\n\n' +
                'Try:\n\n' +
                '- Remind participants that setbacks are a normal part of caregiving and behaviour change.\n' +
                '- Highlight the skills and knowledge they have gained throughout the program.\n' +
                '- Encourage them to return to strategies that have helped before.\n' +
                '- Focus on what parts of the strategies that might need fine tuning rather than starting over completely.',
            },
            {
              clientSays:
                '“I know what strategies help, but I don’t have the energy to use them”',
              youCanSay:
                'During periods of high stress or exhaustion, even helpful strategies can feel impossible to implement.\n\n' +
                'Try:\n\n' +
                '- Identify one small action that feels achievable today.\n' +
                '- Prioritise strategies that require the least effort but provide the most benefit (e.g., consistent wake times, morning light exposure, setting realistic expectations).\n' +
                '- Explore what additional support may be needed.',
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
          title: 'Using the Traffic Light of Wellbeing',
          subtitle:
            'Helping dyads recognise changes, respond to early warning signs and know when to seek additional support.',
          body:
            'People do not always notice gradual shifts in their sleep, mood, energy or ability to cope, particularly when managing the ongoing demands of dementia and caregiving. As a coach, understanding and using the Traffic Light of Wellbeing can help you support dyads to become more aware of their own wellbeing and recognise when things may be starting to change.\n\n' +
            'The Traffic Light of Wellbeing helps dyads take a more active role in monitoring their wellbeing, responding to changes early and feeling better prepared to manage future challenges.',
        },
      ],
    },
    {
      id: 's16-ch2-transition',
      navLabel: 'Transition',
      fixedTemplate: false,
      blocks: [
        {
          // Bullet points {optional} is blank in the source.
          tag: 'sub-title',
          copy: 'Now that we have explored how to help dyads understand what each zone looks and feels like for them, let\'s learn how they can plan the strategies and supports they can draw on for each zone.',
          icon: 'clipboard-list',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter 3 — slides 17-23                                            */
/* ------------------------------------------------------------------ */

const M11_CHAPTER_3: ChapterContent = {
  number: 3,
  title: 'Planning Beyond the Program',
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
          heroArt: 'm11-ch3-cover',
          chapterTitle: 'Planning Beyond the Program',
          whatYouWillLearn:
            'In this chapter, you will learn how to help dyads develop a personalised plan for each wellbeing zone so they feel better prepared to recognise changes, respond to challenges, and access support when needed.',
          coreSkillsIntro: 'We\'ll look at all six parts of the SIPTEA framework:',
          coreSkills: [
            'S - Shared Understanding',
            'I - Implementation Intent',
            'P - Problem Identification',
            'T - Tailoring',
            'E - Emotion Navigation',
            'A - Action and Goals',
            'Reflective Listening — Paraphrasing/Rephrasing',
            'Non-judgemental Communication',
            'Validation',
            'Normalisation',
            'Empathy',
            'Person-Centred Communication',
          ],
        },
      ],
    },
    {
      id: 's18-ch3-opening',
      navLabel: 'Opening topic',
      fixedTemplate: true,
      blocks: [
        {
          tag: 'chapter-opening',
          keyTopicsIntro: 'Here\'s what you\'ll learn:',
          // "Green:" / "Amber:" / "Red:" are bold in the .docx (not in the .md);
          // the .docx wins on emphasis (see CONTENT_FLAGS — key topics are not
          // yet rendered through `InlineText`).
          keyTopics: [
            {
              text: '**Green:** Maintain helpful routines, strategies, supports and meaningful activities.',
              icon: 'circle-check',
            },
            {
              text: '**Amber:** Recognise early warning signs, revisit helpful strategies and reach out for support.',
              icon: 'triangle-alert',
            },
            {
              text: '**Red:** Focus on immediate needs, reduce expectations, prioritise safety and seek additional help.',
              icon: 'life-buoy',
            },
          ],
          quotesIntro:
            'A small glimpse of the kinds of things your clients might say about these topics:',
          quotes: [
            {
              text: 'The person I support is changing, and what worked before no longer fits',
              attribution: 'Care partner',
            },
            {
              text: 'I feel guilty asking for more support because things are not ‘bad enough’',
              attribution: 'Care partner',
            },
            {
              text: 'Things are going well now, do I still need these strategies?',
              attribution: 'Care partner',
            },
          ],
          transition: 'Let\'s look at how dyads can prepare for each zone.',
        },
      ],
    },
    {
      id: 's19-ch3-know-what',
      navLabel: 'Know what',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-what',
          label: 'Know What',
          title: 'Strategies and Supports for Every Zone',
          subtitle:
            'Helping dyads develop a plan for future challenges can increase confidence and support ongoing self-management.',
        },
        {
          tag: 'text-3',
          subtitle: 'Recognising the Signs and Knowing What Helps',
          body:
            'Hopefully, this module has reinforced that the goal is not for dyads to remain in the green zone all the time. Difficult periods are a normal part of the journey.\n\n' +
            'Rather, the aim is to support dyads to recognise changes early, respond with compassion and reconnect with the strategies and supports that can help them navigate challenges. Having a plan in place can help build confidence and make it easier to know what to do when things feel difficult.\n\n' +
            'Invite your dyads to consider their signs and strategies for each zone.',
        },
        { tag: 'image', image: 'm11-ch3-s19-traffic-light-zones' },
        {
          // The Visual style column is a brief for the artist, so it is not
          // carried; each row's image renders the placeholder.
          tag: 'accordion-image',
          items: [
            {
              subtitle: 'Green – Coping Well',
              image: 'm11-ch3-s19-green-light',
              body:
                'When they are in the green zone, they may want to plan to keep doing what they are doing – and make the most of the moment!\n\n' +
                'Prompts for dyads to think about:\n\n' +
                '- What helps me maintain my wellbeing?\n' +
                '- What strategies, routines, and supports do I want to continue?\n' +
                '- How can I protect the things that bring meaning and enjoyment?',
            },
            {
              subtitle: 'Amber – Early Warning Signs',
              image: 'm11-ch3-s19-amber-light',
              body:
                'When they’re in the amber zone, they may wish to go back to the strategies they know have worked previously. They could also reach out to friends and family, or more formal support.\n\n' +
                'Amber light prompts:\n\n' +
                '- Which strategies from this program have helped before?\n' +
                '- What small changes can I make?\n' +
                '- Who can I contact for support?\n' +
                '- What routines do I need to prioritise?',
            },
            {
              subtitle: 'Red – Significant Difficulty',
              image: 'm11-ch3-s19-red-light',
              body:
                'When in the **red zone**, aim to dial things back to the fundamentals. This might mean focusing on the basics: getting some rest, accepting help, reducing expectations, maintaining safety, and doing what is needed for today rather than trying to solve everything at once.\n\n' +
                'Prompts to ask:\n\n' +
                '- What do they need to do right now?\n' +
                '- Who do they need support from?\n' +
                '- What are 1-2 things you can realistically stick to today/tonight to get them through?',
            },
          ],
        },
        {
          tag: 'style-1',
          heading: 'Be Patient with the Journey',
          subheading:
            'Encourage dyads to be patient with themselves and recognise that change takes time. Things won\'t always stay the same, and difficult periods will pass.',
        },
      ],
    },
    {
      // Slide 20's <Slide start block> is missing from the source; its Slide
      // Number table survives, under its own KNOW HOW heading. A real slide,
      // built as its own as Module 5's slide 14 was — see `CONTENT_FLAGS`.
      id: 's20-ch3-know-how',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'know-how',
          label: 'Know How',
          title: 'Coaching in Action',
          subtitle:
            'In this video, the sleep coach talks about the Traffic Light of Wellbeing and supports the dyad to start planning for beyond the program.',
        },
        // Scenario video (embedded 2026-12-09); its dialogue script stays in
        // module.md.
        { tag: 'video', variant: 'scenario', youtubeId: 'rQr7dvhFkwM' },
      ],
    },
    {
      id: 's21-ch3-you-might-also-hear',
      navLabel: 'You might also hear',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'interactive',
          pattern: 'you-might-also-hear',
          title: 'You might hear your dyads say…',
          hearPairs: [
            {
              clientSays:
                '“The person I support is changing, and what worked before no longer fits”',
              youCanSay:
                'As dementia progresses, routines, abilities, communication, and support needs may change. Strategies that were previously effective may need to be modified.\n\n' +
                'Try:\n\n' +
                '- Acknowledge the loss and adjustment that comes with change.\n' +
                '- Explore how strategies can be adapted to the person\'s current needs and abilities.\n' +
                '- Focus on maintaining comfort, connection, and quality of life.\n' +
                '- Consider involving appropriate supports when needs change.',
            },
            {
              clientSays: '“I had a bad night and now I’m worried everything will fall apart”',
              youCanSay:
                'Poor sleep can quickly increase worry, especially when someone has experienced ongoing sleep difficulties.\n\n' +
                'Try:\n\n' +
                '- Normalise that occasional poor nights are expected.\n' +
                '- Focus on patterns over time rather than one difficult night.\n' +
                '- Remember that bad nights will support the building of sleep drive the next night.\n' +
                '- Encourage maintaining usual routines rather than trying to compensate (e.g., excessive napping or sleeping in).\n' +
                '- Revisit strategies that support sleep drive and relaxation.',
            },
            {
              clientSays: '“Things are going well now, do I still need these strategies?”',
              youCanSay:
                'When things improve, it is natural to shift focus away from sleep strategies, self-care, or additional supports. In many ways, this is a positive sign that the strategies are working and that the person or dyad has found approaches that fit well within their lives.\n\n' +
                'Try:\n\n' +
                '- Encourage participants to recognise what is working well and celebrate their progress.\n' +
                '- Help them identify the strategies, routines, and supports that have contributed to their wellbeing.\n' +
                '- Remind them that they can return to these tools if circumstances change in the future.\n' +
                '- Encourage confidence in their ability to adapt, rather than feeling they need to constantly monitor for problems.',
            },
          ],
        },
      ],
    },
    {
      id: 's22-ch3-case-scenarios',
      navLabel: 'Know how',
      fixedTemplate: false,
      blocks: [
        {
          tag: 'style-1',
          heading: 'Let’s test your coaching skills',
          subheading: 'In the following scenarios choose the right response and skills in practice.',
        },
        {
          // `<Case scenario block_2>`. Its table has no Select column ("the
          // coach picks ONE"), so `selectMode` is set as Module 9's block_2 was.
          tag: 'case-scenario',
          variant: 'block-2',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'carer',
                  text: 'I\'ve been feeling more exhausted lately. I\'m also finding that I\'m getting frustrated over little things, but I suppose that\'s just part of caregiving.',
                },
              ],
              conversation:
                'Care partner: "I\'ve been feeling more exhausted lately. I\'m also finding that I\'m getting frustrated over little things, but I suppose that\'s just part of caregiving."',
              question: 'Which response would be most helpful from the coach?',
              selectMode: 'Select one',
              options: [
                'A. "That\'s understandable. Everyone gets tired sometimes, so try not to worry too much."',
                'B. "It sounds like you might be noticing some early warning signs. What changes have you noticed recently, and what might help you look after yourself?"',
                'C. "You might need to make some significant changes to your caregiving routine."',
                'D. "Perhaps you should wait and see whether things improve before making any changes."',
              ],
              correctAnswer: 'B',
              correctMessage:
                'That’s right! The coach helps the care partner recognise potential amber warning signs and encourages reflection on early action, rather than dismissing the changes or jumping straight to solutions.',
              wrongMessage:
                'Not quite. Increased tiredness and frustration can be early warning signs. The coach should help the care partner recognise these changes and consider small steps to prevent things becoming more difficult.',
              tags: ['S', 'T'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'carer',
                  text: 'I honestly don\'t think I can keep doing this. I\'m exhausted, I\'m not sleeping properly, and I feel like everything is becoming too much.',
                },
              ],
              conversation:
                'Care Partner: "I honestly don\'t think I can keep doing this. I\'m exhausted, I\'m not sleeping properly, and I feel like everything is becoming too much."',
              question: 'What should the coach prioritise in their response?',
              selectMode: 'Select one',
              options: [
                'A. Encourage the care partner to revisit all the sleep strategies from the program.',
                'B. Remind them that difficult periods are normal and that they should remain positive.',
                'C. Acknowledge how overwhelmed they feel, explore their immediate needs and identify additional support.',
                'D. Encourage them to keep their usual routine to maintain consistency.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'Good job! When someone is experiencing significant difficulty, the priority is to validate their experience, understand immediate needs, consider safety, and connect them with appropriate support.',
              wrongMessage:
                'Not quite. When someone feels overwhelmed, the coach should acknowledge their feelings, explore immediate needs and identify additional support.',
              tags: ['S', 'E'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'ple',
                  text: 'I thought the goal was to stay in the green zone. I feel like I\'ve failed because we\'re back in amber.',
                },
              ],
              conversation:
                'Person with Lived Experience: "I thought the goal was to stay in the green zone. I feel like I\'ve failed because we\'re back in amber."',
              question: 'What is the most helpful response?',
              selectMode: 'Select one',
              options: [
                'A. "Let\'s work out what you need to change so you can get back into green as quickly as possible."',
                'B. "The green zone is where you should aim to stay, but setbacks are expected."',
                'C. "Moving between zones is a normal part of life. The important thing is recognising changes and knowing what might help you respond."',
                'D. "Perhaps you need to revisit the program because some of the strategies may not have worked."',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That’s right! The traffic light framework is not about staying in green all the time. It helps dyads recognise changes and respond with flexibility and self-compassion.',
              wrongMessage:
                'Not quite. The goal isn\'t to stay in the green zone all the time. It\'s about recognising changes, responding early and approaching challenges with flexibility and self-compassion.',
              tags: ['S'],
            },
          ],
        },
        {
          tag: 'case-scenario',
          label: 'Case scenario',
          cases: [
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'carer',
                  text: 'I think I\'m starting to feel overwhelmed, but I\'m not really sure when it begins.',
                },
                {
                  who: 'coach',
                  text: 'What are some of the first things you notice when you\'re starting to struggle? Does your sleep change, do you feel more tired, or do you notice changes in your mood?',
                },
              ],
              conversation:
                'Care Partner: "I think I\'m starting to feel overwhelmed, but I\'m not really sure when it begins." Coach: "What are some of the first things you notice when you\'re starting to struggle? Does your sleep change, do you feel more tired, or do you notice changes in your mood?"',
              question: 'Which coaching skill is the coach primarily demonstrating?',
              selectMode: 'Select one',
              options: [
                'A. Providing information and education.',
                'B. Open-ended questioning and supporting self-reflection.',
                'C. Giving advice and directing behaviour.',
                'D. Goal-setting and action planning.',
              ],
              correctAnswer: 'B',
              correctMessage:
                'Good job! The coach uses questions to help the care partner reflect on their own experiences and identify personal early warning signs.',
              wrongMessage:
                'Not quite. In this case, the coach has used questions to help the care partner reflect on their own experiences and identify personal early warning signs.',
              tags: ['S', 'I', 'E'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'carer',
                  text: 'If things get really difficult, I think I could call my sister for help.',
                },
                {
                  who: 'coach',
                  text: 'That\'s a good starting point. Would you feel comfortable writing that down as part of your plan, so you know who to contact if things become overwhelming?',
                },
              ],
              conversation:
                'Care Partner: "If things get really difficult, I think I could call my sister for help." Coach: "That\'s a good starting point. Would you feel comfortable writing that down as part of your plan, so you know who to contact if things become overwhelming?”',
              question: 'Which coaching skill is most clearly demonstrated?',
              selectMode: 'Select one',
              options: [
                'A. Reflective listening.',
                'B. Emotion validation.',
                'C. Implementation intention and action planning.',
                'D. Psychoeducation.',
              ],
              correctAnswer: 'C',
              correctMessage:
                'That\'s right! The coach helps turn an idea into a specific, practical action that the care partner can refer to and use when needed.',
              wrongMessage:
                'Not quite. The coach is helping the care partner turn a possible source of support into a specific action they can refer to when needed.',
              tags: ['S', 'I', 'A'],
            },
            {
              type: 'Case scenario',
              turns: [
                {
                  who: 'ple',
                  text: 'I get frustrated because I can\'t do everything I used to. I feel like I\'m letting everyone down.',
                },
                {
                  who: 'coach',
                  text: 'It sounds like these changes have been difficult for you. Having to adjust doesn\'t mean you\'ve failed. What are some things you still enjoy and feel comfortable doing?',
                },
              ],
              conversation:
                'Person with Lived Experience: "I get frustrated because I can\'t do everything I used to. I feel like I\'m letting everyone down." Coach: "It sounds like these changes have been difficult for you. Having to adjust doesn\'t mean you\'ve failed. What are some things you still enjoy and feel comfortable doing?"',
              question: 'Which combination of coaching skills is most evident?',
              selectMode: 'Select one',
              options: [
                'A. Validation, emotion navigation and person-centred communication.',
                'B. Giving advice, education and instruction.',
                'C. Problem-solving, directing and correcting.',
                'D. Monitoring, assessment and evaluation.',
              ],
              correctAnswer: 'A',
              correctMessage:
                'Good job! The coach acknowledges the person\'s feelings, gently challenges self-blame, and redirects attention towards their strengths and meaningful activities.',
              wrongMessage:
                'Not quite. The coach acknowledges the person\'s feelings, gently challenges self-blame and encourages them to recognise their strengths and meaningful activities.',
              tags: ['S', 'E'],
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
          title: 'Every Journey Has Its Ups and Downs',
          subtitle:
            'Helping dyads build confidence to navigate challenging periods while recognising that setbacks don\'t undo progress.',
          body:
            'It is important for dyads to understand that wellbeing is not always a steady or predictable journey. There will be times when things feel easier and times when things feel more challenging. **Experiencing difficult periods does not mean they have lost the progress they have made or that they are doing something wrong.**\n\n' +
            'By recognising that change is a normal part of the journey, dyads can learn to be more patient and compassionate with themselves and each other. This helps them build confidence in knowing that they can draw on the strategies, supports and strengths they have developed throughout the program to navigate whatever comes next.',
        },
      ],
    },
  ],
}

export const MODULE_11: ModuleContent = {
  moduleId: 'keeping-sleep-on-track',
  setup: M11_SETUP,
  introSlide: M11_INTRO_SLIDE,
  chapters: [M11_CHAPTER_1, M11_CHAPTER_2, M11_CHAPTER_3],
  outroSlide: M11_OUTRO_SLIDE,
}

/**
 * Discrepancies in `Module 11.md`, raised rather than corrected (the source is
 * read-only). Everything above is transcribed as authored.
 */
export const CONTENT_FLAGS: string[] = [
  'The Slide Numbers skip 10: slide 9 (Chapter 1\'s transition) is followed by slide 11 (Chapter 2\'s intro). No content appears to be missing. `06. verify-slides.py` fails on the numbering.',
  'Slide 20 has its "Slide Number 20" table (under its own KNOW HOW heading) but no <Slide start block> above it, so `06. verify-slides.py` reads its Know how block and video as part of slide 19 — 22 source slides. Built as its own slide, as Module 5\'s slide 14 was: `s20-ch3-know-how` — 23 slides.',
  'Slide 7\'s Know how tag is written "Know how block>", with no opening "<". Built as the Know how block its table is.',
  'Slide 5 has two Text block _Style 2 blocks with the same sub-heading, "Tuning into Personal Signs", one above and one below the image.',
  'Slide 11 (Chapter 2 intro) says "We\'ll look at parts of the SIPTEA framework:" with no count, then lists four (S, T, E, A).',
  'The outro\'s Coming up next is "Module 12", and its copy names it "Sleep Assessment" and "the final module". The app\'s curriculum has no Module 12, so by direct instruction (2026-12-09: "module 11 will not have any next module") the row is left out and Module 11 shows no Coming up next card.',
  'Slide 18\'s key topics bold their lead-ins ("Green:", "Amber:", "Red:") in the .docx but not in the .md; the .docx wins and the markers are kept. Key topics are rendered as plain text, not through `InlineText`, so the asterisks show until `topic.text` is routed through it (BlockRenderer.tsx).',
  'Slide 22, Case scenario block_2 case 2: the options are actions ("Encourage the care partner to…"), not lines the coach would say, but block_2 renders its options as the coach\'s chat bubbles.',
  'Slide 22 spells the speakers "Care Partner" and "Person with Lived Experience" (capitalised); slides 7 and the rest of the module write "Care partner" / "Person with lived experience". The conversation strings keep the source\'s spelling.',
  'Slide 22, Case scenario block_1 case 2: the coach\'s line opens with a straight quote and closes with a curly one ("…overwhelming?”). Not visible: quote marks are not carried into the chat turns.',
  'Slide 19\'s accordion: the Green and Amber prompts are first person ("What helps me…", "What small changes can I make?"), the Red prompts third person ("What do they need to do right now?"), and the last mixes both ("…things you can realistically stick to today/tonight to get them through?").',
  'The Click to reveal blocks (slides 14 and 21) name the speaker in their Topic / concept column ("Dyad might say…"), and slide 13\'s Flip cards row has a Topic / concept cell ("Revision"). The blocks do not render that column.',
  'The source gives neither video block a YouTube id. Slide 20 (scenario) was embedded from an id the user supplied (2026-12-09); slide 13 (knowledge) was embedded the same way (2026-12-09). The Image blocks\' Reference links (slides 4, 5, 19) are blank too; images render as placeholders.',
]
