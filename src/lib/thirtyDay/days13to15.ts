import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_13_15: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 13 — Comparisons & Describing Differences
  // =========================================================================
  {
    dayNumber: 13,
    dayId: 'day_13',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Comparisons & Describing Differences',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 13 · Comparatives, Superlatives & Basic Differences',
        subtitle: 'Comparing people, places, prices, and habits using -er, more, -est, the most, and as...as',
        introduction:
          'Whether you are picking a cheaper train ticket, choosing a quieter café, or praising the friendliest bakery in town, you need clear comparisons. Today you will master short "-er/-est" endings, long "more/most" forms, and classic irregulars like "better" and "best".',
        learningObjectives: [
          'Form comparatives ("faster than", "more comfortable than") and superlatives ("the fastest", "the most useful") accurately.',
          'Remember irregular pairs cleanly: good -> better -> the best; bad -> worse -> the worst; far -> farther -> the farthest.',
          'Compare equals and opposites using "as + adjective + as" and "not as... as".',
          'Avoid double comparatives like "more cheaper" or "most tallest".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Comparatives compare TWO things ("This mug is bigger than that one"). Superlatives pick ONE standout out of THREE or more ("That is the biggest mug on the shelf").',
          whenUsed:
            'Shopping, reading reviews, picking travel routes, and comparing cities or daily routines.',
          howItWorks:
            '1-syllable words add "-er / the -est" ("cheap -> cheaper -> the cheapest", double consonant in CVC like "big -> bigger", y -> i in 2-syllable "-y" words like "busy -> busier"). Longer 2+ syllable words use "more / the most" ("more practical", "the most popular"). Never combine both ("more bigger" is wrong!).',
          correctVsIncorrect: [
            { incorrect: 'This jacket is more warmer and most cheap than that coat.', correct: 'This jacket is warmer and cheaper than that coat.', why: 'One-syllable adjectives take "-er", never "more" or "most" when comparing two items.' },
            { incorrect: 'Monday was the baddest day for traffic, even bad than Friday.', correct: 'Monday was the worst day for traffic, even worse than Friday.', why: '"Bad" changes irregularly to "worse" and "the worst".' },
          ],
          whyMistakesHappen:
            'Speakers often forget irregular forms ("gooder/badder") or mix "more" + "-er" together for extra emphasis. Use "much" before a comparative ("much cheaper") instead of "more"!',
          comparisons: [
            {
              relatedConcept: 'More/Less vs. As...As',
              differenceSummary: 'Use "more/-er + than" for difference; use "not as + base adjective + as" to compare gently.',
              contrastExampleA: 'The blue bag is heavier than the gray bag.',
              contrastExampleB: 'The gray bag is not as heavy as the blue bag.',
            },
          ],
          everydayUsageNotes: [
            'Superlatives almost always take "the" before them: "the best café in town", "the fastest route".',
          ],
        },
        grammarFocusSummary:
          'Directly supports Comparatives & Superlatives in Adjectives (M06 T09) and Adverbs (M07 T10).',
        grammarRules: [
          {
            ruleTitle: 'Short vs. Long Comparison Builder',
            pattern: 'Short: adj-er + than / the adj-est | Long: more adj + than / the most adj',
            explanation: 'Change "-y" to "-ier/-iest" ("easy -> easier -> the easiest"), and double single consonants after short vowels ("hot -> hotter").',
            examples: ['quieter than downtown', 'the friendliest neighbor', 'more relaxing than TV'],
          },
          {
            ruleTitle: 'Irregular Trio & Equal Comparisons',
            pattern: 'good/better/best | bad/worse/worst | far/farther/farthest | (not) as + BASE adj + as',
            explanation: 'Between "as...as", always keep the plain base adjective ("as tall as", NOT "as taller as").',
            examples: ['Is tea as popular as coffee here?', 'Her second draft is much better than her first.'],
          },
        ],
        vocabularyList: [
          { id: 'd13_b_v1', word: 'affordable', partOfSpeech: 'adjective', pronunciationGuide: '/əˈfɔːrdəbəl/', meaning: 'not expensive; reasonably priced for most budgets', example: 'The corner market has more affordable fruit than the mall.', collocation: 'affordable price' },
          { id: 'd13_b_v2', word: 'convenient', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈviːniənt/', meaning: 'easy to use, reach, or fit into your day', example: 'Taking the tram is more convenient than parking downtown.', collocation: 'convenient location' },
          { id: 'd13_b_v3', word: 'spacious', partOfSpeech: 'adjective', pronunciationGuide: '/ˈspeɪʃəs/', meaning: 'having plenty of open room inside', example: 'The new apartment is brighter and more spacious.', collocation: 'spacious living room' },
          { id: 'd13_b_v4', word: 'crowded', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkraʊdɪd/', meaning: 'full of too many people', example: 'Sunday mornings are less crowded than Saturday afternoons.', collocation: 'crowded train' },
          { id: 'd13_b_v5', word: 'similar', partOfSpeech: 'adjective', pronunciationGuide: '/ˈsɪmɪlər/', meaning: 'almost the same, with only small differences', example: 'Both jackets look similar, though the green one is warmer.', collocation: 'similar to' },
          { id: 'd13_b_v6', word: 'preferable', partOfSpeech: 'adjective', meaning: 'better or more desirable than another choice', example: 'A morning appointment is preferable to an evening one.', collocation: 'preferable option' },
        ],
        usefulPhrases: [
          { id: 'd13_b_p1', phrase: 'Which one is better value?', meaning: 'Asking which choice gives more quality for the price', whenToUse: 'Comparing products, tickets, or meal sizes', example: 'Both passes look good—which one is better value for five days?' },
          { id: 'd13_b_p2', phrase: 'It’s not as expensive as I thought.', meaning: 'Expressing pleasant surprise about a lower cost', whenToUse: 'Shopping, cafés, or travel bookings', example: 'Look at that menu—it’s not as expensive as I thought!' },
          { id: 'd13_b_p3', phrase: 'By far the best...', meaning: 'Highlighting a clear #1 favorite among many', whenToUse: 'Recommending food, movies, apps, or neighborhoods', example: 'That bakery makes by far the best sourdough in town.' },
        ],
        dialogue: {
          title: 'Comparing Two Apartments',
          setting: 'Two roommates discuss two apartments they visited today.',
          lines: [
            { speaker: 'Maya', text: 'So, which apartment did you like better—Pine Street or Oak Avenue?' },
            { speaker: 'Tarek', text: 'Oak Avenue was brighter and much more spacious, though Pine Street is closer to the subway.' },
            { speaker: 'Maya', text: 'True. Pine Street is cheaper too, isn’t it?' },
            { speaker: 'Tarek', text: 'Only fifty dollars less, and the Oak kitchen is in much better condition—actually, it’s the cleanest kitchen we’ve seen!' },
            { speaker: 'Maya', text: 'Good point. Also, Oak Avenue isn’t as noisy as Pine Street at night.' },
          ],
        },
        speakingActivity: {
          title: 'Compare Two Everyday Choices',
          instruction: 'Compare two habits or places aloud (e.g., bus vs. bicycle, summer vs. winter) using one "-er/more" comparative, one "as...as", and one "the -est / most" superlative.',
          targetPhrase: 'Cycling is cheaper than driving and not as stressful as sitting in traffic, though winter mornings make the subway the fastest option.',
          followUpPrompt: 'Compare your favorite café or restaurant with another nearby spot in 3 clear sentences.',
          sampleResponse: 'Green Leaf Café is quieter than Main Street Coffee, and its pastries are much fresher. Even though it isn’t as big, it has the friendliest staff in the neighborhood.',
          pronunciationTip: 'Keep "than" light and quick (/ðən/) and stress the describing adjective.',
        },
        listeningActivity: {
          title: 'Picking a Backpack for Travel',
          speakerContext: 'Listen to a salesperson helping a traveler compare two daypacks.',
          scriptLines: [
            { speaker: 'Clerk', text: 'Both packs hold twenty liters, so they’re similar in size. However, the navy pack is lighter and more water-resistant than the canvas one.' },
            { speaker: 'Traveler', text: 'Is the navy pack also the most durable model you sell?' },
            { speaker: 'Clerk', text: 'Almost! The charcoal model next to it is actually our strongest bag overall, though it isn’t as comfortable for short city walks.' },
          ],
          questions: [
            { id: 'd13_b_l1', focus: 'main_idea', question: 'How do the navy and canvas backpacks compare?', options: ['The navy pack is heavier', 'The navy pack is lighter and more water-resistant', 'The canvas pack is larger', 'They are different sizes'], correctIndex: 1, explanation: 'The clerk notes "the navy pack is lighter and more water-resistant."' },
            { id: 'd13_b_l2', focus: 'detail', question: 'Which backpack is the strongest model in the store?', options: ['The canvas pack', 'The navy pack', 'The charcoal model', 'None of them'], correctIndex: 2, explanation: 'The clerk explains "The charcoal model... is actually our strongest bag overall."' },
            { id: 'd13_b_l3', focus: 'vocabulary', question: 'What drawback does the charcoal pack have?', options: ['It leaks in light rain', 'It isn’t as comfortable for short city walks', 'It is the most expensive', 'It has no zipper'], correctIndex: 1, explanation: 'The clerk warns "it isn’t as comfortable for short city walks."' },
          ],
        },
        readingPassage: {
          title: 'Three Ways to Cross the Bay',
          textType: 'City Travel Guide',
          paragraphs: [
            'Visitors traveling from North Pier to Harbor Island have three simple choices: the passenger ferry, the bridge bus, or a rented bike. The bridge bus is the cheapest option at two dollars and runs early in the morning, though rush hour often makes it slower than expected.',
            'By contrast, the passenger ferry costs five dollars and offers the smoothest ride with wide sea views. Renting a bike isn’t as quick as the ferry, yet many travelers find it the most memorable way to spend a sunny afternoon.',
          ],
        },
        readingQuestions: [
          { id: 'd13_b_r1', focus: 'detail', question: 'Which option across the bay costs the least?', options: ['The passenger ferry', 'The bridge bus', 'A rented bike', 'A private taxi'], correctIndex: 1, explanation: 'Paragraph 1 states "The bridge bus is the cheapest option at two dollars."' },
          { id: 'd13_b_r2', focus: 'detail', question: 'What slows down the bridge bus sometimes?', options: ['High waves', 'Rush hour traffic', 'Broken bikes', 'Closing hours'], correctIndex: 1, explanation: '"Rush hour often makes it slower than expected."' },
          { id: 'd13_b_r3', focus: 'main_idea', question: 'Why do many visitors still enjoy renting a bike?', options: ['It is the fastest option', 'It feels the most memorable on a sunny afternoon', 'It is free on Mondays', 'It goes indoors'], correctIndex: 1, explanation: 'Paragraph 2 calls it "the most memorable way to spend a sunny afternoon."' },
        ],
        writingActivity: {
          title: 'Comparing Two Daily Options',
          activityType: 'paragraph',
          instruction: 'Write 5 sentences comparing two real choices (two phones, two cities, two breakfasts, or bus vs. train) using: "-er than", "more ... than", "not as ... as", an irregular ("better/worse"), and one "the -est / most" superlative.',
          starterTemplate: 'Between ... and ..., both have clear advantages.\nFor daily use, ... is faster and more practical than ...\nHowever, ... is not as expensive as ...\nOverall, ... is the best choice for me because ...',
          targetWordCount: '55–85 words',
          checklist: [
            'Did you avoid mixing "more" + "-er" together?',
            'Did every superlative include "the" ("the best", "the fastest")?',
            'Did "as ... as" hold a plain base adjective?',
          ],
          sampleResponse: 'Between tea and coffee, I enjoy both at different times of day. Green tea is gentler than strong coffee, and herbal blends are much more relaxing at night. However, tea isn’t as energizing as espresso on early Monday mornings. For busy weekdays, a fresh cup of filter coffee is better for focus, though iced mint tea is by far the most refreshing drink in July!',
        },
        guidedPractice: [
          { id: 'd13_b_gp1', instruction: 'Correct double comparatives and irregulars', prompt: 'My new headphones are more clearer and gooder than my old ones.', modelAnswer: 'My new headphones are clearer and better than my old ones.' },
          { id: 'd13_b_gp2', instruction: 'Rewrite with "not as...as"', prompt: 'The express train is faster than the local bus.', modelAnswer: 'The local bus is not as fast as the express train.' },
        ],
        interactiveExercises: [
          { id: 'd13_b_ex1', type: 'sentence_correction', prompt: 'Fix the comparison: "This street is more quieter and the most safeliest in the district."', correctAnswer: 'This street is quieter and the safest in the district.', acceptableAnswers: ['This street is quieter and the safest in the district'], hint: 'Drop "more" before "-er" and "most" before "-est".', explanation: 'Short adjectives use "-er" or "the -est", never both with "more/most".' },
          { id: 'd13_b_ex2', type: 'multiple_choice', prompt: 'Choose the accurate form: "Her cold feels ___ today than yesterday, though Friday was still the ___ day."', options: ['worse / worst', 'badder / baddest', 'more bad / most bad', 'worst / worse'], correctAnswer: 'worse / worst', acceptableAnswers: ['worse / worst'], hint: 'Irregular comparison of "bad".', explanation: 'bad -> worse (comparative) -> the worst (superlative).' },
          { id: 'd13_b_ex3', type: 'fill_in_blank', prompt: 'Complete the equal comparison cleanly: "Is your new laptop as light ___ your old tablet?"', correctAnswer: 'as', acceptableAnswers: ['as'], hint: 'Equal comparison pair: as + adjective + ___.', explanation: 'Use "as ... as", never "than" after "as + adj".' },
          { id: 'd13_b_ex4', type: 'reorder_words', prompt: 'Put the clear recommendation in order:', correctAnswer: 'The corner bakery has the freshest bread in town.', acceptableAnswers: ['The corner bakery has the freshest bread in town'], hint: 'Start with "The corner bakery has..."', explanation: 'Superlative "-est" + "the" highlights the top choice.' },
          {
            id: 'd13_b_ex5',
            type: 'matching',
            prompt: 'Match each adjective to its exact comparative form:',
            matchingPairs: [
              { left: 'good', right: 'better than' },
              { left: 'busy', right: 'busier than' },
              { left: 'convenient', right: 'more convenient than' },
              { left: 'hot', right: 'hotter than' },
            ],
            hint: 'Check irregular, -y -> -ier, long adjective, and double consonant.',
            explanation: 'Recognizing adjective syllable patterns avoids guessing.',
          },
        ],
        dailyQuiz: [
          { id: 'd13_beg_q1', question: 'Which comparative sentence is 100% accurate?', options: ['Train tickets are more cheaper online.', 'Train tickets are cheaper online than at the counter.', 'Train tickets are cheapper online.', 'Train tickets are cheapest than at the counter.'], correctIndex: 1, explanation: 'One-syllable "cheap" takes "-er + than".' },
          { id: 'd13_beg_q2', question: 'Complete: "Today’s soup tastes much ___ than yesterday’s!"', options: ['gooder', 'best', 'better', 'more good'], correctIndex: 2, explanation: 'Irregular comparative of "good" is "better".' },
          { id: 'd13_beg_q3', question: 'Pick the accurate negative comparison:', options: ['Winter here is not as colder as Canada.', 'Winter here is not as cold as Canada.', 'Winter here is not so colder than Canada.', 'Winter here isn’t cold as Canada.'], correctIndex: 1, explanation: 'Use plain base adjective inside "not as + adj + as".' },
          { id: 'd13_beg_q4', question: 'Which superlative is formed correctly?', options: ['the most happiest person', 'the convenientest bus stop', 'the most helpful guide', 'most quietest corner'], correctIndex: 2, explanation: 'Long adjectives use "the most + adjective".' },
          { id: 'd13_beg_q5', question: 'Complete: "Out of all three neighborhoods, Maple Park is ___."', options: ['quieter', 'more quiet', 'the quietest', 'as quiet'], correctIndex: 2, explanation: 'Three or more items require superlative "the quietest".' },
        ],
        commonMistakes: [
          { incorrect: 'He drives more fast than me.', correct: 'He drives faster than me.', why: 'Short adverb/adjective "fast" takes "-er" ("faster"), never "more fast".' },
          { incorrect: 'This route is the bestest shortcut.', correct: 'This route is the best shortcut.', why: '"Best" is already superlative—never add "-est".' },
        ],
        revisionSummary: 'Day 13 built clear comparison skills: "-er/the -est" for short forms, "more/the most" for longer ones, irregulars ("better/worse"), and "not as...as".',
        dailyChallenge: {
          title: 'Three-Item Room Comparison',
          task: 'Pick three things on your table or bookshelf and compare them aloud using one comparative ("-er/more"), one "not as...as", and one superlative ("the -est").',
          successTip: 'Watch out for irregulars ("better / worse") when rating quality!',
        },
        completionCriteria: ['Apply -er/more & irregular forms', 'Complete audio & reading quizzes', 'Pass 5 interactive exercises', 'Score 70%+ on Day 13 Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 13 · Gradable Modifiers, Adverb Comparisons & Double Comparatives',
        subtitle: 'Refining degree ("far better / slightly less / nowhere near as"), adverb comparisons ("more efficiently"), and "the more..., the better"',
        introduction:
          'Plain "A is better than B" rarely captures how BIG a difference is. Intermediate English uses precise degree modifiers ("way faster", "slightly pricier", "nearly as durable as") alongside parallel trends ("The earlier we leave, the less traffic we’ll hit") and adverb comparisons ("speaks more clearly").',
        learningObjectives: [
          'Scale differences naturally with strong modifiers ("far / much / considerably") vs. small modifiers ("a bit / slightly").',
          'Use "nowhere near as ... as" and "almost / just as ... as" cleanly.',
          'Compare actions using adverbs ("more carefully", "less often", "harder", "better") rather than misusing adjectives.',
          'Build cause-and-effect double comparatives ("The more..., the more/less...").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Degree modifiers tell listeners whether a gap is huge ("far easier") or tiny ("marginally cheaper"), while adverb comparatives judge HOW actions happen ("She explained it more clearly").',
          whenUsed:
            'Evaluating product options, explaining habits changing over time, and giving nuanced reviews.',
          howItWorks:
            '1) Big gap: "far / much / way + comparative" OR "nowhere near as...as" ("The backup bus was nowhere near as fast as the train"). Never use "very" before a comparative ("very better" is wrong!). 2) "-ly" adverbs always take "more/less" ("more smoothly"), whereas flat adverbs ("fast, hard, early, late") take "-er" ("worked harder", "arrived earlier"). 3) Parallel structure: "The + comparative..., the + comparative...".',
          correctVsIncorrect: [
            { incorrect: 'This screen is very sharper, and he types more quick than before.', correct: 'This screen is much sharper, and he types more quickly than before.', why: 'Never put "very" before a comparative ("much/far sharper"), and actions need adverbs ("more quickly").' },
            { incorrect: 'More we practice, more confident we get.', correct: 'The more we practice, the more confident we get.', why: 'Double comparatives always require "The" at the start of both halves.' },
          ],
          whyMistakesHappen:
            'Learners often borrow "very" from base adjectives ("very good" -> *"very better") or drop "the" in double comparatives ("More you read, better you speak").',
          comparisons: [
            {
              relatedConcept: 'Modifier Strength Ladder',
              differenceSummary: 'Small gap: "a bit / slightly"; Moderate/Large gap: "much / far / considerably"; Near-zero gap: "almost / nearly as...as".',
              contrastExampleA: 'The Tuesday flight is slightly cheaper, though it leaves much earlier.',
              contrastExampleB: 'Home-brewed coffee tastes every bit as rich as café espresso.',
            },
          ],
          everydayUsageNotes: [
            'Avoid "more preferable" (redundant since "preferable" already means "more desirable")—just say "far preferable to".',
          ],
        },
        grammarFocusSummary:
          'Expands Comparative Degree Modifiers & Adverb Comparison across Modules 06 and 07.',
        grammarRules: [
          {
            ruleTitle: 'Valid Comparative Modifiers (Never "Very")',
            pattern: 'much / far / a lot / significantly / slightly / a little + comparative',
            explanation: 'Reserve "very" for base adjectives ("very quick"); use "much/far/slightly" for comparatives ("far quicker").',
            examples: ['slightly more expensive', 'far less stressful', 'considerably clearer'],
          },
          {
            ruleTitle: 'Correlative "The..., The..." & Adverb Forms',
            pattern: 'The + comp. + S + V, the + comp. + S + V | Verb + more [adv]-ly / harder / faster',
            explanation: 'Put "the" on both sides of proportional changes, and match verbs with "-ly" adverbs when needed.',
            examples: ['The simpler the instructions, the fewer mistakes people make.', 'He drives much more cautiously in fog.'],
          },
        ],
        vocabularyList: [
          { id: 'd13_i_v1', word: 'considerably', partOfSpeech: 'adverb', pronunciationGuide: '/kənˈsɪdərəbli/', meaning: 'by a noticeably large amount', example: 'Morning trains are considerably quieter than evening ones.', collocation: 'considerably better' },
          { id: 'd13_i_v2', word: 'marginally', partOfSpeech: 'adverb', pronunciationGuide: '/ˈmɑːrdʒɪnəli/', meaning: 'by a very small or slight amount', example: 'The express pass is only marginally costlier.', collocation: 'marginally faster' },
          { id: 'd13_i_v3', word: 'durable', partOfSpeech: 'adjective', pronunciationGuide: '/ˈdjʊərəbəl/', meaning: 'strong and able to last a long time without breaking', example: 'Canvas shoes are rarely as durable as stitched leather.', collocation: 'far more durable' },
          { id: 'd13_i_v4', word: 'efficiently', partOfSpeech: 'adverb', pronunciationGuide: '/ɪˈfɪʃəntli/', meaning: 'working cleanly with little wasted time or effort', example: 'With clear headings, readers scan reports much more efficiently.', collocation: 'work more efficiently' },
          { id: 'd13_i_v5', word: 'trade-off', partOfSpeech: 'noun', pronunciationGuide: '/ˈtreɪd ɒf/', meaning: 'a balance where gaining one benefit means giving up another', example: 'Lower rent often involves a trade-off in commute distance.', collocation: 'fair trade-off' },
          { id: 'd13_i_v6', word: 'nowhere near', partOfSpeech: 'adverb phrase', meaning: 'not close at all (used with "as...as")', example: 'Frozen berries are nowhere near as sweet as fresh July ones.', collocation: 'nowhere near as good' },
        ],
        usefulPhrases: [
          { id: 'd13_i_p1', phrase: 'The sooner, the better.', meaning: 'Proportional encouragement not to delay', whenToUse: 'Scheduling fixes, deliveries, or travel', example: 'Let’s send our RSVP today—the sooner, the better!' },
          { id: 'd13_i_p2', phrase: 'Nowhere near as + adj + as...', meaning: 'Highlighting a big gap gracefully', whenToUse: 'Reviewing food, apps, hotels, or weather', example: 'Winter here is nowhere near as harsh as up north.' },
          { id: 'd13_i_p3', phrase: 'Every bit as good as...', meaning: 'Equal quality praise', whenToUse: 'Recommending a budget-friendly alternative', example: 'Her homemade pasta is every bit as good as a downtown bistro’s.' },
        ],
        dialogue: {
          title: 'Choosing Between Two Work Laptops',
          setting: 'Two colleagues weigh speed, battery, and weight.',
          lines: [
            { speaker: 'Elena', text: 'Have you tested both loaner laptops yet? Is the sleek silver one much faster?' },
            { speaker: 'Ben', text: 'Honestly, it feels only marginally faster in daily browsing, though the battery lasts considerably longer—almost eleven hours.' },
            { speaker: 'Elena', text: 'What about the keyboard? The dark model looked slightly nicer in photos.' },
            { speaker: 'Ben', text: 'True, the dark keyboard is far quieter, yet its webcam is nowhere near as sharp on video calls.' },
            { speaker: 'Elena', text: 'Sounds like a clear trade-off. The lighter the bag, the easier my commute gets—let’s take the silver one!' },
          ],
        },
        speakingActivity: {
          title: 'Nuanced Product or Habit Review',
          instruction: 'Compare two everyday choices in 35 seconds using one small-gap modifier ("slightly / marginally"), one large-gap phrase ("considerably / nowhere near as"), and one "The..., the..." pattern.',
          targetPhrase: 'Video calls save travel time, though they are nowhere near as warm as meeting over coffee—and the shorter the agenda, the more smoothly decisions move.',
          followUpPrompt: 'Compare two ways of learning vocabulary (flashcards vs. reading stories) focusing on HOW effectively each works.',
          sampleResponse: 'Flashcards help me recall single words slightly faster at first, yet reading short stories builds natural phrasing far more reliably—the more stories I read, the more effortlessly grammar sticks.',
          pronunciationTip: 'Give clear vocal contrast to "MARGINALLY" (small) vs. "CONSIDERABLY" (big).',
        },
        listeningActivity: {
          title: 'Podcast Listener Review',
          speakerContext: 'Listen to Sam comparing two neighborhood coworking spaces.',
          scriptLines: [
            { speaker: 'Sam', text: 'I tried both workspaces this month. BrightDesk costs slightly more per week, yet its acoustic booths let me focus far more consistently than OpenHub.' },
            { speaker: 'Sam', text: 'OpenHub’s lounge chairs are every bit as comfortable, though the street noise there is nowhere near as calm on busy afternoons. Honestly, the quieter the room, the faster I wrap up work!' },
          ],
          questions: [
            { id: 'd13_i_l1', focus: 'main_idea', question: 'Why does Sam get more consistent focus at BrightDesk?', options: ['It is completely free', 'It has acoustic booths that block noise', 'It closes earlier', 'It serves brighter coffee'], correctIndex: 1, explanation: 'Sam explains "its acoustic booths let me focus far more consistently."' },
            { id: 'd13_i_l2', focus: 'detail', question: 'How do the lounge chairs at OpenHub compare?', options: ['They are broken', 'They are every bit as comfortable', 'They are slightly stiffer', 'There are no chairs'], correctIndex: 1, explanation: '"OpenHub’s lounge chairs are every bit as comfortable."' },
            { id: 'd13_i_l3', focus: 'vocabulary', question: 'What does "nowhere near as calm" tell us about OpenHub?', options: ['It is slightly calmer', 'It is much noisier than BrightDesk', 'It sits right beside BrightDesk', 'It has zero visitors'], correctIndex: 1, explanation: '"Nowhere near as calm" highlights a wide gap in noise level.' },
          ],
        },
        readingPassage: {
          title: 'Why Small Modifiers Prevent Exaggeration',
          textType: 'Style & Communication Guide',
          paragraphs: [
            'In everyday reviews and workplace emails, plain comparatives often overstate small differences. Saying "Plan B is cheaper than Plan A" leaves listeners guessing whether you save two dollars or two hundred. Adding precise degree words—"marginally cheaper", "considerably sturdier", or "nowhere near as fragile"—gives real scale immediately.',
            'Proportional comparisons work just as powerfully for cause and effect. Patterns like "The earlier we test prototypes, the fewer surprises arise at launch" pack an entire insight into one balanced, memorable rhythm.',
          ],
        },
        readingQuestions: [
          { id: 'd13_i_r1', focus: 'main_idea', question: 'What weakness of plain comparatives does Paragraph 1 identify?', options: ['They use incorrect verbs', 'They hide the size of the difference', 'They only describe prices', 'They are too formal'], correctIndex: 1, explanation: 'Without modifiers, listeners cannot tell a tiny difference from a huge one.' },
          { id: 'd13_i_r2', focus: 'detail', question: 'Which modifier signals a tiny difference?', options: ['considerably', 'nowhere near', 'marginally', 'far'], correctIndex: 2, explanation: '"Marginally" signals a slight, small difference.' },
          { id: 'd13_i_r3', focus: 'inference', question: 'Why are "The..., the..." sentences effective in recommendations?', options: ['They show proportional cause and effect concisely', 'They avoid using any verbs', 'They list three unrelated prices', 'They hide comparisons'], correctIndex: 0, explanation: 'Paragraph 2 highlights how they pack cause and effect into balanced rhythm.' },
        ],
        writingActivity: {
          title: 'Two-Option Trade-Off Review',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence mini-review comparing two real alternatives (e.g., e-books vs. print books, trains vs. flights). Include: (1) "far/considerably" + comparative, (2) "slightly/marginally", (3) "nowhere near as...as", (4) one adverb comparative ("more smoothly / faster"), and (5) one "The..., the..." sentence.',
          starterTemplate: 'Choosing between ... and ... involves a practical trade-off.\nWhile ... is slightly ..., the alternative works considerably ...\nStill, it is nowhere near as ...\nThe more you ..., the easier it becomes to ...',
          targetWordCount: '80–115 words',
          checklist: [
            'Did you avoid "very" before any comparative?',
            'Are "-ly" adverbs compared with "more/less" instead of adjectives?',
            'Do both halves of "The..., the..." begin cleanly with "the"?',
          ],
          sampleResponse: 'Choosing between print books and e-readers always involves a practical trade-off. An e-reader travels considerably more lightly on long trips and stays slightly cheaper per title. However, glowing screens feel nowhere near as restful on tired eyes as paper pages, and flipping back to diagrams moves far more smoothly in print. Ultimately, the longer I read at night, the more I appreciate an ordinary paperback.',
        },
        guidedPractice: [
          { id: 'd13_i_gp1', instruction: 'Replace faulty "very" and adjective error', prompt: 'He speaks very more clear now than last spring.', modelAnswer: 'He speaks much more clearly now than last spring.' },
          { id: 'd13_i_gp2', instruction: 'Fix the double comparative structure', prompt: 'More carefully you pack, less items break.', modelAnswer: 'The more carefully you pack, the fewer items break.' },
        ],
        interactiveExercises: [
          { id: 'd13_i_ex1', type: 'sentence_correction', prompt: 'Fix the errors: "This route is very quicker, and she drives careful than him."', correctAnswer: 'This route is much quicker, and she drives more carefully than him.', acceptableAnswers: ['This route is far quicker, and she drives more carefully than he does.', 'This route is much quicker, and she drives more carefully than he does.'], hint: 'Replace "very" with "much/far" before "quicker"; verb "drives" takes adverb "more carefully".', explanation: 'Comparatives take "much/far", not "very"; actions take adverbs.' },
          { id: 'd13_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence expressing a tiny difference:', options: ['The new app is considerably faster than the old version.', 'The new app is nowhere near as fast as the old version.', 'The new app is marginally faster than the old version.', 'The new app is very faster than the old version.'], correctAnswer: 'The new app is marginally faster than the old version.', acceptableAnswers: ['The new app is marginally faster than the old version.'], hint: '"Marginally" = by a slight margin.', explanation: 'Small degree modifier accurately scales the gap.' },
          { id: 'd13_i_ex3', type: 'fill_in_blank', prompt: 'Complete the double comparative: "___ calmer you stay, the easier it is to solve."', correctAnswer: 'The', acceptableAnswers: ['The'], hint: 'Correlative comparatives open both clauses with the definite article.', explanation: '"The + comparative..., the + comparative...".' },
          { id: 'd13_i_ex4', type: 'reorder_words', prompt: 'Arrange the large-gap negative comparison:', correctAnswer: 'Frozen peas are nowhere near as sweet as fresh ones.', acceptableAnswers: ['Frozen peas are nowhere near as sweet as fresh ones'], hint: 'Use "...are nowhere near as sweet as..."', explanation: 'Shows clear quality contrast gracefully.' },
          {
            id: 'd13_i_ex5',
            type: 'matching',
            prompt: 'Match each comparison modifier to the exact scale it conveys:',
            matchingPairs: [
              { left: 'slightly pricier', right: 'Tiny upward difference' },
              { left: 'far more reliable', right: 'Major positive gap' },
              { left: 'every bit as tasty', right: 'Equal high quality' },
              { left: 'nowhere near as sturdy', right: 'Major negative shortfall' },
            ],
            hint: 'Check tiny, major+, equal, and major-.',
            explanation: 'Degree words calibrate comparisons immediately.',
          },
        ],
        dailyQuiz: [
          { id: 'd13_int_q1', question: 'Which sentence is 100% grammatically clean?', options: ['Today’s update is very clearer than Monday’s.', 'She handles pressure far more calmly than last year.', 'More you read, more vocabulary sticks.', 'That bridge is more preferable than the tunnel.'], correctIndex: 1, explanation: '"Far" modifies comparatives properly, and "calmly" modifies "handles".' },
          { id: 'd13_int_q2', question: 'Which sentence shows two things are practically equal in quality?', options: ['This soup is nowhere near as hearty as yours.', 'This soup is every bit as hearty as yours.', 'This soup is marginally heartier than yours.', 'This soup is considerably thinner than yours.'], correctIndex: 1, explanation: '"Every bit as...as" expresses full equality.' },
          { id: 'd13_int_q3', question: 'Complete: "The fewer emails we send after dinner, ___ people sleep."', options: ['better', 'the better', 'more better', 'the best'], correctIndex: 1, explanation: 'Both halves require "the + comparative".' },
          { id: 'd13_int_q4', question: 'Pick the accurate flat-adverb comparative:', options: ['You need to press more hardly on the seal.', 'You need to press harder on the seal.', 'You need to press very harder.', 'You need to press hardest than before.'], correctIndex: 1, explanation: 'Adverb "hard" (effort) compares as "harder"; "hardly" means almost not!' },
          { id: 'd13_int_q5', question: 'Complete: "A $2 price bump makes this seat only ___ costlier."', options: ['nowhere near', 'marginally', 'every bit', 'considerably'], correctIndex: 1, explanation: '$2 is a slight/marginal gap.' },
        ],
        commonMistakes: [
          { incorrect: 'He works more hardly since the promotion.', correct: 'He works harder since the promotion.', why: '"Harder" means with greater effort; "more hardly" wrongly mixes "hardly" (barely).' },
          { incorrect: 'A quiet room is very preferable than an open hall.', correct: 'A quiet room is far preferable to an open hall.', why: '"Preferable" pairs with "to" (never "than") and takes "far/much", not "very".' },
        ],
        revisionSummary: 'Day 13 B1–B2 upgraded comparisons with degree modifiers ("far / marginally / nowhere near as"), adverb comparatives, and "The..., the..." proportional patterns.',
        dailyChallenge: {
          title: 'Stop Saying "Very + Comparative"',
          task: 'Give three spoken upgrades swapping plain comparatives into scaled ones ("far clearer", "slightly shorter", "nowhere near as noisy").',
          successTip: 'Remember "preferable TO", never "preferable than"!',
        },
        completionCriteria: ['Master degree modifiers & adverbs', 'Finish audio & reading quizzes', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 13 · High-Precision Contrast, Ratios & Inverted/Elliptical Comparisons',
        subtitle: 'Deploying "all the more", "proportionally", "not so much X as Y", and crisp comparative ellipsis cleanly',
        introduction:
          'Advanced speakers rarely stack clumsy adjectives when contrasting nuanced ideas; instead, they calibrate ratios ("twice as durable", "infinitely simpler"), reframe debates cleanly ("not so much expensive as poorly timed"), and keep parallel comparisons taut through clean ellipsis ("clearer than was first reported").',
        learningObjectives: [
          'Use "not so much A as B" and "rather than" to reframe contrasts incisively.',
          'Deploy intensifiers like "all the more + adj", "no less + adj than", and "by far and away" idiomatically.',
          'Preserve strict parallel comparison targets (comparing apples to apples: "Berlin’s metro vs. Paris’s", not *"Paris").',
          'Apply ratio comparatives cleanly ("three times as wide as", "half as long as") without mixing "times" + "-er".',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'C1 comparisons balance elegance and logical fairness: ensuring both halves of "than / as" actually match grammatically while expressing complex contrasts crisply.',
          whenUsed:
            'Analytical memos, nuanced everyday opinions, comparing strategies, and clarifying misunderstandings politely.',
          howItWorks:
            '1) Parallel targets: Never compare a feature to a city ("London’s rent is higher than Madrid" -> wrong; write "...higher than Madrid’s / higher than that of Madrid"). 2) Reframing: "It wasn’t so much a technical failure as a communication breakdown." 3) Positive intensification: "all the more + adj/adv" ("Knowing the context makes the gesture all the more thoughtful").',
          correctVsIncorrect: [
            { incorrect: 'Osaka’s trains are punctual than most major European cities, and costs three times more high.', correct: 'Osaka’s trains are more punctual than those of most major European cities, yet fares are half as steep.', why: 'Compare trains to "those of", and put ratios before "as + base adj + as" ("three times as high"), never "times more high".' },
            { incorrect: 'The delay wasn’t expensive as inconvenient.', correct: 'The delay wasn’t so much expensive as deeply inconvenient.', why: '"Not so much X as Y" cleanly contrasts which label fits better.' },
          ],
          whyMistakesHappen:
            'Fast drafting causes mismatched comparison halves ("comparing X’s salary to Y" instead of "Y’s") or blends multiplier words ("twice") with "-er" endings ("twice bigger" vs. standard formal "twice as big").',
          comparisons: [
            {
              relatedConcept: 'Ratio Form: Twice / Three Times AS ... AS',
              differenceSummary: 'Formal/standard prose favors "X times as [base] as"; avoid "three times more faster".',
              contrastExampleA: 'Standard: The revised guide is half as long and twice as clear as the 2020 manual.',
              contrastExampleB: 'Contrastive frame: Success depends not so much on speed as on consistency.',
            },
          ],
          everydayUsageNotes: [
            'Use "than that of / than those of" (or possessive ’s) smoothly whenever comparing attributes across two nouns.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Parallel Comparative Logic & Contrast Framing across Modules 06, 07, and 20.',
        grammarRules: [
          {
            ruleTitle: 'Apples-to-Apples Ellipsis Rule',
            pattern: 'Noun A’s [feature] ... than Noun B’s | the [feature] of A ... than that/those of B',
            explanation: 'Check what sits on BOTH sides of "than"—two features, two places, or two groups.',
            examples: ['His explanation was clearer than mine.', 'Transit reliability here rivals that of Zurich.'],
          },
          {
            ruleTitle: 'Reframing Contrasts & Intensifiers',
            pattern: 'not so much X as Y | all the more [adj] because/given | X times as [base] as',
            explanation: 'Use "all the more" to show a fact deepens significance rather than shrinking it.',
            examples: ['Winning without our top player made the victory all the more memorable.'],
          },
        ],
        vocabularyList: [
          { id: 'd13_a_v1', word: 'disproportionate', partOfSpeech: 'adjective', pronunciationGuide: '/ˌdɪsprəˈpɔːrʃənət/', meaning: 'too large or too small compared with something else', example: 'Parking fines felt disproportionate to the brief five-minute stop.', collocation: 'disproportionate to' },
          { id: 'd13_a_v2', word: 'comparable', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkɒmpərəbəl/', meaning: 'similar enough in size, quality, or importance to compare fairly', example: 'Both routes offer comparable travel times off-peak.', collocation: 'comparable to' },
          { id: 'd13_a_v3', word: 'stark', partOfSpeech: 'adjective', pronunciationGuide: '/stɑːrk/', meaning: 'very sharp, clear, and impossible to ignore', example: 'There is a stark contrast between the quiet courtyard and the main boulevard.', collocation: 'stark contrast' },
          { id: 'd13_a_v4', word: 'outweigh', partOfSpeech: 'verb', pronunciationGuide: '/ˌaʊtˈweɪ/', meaning: 'to be more important or valuable than something else', example: 'Long-term durability far outweighs a tiny upfront discount.', collocation: 'far outweigh' },
          { id: 'd13_a_v5', word: 'nuanced', partOfSpeech: 'adjective', pronunciationGuide: '/ˈnjuːɑːnst/', meaning: 'showing subtle, thoughtful distinctions rather than black-and-white judgments', example: 'Her summary gave a far more nuanced picture.', collocation: 'nuanced comparison' },
          { id: 'd13_a_v6', word: 'analogous', partOfSpeech: 'adjective', pronunciationGuide: '/əˈnæləɡəs/', meaning: 'similar in key function or structure (with "to")', example: 'Spaced repetition is analogous to gentle physical strength training.', collocation: 'analogous to' },
        ],
        usefulPhrases: [
          { id: 'd13_a_p1', phrase: 'Not so much X as Y', meaning: 'Reframing what truly defines a situation', whenToUse: 'Clarifying causes or correcting over-simplifications gently', example: 'The issue wasn’t so much budget as unclear priorities.' },
          { id: 'd13_a_p2', phrase: 'All the more + adjective...', meaning: 'Reinforcing why something matters even more given a fact', whenToUse: 'Appreciating effort or highlighting urgency', example: 'Finishing ahead of deadline was all the more impressive given the power outage.' },
          { id: 'd13_a_p3', phrase: 'Far outweigh the drawbacks', meaning: 'Concluding a balanced pros-and-cons evaluation', whenToUse: 'Decisions, reviews, and recommendations', example: 'In practice, the flexible hours far outweigh the longer commute.' },
        ],
        dialogue: {
          title: 'Weighing Two Neighborhood Proposals',
          setting: 'Two planners evaluate transit and library access fairly.',
          lines: [
            { speaker: 'Maya', text: 'Looking at total operating cost, Site B’s annual lease is nearly half as expensive as Site A’s.' },
            { speaker: 'Julian', text: 'True, though look at foot traffic—visitor counts on Elm Plaza are three times as high as those near the industrial edge.' },
            { speaker: 'Maya', text: 'Good catch. And honestly, the problem with Site B isn’t so much distance as poor evening lighting along the walk from the bus.' },
            { speaker: 'Julian', text: 'Which makes adding sidewalk lamps all the more vital if Site B stays on the shortlist.' },
            { speaker: 'Maya', text: 'Agreed—better visibility easily outweighs saving two blocks of walking.' },
          ],
        },
        speakingActivity: {
          title: 'Crisp Reframe & Ratio Brief',
          instruction: 'Deliver a 45-second balanced evaluation comparing two methods or places using: one apples-to-apples possessive/those comparison, one ratio ("twice as...as"), and one "not so much X as Y" reframe.',
          targetPhrase: 'Daily 15-minute practice isn’t so much effortless as sustainable—it builds recall twice as reliably as weekend cramming, making short routines all the more rewarding.',
          followUpPrompt: 'Compare your current neighborhood’s quietness or pace to that of a busier district you know.',
          sampleResponse: 'Compared with downtown’s constant rush, our residential side streets are three times as quiet after seven. Honestly, the charm here isn’t so much fancy cafés as walkable tree-lined blocks—making neighborhood cohesion all the more noticeable.',
          pronunciationTip: 'Pause softly before "as Y" inside "not so much X... as Y" so the reframe lands clearly.',
        },
        listeningActivity: {
          title: 'Design Team Trade-Off Review',
          speakerContext: 'Listen to two designers comparing two onboarding layouts.',
          scriptLines: [
            { speaker: 'Lead', text: 'Completion rates on Layout B were twice as high as those on Layout A—a stark contrast we didn’t expect.' },
            { speaker: 'Designer', text: 'I reviewed the session notes. Layout A’s snag wasn’t so much button color as buried instructions—new users simply scanned past paragraph three.' },
            { speaker: 'Lead', text: 'That makes simplifying copy all the more urgent before Friday’s release. Usability easily outweighs decorative animation.' },
          ],
          questions: [
            { id: 'd13_a_l1', focus: 'main_idea', question: 'How did Layout B perform relative to Layout A?', options: ['Slightly worse', 'Completion rates were twice as high as those on Layout A', 'Identical outcomes', 'Three times slower'], correctIndex: 1, explanation: 'The lead reports "twice as high as those on Layout A."' },
            { id: 'd13_a_l2', focus: 'detail', question: 'How did the designer reframe Layout A’s real problem?', options: ['Not button color, but buried instructions', 'Slow loading servers', 'Too much color', 'Missing animations'], correctIndex: 0, explanation: 'Using "not so much button color as buried instructions."' },
            { id: 'd13_a_l3', focus: 'vocabulary', question: 'What does "stark contrast" signal here?', options: ['A barely visible difference', 'A sharp, unmistakable difference', 'A temporary bug', 'An expensive color'], correctIndex: 1, explanation: '"Stark contrast" highlights a dramatic, clear gap.' },
          ],
        },
        readingPassage: {
          title: 'Comparing Apples to Apples in Analytical Prose',
          textType: 'Editorial Style Note',
          paragraphs: [
            'Even seasoned speakers occasionally slip into faulty ellipsis when rushing through comparisons: "Tokyo’s rail network is far denser than London." Strictly speaking, a transit network is not denser than an entire city—it is denser than London’s, or denser than that of London. One possessive apostrophe or demonstrative pronoun keeps logic watertight.',
            'Beyond parallel precision, mature writers avoid crude "better/worse" binaries through reframing frames like "not so much X as Y" and value verbs like "outweigh". Saying "The hurdle wasn’t so much cost as coordination" pivots attention straight toward the actionable bottleneck.',
          ],
        },
        readingQuestions: [
          { id: 'd13_a_r1', focus: 'main_idea', question: 'What logical slip does Paragraph 1 diagnose?', options: ['Using too many adjectives', 'Comparing a specific feature of X against all of Y instead of Y’s matching feature', 'Using "that of" too formally', 'Omitting verbs in titles'], correctIndex: 1, explanation: 'Paragraph 1 catches comparing a rail network directly to a whole city instead of "London’s".' },
          { id: 'd13_a_r2', focus: 'detail', question: 'What two concise fixes solve mismatched comparison halves?', options: ['Adverbs and exclamation marks', 'A possessive apostrophe (London’s) or "that/those of"', 'Adding "very" before "-er"', 'Removing "than"'], correctIndex: 1, explanation: '"One possessive apostrophe or demonstrative pronoun keeps logic watertight."' },
          { id: 'd13_a_r3', focus: 'vocabulary_in_context', question: 'In Paragraph 2, what does "bottleneck" refer to?', options: ['A glass container', 'The key obstacle slowing a process down', 'An unnecessary budget', 'A train station'], correctIndex: 1, explanation: 'An "actionable bottleneck" is the main point limiting progress.' },
        ],
        writingActivity: {
          title: 'Balanced Analytical Comparison',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence mini-brief comparing two realistic choices (e.g., short daily practice vs. weekend marathon study, or small neighborhood shops vs. mega-stores). Include: (1) strict parallel target ("that/those of" or possessive), (2) a ratio ("twice / half as...as"), (3) "not so much X as Y", and (4) "all the more" OR "outweigh".',
          starterTemplate: 'Comparing ... with ..., the practical difference is stark.\nThe retention rate of daily study is twice as steady as that of ...\nThe obstacle is not so much time as ...\nIn the long run, consistency far outweighs ...',
          targetWordCount: '95–135 words',
          checklist: [
            'Do both sides of every "than / as" compare logically matching items?',
            'Are ratios built cleanly with "as + base adj/adv + as" rather than "times more"?',
            'Does "not so much X as Y" reframe cleanly?',
          ],
          sampleResponse: 'Comparing fifteen-minute daily study with occasional four-hour weekend sessions reveals a stark difference in retention. Recall after a month of steady daily practice is often twice as reliable as that of marathon cramming, even when total clock hours match. The main hurdle for busy adults isn’t so much lack of time as irregular cues—leaving flashcards unopened until Sunday night. That friction makes linking study to an existing morning coffee habit all the more effective, since automatic consistency far outweighs sheer weekend endurance.',
        },
        guidedPractice: [
          { id: 'd13_a_gp1', instruction: 'Fix faulty ellipsis & illegal ratio syntax', prompt: 'Toronto’s winters are three times more harsh than Seattle.', modelAnswer: 'Toronto’s winters are three times as harsh as Seattle’s (or: ...those of Seattle).' },
          { id: 'd13_a_gp2', instruction: 'Reframe using "not so much X as Y"', prompt: 'The problem wasn’t really price; it was mainly slow delivery.', modelAnswer: 'The problem wasn’t so much price as slow delivery.' },
        ],
        interactiveExercises: [
          { id: 'd13_a_ex1', type: 'sentence_correction', prompt: 'Fix the mismatched target and ratio: "Our new battery lasts two times longer than the old phone."', correctAnswer: 'Our new battery lasts twice as long as the old phone’s.', acceptableAnswers: ['Our new battery lasts twice as long as that of the old phone.', 'Our new battery lasts twice as long as the old phone’s'], hint: 'Use "twice as long as" and compare battery to "the old phone’s" (or "that of the old phone").', explanation: 'Match battery-to-battery targets and keep formal ratio "twice as + base + as".' },
          { id: 'd13_a_ex2', type: 'multiple_choice', prompt: 'Choose the cleanest C1 reframe:', options: ['The risk isn’t so much speed than accuracy.', 'The risk isn’t so much speed as overlooking edge cases.', 'The risk isn’t very much speed as accuracy.', 'The risk isn’t so speed like accuracy.'], correctAnswer: 'The risk isn’t so much speed as overlooking edge cases.', acceptableAnswers: ['The risk isn’t so much speed as overlooking edge cases.'], hint: 'Exact pair: "not so much X as Y".', explanation: '"Not so much X as Y" requires "as" before Y.' },
          { id: 'd13_a_ex3', type: 'fill_in_blank', prompt: 'Complete the formal ellipsis phrase (two words): "The clarity of spoken examples often rivals ___ ___ written charts."', correctAnswer: 'that of', acceptableAnswers: ['that of'], hint: 'Singular pronoun pointing back to "clarity".', explanation: '"That of" replaces singular "clarity"; "those of" replaces plurals.' },
          { id: 'd13_a_ex4', type: 'reorder_words', prompt: 'Arrange the "all the more" emphasis cleanly:', correctAnswer: 'The storm made their punctual arrival all the more impressive.', acceptableAnswers: ['The storm made their punctual arrival all the more impressive'], hint: 'Start with "The storm made..."', explanation: '"All the more impressive" intensifies achievement in tough conditions.' },
          {
            id: 'd13_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 contrast device to its precise role:',
            matchingPairs: [
              { left: 'those of [plural noun]', right: 'Keeping plural comparison targets parallel' },
              { left: 'not so much X as Y', right: 'Reframing root cause smoothly' },
              { left: 'all the more + adj', right: 'Heightening significance given context' },
              { left: 'far outweigh', right: 'Weighing decisive advantages over downsides' },
            ],
            hint: 'Notice parallel target, reframe, intensifier, and conclusion.',
            explanation: 'Logical precision elevates advanced comparison effortlessly.',
          },
        ],
        dailyQuiz: [
          { id: 'd13_adv_q1', question: 'Which sentence maintains strict apples-to-apples parallelism?', options: ['Air quality in coastal towns is cleaner than inland cities.', 'The acoustics in Hall B are noticeably warmer than Hall A.', 'Commute stress in mid-sized towns is often half as intense as that of megacities.', 'Her second essay reads twice clearer than her first draft.'], correctIndex: 2, explanation: '"That of megacities" correctly points back to "commute stress".' },
          { id: 'd13_adv_q2', question: 'Select the error-free reframing pattern:', options: ['Our hesitation stems not so much from cost than from tight scheduling.', 'Our hesitation stems not so much from cost as from tight scheduling.', 'Our hesitation stems not as much from cost than tight scheduling.', 'Our hesitation stems not much from cost as tight scheduling.'], correctIndex: 1, explanation: 'Use exact pair "not so much X as Y" with parallel "from" phrases.' },
          { id: 'd13_adv_q3', question: 'Complete: "Given the short notice, the team’s calm delivery was ___ impressive."', options: ['all the more', 'twice more', 'much best', 'sooner the better'], correctIndex: 0, explanation: '"All the more + adj" underscores impressiveness under constraint.' },
          { id: 'd13_adv_q4', question: 'Which phrasing states a proportional comparison cleanly in formal prose?', options: ['This bridge spans three times more wider than the old ferry.', 'This train runs three times as frequently as the weekend bus.', 'This ticket costs two times expensive as standard.', 'This book is half longer as yesterday’s report.'], correctIndex: 1, explanation: '"Three times as + base adverb + as" is crystal clear.' },
          { id: 'd13_adv_q5', question: 'Which verb cleanly concludes a balanced pros-and-cons evaluation?', options: ['disproportionate', 'outweigh', 'analogous', 'nowhere near'], correctIndex: 1, explanation: '"Long-term benefits outweigh minor setup costs."' },
        ],
        commonMistakes: [
          { incorrect: 'Prices in Oslo are higher than Lisbon.', correct: 'Prices in Oslo are higher than those in Lisbon (or: ...than Lisbon’s).', why: 'Always match plural "prices" with "those in..." rather than a whole city.' },
          { incorrect: 'The delay wasn’t so much expensive than annoying.', correct: 'The delay wasn’t so much expensive as annoying.', why: '"Not so much X" pairs strictly with "as Y".' },
        ],
        revisionSummary: 'Day 13 C1 mastery refined parallel target ellipsis ("that/those of"), ratio syntax ("twice as...as"), "not so much X as Y" reframing, and "all the more" emphasis.',
        dailyChallenge: {
          title: 'Fix Three Mismatched Headline Comparisons',
          task: 'Draft two real comparisons ("My morning routine vs. my friend’s", "City A’s weather vs. City B’s") aloud using possessive ’s or "that/those of".',
          successTip: 'Check both sides of "than" mentally—do both halves name the exact same kind of thing?',
        },
        completionCriteria: ['Apply strict parallel comparison logic', 'Finish audio & reading tasks', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 14 — Week 2 Revision & Assessment
  // =========================================================================
  {
    dayNumber: 14,
    dayId: 'day_14',
    weekLabel: 'Week 2 · Building Communication Skills',
    weekTheme: 'Week 2 Revision & Assessment',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 14 · Week 2 Revision & Assessment',
        subtitle: 'Integrating Past Simple, Future plans, Articles/Pronouns, Prepositions, Modals & Comparisons',
        introduction:
          'You made it through Week 2! Across Days 8–13, you expanded your English timeline into the past ("went / didn’t go") and future ("going to / will"), sharpened small anchor words ("a/an/the", "in/on/at"), added polite modals ("Could you...? / shouldn’t"), and learned to compare everyday choices ("cheaper / better / the best"). Today pulls everything together.',
        learningObjectives: [
          'Combine past stories, future plans, and polite modal requests without tense or bare-verb slips.',
          'Keep articles ("a/an/the"), quantifiers ("some/any"), and time/place prepositions ("in/on/at") accurate in connected sentences.',
          'Build clear comparisons with "-er/more", "the -est/most", and irregular "better/worse".',
          'Prove Week 2 readiness on an integrated multi-skill assessment.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Week 2 revision locks together time shifts (yesterday vs. tomorrow), exact location/time pins, polite requests, and comparisons so real conversations feel connected rather than chopped into separate drills.',
          whenUsed:
            'Catching up with friends on your weekend, making next week’s plans, asking politely in shops, and comparing options.',
          howItWorks:
            'Run a 4-way Week 2 quick check: 1) Past question/negative? Keep base verb after "did/didn’t". 2) Going to vs. will? Plan = "going to", instant offer/promise = "will". 3) Modals? Bare verb, no "to" or "-s". 4) Day vs. Time vs. Month? ON Tuesday, AT 4:00, IN May.',
          correctVsIncorrect: [
            { incorrect: 'Did you went to the market in Saturday? Yes, it was more cheaper than Friday.', correct: 'Did you go to the market on Saturday? Yes, it was cheaper than Friday.', why: 'Use base "go" after "Did", "on" for days, and single comparative "cheaper" (no "more").' },
            { incorrect: 'I going to call she later; could you to wait on the gate?', correct: 'I’m going to call her later; could you wait at the gate?', why: 'Include "am" in "I’m going to", object pronoun "her", bare modal "wait", and exact point "at the gate".' },
          ],
          whyMistakesHappen:
            'When telling a real story that mixes yesterday, right now, and tomorrow, learners accidentally blend rules ("Did you went", "Can you to help"). Quick pausing around helper verbs prevents almost every slip.',
          comparisons: [
            {
              relatedConcept: 'Week 2 Tense & Modal Anchors',
              differenceSummary: 'Past Did -> base verb | Future Plan -> am/is/are going to | Instant Offer -> will | Advice/Request -> should/could + base verb.',
              contrastExampleA: 'Yesterday I bought a cheaper umbrella because mine broke.',
              contrastExampleB: 'Tomorrow I’m going to meet Sara at three, and you should join us!',
            },
          ],
          everydayUsageNotes: [
            'Short transition phrases like "By the way," and "Later on," link yesterday’s news to tomorrow’s plans smoothly.',
          ],
        },
        grammarFocusSummary:
          'Consolidates Past/Future (M12), Articles & Pronouns (M13), Prepositions (M08), Modals (M14), and Comparisons (M06).',
        grammarRules: [
          {
            ruleTitle: 'Week 2 Golden Helper Check',
            pattern: 'did/didn’t + BASE | modal + BASE | am/is/are going to + BASE',
            explanation: 'Every time you use "did", "can/could/should/must", or "going to", keep the main verb completely bare.',
            examples: ['Did he arrive on time?', 'You shouldn’t carry heavy bags.', 'We’re going to visit Oslo in July.'],
          },
          {
            ruleTitle: 'Week 2 Accuracy Pairings',
            pattern: 'on [day] / at [clock] / in [month/city] | a/an (new) -> the (known) | adj-er / better / the best',
            explanation: 'Check noun phrases and comparisons as quick two-word units.',
            examples: ['on Sunday at 10:00', 'an old photo -> the photo', 'better than yesterday'],
          },
        ],
        vocabularyList: [
          { id: 'd14_b_v1', word: 'weekend', partOfSpeech: 'noun', pronunciationGuide: '/ˌwiːkˈend/', meaning: 'Saturday and Sunday together', example: 'What did you do last weekend, and where are you going next weekend?', collocation: 'next weekend' },
          { id: 'd14_b_v2', word: 'plan', partOfSpeech: 'noun / verb', pronunciationGuide: '/plæn/', meaning: 'something you have decided to do later', example: 'We have an easier plan for Sunday afternoon.', collocation: 'make a plan' },
          { id: 'd14_b_v3', word: 'bargain', partOfSpeech: 'noun', pronunciationGuide: '/ˈbɑːrɡɪn/', meaning: 'an item bought for a surprisingly good low price', example: 'My warm winter coat was a real bargain!', collocation: 'find a bargain' },
          { id: 'd14_b_v4', word: 'schedule', partOfSpeech: 'noun', pronunciationGuide: '/ˈskedʒuːl/', meaning: 'a list of planned times for events or work', example: 'Could you send me our class schedule for May?', collocation: 'check the schedule' },
          { id: 'd14_b_v5', word: 'direction', partOfSpeech: 'noun', pronunciationGuide: '/daɪˈrekʃən/', meaning: 'information telling someone how to get somewhere', example: 'The guard gave us clear directions to the east exit.', collocation: 'ask for directions' },
          { id: 'd14_b_v6', word: 'mistake', partOfSpeech: 'noun', pronunciationGuide: '/mɪˈsteɪk/', meaning: 'an action or word that is not right', example: 'Spotting small mistakes helps you learn faster.', collocation: 'fix a mistake' },
        ],
        usefulPhrases: [
          { id: 'd14_b_p1', phrase: 'How was your weekend?', meaning: 'Natural warm opener using Past Simple', whenToUse: 'Monday greetings with friends or classmates', example: 'Morning, Leo! How was your weekend?' },
          { id: 'd14_b_p2', phrase: 'By the way, could we...?', meaning: 'Friendly topic shift plus polite request', whenToUse: 'Adding a quick favor to an existing conversation', example: 'By the way, could we meet at 4:30 instead of 4:00?' },
          { id: 'd14_b_p3', phrase: 'That sounds much better!', meaning: 'Enthusiastic agreement with a cleaner plan', whenToUse: 'Choosing between two options together', example: 'Taking the ferry instead of traffic? That sounds much better!' },
        ],
        dialogue: {
          title: 'Monday Morning Catch-Up',
          setting: 'Two coworkers chat by the office kitchen before starting work.',
          lines: [
            { speaker: 'Ben', text: 'Morning, Sara! How was your weekend? Did you go to the street market on Saturday?' },
            { speaker: 'Sara', text: 'Yes, I did! I went at nine in the morning, and it wasn’t as crowded as last Sunday.' },
            { speaker: 'Ben', text: 'Nice! Did you find any good bargains?' },
            { speaker: 'Sara', text: 'I bought a warm scarf and some fresh strawberries. Tomorrow I’m going to bake a tart for the office.' },
            { speaker: 'Ben', text: 'Awesome—oh, could you please send me the bakery’s address? I should visit next week!' },
            { speaker: 'Sara', text: 'Sure, I’ll text it to you right after lunch!' },
          ],
        },
        speakingActivity: {
          title: 'Past-to-Future Week 2 Story',
          instruction: 'Speak smoothly for 45 seconds covering: one thing you did yesterday (Past Simple), one comparison ("better / cheaper / quieter"), one plan for next weekend ("going to"), and one polite request.',
          targetPhrase: 'Yesterday I took the bus to an outdoor café because it was cheaper than a taxi. Next Saturday I’m going to meet my friend at three—could you recommend a quiet table?',
          followUpPrompt: 'Record a brief Sunday review telling what went well last week and what you should change next week.',
          sampleResponse: 'Last Wednesday I walked into a new bookstore across from the train station. It was much brighter than my old shop, and I bought an interesting history book. Next Sunday I’m going to stay home and read it.',
          pronunciationTip: 'Keep past "-ed" endings and future "gonna / going to" clean and clear.',
        },
        listeningActivity: {
          title: 'Weekend Trip Voicemail',
          speakerContext: 'Listen to Maya leaving a voice message combining all Week 2 skills.',
          scriptLines: [
            { speaker: 'Maya', text: 'Hi Elena! I got back from coastal town last night. We stayed in a small hotel across from the harbor, and the sea air felt much cooler than the city.' },
            { speaker: 'Maya', text: 'On Saturday morning we took the early ferry—you really should try it next month! We’re going to plan another group trip in August, so could you check your calendar on Friday? Talk soon!' },
          ],
          questions: [
            { id: 'd14_b_l1', focus: 'main_idea', question: 'Where was Maya’s hotel located?', options: ['Inside the city center', 'Across from the harbor', 'Next to the airport', 'On the fourth floor of a mall'], correctIndex: 1, explanation: 'She says "across from the harbor."' },
            { id: 'd14_b_l2', focus: 'detail', question: 'How did the coast weather compare to the city?', options: ['Hotter than the city', 'Much cooler than the city', 'Rainier than Friday', 'More crowded'], correctIndex: 1, explanation: '"The sea air felt much cooler than the city."' },
            { id: 'd14_b_l3', focus: 'vocabulary', question: 'When does Maya plan the next group trip?', options: ['In August', 'Yesterday morning', 'On Monday night', 'Next Tuesday'], correctIndex: 0, explanation: 'She states "We’re going to plan another group trip in August."' },
          ],
        },
        readingPassage: {
          title: 'Two Weeks of Real Conversation Power',
          textType: 'Mid-Course Reflection',
          paragraphs: [
            'Two weeks ago, talking mainly about present habits kept your stories tied to today. Across Week 2, your English opened outward in every direction: you learned to report past weekends clearly, share firm future plans or spontaneous offers, pinpoint places with "in/on/at", and ask neighbors or staff for favors politely.',
            'Even better, strong comparisons let you weigh choices like an everyday speaker—explaining why one route is faster, one jacket is better value, or why you don’t have to rush.',
          ],
        },
        readingQuestions: [
          { id: 'd14_b_r1', focus: 'main_idea', question: 'What major change happened across Week 2?', options: ['Learners moved from only present habits into past, future, polite modals, and comparisons', 'Learners stopped studying grammar', 'Only vocabulary lists were studied', 'Present tense was deleted'], correctIndex: 0, explanation: 'Paragraph 1 summarizes expanding across past, future, prepositions, modals, and comparisons.' },
          { id: 'd14_b_r2', focus: 'detail', question: 'What do clear comparisons help you do in everyday life?', options: ['Avoid speaking', 'Weigh real choices like routes, prices, and options', 'Memorize dictionaries', 'Skip directions'], correctIndex: 1, explanation: 'Paragraph 2 notes comparisons let you explain why one route or item is better value.' },
          { id: 'd14_b_r3', focus: 'vocabulary_in_context', question: 'What does "outward" suggest in "opened outward in every direction"?', options: ['Expanded wider in range and usefulness', 'Became smaller', 'Moved outside only', 'Closed early'], correctIndex: 0, explanation: 'Your expressive range grew wider in past, future, space, and politeness.' },
        ],
        writingActivity: {
          title: 'Week 2 Integrated Journal Note',
          activityType: 'journal',
          instruction: 'Write 6 connected sentences covering: (1) something you did last week (Past Simple), (2) where it happened using a clear preposition, (3) one comparison ("better / cheaper / not as...as"), (4) one piece of advice ("should"), and (5) one upcoming plan ("going to" or "will").',
          starterTemplate: 'Last Saturday I visited ...\nIt is on ... across from ..., and it was much ... than ...\nIf you go there, you should ...\nNext week, I am going to ...',
          targetWordCount: '60–95 words',
          checklist: [
            'Did Past Simple negatives/questions keep base verbs after "did/didn’t"?',
            'Are articles ("a/an/the") and prepositions ("in/on/at") consistent?',
            'Did modals stay bare ("should go", no "to") and comparatives clean (no "more + -er")?',
          ],
          sampleResponse: 'Last Saturday I visited an outdoor market on Pine Street across from the library. It was much friendlier and cheaper than the big downtown mall, and I bought some fresh oranges and a warm scarf. My friend recommended an artisan bakery next door, though we didn’t have any time left for coffee. If you visit next weekend, you should arrive before ten o’clock. Next Sunday I’m going to invite my sister there for breakfast!',
        },
        guidedPractice: [
          { id: 'd14_b_gp1', instruction: 'Fix past, preposition, and comparative errors in one sentence', prompt: 'Did you went to the cinema in Friday? No, tickets were more expensive than I think.', modelAnswer: 'Did you go to the cinema on Friday? No, tickets were more expensive than I thought.' },
          { id: 'd14_b_gp2', instruction: 'Fix pronoun, article, and modal errors', prompt: 'Could you to give that blue pen to I? My brother is engineer.', modelAnswer: 'Could you give that blue pen to me? My brother is an engineer.' },
        ],
        interactiveExercises: [
          { id: 'd14_b_ex1', type: 'sentence_correction', prompt: 'Fix Week 2 slips: "She didn’t bought any apples in Monday, so she shoulds go tomorrow."', correctAnswer: 'She didn’t buy any apples on Monday, so she should go tomorrow.', acceptableAnswers: ['She did not buy any apples on Monday, so she should go tomorrow.'], hint: 'Base "buy" after "didn’t", "on" before Monday, no "-s" on "should".', explanation: 'Helper verbs ("didn’t", "should") hold tense/modality cleanly.' },
          { id: 'd14_b_ex2', type: 'multiple_choice', prompt: 'Pick the natural instant response: "My hands are full with groceries!" — "Hold on, I ___ the door for you."', options: ['am going to open', 'will open', 'opened', 'opening'], correctAnswer: 'will open', acceptableAnswers: ['will open'], hint: 'Spontaneous offer decided right at the moment.', explanation: 'Use "will" for live offers; keep "going to" for pre-made plans.' },
          { id: 'd14_b_ex3', type: 'fill_in_blank', prompt: 'Complete accurately: "Wait ___ the bus stop, and don’t forget ___ umbrella—it’s cloudy."', correctAnswer: 'at / an', acceptableAnswers: ['at / an'], hint: 'Exact spot ("at") + vowel-sound singular item ("an").', explanation: '"At the bus stop" + "an umbrella".' },
          { id: 'd14_b_ex4', type: 'reorder_words', prompt: 'Build the clean comparison:', correctAnswer: 'The subway is much faster than driving.', acceptableAnswers: ['The subway is much faster than driving'], hint: 'Start with "The subway is..."', explanation: 'Use "much" (never "more") before "-er".' },
          {
            id: 'd14_b_ex5',
            type: 'matching',
            prompt: 'Match each Week 2 situation to its best sentence:',
            matchingPairs: [
              { left: 'Past question', right: 'Did you enjoy the concert?' },
              { left: 'Polite request', right: 'Could you lower the blind, please?' },
              { left: 'Optional choice', right: "You don't have to wear a tie." },
              { left: 'Superlative choice', right: 'That is the quietest café nearby.' },
            ],
            hint: 'Notice past, request, optional rule, and superlative.',
            explanation: 'All six Week 2 pillars unite cleanly here.',
          },
        ],
        dailyQuiz: [
          { id: 'd14_beg_q1', question: 'Which sentence is 100% accurate?', options: ['Did he arrived on time at Sunday?', 'Did he arrive on time on Sunday?', 'Did he arrived on time in Sunday?', 'Does he arrived on Sunday?'], correctIndex: 1, explanation: 'Base verb "arrive" after "Did", fixed phrase "on time", and "on Sunday".' },
          { id: 'd14_beg_q2', question: 'Complete: "Here are your boots; please put ___ by the door, not ___ the rug."', options: ['it / in', 'them / on', 'they / at', 'them / into'], correctIndex: 1, explanation: 'Plural object "them" + surface "on the rug".' },
          { id: 'd14_beg_q3', question: 'Pick the sentence with proper modal & comparison forms:', options: ['We must to leave early because traffic is more worse later.', 'We should leave early because traffic gets worse later.', 'We shoulds leave early because traffic is badder later.', 'Can you to check if train A is fastest than train B?'], correctIndex: 1, explanation: '"Should + base leave" and irregular comparative "worse".' },
          { id: 'd14_beg_q4', question: 'Which sentence shows an already-decided plan for tonight?', options: ["I'll probably watch TV—wait, let's check!", "I'm going to cook dinner for my parents tonight.", 'I cooked dinner yesterday.', 'Could I cook dinner?'], correctIndex: 1, explanation: 'Planned intention uses "be going to".' },
          { id: 'd14_beg_q5', question: 'Choose the right determiner & article pair: "We don’t have ___ milk, so grab ___ carton on your way home."', options: ['some / an', 'any / a', 'any / an', 'some / the'], correctIndex: 1, explanation: 'Negative takes "any", and consonant-sound "carton" takes "a".' },
        ],
        commonMistakes: [
          { incorrect: 'I didn’t had any spare time in Thursday.', correct: 'I didn’t have any spare time on Thursday.', why: 'Keep base "have" after "didn’t" and pair days with "on".' },
          { incorrect: 'Could you to recommend the most cheapest hotel?', correct: 'Could you recommend the cheapest hotel?', why: 'Drop "to" after "Could" and drop "most" before "-est".' },
        ],
        revisionSummary: 'Week 2 complete! You unified Past Simple, Future plans/offers, articles/pronouns, prepositions, polite modals, and clear comparisons into connected conversation.',
        dailyChallenge: {
          title: '60-Second Week 2 Checkpoint',
          task: 'Tell a quick story connecting yesterday, a comparison, a location clue, and a polite future plan ("Yesterday I went..., it was better than..., next week I’m going to..., could you...?").',
          successTip: 'Pause briefly before helper verbs ("did", "going to", "could") so endings stay accurate.',
        },
        completionCriteria: ['Review Days 8–13 rules', 'Pass audio & reading tasks', 'Finish 5 review exercises', 'Score 70%+ on Week 2 Assessment'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 14 · Week 2 Integration: Timeline, Subtlety, Tact & Scale',
        subtitle: 'Weaving together interrupted past actions, zero articles, deadline prepositions, deduction modals, and scaled comparisons',
        introduction:
          'Halfway through the 30-day journey, intermediate accuracy hinges on coordination: choosing "was walking when it started" over flat chains, matching "by/until" and "in time/on time", expressing tact with "Would you mind + -ing?" and deduction with "can’t/must be", and scaling differences naturally without "very + comparative".',
        learningObjectives: [
          'Combine background Past Continuous ("was driving") + Past Simple ("noticed") with natural future switches.',
          'Keep zero article, positive/scarce quantifiers ("a few" vs. "few"), and "by / until / for / during" exact.',
          'Deploy modals of deduction ("must be / can’t be"), past hindsight ("should have"), and soft requests fluently.',
          'Pass a multi-skill Week 2 intermediate assessment accurately.',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate integration means maintaining precision across shifting timelines, social tact, and analytical comparisons inside one connected conversation or email.',
          whenUsed:
            'Work updates, travel disruptions, peer recommendations, and thoughtful storytelling.',
          howItWorks:
            'Run a 5-part Week 2 B1–B2 check: 1) Interrupted past = Past Continuous + Past Simple. 2) Generality = zero article ("Feedback matters"); scarcity = "few/little". 3) Deadline = "by"; duration = "until/for". 4) Impossible deduction = "can’t be" (not "mustn’t be"); past regret = "should have". 5) Comparative modifier = "much/far/slightly" (never "very").',
          correctVsIncorrect: [
            { incorrect: 'While I drove to work, we discussed about the feedback, which was very clearer than last week.', correct: 'While I was driving to work, we discussed the feedback, which was much clearer than last week’s.', why: 'Ongoing background ("was driving"), direct "discuss" (no "about"), and "much" before comparative plus parallel "week’s".' },
          ],
          whyMistakesHappen:
            'Each individual rule looks simple alone; blending four structures in one fast paragraph causes old habits ("very clearer", "should of", "discuss about") to creep back.',
          comparisons: [
            {
              relatedConcept: 'Mid-Course Accuracy Filter',
              differenceSummary: 'Scan verbs (helper + tense), noun frames (zero article / quantifier), prepositions (by/until/direct verbs), and modifiers.',
              contrastExampleA: 'Rough: By Friday we mustn’t be done, and I should of called during two hours.',
              contrastExampleB: 'Clean: It can’t be finished by Friday, and I should have called for twenty minutes during the break.',
            },
          ],
          everydayUsageNotes: [
            'Reading your written email aloud softly catches 80% of missing "-have" or extra "about/very" slips before hitting send.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Week 2 B1–B2 grammar across Modules 06, 08, 12, 13, 14, and 15.',
        grammarRules: [
          {
            ruleTitle: 'Timeline & Modality Integration',
            pattern: 'while + was -ing | scheduled future (Simple) vs. arrangement (Cont.) | should have V3 | can’t be',
            explanation: 'Match verb frame to intent, background, or logical certainty.',
            examples: ['The ferry leaves at six, so we should have booked earlier—now seats are nowhere near as cheap.'],
          },
          {
            ruleTitle: 'Precision Hinges & Modifiers',
            pattern: 'by (cutoff) vs. until (continuous) | a few (positive) vs. few (scarce) | far/slightly + comparative',
            explanation: 'Use small anchor words deliberately to sharpen tone.',
            examples: ['A few colleagues arrived in time despite the storm, making setup considerably smoother.'],
          },
        ],
        vocabularyList: [
          { id: 'd14_i_v1', word: 'cohesion', partOfSpeech: 'noun', pronunciationGuide: '/kəʊˈhiːʒən/', meaning: 'how smoothly ideas connect together into a unified message', example: 'Clear transitions give Week 2 stories natural cohesion.', collocation: 'strong cohesion' },
          { id: 'd14_i_v2', word: 'milestone', partOfSpeech: 'noun', pronunciationGuide: '/ˈmaɪlstəʊn/', meaning: 'an important stage or achievement along a journey', example: 'Day 14 marks your halfway milestone in this course.', collocation: 'major milestone' },
          { id: 'd14_i_v3', word: 'disrupt', partOfSpeech: 'verb', pronunciationGuide: '/dɪsˈrʌpt/', meaning: 'to interrupt and prevent something from running smoothly', example: 'Track work disrupted morning trains, though commuters adapted quickly.', collocation: 'disrupt schedules' },
          { id: 'd14_i_v4', word: 'workaround', partOfSpeech: 'noun', meaning: 'a clever temporary solution around a snag or problem', example: 'Splitting the delivery became a practical workaround.', collocation: 'quick workaround' },
          { id: 'd14_i_v5', word: 'consistent', partOfSpeech: 'adjective', pronunciationGuide: '/kənˈsɪstənt/', meaning: 'steady and reliable without sudden drops', example: 'Consistent daily practice beats occasional cramming.', collocation: 'consistent effort' },
          { id: 'd14_i_v6', word: 'clarify', partOfSpeech: 'verb', pronunciationGuide: '/ˈklærɪfaɪ/', meaning: 'to make an idea simpler and easier to understand', example: 'Could you clarify whether we should submit by Thursday?', collocation: 'clarify expectations' },
        ],
        usefulPhrases: [
          { id: 'd14_i_p1', phrase: 'Turns out...', meaning: 'Natural spoken opener introducing a surprising discovery', whenToUse: 'Explaining what actually happened in a past story', example: 'Turns out the café wasn’t closed—it just moved one block north!' },
          { id: 'd14_i_p2', phrase: 'Better safe than sorry.', meaning: 'Common proverb backing smart precaution', whenToUse: 'Advising extra buffer time, umbrellas, or backups', example: 'Let’s leave by 7:30—better safe than sorry.' },
          { id: 'd14_i_p3', phrase: 'Fair point—let’s adjust.', meaning: 'Gracious way to accept feedback and shift plans', whenToUse: 'Collaborative work or travel planning', example: 'Fair point—let’s adjust our deadline to Thursday afternoon.' },
        ],
        dialogue: {
          title: 'Mid-Course Reflection Over Tea',
          setting: 'Two learners compare their progress after two weeks.',
          lines: [
            { speaker: 'Priya', text: 'Can you believe we’ve already hit Day 14? Looking back, I should have started logging useful phrases earlier—they stick far faster than isolated lists.' },
            { speaker: 'Omar', text: 'Same here! Yesterday while I was chatting with a neighbor, I caught myself switching smoothly between "did you go" and "would you mind".' },
            { speaker: 'Priya', text: 'Nice! What’s still trickiest for you?' },
            { speaker: 'Omar', text: 'Prepositions like "by" versus "until", and stopping myself from saying "discuss about" when talking fast.' },
            { speaker: 'Priya', text: 'Just keep noticing those—each week gets noticeably smoother!' },
          ],
        },
        speakingActivity: {
          title: 'Integrated Mid-Course Reflection',
          instruction: 'Speak for 45 seconds weaving together: an interrupted past event ("while I was..."), a deadline/time window ("by/until"), a past hindsight remark ("I should have..."), and a scaled comparison ("far / slightly / nowhere near").',
          targetPhrase: 'While I was heading to the station Tuesday, the tram paused, so I realized I should have left earlier—still, I arrived just in time and found the new express far smoother than the old bus.',
          followUpPrompt: 'Record a brief message praising one improvement from Weeks 1–2 and naming one target for Week 3.',
          sampleResponse: 'Over the past two weeks, my spoken requests became considerably more natural. Previously I relied on blunt imperatives, though now "Would you mind..." feels automatic; next week I want to tighten my prepositions in everyday work chats.',
          pronunciationTip: 'Maintain even pacing across multi-clause sentences—light breath pauses at commas boost clarity.',
        },
        listeningActivity: {
          title: 'Team Coordinator Friday Wrap-Up',
          speakerContext: 'Listen to a team coordinator wrapping up the week.',
          scriptLines: [
            { speaker: 'Lead', text: 'Great effort this week! While our supplier was updating inventory yesterday, a few volunteers pitched in early and got boxes sorted by 3:00 p.m.—well in time for pickup.' },
            { speaker: 'Lead', text: 'Our afternoon setup ran nowhere near as smoothly last month, so progress is clear. One quick reminder: nobody has to work over the weekend, and would you mind sharing availability for Monday by Sunday noon?' },
          ],
          questions: [
            { id: 'd14_i_l1', focus: 'main_idea', question: 'How did this week’s box sorting compare with last month’s setup?', options: ['It was much slower', 'Last month’s was nowhere near as smooth—this week improved clearly', 'No volunteers showed up', 'Pickup missed the deadline'], correctIndex: 1, explanation: 'The lead contrasts "nowhere near as smoothly last month" to praise real improvement.' },
            { id: 'd14_i_l2', focus: 'detail', question: 'By when did volunteers finish sorting the boxes?', options: ['By 5:00 p.m.', 'By 3:00 p.m.', 'Until midnight', 'Next Monday'], correctIndex: 1, explanation: 'They got boxes sorted "by 3:00 p.m.—well in time for pickup."' },
            { id: 'd14_i_l3', focus: 'vocabulary', question: 'What is the polite request for Monday planning?', options: ['Work Saturday morning', 'Share availability by Sunday noon', 'Order new boxes', 'Skip Monday’s meeting'], correctIndex: 1, explanation: '"Would you mind sharing availability for Monday by Sunday noon?"' },
          ],
        },
        readingPassage: {
          title: 'From Isolated Rules to Natural Judgment',
          textType: 'Learning Progress Commentary',
          paragraphs: [
            'During Week 1, building clean individual sentences took conscious focus. Across Week 2, a deeper shift occurred: choosing structures by meaning rather than mechanical checklists. Knowing that "few guests stayed" carries disappointment while "a few guests stayed" feels warm, or that "must be" signals deduction while "can’t be" signals disbelief, lets you read and speak between the lines.',
            'As you step into Week 3’s practical real-world situations—shopping, dining, travel, health, and workplace calls—these Week 2 tools turn from grammar exercises into everyday fluency.',
          ],
        },
        readingQuestions: [
          { id: 'd14_i_r1', focus: 'main_idea', question: 'What shift defines Week 2 progress according to Paragraph 1?', options: ['Memorizing irregular lists only', 'Choosing grammar structures by nuanced meaning and tone', 'Dropping speaking practice', 'Avoiding past tenses'], correctIndex: 1, explanation: 'Learners move toward selecting nuance, tone, and certainty intentionally.' },
          { id: 'd14_i_r2', focus: 'detail', question: 'How do "few guests stayed" and "a few guests stayed" differ in tone?', options: ['"Few" feels disappointing/scarce; "a few" feels positive/warm', 'Both mean zero guests arrived', '"Few" is only for uncountable nouns', 'There is no difference'], correctIndex: 0, explanation: 'Paragraph 1 notes "few" carries disappointment while "a few" feels warm.' },
          { id: 'd14_i_r3', focus: 'inference', question: 'How does Week 2 prepare learners for Week 3?', options: ['By introducing real-life scenarios like shopping and travel immediately using Week 2 tools', 'By repeating Day 1 identically', 'By skipping practical conversations', 'By removing listening tasks'], correctIndex: 0, explanation: 'Paragraph 2 links Week 2 foundations directly to Week 3 practical situations.' },
        ],
        writingActivity: {
          title: 'Week 2 Real-World Update Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence realistic email summarizing a recent snag and proposing an improved plan. Include: (1) interrupted past ("was -ing when"), (2) zero article or "a few/little", (3) "by" vs. "until", (4) "should have" OR "can’t be", and (5) one scaled comparison + "Would you mind + -ing?".',
          starterTemplate: 'Hi Alex,\nWhile we were reviewing ..., we noticed ...\nLooking back, we should have ..., since ...\nThis update is considerably clearer than last week’s.\nWould you mind confirming by ...?',
          targetWordCount: '85–120 words',
          checklist: [
            'Are direct verbs ("discuss", "reach") free of stray "about/at"?',
            'Are "should have", "can’t be", and "Would you mind + -ing" formed cleanly?',
            'Are comparisons scaled with valid modifiers (never "very + comparative")?',
          ],
          sampleResponse: 'Hi Alex, While we were unpacking the morning delivery, we realized two boxes contained older brochures. Looking back, I should have double-checked the SKU list yesterday before confirming receipt. Fortunately, we still have a little time before Saturday’s fair, and the updated flyer looks far cleaner than last month’s layout. The courier stays open until six today, so this can’t be hard to swap by tomorrow noon. Would you mind forwarding the printer’s confirmation email when you get a chance?',
        },
        guidedPractice: [
          { id: 'd14_i_gp1', instruction: 'Edit all Week 2 errors across one sentence', prompt: 'We discussed about the plan during two hours; I should of checked it very earlier.', modelAnswer: 'We discussed the plan for two hours; I should have checked it much earlier.' },
          { id: 'd14_i_gp2', instruction: 'Fix deduction, article, and quantifier errors', prompt: 'The happiness matters, and there mustn’t be any tickets left—very a few people lined up early.', modelAnswer: 'Happiness matters, and there can’t be any tickets left—few people (or only a few people) lined up early.' },
        ],
        interactiveExercises: [
          { id: 'd14_i_ex1', type: 'sentence_correction', prompt: 'Fix four Week 2 errors: "While I drove home, I should of called; traffic was very worse than Friday."', correctAnswer: 'While I was driving home, I should have called; traffic was much worse than Friday’s.', acceptableAnswers: ['While I was driving home, I should have called; traffic was far worse than Friday’s.', 'While I was driving home, I should have called; traffic was much worse than on Friday.'], hint: 'Background "was driving", "should have", "much" (not "very"), and parallel "Friday’s".', explanation: 'Fixes tense aspect, past modal, modifier, and target balance.' },
          { id: 'd14_i_ex2', type: 'multiple_choice', prompt: 'Choose the cleanest sentence:', options: ['We arrived to Vienna on time, though few hotels had rooms.', 'We arrived in Vienna just in time for the evening train, and a few cafés were still open.', 'Would you mind to wait until five?', 'The patience makes every trip very easier.'], correctAnswer: 'We arrived in Vienna just in time for the evening train, and a few cafés were still open.', acceptableAnswers: ['We arrived in Vienna just in time for the evening train, and a few cafés were still open.'], hint: 'Check "arrive in", "just in time for", and "a few".', explanation: 'Every preposition and quantifier aligns cleanly.' },
          { id: 'd14_i_ex3', type: 'fill_in_blank', prompt: 'Complete accurately: "That parcel ___ be mine—I didn’t order anything this week!"', correctAnswer: "can't", acceptableAnswers: ["can't", 'cannot'], hint: 'Modal for logical impossibility right now.', explanation: 'Use "can’t be" to reject an impossible guess.' },
          { id: 'd14_i_ex4', type: 'reorder_words', prompt: 'Arrange the balanced proportional thought:', correctAnswer: 'The earlier we leave, the less traffic we hit.', acceptableAnswers: ['The earlier we leave, the less traffic we hit'], hint: 'Open both halves with "The".', explanation: 'Correlative comparison rhythm.' },
          {
            id: 'd14_i_ex5',
            type: 'matching',
            prompt: 'Match each Week 2 diagnostic fix to why it matters:',
            matchingPairs: [
              { left: 'much clearer (not very clearer)', right: 'Valid degree modifier on comparatives' },
              { left: 'by 5:00 (not until 5:00)', right: 'Submission deadline vs. duration' },
              { left: 'can’t be closed (not mustn’t be)', right: 'Logical deduction impossibility' },
              { left: 'a few minutes (not little)', right: 'Positive sufficiency + countable plural' },
            ],
            hint: 'Notice degree, deadline, deduction, and quantifier count.',
            explanation: 'Spotting these four contrasts lifts intermediate writing fast.',
          },
        ],
        dailyQuiz: [
          { id: 'd14_int_q1', question: 'Which sentence handles tense, preposition, and verb pairing cleanly?', options: ['While I waited until noon, we discussed about the new route.', 'While I was waiting at the corner, Sam arrived just in time for the bus.', 'I should of known the train doesn’t run on time during two hours.', 'We arrived to Munich slightly earlier than planned.'], correctIndex: 1, explanation: 'Background Past Continuous + exact "at the corner" + "just in time for".' },
          { id: 'd14_int_q2', question: 'Select the accurate logical deduction + quantifier pair:', options: ['Few seats were left, so the hall mustn’t be empty.', 'Almost no lights are on—the shop can’t be open, though a few cars are still parked.', 'There is a few hope we’ll catch it.', 'He musted leave early because of rain.'], correctIndex: 1, explanation: '"Can’t be" expresses impossibility; "a few cars" matches countable plural.' },
          { id: 'd14_int_q3', question: 'Which response accepts "Would you mind swapping seats with me?"', options: ['Yes, I mind very much, go ahead!', 'Not at all—happy to swap!', 'You don’t have to swap.', 'I would mind to swap right now.'], correctIndex: 1, explanation: '"Not at all" signals friendly willingness.' },
          { id: 'd14_int_q4', question: 'Choose the error-free degree comparison:', options: ['Today’s session moved very smoother than Monday’s.', 'Today’s session moved considerably more smoothly than Monday’s.', 'The sooner we start, better it gets.', 'Quietness is preferable than noise.'], correctIndex: 1, explanation: '"Considerably" modifies adverb comparative "more smoothly" cleanly.' },
          { id: 'd14_int_q5', question: 'Complete: "Please confirm by noon; our office stays open ___ 5:30."', options: ['by', 'until', 'during', 'in time'], correctIndex: 1, explanation: 'Continuous opening hours use "until".' },
        ],
        commonMistakes: [
          { incorrect: 'Would you mind to check if he arrived to the hotel yet?', correct: 'Would you mind checking if he arrived at the hotel yet?', why: '"Mind" takes "-ing", and "arrive" takes "at" for buildings/hotels.' },
          { incorrect: 'More fast we finish, more earlier we can leave.', correct: 'The faster we finish, the earlier we can leave.', why: 'Keep "the" on both sides and use flat comparative "-er" on "fast" and "early".' },
        ],
        revisionSummary: 'Week 2 B1–B2 assessment unified background/interrupted timelines, deadline vs. duration prepositions, tactful requests, deduction modals, and scaled comparisons.',
        dailyChallenge: {
          title: 'Two-Minute Voice Audit',
          task: 'Record a 60-second voice summary of a busy week using one "was -ing when", one "should have", one "by vs. until", and one scaled comparison—then listen back specifically checking prepositions.',
          successTip: 'Self-listening catches tiny missing words ("have", "the", "at") almost immediately!',
        },
        completionCriteria: ['Consolidate Days 8–13 nuance', 'Finish audio & reading quizzes', 'Pass 5 integrated exercises', 'Score 70%+ on Week 2 Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 14 · Week 2 Executive Integration: Precision, Tact & Narrative Craft',
        subtitle: 'Combining past-in-past flashbacks, shell-noun cohesion, formal prepositions, epistemic modals, and parallel contrasts',
        introduction:
          'At C1 level, Week 2 mastery is measured by effortless flow across dense ideas: framing flashbacks with Past Perfect and future certainty with Future Perfect ("by next Friday we’ll have tested"), eliminating ambiguous "this/it" via shell nouns, deploying diplomatic hedging ("I was wondering if / needn’t have"), and enforcing airtight comparison parallelism.',
        learningObjectives: [
          'Integrate narrative sequence (Past Perfect), future milestones (Future Perfect), and epistemic past deduction ("could well have / needn’t have").',
          'Eliminate ambiguous pronouns and preposition duplication across multi-clause prose.',
          'Deploy reframing contrasts ("not so much X as Y"), ratios ("twice as...as"), and "all the more" idiomatically.',
          'Verify C1–C2 Week 2 integration on a high-precision diagnostic quiz.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'True C1 control lets you combine multiple nuanced grammar systems in one calm paragraph without sacrificing conversational warmth or logical clarity.',
          whenUsed:
            'Executive summaries, thoughtful debriefs, sensitive negotiations, and analytical essays.',
          howItWorks:
            'Run a 4-layer C1 synthesis check: 1) Time Depth: "By June we will have reviewed what had stalled in March." 2) Reference & Prepositions: replace bare "this" with a shell noun; use "despite" (no "of") and "prior to + -ing". 3) Modality: distinguish "needn’t have V3" vs. "didn’t need to"; hedge gracefully. 4) Comparison Logic: compare like with like ("that/those of") and reframe cleanly ("not so much X as Y").',
          correctVsIncorrect: [
            { incorrect: 'Despite of the delay, you didn’t need to print fifty copies you’re holding—this frustrated staff whose workload is higher than last year.', correct: 'Despite the delay, you needn’t have printed the fifty copies you’re holding; that oversight frustrated staff whose workload is higher than last year’s.', why: 'Fixes "despite", swaps "didn’t need to" for wasted-effort "needn’t have", upgrades bare "this" to "that oversight", and balances "last year’s".' },
          ],
          whyMistakesHappen:
            'Complex prose concentrates four grammatical decisions into thirty words; proofreading specifically for referent matching and wasted-action modals catches subtle high-level slips.',
          comparisons: [
            {
              relatedConcept: 'Executive Cohesion Checklist',
              differenceSummary: 'Every sentence earns its place when timelines anchor cleanly, pronouns point uniquely, requests cushion tactfully, and contrasts match targets.',
              contrastExampleA: 'Cluttered: Despite of budget limits, we’ll finish by Friday; this isn’t as hard as last month.',
              contrastExampleB: 'Crisp: Despite tighter margins, by Friday we will have wrapped up Phase 2—a sprint not so much costly as coordination-heavy.',
            },
          ],
          everydayUsageNotes: [
            'Strong speakers vary sentence cadence: pair one rich analytical sentence with a crisp, six-word takeaway.',
          ],
        },
        grammarFocusSummary:
          'Capstone integration of Week 2 C1 skills across Modules 06, 08, 12, 13, 14, 15, and 20.',
        grammarRules: [
          {
            ruleTitle: 'C1 Narrative & Analytical Synergy',
            pattern: 'By [time] + will have V3 | prior to + -ing | needn’t have V3 | not so much X as Y',
            explanation: 'Combine timeline projection, formal transitions, past modality, and crisp contrast effortlessly.',
            examples: ['Prior to signing, we realized we needn’t have worried—costs were half as steep as those of last spring.'],
          },
          {
            ruleTitle: 'Zero Referent Drift',
            pattern: 'Shell noun ("this trade-off") + parallel comparison ("that/those of") + single preposition placement',
            explanation: 'Leave zero room for readers to misread "this", "which", or comparative ellipsis.',
            examples: ['The team on which we relied delivered insights twice as actionable as those from external vendors.'],
          },
        ],
        vocabularyList: [
          { id: 'd14_a_v1', word: 'synthesis', partOfSpeech: 'noun', pronunciationGuide: '/ˈsɪnθəsɪs/', meaning: 'combining separate elements into one coherent whole', example: 'Day 14 tests real-time synthesis across six grammar areas.', collocation: 'clear synthesis' },
          { id: 'd14_a_v2', word: 'oversight', partOfSpeech: 'noun', meaning: 'an unintended omission or small mistake', example: 'Adding a checklist prevents costly oversights prior to launch.', collocation: 'prevent an oversight' },
          { id: 'd14_a_v3', word: 'viable', partOfSpeech: 'adjective', pronunciationGuide: '/ˈvaɪəbəl/', meaning: 'capable of working successfully in practice', example: 'Shorter evening runs remain a viable workaround.', collocation: 'viable alternative' },
          { id: 'd14_a_v4', word: 'temper', partOfSpeech: 'verb', pronunciationGuide: '/ˈtempər/', meaning: 'to soften or moderate an extreme tone or claim', example: 'Modal hedging tempers critique without blurring meaning.', collocation: 'temper expectations' },
          { id: 'd14_a_v5', word: 'seamless', partOfSpeech: 'adjective', pronunciationGuide: '/ˈsiːmləs/', meaning: 'smooth and continuous without awkward breaks', example: 'Careful pronoun links create seamless paragraph transitions.', collocation: 'seamless transition' },
          { id: 'd14_a_v6', word: 'trajectory', partOfSpeech: 'noun', pronunciationGuide: '/trəˈdʒektəri/', meaning: 'the path or direction something follows over time', example: 'Consistent habits put your fluency on an upward trajectory.', collocation: 'upward trajectory' },
        ],
        usefulPhrases: [
          { id: 'd14_a_p1', phrase: 'In retrospect, we needn’t have...', meaning: 'Calm acknowledgment of unnecessary past worry or work', whenToUse: 'Post-project reflections and team debriefs', example: 'In retrospect, we needn’t have panicked over Tuesday’s snow forecast.' },
          { id: 'd14_a_p2', phrase: 'What matters isn’t so much X as Y.', meaning: 'Sharp reframing in discussions', whenToUse: 'Guiding a group toward what genuinely drives results', example: 'What matters isn’t so much length as precision.' },
          { id: 'd14_a_p3', phrase: 'By the end of Week 2, you’ll have...', meaning: 'Future Perfect milestone projection', whenToUse: 'Setting clear expectations in leadership or coaching', example: 'By tomorrow evening, we’ll have finalized every schedule slot.' },
        ],
        dialogue: {
          title: 'Post-Pilot Executive Check-In',
          setting: 'Two leads synthesize learnings ahead of Week 3 expansion.',
          lines: [
            { speaker: 'Claire', text: 'By Friday, we’ll have piloted the new intake workflow across three clinics—quite an encouraging milestone.' },
            { speaker: 'Devon', text: 'Agreed. In retrospect, we needn’t have printed separate paper guides; 90% of patients scanned the desk QR code.' },
            { speaker: 'Claire', text: 'Wait—check-in times at North Clinic were twice as fast as those at Harbor Branch. Was Harbor’s snag software speed?' },
            { speaker: 'Devon', text: 'Not so much software speed as unclear lobby signage. Prior to expanding Monday, might I suggest placing one tall floor stand right by the entrance?' },
            { speaker: 'Claire', text: 'Done—that modest tweak should make the whole rollout far smoother.' },
          ],
        },
        speakingActivity: {
          title: '60-Second Executive Debrief',
          instruction: 'Deliver a crisp 60-second debrief weaving together: Future Perfect ("By next week I will have..."), "needn’t have" or "could well have", "prior to / in light of", and a parallel comparison + reframe.',
          targetPhrase: 'In light of Week 2 practice, my hesitation stems not so much from vocabulary gaps as from rushing prepositions; prior to Day 21, I will have tightened every comparison target.',
          followUpPrompt: 'Summarize a real work or study adjustment aloud using C1 hedging and balanced contrast.',
          sampleResponse: 'Looking back at last month’s schedule, I needn’t have crammed three topics every Sunday; fifteen focused minutes daily yielded recall twice as reliable as weekend marathons. By Day 30, I will have turned that habit into an effortless routine.',
          pronunciationTip: 'Deliver reframing pauses ("not so much X... as Y") calmly without rushing final syllables.',
        },
        listeningActivity: {
          title: 'Mid-Quarter Planning Sync',
          speakerContext: 'Listen to a project director briefing department leads.',
          scriptLines: [
            { speaker: 'Director', text: 'By Tuesday afternoon, we will have wrapped up vendor interviews—a timeline half as drawn-out as last autumn’s.' },
            { speaker: 'Director', text: 'In light of strong local bids, our hurdle isn’t so much budget as shipping lead times. Prior to signing anything, I was wondering if logistics could verify regional stock—though you needn’t audit minor stationery items we already store onsite.' },
          ],
          questions: [
            { id: 'd14_a_l1', focus: 'main_idea', question: 'How does the current interview timeline compare with last autumn’s?', options: ['Twice as slow', 'Half as drawn-out ("half as long")', 'Identical length', 'Abandoned completely'], correctIndex: 1, explanation: 'The director notes it is "half as drawn-out as last autumn’s."' },
            { id: 'd14_a_l2', focus: 'detail', question: 'What is the real hurdle according to the director?', options: ['Not budget, but shipping lead times', 'Missing interviews', 'Stationery shortages', 'Staff objections'], correctIndex: 0, explanation: '"Our hurdle isn’t so much budget as shipping lead times."' },
            { id: 'd14_a_l3', focus: 'vocabulary', question: 'Why shouldn’t logistics audit minor stationery items?', options: ['Because they are already stored onsite', 'Because stationery costs too much', 'Because suppliers canceled', 'Because nobody uses stationery'], correctIndex: 0, explanation: '"You needn’t audit minor stationery items we already store onsite."' },
          ],
        },
        readingPassage: {
          title: 'Architecture of Persuasive Clarity',
          textType: 'Senior Editorial Essay',
          paragraphs: [
            'Persuasive English rarely announces its grammar; instead, invisible structural choices guide the listener’s trust. Future Perfect anchors clear commitments ("By Friday we’ll have resolved both bottlenecks"), past epistemic modals keep blame fair ("They could well have overlooked the late memo"), and shell nouns prevent pronoun guesswork across long paragraphs.',
            'Equally vital is tonal restraint. Replacing blunt imperatives with tactful modal hedging and tightening loose "better than" claims into parallel ratios turns everyday updates into communication that earns swift agreement.',
          ],
        },
        readingQuestions: [
          { id: 'd14_a_r1', focus: 'main_idea', question: 'What central theme unites Paragraph 1 and Paragraph 2?', options: ['Subtle grammatical precision builds reader trust and persuasive clarity quietly', 'Only Future Perfect verbs matter in memos', 'Imperatives always persuade fastest', 'Shell nouns should be avoided'], correctIndex: 0, explanation: 'Both paragraphs explain how invisible precision in timelines, modals, pronouns, and hedging builds trust.' },
          { id: 'd14_a_r2', focus: 'detail', question: 'What interpersonal benefit does modal hedging + past epistemic phrasing provide?', options: ['Turns updates longer', 'Keeps critique fair and non-accusatory while earning cooperation', 'Hides real deadlines', 'Removes all comparisons'], correctIndex: 1, explanation: 'Fair deductions ("could well have") and polite hedging foster swift agreement without defensiveness.' },
          { id: 'd14_a_r3', focus: 'vocabulary_in_context', question: 'What does "restraint" mean in "tonal restraint"?', options: ['Controlled, measured moderation rather than overstatement', 'Total silence', 'Physical force', 'Grammatical error'], correctIndex: 0, explanation: '"Tonal restraint" reflects calm, measured word choice.' },
        ],
        writingActivity: {
          title: 'Week 2 C1 Synthesis Memo',
          activityType: 'email',
          instruction: 'Write a 6-sentence executive debrief email synthesizing Week 2 tools: (1) Future Perfect OR Past Perfect, (2) "needn’t have" OR "could well have", (3) "in light of / prior to + -ing", (4) shell-noun cohesion ("this adjustment / that oversight"), and (5) parallel ratio comparison + "not so much X as Y".',
          starterTemplate: 'Hi Team,\nBy Monday morning, we will have completed ...\nIn light of recent feedback, our earlier concern wasn’t so much ... as ...\nIn fact, this adjustment runs twice as smoothly as that of ...\nPrior to rolling out Phase 2, we needn’t have ...',
          targetWordCount: '100–145 words',
          checklist: [
            'Are Future/Past Perfect, "prior to + -ing", and "needn’t have" accurately formed?',
            'Do shell nouns remove every bare ambiguous "this/it"?',
            'Are comparisons strictly parallel ("that of / those of" or possessive)?',
          ],
          sampleResponse: 'Hi Team, By Thursday afternoon we will have completed all regional onboarding interviews—a schedule twice as brisk as that of last spring. In light of early participant feedback, our main friction point wasn’t so much technical setup as unclear calendar invites. That tiny oversight could well have caused Tuesday’s late log-ins, yet one clear confirmation link resolved it immediately. In retrospect, we needn’t have built a twelve-page manual when a single visual card worked far better. Prior to launching next month’s cohort, might I suggest keeping the one-page summary upfront?',
        },
        guidedPractice: [
          { id: 'd14_a_gp1', instruction: 'Edit C1 errors in one cohesive pass', prompt: 'Despite of heavy rain, you didn’t need to bring five umbrellas you’re carrying; this slowed us down prior to board.', modelAnswer: 'Despite heavy rain, you needn’t have brought the five umbrellas you’re carrying; that extra luggage slowed us down prior to boarding.' },
          { id: 'd14_a_gp2', instruction: 'Fix comparison target and ratio syntax', prompt: 'Response times in Sector B are three times more quick than Sector A.', modelAnswer: 'Response times in Sector B are three times as quick as those in Sector A.' },
        ],
        interactiveExercises: [
          { id: 'd14_a_ex1', type: 'sentence_correction', prompt: 'Fix four C1 errors: "Despite of delays, by Friday we will finished; the obstacle isn’t so much cost than coordination."', correctAnswer: 'Despite delays, by Friday we will have finished; the obstacle isn’t so much cost as coordination.', acceptableAnswers: ['Despite the delays, by Friday we will have finished; the obstacle isn’t so much cost as coordination.'], hint: 'Drop "of" after "despite", add "have" in Future Perfect, pair "not so much...as".', explanation: 'Fixes preposition redundancy, Future Perfect morphology, and contrast frame.' },
          { id: 'd14_a_ex2', type: 'multiple_choice', prompt: 'Pick the sentence with flawless C1 cohesion & comparison:', options: ['Every of the manuals were twice longer as last year.', 'In light of testing, engagement on Version B was twice as steady as that of Version A.', 'You didn’t need to print those stacks sitting on your desk right now!', 'Prior to sign, read the policy on which we agreed on.'], correctAnswer: 'In light of testing, engagement on Version B was twice as steady as that of Version A.', acceptableAnswers: ['In light of testing, engagement on Version B was twice as steady as that of Version A.'], hint: 'Check "that of" parallel target and "twice as...as".', explanation: 'Zero errors across preposition, ratio, and ellipsis.' },
          { id: 'd14_a_ex3', type: 'fill_in_blank', prompt: 'Complete the wasted-effort modal cleanly: "The rain stopped an hour ago—you ___ have carried that heavy coat all day!"', correctAnswer: "needn't", acceptableAnswers: ["needn't", 'need not'], hint: 'Action already done unnecessarily.', explanation: '"Needn’t have + V3" captures completed unnecessary effort.' },
          { id: 'd14_a_ex4', type: 'reorder_words', prompt: 'Assemble the C1 diplomatic opener:', correctAnswer: 'Prior to finalizing dates, might I suggest polling the group?', acceptableAnswers: ['Prior to finalizing dates, might I suggest polling the group'], hint: 'Preposition + -ing first, then hedged modal question.', explanation: 'Balanced formal phrasing without stiffness.' },
          {
            id: 'd14_a_ex5',
            type: 'matching',
            prompt: 'Match each Week 2 C1 mechanism to its primary benefit:',
            matchingPairs: [
              { left: 'Shell noun ("that oversight")', right: 'Prevents vague pronoun antecedents' },
              { left: 'that / those of', right: 'Keeps comparisons logically parallel' },
              { left: 'needn’t have V3', right: 'Marks unnecessary effort already taken' },
              { left: 'not so much X as Y', right: 'Reframes root cause crisply' },
            ],
            hint: 'Notice pronoun clarity, logic, past effort, and reframing.',
            explanation: 'Combined mastery across Week 2 pillars.',
          },
        ],
        dailyQuiz: [
          { id: 'd14_adv_q1', question: 'Which sentence integrates Week 2 C1 structures without error?', options: ['Despite of tight budgets, by May we will have launched a hub twice as agile as last year.', 'By May, we will have upgraded transit speeds to levels twice as reliable as those of neighboring towns.', 'You didn’t need to haul all those heavy crates you just unpacked!', 'With a view to cut delays, that is the policy on which we voted on.'], correctIndex: 1, explanation: 'Future Perfect + "twice as...as" + parallel "those of".' },
          { id: 'd14_adv_q2', question: 'Select the error-free gerund + hedging construction:', options: ['Prior to sign the lease, might I suggest to verify noise rules?', 'Prior to signing the lease, might I suggest verifying noise rules?', 'In light recent noise, I was wondering could we move rooms?', 'Needn’t to have printed all those slides!'], correctIndex: 1, explanation: 'Prepositional "to + -ing" ("signing") + "suggest + -ing" ("verifying").' },
          { id: 'd14_adv_q3', question: 'Which reframe + shell noun pair reads cleanest?', options: ['Costs rose and rooms shrank; this wasn’t so much fair than sudden.', 'Costs rose and rooms shrank; that dual shift wasn’t so much sudden as poorly communicated.', 'Every of these problems stem from coordination.', 'The outcome was very preferable than our fallback.'], correctIndex: 1, explanation: '"That dual shift" eliminates vague "this", and "not so much X as Y" pairs cleanly.' },
          { id: 'd14_adv_q4', question: 'Complete: "Given the missing street sign, the delivery driver ___ turned onto Oak Lane by mistake."', options: ['could well have', 'mustn’t have', 'didn’t need to', 'needn’t have'], correctIndex: 0, explanation: 'Plausible non-blaming past deduction uses "could well have + V3".' },
          { id: 'd14_adv_q5', question: 'Which sentence uses "all the more" accurately?', options: ['Fixing two bugs made her weekend rest all the more deserved.', 'She ran all the more faster than last time.', 'All the more people arrived on time despite snow.', 'It was all the more best choice.'], correctIndex: 0, explanation: '"All the more + base/gradable adjective" intensifies justified praise.' },
        ],
        commonMistakes: [
          { incorrect: 'Prior to finalize the agenda, let’s eliminate ambiguity.', correct: 'Prior to finalizing the agenda, let’s eliminate ambiguity.', why: '"Prior to" acts as a preposition and requires "-ing" or a noun.' },
          { incorrect: 'Turnout at our branch exceeded last year.', correct: 'Turnout at our branch exceeded that of last year (or: ...last year’s).', why: 'Compare turnout to "that of last year" (turnout), never to a bare calendar year.' },
        ],
        revisionSummary: 'Week 2 C1 milestone complete! You synthesized Future Perfect anchors, shell-noun cohesion, complex prepositions, epistemic modality, and strictly parallel comparisons.',
        dailyChallenge: {
          title: 'One-Paragraph Executive Polish',
          task: 'Draft and speak aloud a 4-sentence update on a real task combining Future Perfect ("By Friday I will have..."), one "not so much X as Y" reframe, and one parallel comparison.',
          successTip: 'Audit every "this" and every "than/as" target for airtight logic.',
        },
        completionCriteria: ['Master Week 2 C1 synthesis', 'Finish audio & reading quizzes', 'Complete 5 diagnostic exercises', 'Score 70%+ on Week 2 Assessment'],
      },
    },
  },

  // =========================================================================
  // DAY 15 — Shopping, Money & Transactions
  // =========================================================================
  {
    dayNumber: 15,
    dayId: 'day_15',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Shopping, Money & Transactions',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 15 · Essential Shopping, Prices & Polite Transactions',
        subtitle: 'Asking "How much is/are...?", sizes, paying by card or cash, and countable vs. uncountable money words',
        introduction:
          'Welcome to Week 3—practical everyday English in action! Today you step into real shops, markets, and checkout counters. You will practice asking prices smoothly, trying on sizes, counting items vs. uncountable "money/cash/change", and paying or asking for a receipt politely.',
        learningObjectives: [
          'Ask prices accurately using "How much is this?" (singular) vs. "How much are these?" (plural).',
          'Keep "money", "cash", and "change" uncountable (singular verbs, never *"moneys").',
          'Handle fitting rooms, sizes, and payments politely ("Do you take cards?", "I’m just looking, thanks!").',
          'Avoid common beginner errors like *"How many does it cost?" or *"a small moneys".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Transactional English relies on friendly, direct questions about cost, size, color, payment method, and returns.',
          whenUsed:
            'Grocery stores, clothing shops, farmers markets, pharmacies, and ticket counters.',
          howItWorks:
            'Always ask prices with "How much" (never "How many") because "money" is uncountable: "How much is this mug?" / "How much are those socks?" At checkout, say "I’ll pay by card / in cash" and keep uncountable words singular ("Here is your change").',
          correctVsIncorrect: [
            { incorrect: 'How many cost these shoes? I don’t have many moneys.', correct: 'How much do these shoes cost? I don’t have much cash.', why: 'Price questions use "How much", and "money/cash" are uncountable ("much", never plural).' },
            { incorrect: 'I want try on a medium size—where is fitting room?', correct: 'I’d like to try on a medium—where is the fitting room?', why: '"I’d like to" sounds warmer than "I want", and singular "the fitting room" needs "the".' },
          ],
          whyMistakesHappen:
            'Because coins and bills are countable, learners expect "money" to take "-s" or "many". Always treat money, cash, and change as uncountable liquids—use "much / a little / some".',
          comparisons: [
            {
              relatedConcept: 'This/That (Singular) vs. These/Those (Plural)',
              differenceSummary: 'Match your pointer word and verb to one item vs. two or more items (or pair items like jeans/glasses/shoes).',
              contrastExampleA: 'How much is this scarf? / Does it come in blue?',
              contrastExampleB: 'How much are these jeans? / Do they fit?',
            },
          ],
          everydayUsageNotes: [
            'Remember: "jeans", "pants", "shoes", and "sunglasses" are ALWAYS plural in English—ask "How much are these jeans?"',
          ],
        },
        grammarFocusSummary:
          'Connects Quantifiers ("much/many/some/any" M13 T07), Polite Modals ("Can I / Could I" M14 T02), and Countable/Uncountable Nouns (M03 T05).',
        grammarRules: [
          {
            ruleTitle: 'Asking Prices & Talking About Money',
            pattern: 'How much is + singular? | How much are + plural? | How much does/do ... cost?',
            explanation: '"Money", "cash", and "change" always take singular verbs ("Your change is two dollars").',
            examples: ['How much is that blue mug?', 'How much do these headphones cost?', 'Do you have any small change?'],
          },
          {
            ruleTitle: 'Polite Store Requests',
            pattern: 'Can/Could I try this on? | Do you have this in [size]? | I’d like to pay by card.',
            explanation: 'Pair "I’d like to..." or "Could I..." for friendly checkout service.',
            examples: ['Could I have a bag, please?', 'Could I get a paper receipt?'],
          },
        ],
        vocabularyList: [
          { id: 'd15_b_v1', word: 'price tag', partOfSpeech: 'noun', pronunciationGuide: '/ˈpraɪs tæɡ/', meaning: 'the small label showing how much an item costs', example: 'I can’t find the price tag on this sweater.', collocation: 'check the price tag' },
          { id: 'd15_b_v2', word: 'discount', partOfSpeech: 'noun', pronunciationGuide: '/ˈdɪskaʊnt/', meaning: 'a reduction below the normal price', example: 'Winter coats are at a twenty-percent discount today.', collocation: 'student discount' },
          { id: 'd15_b_v3', word: 'cashier', partOfSpeech: 'noun', pronunciationGuide: '/kæˈʃɪər/', meaning: 'the shop worker who takes your payment at the counter', example: 'Ask the cashier if they accept contactless cards.', collocation: 'friendly cashier' },
          { id: 'd15_b_v4', word: 'refund', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˈriːfʌnd/', meaning: 'money paid back to you when you return an item', example: 'Can I get a refund if these shoes don’t fit?', collocation: 'full refund' },
          { id: 'd15_b_v5', word: 'fitting room', partOfSpeech: 'noun', pronunciationGuide: '/ˈfɪtɪŋ ruːm/', meaning: 'a small private room in a clothes shop where you try items on', example: 'The fitting rooms are right next to the mirrors.', collocation: 'try on in the fitting room' },
          { id: 'd15_b_v6', word: 'change', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/tʃeɪndʒ/', meaning: 'coins or bills returned to you when you pay more than the price', example: 'Keep the change—have a great day!', collocation: 'small change' },
        ],
        usefulPhrases: [
          { id: 'd15_b_p1', phrase: 'I’m just looking, thank you.', meaning: 'Friendly reply when a clerk offers help before you’re ready', whenToUse: 'Browsing inside clothing or electronics stores', example: 'Thanks for asking, I’m just looking for now!' },
          { id: 'd15_b_p2', phrase: 'Do you take credit cards, or cash only?', meaning: 'Asking clearly which payment types work', whenToUse: 'Street stalls, small bakeries, taxis', example: 'Excuse me, do you take cards, or is it cash only?' },
          { id: 'd15_b_p3', phrase: 'Do you have this in a medium?', meaning: 'Requesting another clothing/shoe size', whenToUse: 'Clothing and shoe shops', example: 'I love the color—do you have this jacket in a medium?' },
        ],
        dialogue: {
          title: 'Buying a Jacket on Sale',
          setting: 'Marco visits a neighborhood clothing shop before work.',
          lines: [
            { speaker: 'Clerk', text: 'Good morning! Can I help you find anything today?' },
            { speaker: 'Marco', text: 'Hi! Yes—how much is this green rain jacket? I don’t see a price tag.' },
            { speaker: 'Clerk', text: 'Let me check. It’s originally sixty dollars, though today it’s 25% off—so forty-five dollars!' },
            { speaker: 'Marco', text: 'Oh, great! Could I try it on in a medium? The fitting room is over there, right?' },
            { speaker: 'Clerk', text: 'Yes, right behind the display. Let me know how it fits!' },
            { speaker: 'Marco', text: 'It fits perfectly! I’ll take it—I’d like to pay by card, and could I get a receipt, please?' },
          ],
        },
        speakingActivity: {
          title: 'Checkout Counter Role-Play',
          instruction: 'Speak aloud as a shopper asking the price of an item, checking for a different size/color, and paying cleanly at the counter.',
          targetPhrase: 'Excuse me, how much are these running shoes? Do you have them in a size nine, and do you take contactless cards?',
          followUpPrompt: 'Record two polite questions: one asking about a student/weekend discount and one asking about the return policy.',
          sampleResponse: 'Hi, I’d like to buy this blue backpack. Do you offer a student discount, and can I return it with the receipt within two weeks if it’s too small?',
          pronunciationTip: 'Pause softly before "thank you" or "please" and stress price words ("FORTY-five dollars").',
        },
        listeningActivity: {
          title: 'Farmers Market Checkout',
          speakerContext: 'Listen to Elena buying fruit and asking about payment.',
          scriptLines: [
            { speaker: 'Elena', text: 'Good morning! How much are those baskets of fresh strawberries?' },
            { speaker: 'Vendor', text: 'One basket is four dollars, or two for seven dollars today!' },
            { speaker: 'Elena', text: 'That’s a great deal—I’ll take two baskets and one jar of honey. How much is the honey?' },
            { speaker: 'Vendor', text: 'The honey is eight dollars, so your total comes to fifteen dollars. Cash or card?' },
            { speaker: 'Elena', text: 'I’ll pay in cash—here is a twenty-dollar bill.' },
            { speaker: 'Vendor', text: 'Thank you! Here are your berries and five dollars in change.' },
          ],
          questions: [
            { id: 'd15_b_l1', focus: 'detail', question: 'What is the total cost for two baskets of strawberries and one jar of honey?', options: ['Eleven dollars', 'Fifteen dollars', 'Twenty dollars', 'Eight dollars'], correctIndex: 1, explanation: 'Two baskets ($7) + honey ($8) = $15 total.' },
            { id: 'd15_b_l2', focus: 'detail', question: 'How does Elena pay?', options: ['By credit card', 'With a mobile phone', 'In cash with a twenty-dollar bill', 'She asks for a refund'], correctIndex: 2, explanation: 'She says "I’ll pay in cash—here is a twenty-dollar bill."' },
            { id: 'd15_b_l3', focus: 'vocabulary', question: 'How much change does Elena receive back?', options: ['Four dollars', 'Five dollars', 'Seven dollars', 'Two dollars'], correctIndex: 1, explanation: '$20 - $15 = "five dollars in change."' },
          ],
        },
        readingPassage: {
          title: 'Smart Weekend Shopping Tips',
          textType: 'Consumer How-To Guide',
          paragraphs: [
            'Before paying at any store, a few quick checks save money and trouble. First, verify whether a sale item allows a full refund or only store credit if it doesn’t fit at home. Keep paper or digital receipts in one safe folder for thirty days.',
            'Second, when visiting neighborhood markets or small food trucks, carry a little cash in small bills. Many local stalls still prefer cash for purchases under ten dollars, and handing over a small bill helps vendors keep enough change.',
          ],
        },
        readingQuestions: [
          { id: 'd15_b_r1', focus: 'main_idea', question: 'What is this short guide mainly helping shoppers avoid?', options: ['Buying too much fruit', 'Return surprises and cash-change headaches', 'Using large shopping malls', 'Speaking to cashiers'], correctIndex: 1, explanation: 'Paragraphs 1 and 2 advise checking return rules, keeping receipts, and carrying small bills.' },
          { id: 'd15_b_r2', focus: 'detail', question: 'How long should shoppers hold onto receipts according to Paragraph 1?', options: ['Two days', 'Thirty days', 'Six months', 'One hour'], correctIndex: 1, explanation: 'Paragraph 1 suggests "for thirty days."' },
          { id: 'd15_b_r3', focus: 'vocabulary_in_context', question: 'What does "store credit" mean if an item cannot get a cash refund?', options: ['A free jacket', 'Money you can spend only inside that same store later', 'A bank loan', 'A lower tax'], correctIndex: 1, explanation: 'Store credit lets you exchange value for other items in that store rather than cash back.' },
        ],
        writingActivity: {
          title: 'Short Store Inquiry & Purchase Dialogue',
          activityType: 'sentence',
          instruction: 'Write 5 lines of a short shop conversation (Shopper + Clerk). Include: asking a price ("How much is/are...?"), checking a size or discount, choosing payment ("by card / in cash"), and asking politely for a receipt.',
          starterTemplate: 'Shopper: Excuse me, how much ...\nClerk: It is ..., and today ...\nShopper: Great! Do you have ...\nClerk: Yes, here you go!\nShopper: I’ll take it—do you accept ...? Could I get ...?',
          targetWordCount: '45–75 words',
          checklist: [
            'Did you use "How much" (not "How many") for prices?',
            'Are "jeans/shoes/glasses" treated as plural ("How much are these...")?',
            'Are "money", "cash", and "change" kept uncountable without "-s"?',
          ],
          sampleResponse: 'Shopper: Excuse me, how much are these canvas sneakers? Clerk: They’re fifty-five dollars, and students get a 10% discount. Shopper: Awesome! Do you have them in size eight? Clerk: Yes, let me grab a box from the back. Shopper: Thank you—they fit great! I’ll pay by card, and could I get a paper receipt, please?',
        },
        guidedPractice: [
          { id: 'd15_b_gp1', instruction: 'Fix countable/uncountable price errors', prompt: 'How many cost this sunglasses? I don’t have many cash.', modelAnswer: 'How much do these sunglasses cost? (or: How much are these sunglasses?) I don’t have much cash.' },
          { id: 'd15_b_gp2', instruction: 'Make a blunt checkout order polite', prompt: 'Give me receipt and bag. I pay card.', modelAnswer: 'Could I have a receipt and a bag, please? I’ll pay by card.' },
        ],
        interactiveExercises: [
          { id: 'd15_b_ex1', type: 'multiple_choice', prompt: 'Choose the right price question for a pair of pants:', options: ['How much is these jeans?', 'How many are these jeans?', 'How much are these jeans?', 'How much does these jeans?'], correctAnswer: 'How much are these jeans?', acceptableAnswers: ['How much are these jeans?'], hint: 'Price = "How much"; jeans = always plural ("are these").', explanation: 'Pair items like jeans take plural "are these".' },
          { id: 'd15_b_ex2', type: 'fill_in_blank', prompt: 'Complete accurately: "I don’t carry ___ cash, so I usually pay ___ card."', correctAnswer: 'much / by', acceptableAnswers: ['much / by', 'any / by'], hint: 'Uncountable negative quantifier + payment preposition.', explanation: 'Uncountable "cash" takes "much/any"; cards take "by card".' },
          { id: 'd15_b_ex3', type: 'sentence_correction', prompt: 'Fix the errors: "Here is your five dollars changes, and do you have many moneys?"', correctAnswer: 'Here is your five dollars in change, and do you have much money?', acceptableAnswers: ['Here is your five dollars change, and do you have much money?'], hint: '"Change" and "money" never take "-s", and uncountable "money" uses "much".', explanation: 'Keep "change" and "money" singular uncountable.' },
          { id: 'd15_b_ex4', type: 'reorder_words', prompt: 'Arrange the friendly shop request:', correctAnswer: 'Could I try this sweater on in a large?', acceptableAnswers: ['Could I try this sweater on in a large', 'Could I try on this sweater in a large?'], hint: 'Open with "Could I try..."', explanation: 'Polite request for trying on a specific size.' },
          {
            id: 'd15_b_ex5',
            type: 'matching',
            prompt: 'Match each shopping need to its most natural phrase:',
            matchingPairs: [
              { left: 'Politely browsing alone', right: "I'm just looking, thank you." },
              { left: 'Checking payment types', right: 'Do you take contactless cards?' },
              { left: 'Returning a defective item', right: 'Could I get a refund with my receipt?' },
              { left: 'Asking size availability', right: 'Do you have this shirt in a small?' },
            ],
            hint: 'Notice browsing, paying, returning, and sizing.',
            explanation: 'Core transactional phrases build instant shop confidence.',
          },
        ],
        dailyQuiz: [
          { id: 'd15_beg_q1', question: 'Which price question is completely natural?', options: ['How many is this notebook?', 'How much is this notebook?', 'How much are this notebook?', 'What cost is notebook?'], correctIndex: 1, explanation: 'Singular price questions use "How much is + singular noun?"' },
          { id: 'd15_beg_q2', question: 'Complete: "Excuse me, how much ___ those leather boots?"', options: ['is', 'does', 'are', 'costs'], correctIndex: 2, explanation: 'Plural "boots" requires "are".' },
          { id: 'd15_beg_q3', question: 'Pick the sentence free of uncountable errors:', options: ['Thank you—here are your small changes.', 'I didn’t spend many money at the book fair.', 'Do you have any small change for a ten-dollar bill?', 'Moneys in my wallet are safe.'], correctIndex: 2, explanation: '"Any small change" treats "change" properly as uncountable.' },
          { id: 'd15_beg_q4', question: 'Which reply fits when a clerk asks "Can I help you find anything?" and you prefer browsing?', options: ['No, go away.', "I'm just looking, thank you!", 'Give me a refund.', 'I pay in cash.'], correctIndex: 1, explanation: '"I’m just looking, thank you!" is warm and standard.' },
          { id: 'd15_beg_q5', question: 'Complete: "I’d like to pay ___ card, and could I have a ___?"', options: ['in / cash', 'by / receipt', 'with / cashier', 'at / fitting room'], correctIndex: 1, explanation: 'Standard chunks: "pay by card" and "have a receipt".' },
        ],
        commonMistakes: [
          { incorrect: 'Can I pay with cash? Here are my moneys.', correct: 'Can I pay in cash? Here is my money.', why: 'Say "in cash / by card", and always keep "money" singular.' },
          { incorrect: 'Where can I try this? How much is these pants?', correct: 'Where can I try this on? How much are these pants?', why: 'Use phrasal verb "try ... on" and plural "are these pants".' },
        ],
        revisionSummary: 'Day 15 built practical shop fluency: "How much is/are", plural pair nouns ("jeans/shoes"), uncountable money words, polite sizing checks, and "by card / in cash".',
        dailyChallenge: {
          title: 'Two-Minute Shop Role-Play',
          task: 'Stand up and speak both sides of a 30-second return or purchase conversation aloud: greet, check price & size, ask about refund rules, and pay politely.',
          successTip: 'Watch plural items ("Are these shoes...") vs. singular ("Is this jacket...").',
        },
        completionCriteria: ['Master price & payment phrases', 'Complete listening & reading quizzes', 'Pass 5 interactive exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 15 · Returns, Warranties, Value & Polite Billing Queries',
        subtitle: 'Handling exchanges, checking hidden fees, negotiating gently ("Is there any flexibility?"), and using financial collocations',
        introduction:
          'Real-life money English isn’t only buying apples—it includes exchanging faulty headphones, spotting duplicate charges politely, comparing warranties, and navigating subscriptions. Today builds calm, confident B1–B2 vocabulary and polite modal phrasing for tricky transactions.',
        learningObjectives: [
          'Use natural transaction nouns & verbs ("exchange", "store credit", "warranty", "overcharge", "reimburse", "installments").',
          'Handle billing mistakes and returns calmly without sounding aggressive ("It seems there might be a small error on this bill").',
          'Contrast "worth + -ing", "affordable", "overpriced", and "value for money".',
          'Avoid common slip-ups like "return back", "lend vs. borrow", and "cost vs. charge".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate money language blends exact vocabulary ("warranty", "refund", "receipt") with tactful phrasing so customer-service interactions stay cooperative.',
          whenUsed:
            'Returning defective products, disputing a café or phone bill error, comparing monthly plans, and splitting group expenses.',
          howItWorks:
            '1) Soften disputes: open with curiosity ("Could you double-check this line item? I think I may have been charged twice"). 2) Lend vs. Borrow: "Borrow" = take temporarily FROM someone ("Can I borrow $10?"); "Lend" = give temporarily TO someone ("Can you lend me $10?"). 3) "Worth + -ing" ("Is the extended warranty worth buying?").',
          correctVsIncorrect: [
            { incorrect: 'Please borrow me twenty dollars; I promise to return it back tomorrow.', correct: 'Could you lend me twenty dollars? I promise to pay it back tomorrow.', why: 'Giving money uses "lend" (not "borrow"), and "return/pay back" never pairs "return" + "back".' },
            { incorrect: 'Is this extended plan worth to buy?', correct: 'Is this extended plan worth buying?', why: '"Worth" always takes a gerund "-ing" or noun, never "to + verb".' },
          ],
          whyMistakesHappen:
            'Pairs like borrow/lend, spend/cost/charge, and worth + -ing mirror reversed directions across languages. Associating "borrow FROM" and "lend TO" locks direction permanently.',
          comparisons: [
            {
              relatedConcept: 'Cost vs. Charge vs. Spend',
              differenceSummary: 'Items COST money; shops/banks CHARGE you; people SPEND money ON items.',
              contrastExampleA: 'The repair cost $40 because the shop charged a flat fee.',
              contrastExampleB: 'I spent $40 on getting my bike brakes adjusted.',
            },
          ],
          everydayUsageNotes: [
            'Useful bill-splitting phrase with friends: "Should we split the bill evenly, or pay separately?"',
          ],
        },
        grammarFocusSummary:
          'Deepens Transactional Modals (M14), Gerunds after "worth" & Quantifier Precision (M13).',
        grammarRules: [
          {
            ruleTitle: 'Directional Money Verbs',
            pattern: 'borrow FROM | lend TO | spend [money] ON | charge [someone] FOR | cost [someone] [amount]',
            explanation: 'Match each verb to the correct preposition and subject.',
            examples: ['They accidentally charged me twice for delivery.', 'I rarely spend much on subscriptions.'],
          },
          {
            ruleTitle: 'Evaluating Value with "Worth"',
            pattern: 'be worth + Noun / -ing (never "worth to V")',
            explanation: 'Explain whether a cost brings real benefit cleanly.',
            examples: ['Paying a bit more for sturdy shoes is usually worth it.'],
          },
        ],
        vocabularyList: [
          { id: 'd15_i_v1', word: 'warranty', partOfSpeech: 'noun', pronunciationGuide: '/ˈwɒrənti/', meaning: 'a written promise to repair or replace a faulty item within a set time', example: 'Does the toaster include a two-year warranty?', collocation: 'under warranty' },
          { id: 'd15_i_v2', word: 'overcharge', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˌəʊvərˈtʃɑːrdʒ/', meaning: 'to ask someone to pay more than the true or agreed price', example: 'They accidentally overcharged me by four dollars at checkout.', collocation: 'check for overcharges' },
          { id: 'd15_i_v3', word: 'reimburse', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːɪmˈbɜːrs/', meaning: 'to pay someone back money they already spent on your behalf', example: 'My employer will reimburse travel receipts up to fifty dollars.', collocation: 'reimburse expenses' },
          { id: 'd15_i_v4', word: 'exchange', partOfSpeech: 'verb / noun', pronunciationGuide: '/ɪksˈtʃeɪndʒ/', meaning: 'to trade an item for another size, model, or color', example: 'Can I exchange this medium coat for a large?', collocation: 'exchange an item' },
          { id: 'd15_i_v5', word: 'budget', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˈbʌdʒɪt/', meaning: 'a planned limit on how much money you spend', example: 'Cooking at home keeps our monthly food budget steady.', collocation: 'stick to a budget' },
          { id: 'd15_i_v6', word: 'installment', partOfSpeech: 'noun', pronunciationGuide: '/ɪnˈstɔːlmənt/', meaning: 'one of several equal payments spread over time', example: 'You can pay the course fee in three interest-free installments.', collocation: 'monthly installments' },
        ],
        usefulPhrases: [
          { id: 'd15_i_p1', phrase: 'Could you double-check this charge?', meaning: 'Polite, calm opener for billing discrepancies', whenToUse: 'Restaurants, phone bills, hotels, or checkout lanes', example: 'Excuse me—could you double-check this line? I think coffee got scanned twice.' },
          { id: 'd15_i_p2', phrase: 'Is it still under warranty?', meaning: 'Asking if a free repair or replacement applies', whenToUse: 'Electronics, appliances, watches', example: 'The power button stopped clicking after four months—is it still under warranty?' },
          { id: 'd15_i_p3', phrase: 'Definitely worth every penny.', meaning: 'Warm praise for great value', whenToUse: 'Recommending durable gear, courses, or trips', example: 'Those waterproof boots cost slightly more, yet they’ve been worth every penny.' },
        ],
        dialogue: {
          title: 'Resolving a Faulty Kettle & Billing Error',
          setting: 'Nora visits customer service calmly with a receipt.',
          lines: [
            { speaker: 'Nora', text: 'Hi there! I bought this electric kettle last Tuesday, and the lid won’t latch properly. Is it still eligible for an exchange or refund?' },
            { speaker: 'Staff', text: 'Let’s take a look—yes, within thirty days you can either exchange it or get a full refund, plus it carries a two-year warranty.' },
            { speaker: 'Nora', text: 'Wonderful, I’d love to exchange it for another one. Also, could you double-check my receipt? It looks like the store bag fee got scanned three times.' },
            { speaker: 'Staff', text: 'Oh, good eye! We did overcharge you by forty cents—let me reimburse that right onto your card.' },
            { speaker: 'Nora', text: 'Thank you so much for handling that so quickly!' },
          ],
        },
        speakingActivity: {
          title: 'Calm Billing Query & Value Review',
          instruction: 'Speak two short turns aloud: (1) politely point out a double charge on a receipt ("Could you double-check..."), and (2) explain why one purchase you own was "worth buying" despite higher cost.',
          targetPhrase: 'Excuse me, could you double-check this total? It looks like I was charged twice for delivery. By the way, this steel bottle was definitely worth buying because it lasts for years.',
          followUpPrompt: 'Explain how you keep a monthly budget or compare two subscription tiers calmly.',
          sampleResponse: 'Every Sunday I review my bank statement to catch duplicate subscriptions early. Choosing an annual plan saved twenty percent overall, which made paying upfront well worth it.',
          pronunciationTip: 'Keep your tone upbeat and curious ("Could you double-check...") rather than tense—it speeds up cooperation.',
        },
        listeningActivity: {
          title: 'Electronics Store Warranty Call',
          speakerContext: 'Listen to Sam calling customer support about wireless earbuds.',
          scriptLines: [
            { speaker: 'Agent', text: 'Thanks for calling AudioShop! How can I help?' },
            { speaker: 'Sam', text: 'Hi! One earbud stopped charging after five months. Since the set includes a one-year warranty, can I exchange it at the downtown store?' },
            { speaker: 'Agent', text: 'Definitely—just bring your email receipt. If downtown is out of stock, we can either ship a replacement free or refund your card in full.' },
          ],
          questions: [
            { id: 'd15_i_l1', focus: 'main_idea', question: 'Why is Sam calling AudioShop?', options: ['To cancel an online order', 'One earbud stopped charging while still under warranty', 'To ask for a discount', 'To complain about delivery fees'], correctIndex: 1, explanation: 'One earbud stopped charging after five months under a one-year warranty.' },
            { id: 'd15_i_l2', focus: 'detail', question: 'What must Sam bring to the downtown store?', options: ['Original cardboard box only', 'His email receipt', 'Cash deposit', 'A friend’s ID'], correctIndex: 1, explanation: 'The agent instructs "just bring your email receipt."' },
            { id: 'd15_i_l3', focus: 'vocabulary', question: 'What happens if the downtown branch has none in stock?', options: ['Sam gets store credit only', 'They ship a replacement free or refund in full', 'Sam has to wait six months', 'The warranty expires'], correctIndex: 1, explanation: '"We can either ship a replacement free or refund your card in full."' },
          ],
        },
        readingPassage: {
          title: 'How Tactful Language Speeds Up Refunds',
          textType: 'Everyday Finance & Pragmatics',
          paragraphs: [
            'Most billing errors at restaurants, hotels, or retail counters happen through simple human slips rather than bad faith. Opening defensively ("You guys cheated me!") immediately puts staff on guard. By contrast, phrasing a concern neutrally—"I think there might be an extra charge here; could we double-check line three?"—invites instant teamwork.',
            'Separating upfront price from long-term value protects your budget just as well. Buying a cheap appliance twice often costs more than investing once in a durable model backed by a solid warranty.',
          ],
        },
        readingQuestions: [
          { id: 'd15_i_r1', focus: 'main_idea', question: 'Why does neutral phrasing resolve billing issues faster according to Paragraph 1?', options: ['Staff recognize honest mistakes without feeling attacked', 'It lowers store prices automatically', 'It avoids showing receipts', 'It skips warranties'], correctIndex: 0, explanation: 'Neutral questions invite cooperation rather than defensiveness.' },
          { id: 'd15_i_r2', focus: 'detail', question: 'Why might a cheaper appliance actually cost more over time?', options: ['It uses store credit', 'Replacing a weak item twice exceeds buying one durable item with a warranty', 'It requires cash payment', 'Warranties raise electric bills'], correctIndex: 1, explanation: 'Paragraph 2 contrasts cheap repeated replacements with durable warranty-backed value.' },
          { id: 'd15_i_r3', focus: 'vocabulary_in_context', question: 'What does "in bad faith" mean in Paragraph 1?', options: ['With dishonest or sneaky intent', 'With cash only', 'By accident', 'Very quickly'], correctIndex: 0, explanation: 'Mistakes happen by accident rather than "in bad faith" (dishonest intent).' },
        ],
        writingActivity: {
          title: 'Polite Billing Correction Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence calm customer-service email reporting a double charge or damaged delivery. Include: (1) order/receipt reference, (2) "overcharge / charged twice" phrased politely, (3) "exchange" OR "reimburse / refund", (4) one "worth + -ing" OR warranty remark, and (5) polite closing.',
          starterTemplate: 'Hello Support Team,\nI’m writing regarding order #4821 from Tuesday.\nCould you please double-check the invoice? It appears I was ...\nI’d appreciate it if you could either ... or reimburse ...\nThank you for your help!',
          targetWordCount: '80–115 words',
          checklist: [
            'Did you avoid "return back", "borrow me", and "worth to V"?',
            'Did you keep "charge / cost / spend" exact?',
            'Is the tone calm, specific, and respectful?',
          ],
          sampleResponse: 'Hello Support Team, I’m writing regarding order #4821 from Tuesday afternoon. While checking my statement this morning, I noticed that the $12 express shipping fee appears to have been charged twice. Also, one ceramic bowl arrived chipped, though the rest of the set looks lovely and is clearly worth keeping. Since the set is covered by your 30-day guarantee, could you please reimburse the extra $12 shipping charge and send a replacement bowl, or offer a partial refund? I have attached a photo and receipt for quick reference—thank you for your help!',
        },
        guidedPractice: [
          { id: 'd15_i_gp1', instruction: 'Fix borrow/lend, worth + -ing, and return redundancy', prompt: 'Can you borrow me $15? This pass is worth to buy, and I’ll return it back Friday.', modelAnswer: 'Can you lend me $15? This pass is worth buying, and I’ll return it Friday.' },
          { id: 'd15_i_gp2', instruction: 'Fix spend/charge/cost prepositions', prompt: 'They cost me $30 for shipping, so I spent $30 in a mistake.', modelAnswer: 'They charged me $30 for shipping, so I spent $30 by mistake.' },
        ],
        interactiveExercises: [
          { id: 'd15_i_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "Could you borrow me your umbrella? Honestly, buying a cheap one isn’t worth to do."', correctAnswer: 'Could you lend me your umbrella? Honestly, buying a cheap one isn’t worth doing.', acceptableAnswers: ['Could you lend me your umbrella? Honestly, buying a cheap one isn’t worth it.'], hint: '"Lend" = give temporarily to someone; "worth" takes "-ing" or "it".', explanation: 'Fixes directional lend/borrow and gerund after "worth".' },
          { id: 'd15_i_ex2', type: 'multiple_choice', prompt: 'Pick the natural polite billing opener:', options: ['You overcharged me, fix it right now!', 'Could you double-check this line? I think I may have been charged twice.', 'How many cost this mistake?', 'I want return back this bill.'], correctAnswer: 'Could you double-check this line? I think I may have been charged twice.', acceptableAnswers: ['Could you double-check this line? I think I may have been charged twice.'], hint: 'Polite modal request + neutral framing.', explanation: 'Keeps resolution fast and cooperative.' },
          { id: 'd15_i_ex3', type: 'fill_in_blank', prompt: 'Complete accurately: "How much did you ___ ON groceries this week?" (verb)', correctAnswer: 'spend', acceptableAnswers: ['spend'], hint: 'People ___ money ON things.', explanation: '"Spend + money + on + item".' },
          { id: 'd15_i_ex4', type: 'reorder_words', prompt: 'Put the company reimbursement policy in order:', correctAnswer: 'The company will reimburse all approved travel receipts.', acceptableAnswers: ['The company will reimburse all approved travel receipts'], hint: 'Subject + will reimburse + object.', explanation: '"Reimburse" means paying someone back spent money.' },
          {
            id: 'd15_i_ex5',
            type: 'matching',
            prompt: 'Match each financial verb/phrase to its exact use:',
            matchingPairs: [
              { left: 'worth buying', right: 'Good benefit relative to price' },
              { left: 'under warranty', right: 'Covered for free repair/swap' },
              { left: 'overcharge someone', right: 'Bill higher than agreed' },
              { left: 'split the bill evenly', right: 'Divide total equally among friends' },
            ],
            hint: 'Check benefit, warranty, overbilling, and dining split.',
            explanation: 'Everyday money fluency relies on clean chunks.',
          },
        ],
        dailyQuiz: [
          { id: 'd15_int_q1', question: 'Which sentence is 100% accurate?', options: ['Can you borrow me ten dollars until payday?', 'How much did the mechanic charge you for the tire check?', 'I paid $120, though it wasn’t worth to repair.', 'Please return back my receipt after scanning.'], correctIndex: 1, explanation: '"Charge + person + for + service" is completely accurate.' },
          { id: 'd15_int_q2', question: 'Choose the best completion: "Is the insulated mug ___ the extra five dollars?"', options: ['worth', 'worthy to buy', 'cost', 'budget'], correctIndex: 0, explanation: '"Worth + noun phrase" expresses fair value.' },
          { id: 'd15_int_q3', question: 'Which word means "pay someone back for approved expenses they covered"?', options: ['overcharge', 'reimburse', 'installment', 'borrow'], correctIndex: 1, explanation: '"Reimburse" means repaying expenses someone covered.' },
          { id: 'd15_int_q4', question: 'Complete: "I accidentally ___ forty dollars ___ snacks at the station!"', options: ['cost / on', 'charged / for', 'spent / on', 'lent / with'], correctIndex: 2, explanation: '"Spend + money + on + item".' },
          { id: 'd15_int_q5', question: 'What is the smartest opening line when a hotel bill shows an extra mini-bar fee?', options: ['Give me back my money immediately!', 'Excuse me, could you double-check this mini-bar charge? I didn’t open anything inside.', 'It costed me too much!', 'Why did you spend this fee?'], correctIndex: 1, explanation: 'Neutral "could you double-check..." resolves disputes cleanly.' },
        ],
        commonMistakes: [
          { incorrect: 'The concert ticket worths every dollar.', correct: 'The concert ticket is worth every dollar.', why: '"Worth" is an adjective, never a verb—always pair with "be" ("is worth").' },
          { incorrect: 'The jacket costed eighty dollars.', correct: 'The jacket cost eighty dollars.', why: 'Irregular verb "cost" stays "cost" in Past Simple ("cost / cost / cost").' },
        ],
        revisionSummary: 'Day 15 B1–B2 built consumer confidence: directional money verbs ("borrow/lend", "spend/charge/cost"), "be worth + -ing", warranties, and calm billing queries.',
        dailyChallenge: {
          title: 'Audit Three Verb Pairs Aloud',
          task: 'Speak three mini-sentences aloud pairing: "spend ... on", "charge ... for", and "be worth + -ing" about real recent purchases.',
          successTip: 'Remember "worth" is an adjective ("IT IS worth"), never a verb (*"it worths").',
        },
        completionCriteria: ['Master directional money verbs', 'Complete audio & reading quizzes', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 15 · Commercial Fluency: Negotiation, Contracts & Value Framing',
        subtitle: 'Handling scope creep, polite fee waivers, fine print ("binding / non-refundable"), and idiomatic money metaphors smoothly',
        introduction:
          'At C1 level, money and transaction English extends into negotiating renewals, questioning vague service fees tactfully, weighing opportunity cost ("economical vs. penny-wise"), and understanding real everyday fine print ("forfeit", "prorated", "discrepancy", "recompense").',
        learningObjectives: [
          'Distinguish "economic" (financial/systemic) from "economical" (cost-saving/efficient).',
          'Negotiate fee waivers, prorated refunds, or renewal terms diplomatically using hedged modals.',
          'Interpret contract and pricing terms accurately ("prorated", "waive a fee", "hidden surcharge", "non-refundable deposit").',
          'Avoid wordiness and vague complaints in formal dispute correspondence.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'High-level transactional fluency combines precise financial terms ("waive", "prorated", "surcharge") with collaborative leverage ("As a long-standing customer, might there be room to...").',
          whenUsed:
            'Canceling or renegotiating annual memberships, challenging unexpected bank/utility fees, reviewing apartment leases, and vendor procurement.',
          howItWorks:
            '1) "Economic" = tied to the wider economy ("economic trends"); "economical" = thrifty / not wasteful ("an economical hybrid car"). 2) Polite leverage: cite loyalty + clear expectation + specific ask ("Given our three-year renewal, would you be open to waiving the setup fee?"). 3) "Prorated" = adjusted proportionally for partial time used.',
          correctVsIncorrect: [
            { incorrect: 'Switching to LED bulbs was very economic, so could you erase this unexpected add-on fee?', correct: 'Switching to LED bulbs proved highly economical; also, could you waive this unexpected surcharge?', why: '"Economical" means cost-saving; fees are "waived" (not "erased"), and add-on charges are "surcharges".' },
          ],
          whyMistakesHappen:
            '"Economic" and "economical" look identical yet split sharply in everyday usage, and formal disputes require neutral vocabulary ("waive / prorated / rectify") instead of casual slang.',
          comparisons: [
            {
              relatedConcept: 'Economic vs. Economical & Refund vs. Prorated Credit',
              differenceSummary: 'System-level = economic; money-saving = economical. Full refund returns 100%; prorated refund adjusts strictly for unused days.',
              contrastExampleA: 'A smaller engine is far more economical during stop-and-go city errands.',
              contrastExampleB: 'Since we canceled mid-month, they issued a prorated refund for the remaining fifteen days.',
            },
          ],
          everydayUsageNotes: [
            'To soften price negotiation without sounding pushy, ask: "Is there any flexibility on...?" or "Do you offer a courtesy waiver for first-time slips?"',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Diplomatic Negotiation Modality (M14–M15), Lexical Precision & Formal Written Disputes.',
        grammarRules: [
          {
            ruleTitle: 'Courteous Negotiation Frames',
            pattern: 'Given [context], would there be any flexibility on... | As a courtesy, could you waive...',
            explanation: 'Anchor requests in facts rather than entitlement to maximize agreement.',
            examples: ['Given that this was an automatic renewal notice I missed by one day, could you waive the late charge as a one-time courtesy?'],
          },
          {
            ruleTitle: 'Exact Commercial Collocations',
            pattern: 'waive a fee | issue a prorated refund | rectify a discrepancy | incur a surcharge',
            explanation: 'Use natural business verbs that pair with fees, bills, and adjustments.',
            examples: ['Late payments incur a 5% surcharge.', 'Please rectify the discrepancy prior to billing.'],
          },
        ],
        vocabularyList: [
          { id: 'd15_a_v1', word: 'waive', partOfSpeech: 'verb', pronunciationGuide: '/weɪv/', meaning: 'to officially choose not to enforce a required fee or rule', example: 'The bank agreed to waive the monthly fee after I set up direct deposit.', collocation: 'waive a fee' },
          { id: 'd15_a_v2', word: 'prorated', partOfSpeech: 'adjective', pronunciationGuide: '/ˈprəʊreɪtɪd/', meaning: 'calculated proportionally based on the exact share or time used', example: 'Leaving ten days into the month earned a prorated refund.', collocation: 'prorated credit' },
          { id: 'd15_a_v3', word: 'economical', partOfSpeech: 'adjective', pronunciationGuide: '/ˌekəˈnɒmɪkəl/', meaning: 'using money, fuel, or resources carefully without waste', example: 'Bulk dry goods are more economical than single-serving packets.', collocation: 'economical option' },
          { id: 'd15_a_v4', word: 'surcharge', partOfSpeech: 'noun', pronunciationGuide: '/ˈsɜːrtʃɑːrdʒ/', meaning: 'an extra fee added on top of the normal advertised price', example: 'Check whether weekend deliveries incur a surcharge.', collocation: 'hidden surcharge' },
          { id: 'd15_a_v5', word: 'rectify', partOfSpeech: 'verb', pronunciationGuide: '/ˈrektɪfaɪ/', meaning: 'to put a mistake or unfair billing situation right', example: 'Billing support rectified the error within twenty-four hours.', collocation: 'rectify a discrepancy' },
          { id: 'd15_a_v6', word: 'lucrative', partOfSpeech: 'adjective', meaning: 'producing good financial profit or return', example: 'Loyalty discounts keep renewals mutually worthwhile rather than purely lucrative short-term.', collocation: 'lucrative contract' },
        ],
        usefulPhrases: [
          { id: 'd15_a_p1', phrase: 'Is there any flexibility on...?', meaning: 'Tactful opener to explore a better rate or concession', whenToUse: 'Rent renewals, supplier quotes, service packages', example: 'We love the venue—is there any flexibility on the weekday setup fee?' },
          { id: 'd15_a_p2', phrase: 'As a one-time courtesy...', meaning: 'Natural phrase when requesting or granting an exception', whenToUse: 'Asking banks/gyms/subscriptions to waive an accidental fee', example: 'As a one-time courtesy, could you waive today’s late-cancel charge?' },
          { id: 'd15_a_p3', phrase: 'Penny-wise and pound-foolish', meaning: 'Saving tiny money now in a way that causes big losses later', whenToUse: 'Evaluating risky budget shortcuts', example: 'Skipping proper insulation to save upfront is penny-wise and pound-foolish.' },
        ],
        dialogue: {
          title: 'Renegotiating an Annual Gym & Storage Plan',
          setting: 'Claire calls member services after noticing a renewal increase.',
          lines: [
            { speaker: 'Claire', text: 'Hi, I’ve been a member for three years and noticed my annual renewal rose 18% this month. Before deciding, is there any flexibility on keeping my prior rate?' },
            { speaker: 'Rep', text: 'Let me check loyalty tiers—I can apply a 10% loyalty discount, though a small maintenance surcharge still applies this year.' },
            { speaker: 'Claire', text: 'I appreciate the 10% discount! Also, since I was traveling for two weeks in May when the pool closed for repairs, could I request a prorated credit or have the setup fee on the guest pass waived?' },
            { speaker: 'Rep', text: 'As a courtesy for a three-year member, I can waive that guest-pass fee right now and rectify your invoice immediately.' },
            { speaker: 'Claire', text: 'Thank you—that feels very fair and worth renewing!' },
          ],
        },
        speakingActivity: {
          title: 'Courtesy Fee Waiver Call',
          instruction: 'Role-play a 45-second phone call politely asking a bank or service provider to waive an accidental charge ("As a one-time courtesy...", "rectify", "incurred").',
          targetPhrase: 'I noticed a late surcharge incurred on Tuesday when my autopay card expired; given my three-year on-time record, might you consider waiving it as a one-time courtesy?',
          followUpPrompt: 'Explain aloud why choosing the cheapest repair contractor can turn out "penny-wise and pound-foolish".',
          sampleResponse: 'Hiring an unverified installer purely for a minor upfront savings is penny-wise and pound-foolish—without a clear warranty, one leak ends up costing twice as much to rectify.',
          pronunciationTip: 'Keep "prorated" (/ˈprəʊreɪtɪd/) and "economical" (/ˌekəˈnɒmɪkəl/) crisp and unhurried.',
        },
        listeningActivity: {
          title: 'Vendor Renewal Briefing',
          speakerContext: 'Listen to two office managers discussing a printing contract.',
          scriptLines: [
            { speaker: 'Julian', text: 'Our courier vendor added a fuel surcharge that makes small daily shipments far less economical than batching orders twice a week.' },
            { speaker: 'Maya', text: 'Smart catch. Also, we canceled the second warehouse locker ten days into the billing cycle—did they issue a prorated credit yet?' },
            { speaker: 'Julian', text: 'Not yet, so I’ve emailed billing asking them to rectify that discrepancy and waive any early-exit fee given our renewal.' },
          ],
          questions: [
            { id: 'd15_a_l1', focus: 'main_idea', question: 'How does Julian plan to keep shipping economical despite the surcharge?', options: ['Switch vendors immediately', 'Batch shipments twice a week instead of small daily ones', 'Stop shipping altogether', 'Pay in cash'], correctIndex: 1, explanation: 'Batching orders twice a week avoids repeated daily surcharges.' },
            { id: 'd15_a_l2', focus: 'detail', question: 'What adjustment are they waiting on for the canceled warehouse locker?', options: ['A full annual gift card', 'A prorated credit for the unused billing cycle', 'A new lock', 'Higher storage rates'], correctIndex: 1, explanation: 'Maya asks "did they issue a prorated credit yet?"' },
            { id: 'd15_a_l3', focus: 'vocabulary', question: 'What does "rectify that discrepancy" mean?', options: ['Ignore the invoice', 'Correct the mismatch between what was used and billed', 'Pay extra tax', 'Extend the locker lease'], correctIndex: 1, explanation: '"Rectify" means fixing a billing mismatch cleanly.' },
          ],
        },
        readingPassage: {
          title: 'Reading Between the Lines of Everyday Pricing',
          textType: 'Consumer Finance Commentary',
          paragraphs: [
            'Modern subscription pricing often hides real costs behind attractive headline rates—booking fees, convenience surcharges, and rigid auto-renewal windows. Careful consumers distinguish what looks cheap upfront from what stays genuinely economical across twelve months of use.',
            'Equally valuable is knowing how to contest unfair add-ons politely. Rather than firing off frustrated messages, referencing clear dates, citing customer loyalty, and requesting a prorated adjustment or courtesy waiver achieves far higher resolution rates.',
          ],
        },
        readingQuestions: [
          { id: 'd15_a_r1', focus: 'main_idea', question: 'What contrast does Paragraph 1 draw about modern pricing?', options: ['Low headline rates vs. total annual cost after surcharges and renewals', 'Cash vs. checks', 'Banks vs. bakeries', 'Short-term vs. economic inflation'], correctIndex: 0, explanation: 'Headline rates often mask surcharges and rigid renewals.' },
          { id: 'd15_a_r2', focus: 'detail', question: 'What three habits improve fee-dispute success according to Paragraph 2?', options: ['Threatening cancellation immediately', 'Referencing exact dates, citing loyalty, and requesting a prorated/courtesy fix', 'Calling ten times daily', 'Skipping written records'], correctIndex: 1, explanation: 'Paragraph 2 lists clear dates, loyalty, and specific prorated/waiver asks.' },
          { id: 'd15_a_r3', focus: 'vocabulary_in_context', question: 'Why is "economical" used instead of "economic" in Paragraph 1?', options: ['It describes cost-efficiency for a buyer’s budget rather than macroeconomics', 'They are interchangeable spellings', 'Only nouns take "economic"', '"Economical" means expensive'], correctIndex: 0, explanation: '"Economical" measures value/efficiency per dollar spent.' },
        ],
        writingActivity: {
          title: 'Formal Courtesy Waiver & Prorated Request Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence diplomatic email requesting a prorated credit AND a one-time fee waiver after moving plans mid-cycle. Include: "incurred", "prorated", "waive", "rectify", and "economical" OR "courtesy".',
          starterTemplate: 'Dear Member Billing Team,\nThank you for your support over the past two years.\nUpon reviewing Tuesday’s statement, I noticed a surcharge incurred ...\nGiven that ..., might you issue a prorated credit and waive ... as a courtesy?\nI appreciate your help in rectifying ...',
          targetWordCount: '95–135 words',
          checklist: [
            'Are commercial collocations exact ("waive a fee", "incur a surcharge", "rectify a discrepancy")?',
            'Did you distinguish "economical" (cost-saving) from "economic" (system-wide)?',
            'Is leverage phrased politely rather than aggressively?',
          ],
          sampleResponse: 'Dear Member Billing Team, Thank you for reliable service over the past two years. Upon reviewing Tuesday’s invoice, I noticed I incurred an annual auto-renewal surcharge despite downgrading to a more economical monthly plan on May 12. Because service on the higher tier ran for only twelve days of this cycle, could you issue a prorated refund for the unused balance? Additionally, as a one-time courtesy for an on-time customer, might I ask you to waive the administrative switch fee? Please let me know once you rectify the statement—many thanks in advance.',
        },
        guidedPractice: [
          { id: 'd15_a_gp1', instruction: 'Upgrade weak verbs & fix economic/economical', prompt: 'Taking trains is more economic, and could you cancel this extra charge?', modelAnswer: 'Taking trains is more economical, and could you waive this extra surcharge?' },
          { id: 'd15_a_gp2', instruction: 'Write a polite courtesy request using "prorated"', prompt: 'Ask for half a month’s money back after canceling on day 15.', modelAnswer: 'Since I canceled midway through the billing cycle, could you issue a prorated refund for the remaining days?' },
        ],
        interactiveExercises: [
          { id: 'd15_a_ex1', type: 'multiple_choice', prompt: 'Pick the word accurately meaning "cost-efficient for a household": "Installing heat pumps turned out far more ___ over five winters."', options: ['economic', 'economical', 'economy', 'economist'], correctAnswer: 'economical', acceptableAnswers: ['economical'], hint: 'Budget efficiency = -ical; wider national finance = -ic.', explanation: '"Economical" describes saving money or fuel without waste.' },
          { id: 'd15_a_ex2', type: 'fill_in_blank', prompt: 'Complete the standard commercial phrase: "As a courtesy, the manager agreed to ___ the late cancellation fee." (one verb)', correctAnswer: 'waive', acceptableAnswers: ['waive'], hint: 'Choose not to charge an otherwise standard fee (sounds like "wave").', explanation: '"Waive a fee" is the exact formal/business verb.' },
          { id: 'd15_a_ex3', type: 'sentence_correction', prompt: 'Upgrade and fix: "We want you to pay back proportionally for unused days and correct this price mistake."', correctAnswer: 'Could you issue a prorated refund for the unused days and rectify this billing discrepancy?', acceptableAnswers: ['We would appreciate a prorated refund for the unused days to rectify this discrepancy.'], hint: 'Use "prorated refund/credit" and "rectify the discrepancy".', explanation: 'Replaces wordy phrasing with exact C1 commercial terms.' },
          { id: 'd15_a_ex4', type: 'reorder_words', prompt: 'Build the polite negotiation check:', correctAnswer: 'Is there any flexibility on the annual setup fee?', acceptableAnswers: ['Is there any flexibility on the annual setup fee'], hint: 'Open with "Is there any flexibility on..."', explanation: 'Opens negotiation diplomatically without confrontation.' },
          {
            id: 'd15_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 transaction term to its plain meaning:',
            matchingPairs: [
              { left: 'prorated credit', right: 'Partial adjustment for exact days unused' },
              { left: 'waive a surcharge', right: 'Drop an extra add-on fee' },
              { left: 'rectify a discrepancy', right: 'Fix a mismatch on a bill' },
              { left: 'economical choice', right: 'Good long-term value without waste' },
            ],
            hint: 'Match partial days, dropping fee, fixing mismatch, and saving.',
            explanation: 'C1 precision turns tricky billing calls effortless.',
          },
        ],
        dailyQuiz: [
          { id: 'd15_adv_q1', question: 'Which sentence uses "economic" vs. "economical" accurately?', options: ['A hybrid hatchback is far more economic on city errands.', 'Cooking bulk lunches proved genuinely economical over the semester.', 'National economical growth slowed in Q3.', 'Her economical advisor recommended index funds.'], correctIndex: 1, explanation: 'Personal budget efficiency takes "economical"; national systems take "economic".' },
          { id: 'd15_adv_q2', question: 'Which verb pairs naturally with "a late fee" when someone cancels the charge out of goodwill?', options: ['waive', 'incur', 'forfeit', 'economize'], correctIndex: 0, explanation: 'Companies "waive" a fee; customers "incur" one.' },
          { id: 'd15_adv_q3', question: 'What does a "prorated refund" guarantee when leaving a gym on June 20?', options: ['100% of your entire year back', 'Zero money returned', 'Money returned strictly for the unused days remaining in the period', 'A free extra guest pass only'], correctIndex: 2, explanation: '"Prorated" means scaled strictly to unused time.' },
          { id: 'd15_adv_q4', question: 'Pick the idiom meaning "saving small amounts upfront in a way that causes larger expenses later":', options: ['worth every penny', 'penny-wise and pound-foolish', 'incurring interest', 'on the house'], correctIndex: 1, explanation: '"Penny-wise and pound-foolish" critiques short-sighted cheapness.' },
          { id: 'd15_adv_q5', question: 'Which opening best negotiates a supplier quote diplomatically?', options: ['Lower this price now or we quit!', 'Given our quarterly volume, is there any flexibility on the delivery surcharge?', 'You are overcharging economic fees!', 'I demand you forfeit half this invoice.'], correctIndex: 1, explanation: 'Fact-anchored "is there any flexibility on..." keeps leverage polite and effective.' },
        ],
        commonMistakes: [
          { incorrect: 'Could you wave the $25 fee?', correct: 'Could you waive the $25 fee?', why: 'Watch spelling: "waive" (give up/cancel a fee) vs. "wave" (hand gesture / ocean wave).' },
          { incorrect: 'Buying cheap tires is economic.', correct: 'Buying durable tires is economical in the long run.', why: 'Saving money/resources takes "economical", not "economic".' },
        ],
        revisionSummary: 'Day 15 C1 sharpened commercial negotiation and precision: "economical vs. economic", fee waivers, prorated refunds, discrepancy resolution, and diplomatic leverage.',
        dailyChallenge: {
          title: 'Two-Sentence Fee Waiver Pitch',
          task: 'Draft and speak aloud a two-sentence request asking to waive an accidental fee using "incurred", "one-time courtesy", and "waive".',
          successTip: 'Pair appreciation with a specific ask—calm clarity wins waivers.',
        },
        completionCriteria: ['Master C1 commercial terms & hedging', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },
];
