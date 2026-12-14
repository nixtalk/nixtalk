import { ThirtyDayFullDayContent } from '../../types/englishAcademy';

export const THIRTY_DAY_BATCH_16_18: ThirtyDayFullDayContent[] = [
  // =========================================================================
  // DAY 16 — Food, Restaurants & Ordering
  // =========================================================================
  {
    dayNumber: 16,
    dayId: 'day_16',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Food, Restaurants & Ordering',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 16 · Ordering Meals, Drinks & Food Containers Naturally',
        subtitle: 'Using "I’d like...", "Could we get...?", and food count phrases ("a cup of tea", "a slice of cake")',
        introduction:
          'Ordering food at a café or restaurant should feel enjoyable, not stressful! Today you will learn warm, polite ordering frames ("I’ll have...", "Could I get...?"), how to pair uncountable foods with containers ("a bowl of soup", "a bottle of water"), and how to ask for the bill or report dietary needs politely.',
        learningObjectives: [
          'Order politely using "I’d like...", "I’ll have...", and "Could we get...?" instead of blunt "I want / Give me".',
          'Pair uncountable foods and drinks with clean count phrases ("two cups of coffee", "a piece of bread").',
          'Ask simple menu questions ("Does this have nuts?", "What do you recommend?") and ask for the check.',
          'Avoid common beginner errors like *"two waters please"* (prefer "two bottles/glasses of water") or *"a bread".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Restaurant English pairs polite modal requests ("Could I have...") with everyday food containers so servers immediately know your exact order.',
          whenUsed:
            'Coffee shops, street-food stalls, family restaurants, and dinner parties.',
          howItWorks:
            'Many food words in English are uncountable ("bread", "rice", "soup", "water", "cheese"). Give them a container or portion word to count them: "a bowl of soup", "two slices of pizza", "a glass of juice". Always soften orders with "I’d like..." or "I’ll have..., please."',
          correctVsIncorrect: [
            { incorrect: 'Give me a bread and two soups, please.', correct: 'Could I have a slice of bread and two bowls of soup, please?', why: 'Use polite "Could I have..." and portion words ("a slice of", "bowls of") for uncountable foods.' },
            { incorrect: 'I want the check now.', correct: 'Could we have the check when you have a moment, please?', why: 'Adding "Could we..." and "please" sounds respectful to busy servers.' },
          ],
          whyMistakesHappen:
            'Languages treat different foods as countable ("breads", "rices"). Remembering container pairs ("cup of", "bowl of", "slice of") prevents errors automatically.',
          comparisons: [
            {
              relatedConcept: 'Polite Offer ("Would you like...?") vs. Ordering ("I’d like / I’ll have...")',
              differenceSummary: 'Servers offer with "Would you like..."; diners reply with "I’d like..." or "I’ll have...".',
              contrastExampleA: 'Server: Would you like sparkling or still water?',
              contrastExampleB: 'Guest: Still water, please—and I’ll have the grilled chicken salad.',
            },
          ],
          everydayUsageNotes: [
            'In North America, diners say "the check, please"; in the UK and Commonwealth, people commonly say "the bill, please". Both are understood everywhere!',
          ],
        },
        grammarFocusSummary:
          'Connects Uncountable Food Containers (M03 T06), Polite Dining Offers/Requests (M14 T05), and Restaurant Imperatives (M15 T05).',
        grammarRules: [
          {
            ruleTitle: 'Countable Portion Phrases for Uncountable Foods',
            pattern: 'a cup of tea | a bowl of rice | a slice of bread | a glass of juice | a piece of fruit',
            explanation: 'Put "-s" on the container ("two cups of coffee"), NEVER on the uncountable food ("coffees/breads" only casually for drinks).',
            examples: ['three bowls of soup', 'a slice of lemon cake', 'two glasses of tap water'],
          },
          {
            ruleTitle: 'Polite Restaurant Starters',
            pattern: 'I’d like + noun/to verb | I’ll have + dish | Could we get + item, please?',
            explanation: 'Skip "I want" or "Give me" when speaking to café or restaurant staff.',
            examples: ['I’d like a table for two, please.', 'I’ll have the tomato soup, and could I get it without cheese?'],
          },
        ],
        vocabularyList: [
          { id: 'd16_b_v1', word: 'appetizer', partOfSpeech: 'noun', pronunciationGuide: '/ˈæpɪtaɪzər/', meaning: 'a small dish ordered before the main meal', example: 'Shall we share an appetizer like warm garlic bread?', collocation: 'order an appetizer' },
          { id: 'd16_b_v2', word: 'main course', partOfSpeech: 'noun', pronunciationGuide: '/meɪn kɔːrs/', meaning: 'the biggest, central dish of a meal', example: 'For my main course, I’ll have the baked salmon.', collocation: 'for the main course' },
          { id: 'd16_b_v3', word: 'menu', partOfSpeech: 'noun', pronunciationGuide: '/ˈmenjuː/', meaning: 'the list of dishes and drinks available to order', example: 'Could we see the lunch menu, please?', collocation: 'lunch menu' },
          { id: 'd16_b_v4', word: 'spicy', partOfSpeech: 'adjective', pronunciationGuide: '/ˈspaɪsi/', meaning: 'having a strong hot flavor from peppers or spices', example: 'Is the green curry very spicy?', collocation: 'mild or spicy' },
          { id: 'd16_b_v5', word: 'vegetarian', partOfSpeech: 'adjective / noun', pronunciationGuide: '/ˌvedʒɪˈteriən/', meaning: 'containing no meat or fish', example: 'Do you have any vegetarian pasta dishes today?', collocation: 'vegetarian option' },
          { id: 'd16_b_v6', word: 'takeout', partOfSpeech: 'noun / adjective', pronunciationGuide: '/ˈteɪkaʊt/', meaning: 'restaurant food packed to eat at home rather than inside', example: 'Can I order two bowls of noodle soup for takeout?', collocation: 'for here or takeout' },
        ],
        usefulPhrases: [
          { id: 'd16_b_p1', phrase: 'A table for two, please.', meaning: 'Greeting the restaurant host upon arrival', whenToUse: 'Entering a sit-down café or restaurant', example: 'Good evening! A table for two near the window, please?' },
          { id: 'd16_b_p2', phrase: 'What do you recommend?', meaning: 'Asking the server for popular or fresh menu favorites', whenToUse: 'Deciding between unfamiliar dishes', example: 'Everything looks delicious—what do you recommend tonight?' },
          { id: 'd16_b_p3', phrase: 'Could we get the check, please?', meaning: 'Polite signal that you are ready to pay', whenToUse: 'Finishing your meal at a restaurant', example: 'Everything was wonderful! Could we get the check, please?' },
        ],
        dialogue: {
          title: 'Lunch at Harbor Bistro',
          setting: 'Two friends order lunch and ask about allergies politely.',
          lines: [
            { speaker: 'Server', text: 'Welcome! Here are your menus. Would you like anything to drink right away?' },
            { speaker: 'Lina', text: 'Yes, please! Could I have a glass of iced mint tea, and could we get a bottle of still water for the table?' },
            { speaker: 'Ben', text: 'I’ll have a cup of green tea, please. Also, does the pumpkin soup contain nuts or cream?' },
            { speaker: 'Server', text: 'No nuts at all, and it’s cooked with coconut milk instead of dairy!' },
            { speaker: 'Lina', text: 'That sounds great—two bowls of pumpkin soup, please, and one slice of apple pie to share after!' },
          ],
        },
        speakingActivity: {
          title: 'Order Your Favorite Meal',
          instruction: 'Speak as a guest ordering one drink, one appetizer or soup, and one main course politely with portion phrases.',
          targetPhrase: 'Hi! Could I start with a cup of peppermint tea, please? Then for my main course, I’ll have a bowl of vegetable soup and a slice of toasted bread.',
          followUpPrompt: 'Record a polite follow-up asking the server whether a dish is spicy and asking for the check.',
          sampleResponse: 'Excuse me, is the pepper chicken very spicy? Also, we’re all finished—could we have the check when you get a moment, please?',
          pronunciationTip: 'Link "cup of" smoothly (/kʌp əv/) and smile lightly on "please" to keep restaurant tone warm.',
        },
        listeningActivity: {
          title: 'Busy Morning Bakery Order',
          speakerContext: 'Listen to a customer ordering breakfast at a counter.',
          scriptLines: [
            { speaker: 'Cashier', text: 'Morning! What can I get started for you?' },
            { speaker: 'Guest', text: 'Hi! Could I get a large oat-milk latte to go, and two slices of banana bread warmed up?' },
            { speaker: 'Cashier', text: 'Sure thing! Anything else—perhaps a fresh orange juice?' },
            { speaker: 'Guest', text: 'Oh, one small glass of orange juice would be lovely, though for here—actually, let’s make it all takeout because my bus leaves in ten minutes!' },
          ],
          questions: [
            { id: 'd16_b_l1', focus: 'main_idea', question: 'Where will the guest eat and drink this order?', options: ['Inside the bakery by the window', 'Takeout, because their bus leaves soon', 'At work lunch', 'In the park'], correctIndex: 1, explanation: 'The guest decides "let’s make it all takeout because my bus leaves in ten minutes!"' },
            { id: 'd16_b_l2', focus: 'detail', question: 'What food does the guest order?', options: ['A bowl of soup', 'Two slices of banana bread warmed up', 'Grilled salmon', 'Apple pie'], correctIndex: 1, explanation: '"Two slices of banana bread warmed up."' },
            { id: 'd16_b_l3', focus: 'vocabulary', question: 'What does "to go" mean at a café counter?', options: ['Packed as takeout', 'Served on glass plates', 'Half price', 'Extra spicy'], correctIndex: 0, explanation: '"To go" means takeout rather than staying inside.' },
          ],
        },
        readingPassage: {
          title: 'Understanding Common Menu Labels',
          textType: 'Dining Tips',
          paragraphs: [
            'Modern café and restaurant menus use helpful short notes so diners choose safely and quickly. Symbols like "V" mark vegetarian dishes made without meat or fish, while "GF" stands for gluten-free recipes without wheat flour.',
            'If you have food allergies—such as peanuts, shellfish, or dairy—never guess from the dish title alone. Always ask your server clearly: "Could you check if this sauce contains dairy?" Staff gladly check with the kitchen so everyone enjoys a safe meal.',
          ],
        },
        readingQuestions: [
          { id: 'd16_b_r1', focus: 'detail', question: 'What does the menu symbol "GF" stand for?', options: ['Great Flavor', 'Gluten-free (no wheat flour)', 'Good Food', 'Garlic Free'], correctIndex: 1, explanation: 'Paragraph 1 states "GF stands for gluten-free recipes without wheat flour."' },
          { id: 'd16_b_r2', focus: 'main_idea', question: 'What should diners with food allergies always do?', options: ['Guess from the photo', 'Ask the server directly to check ingredients with the kitchen', 'Order dessert first', 'Eat only bread'], correctIndex: 1, explanation: 'Paragraph 2 advises asking the server clearly rather than guessing.' },
          { id: 'd16_b_r3', focus: 'vocabulary_in_context', question: 'What does "contains" mean in "contains dairy"?', options: ['Has inside as an ingredient', 'Looks spicy', 'Costs extra', 'Arrives cold'], correctIndex: 0, explanation: '"Contains" means includes something as part of the recipe.' },
        ],
        writingActivity: {
          title: 'Café Order & Dietary Note',
          activityType: 'sentence',
          instruction: 'Write a 5-line restaurant or café dialogue ordering drinks, one uncountable food with a container word ("bowl of / slice of"), asking one polite question (spice or allergy), and asking for the check.',
          starterTemplate: 'Server: Good afternoon! Are you ready to order?\nGuest: Yes, please! Could I have a ... of ... and ...?\nGuest: Also, does ... contain ...?\nServer: ...\nGuest: Perfect—and later, could we ...?',
          targetWordCount: '45–75 words',
          checklist: [
            'Did you use "I’d like / Could I have" instead of blunt "Give me"?',
            'Did uncountable foods include containers ("a slice of", "a bowl of", "a cup of")?',
            'Are food terms spelled accurately?',
          ],
          sampleResponse: 'Server: Hello! What can I get for you today? Guest: Hi! I’d like a large cup of herbal tea and a bowl of tomato soup, please. Could you tell me if the soup contains cream? Server: No cream—it’s 100% dairy-free! Guest: Wonderful! Also, could I get two slices of toast on the side? Thank you!',
        },
        guidedPractice: [
          { id: 'd16_b_gp1', instruction: 'Upgrade blunt ordering & uncountable food', prompt: 'Give me a soup and two breads now.', modelAnswer: 'Could I have a bowl of soup and two slices of bread, please?' },
          { id: 'd16_b_gp2', instruction: 'Ask politely for the bill and takeout box', prompt: 'I want a box for leftover pizza and the check.', modelAnswer: 'Could I get a takeout box for the leftover pizza and the check, please?' },
        ],
        interactiveExercises: [
          { id: 'd16_b_ex1', type: 'multiple_choice', prompt: 'Pick the cleanest restaurant order:', options: ['Give me two rices and one tea.', 'Could I have two bowls of rice and a cup of tea, please?', 'I want a bread and a soup.', 'Bring me the check immediately!'], correctAnswer: 'Could I have two bowls of rice and a cup of tea, please?', acceptableAnswers: ['Could I have two bowls of rice and a cup of tea, please?'], hint: 'Polite modal + container phrases for "rice" and "tea".', explanation: 'Respectful request paired with proper portion counters.' },
          { id: 'd16_b_ex2', type: 'fill_in_blank', prompt: 'Complete the standard phrase: "Could I please have a ___ of warm apple pie?" (one slice word)', correctAnswer: 'slice', acceptableAnswers: ['slice', 'piece'], hint: 'Portion cut from a pie or cake.', explanation: '"A slice of pie/cake/pizza/bread" is natural everyday English.' },
          { id: 'd16_b_ex3', type: 'sentence_correction', prompt: 'Fix the uncountable errors: "She drank three glasses of waters and ate two cheeses."', correctAnswer: 'She drank three glasses of water and ate two slices of cheese.', acceptableAnswers: ['She drank three glasses of water and ate two pieces of cheese.'], hint: 'Keep "water" and "cheese" singular after "glasses of" / "slices of".', explanation: 'Pluralize the container ("glasses/slices"), never "water" or "cheese".' },
          { id: 'd16_b_ex4', type: 'reorder_words', prompt: 'Put the polite menu check in order:', correctAnswer: 'Excuse me, what do you recommend tonight?', acceptableAnswers: ['Excuse me, what do you recommend tonight'], hint: 'Polite opener + WH-question.', explanation: 'Natural way to ask a server for favorites.' },
          {
            id: 'd16_b_ex5',
            type: 'matching',
            prompt: 'Match each uncountable food/drink to its best everyday portion word:',
            matchingPairs: [
              { left: 'hot soup', right: 'a bowl of' },
              { left: 'apple pie', right: 'a slice of' },
              { left: 'mint tea', right: 'a cup of' },
              { left: 'orange juice', right: 'a glass of' },
            ],
            hint: 'Match dish shape to container.',
            explanation: 'Natural food collocations make orders effortless.',
          },
        ],
        dailyQuiz: [
          { id: 'd16_beg_q1', question: 'Which café request sounds warmest and most accurate?', options: ['Give me a coffee and a bread.', 'Could I get a cup of coffee and a slice of banana bread, please?', 'I want two breads right now.', 'Bring me coffees.'], correctIndex: 1, explanation: '"Could I get..." + portion counters is polite and grammatically clean.' },
          { id: 'd16_beg_q2', question: 'Complete: "Waiter, could we have a ___ of sparkling water for the table?"', options: ['slice', 'bottle', 'bowl', 'spoon'], correctIndex: 1, explanation: 'Table water arrives in a "bottle" or "glass".' },
          { id: 'd16_beg_q3', question: 'Which sentence asks politely about food allergies?', options: ['What does this cost?', 'Does this soup contain peanuts?', 'Take this back!', 'How many spicy is this?'], correctIndex: 1, explanation: '"Does this ... contain ...?" checks ingredients cleanly.' },
          { id: 'd16_beg_q4', question: 'Fix: "Would you like some more tea?" — Which reply fits best?', options: ['Yes, I’d love another cup, thank you!', 'Yes, I want two breads.', 'No, I am just looking.', 'You don’t have to rush.'], correctIndex: 0, explanation: 'Warm acceptance uses "Yes, I’d love another cup, thank you!"' },
          { id: 'd16_beg_q5', question: 'What does "for here or takeout?" mean at a lunch counter?', options: ['Cash or card?', 'Eating inside the shop or taking food away in a bag?', 'Hot or cold?', 'Morning or evening?'], correctIndex: 1, explanation: 'Counters ask if you eat onsite ("for here") or carry away ("takeout / to go").' },
        ],
        commonMistakes: [
          { incorrect: 'Could we have three slices of breads?', correct: 'Could we have three slices of bread?', why: 'Only pluralize "slices", keeping uncountable "bread" singular.' },
          { incorrect: 'I’ll take the bill! Give it to me.', correct: 'Could we get the bill when you have a moment, please?', why: 'Polite questions keep restaurant service friendly.' },
        ],
        revisionSummary: 'Day 16 built natural restaurant and café fluency: polite ordering ("I’d like / Could I get"), portion counters ("bowl/slice/cup of"), allergy checks, and paying gracefully.',
        dailyChallenge: {
          title: 'Order a Full Three-Course Meal Aloud',
          task: 'Speak aloud an entire café order—drink, appetizer, main dish with one modification ("without onions / dressing on the side"), and check request—in one smooth flow.',
          successTip: 'Watch out for "bread" and "soup"—pair them with "slice of" and "bowl of".',
        },
        completionCriteria: ['Master polite food ordering & containers', 'Complete audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 16 · Customizing Orders, Handling Kitchen Mix-Ups & Food Nuance',
        subtitle: 'Requesting substitutions, describing flavors/textures ("savory, crispy, undercooked"), and handling wrong orders gracefully',
        introduction:
          'Beyond basic menu reading, real dining involves customizing dishes ("dressing on the side", "swap fries for salad"), checking wait times politely, describing tastes accurately ("tangy, tender, overly salty"), and resolving a mistaken order calmly without awkward tension.',
        learningObjectives: [
          'Customize dishes naturally ("Could I substitute...", "on the side", "light on the salt").',
          'Describe flavors, textures, and cooking levels accurately ("crispy", "savory", "overcooked", "bland", "rich").',
          'Handle wrong, cold, or delayed food orders tactfully ("Excuse me, I think there may have been a tiny mix-up...").',
          'Avoid clunky phrasing like *"change me this"* or *"too much salty"* ("too salty / much too salty").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate dining English helps you express personal preferences smoothly, describe food vividly to friends, and resolve restaurant hiccups diplomatically.',
          whenUsed:
            'Modifying menu items for diet/taste, reviewing dishes with friends, tipping/splitting checks, and politely fixing kitchen mistakes.',
          howItWorks:
            '1) Modifications: "Could I swap the fries for a side salad?" or "Could I get the sauce on the side?" 2) Degree warning: NEVER say *"too much salty"* before an adjective! Say "a bit too salty" or "much too salty". 3) Mix-ups: stay friendly and factual—"I’m sorry to bother you, I ordered the grilled trout without almonds, and this looks like it has toasted nuts on top."',
          correctVsIncorrect: [
            { incorrect: 'This pasta is too much salty, and change me the fries to soup!', correct: 'This pasta tastes a bit too salty, and could I swap the fries for soup instead?', why: 'Use "too / a bit too" (never "too much + adjective"), and request swaps politely with "swap A for B".' },
            { incorrect: 'You brought me the wrong food—take back!', correct: 'Excuse me, I think there was a small mix-up—I actually ordered the vegetable curry.', why: '"There was a small mix-up" opens cooperative fixes without hostility.' },
          ],
          whyMistakesHappen:
            '"Too much" works before uncountable nouns ("too much salt"), so learners accidentally attach it before adjectives (*"too much salty"). Pair "too much + NOUN" vs. "too + ADJECTIVE".',
          comparisons: [
            {
              relatedConcept: 'Too Much + Noun vs. Too + Adjective',
              differenceSummary: 'Nouns take "too much / too many"; adjectives take "too / a bit too / way too".',
              contrastExampleA: 'The chef added too much garlic to the butter.',
              contrastExampleB: 'The butter sauce is a bit too garlicky for me.',
            },
          ],
          everydayUsageNotes: [
            'Asking kindly about a slow order: "Excuse me, could you check on our mains when you get a chance? We have a show at eight."',
          ],
        },
        grammarFocusSummary:
          'Refines Polite Substitution Modals (M14), Adjective Degree ("too vs. too much" M06), and Pragmatic Problem-Solving.',
        grammarRules: [
          {
            ruleTitle: 'Noun vs. Adjective Excess Rule',
            pattern: 'too much + uncountable noun | too many + plural noun | (a bit/far) too + adjective',
            explanation: 'Never put "much" right after "too" before an adjective ("too sweet", NOT "too much sweet").',
            examples: ['too much pepper', 'too many croutons', 'way too sweet'],
          },
          {
            ruleTitle: 'Polite Substitutions & Mix-Up Openers',
            pattern: 'Could I swap/substitute [A] for [B]? | Could I get [sauce] on the side? | I think there was a slight mix-up...',
            explanation: 'Frame kitchen errors as honest mix-ups rather than accusations.',
            examples: ['Would it be possible to swap the toast for fruit?', 'I’m sorry, I believe this came out cold—could we warm it up?'],
          },
        ],
        vocabularyList: [
          { id: 'd16_i_v1', word: 'substitute', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˈsʌbstɪtjuːt/', meaning: 'to use or ask for one item in place of another', example: 'Could I substitute steamed rice for the mashed potatoes?', collocation: 'substitute A for B' },
          { id: 'd16_i_v2', word: 'savory', partOfSpeech: 'adjective', pronunciationGuide: '/ˈseɪvəri/', meaning: 'pleasantly salty or rich in herb/umami flavor rather than sweet', example: 'I prefer savory breakfasts like herb omelets over sweet pancakes.', collocation: 'savory pastry' },
          { id: 'd16_i_v3', word: 'crispy', partOfSpeech: 'adjective', pronunciationGuide: '/ˈkrɪspi/', meaning: 'pleasantly firm and crunchy on the outside', example: 'The roasted potatoes came out golden and crispy.', collocation: 'light and crispy' },
          { id: 'd16_i_v4', word: 'bland', partOfSpeech: 'adjective', pronunciationGuide: '/blænd/', meaning: 'lacking strong flavor or seasoning; dull in taste', example: 'The soup tasted slightly bland until we added lemon and pepper.', collocation: 'a bit bland' },
          { id: 'd16_i_v5', word: 'portion', partOfSpeech: 'noun', pronunciationGuide: '/ˈpɔːrʃən/', meaning: 'the amount of food served to one person', example: 'Portions here are generous, so one appetizer easily feeds three.', collocation: 'generous portion' },
          { id: 'd16_i_v6', word: 'complimentary', partOfSpeech: 'adjective', meaning: 'given free of charge as a welcome or apology', example: 'The manager offered complimentary tea while we waited.', collocation: 'complimentary dessert' },
        ],
        usefulPhrases: [
          { id: 'd16_i_p1', phrase: 'Could I get the dressing on the side?', meaning: 'Requesting sauce in a separate tiny bowl rather than poured over', whenToUse: 'Salads, sandwiches, grilled platters', example: 'I’ll have the Caesar salad—could I get the dressing on the side?' },
          { id: 'd16_i_p2', phrase: 'Excuse me, there seems to be a small mix-up.', meaning: 'Diplomatic way to flag an incorrect plate', whenToUse: 'When a wrong dish or missing customization arrives', example: 'Excuse me, there seems to be a small mix-up—I ordered sparkling water, not soda.' },
          { id: 'd16_i_p3', phrase: 'It really hit the spot!', meaning: 'Warm idiom meaning food/drink satisfied you completely', whenToUse: 'Complimenting a comforting meal on a cold or hungry day', example: 'That hot ginger broth really hit the spot!' },
        ],
        dialogue: {
          title: 'Fixing a Dinner Mix-Up Gracefully',
          setting: 'Tarek receives the wrong side dish at a busy neighborhood grill.',
          lines: [
            { speaker: 'Server', text: 'Here we are—one herb-roasted chicken platter with garlic fries!' },
            { speaker: 'Tarek', text: 'Thank you so much! Oh, excuse me—I think there might have been a small mix-up. I’d asked if I could swap the fries for roasted greens, and could I still get the pepper sauce on the side?' },
            { speaker: 'Server', text: 'Oh, my apologies—I wrote that down wrong! Let me bring fresh roasted greens and a fresh plate right away.' },
            { speaker: 'Tarek', text: 'No rush at all—we’re enjoying catching up!' },
            { speaker: 'Server', text: 'Thank you for being so patient. Let me bring complimentary mint tea while you wait two minutes.' },
          ],
        },
        speakingActivity: {
          title: 'Customizing & Describing a Dish',
          instruction: 'Speak for 35 seconds: (1) order a customized dish ("swap A for B", "on the side"), and (2) describe your favorite meal using at least two vivid texture/taste words ("crispy, savory, tender, rich") without "too much + adj".',
          targetPhrase: 'Could I have the grilled vegetables with hummus, and swap the pita for rice? My favorite place makes crispy roasted cauliflower that’s deeply savory without feeling too salty.',
          followUpPrompt: 'Practice handling a polite mix-up aloud: tell a server kindly that your soup arrived lukewarm.',
          sampleResponse: 'Excuse me, sorry to trouble you—our lentil soup arrived lukewarm, so would it be possible to warm it up slightly? Everything else looks delicious!',
          pronunciationTip: 'Give warmth to "on the side" and "hit the spot" with natural stress on content nouns.',
        },
        listeningActivity: {
          title: 'Friend Recommending a Neighborhood Spot',
          speakerContext: 'Listen to Maya describing dinner at a new noodle shop.',
          scriptLines: [
            { speaker: 'Maya', text: 'You have to try Cedar Noodle Bar! Portions are super generous, and the broth tastes rich and savory without using too much oil.' },
            { speaker: 'Ben', text: 'Sounds tasty—did you get the spicy beef bowl?' },
            { speaker: 'Maya', text: 'Actually, they kindly let me substitute mushrooms for beef and put the chili paste on the side, which kept it flavorful without making it way too hot!' },
          ],
          questions: [
            { id: 'd16_i_l1', focus: 'main_idea', question: 'How did Maya rate the broth at Cedar Noodle Bar?', options: ['Way too salty and oily', 'Bland and watery', 'Rich and savory without excess oil', 'Too sweet'], correctIndex: 2, explanation: '"The broth tastes rich and savory without using too much oil."' },
            { id: 'd16_i_l2', focus: 'detail', question: 'How did the kitchen customize Maya’s bowl?', options: ['Doubled the beef', 'Substituted mushrooms for beef and put chili paste on the side', 'Made it complimentary', 'Removed all noodles'], correctIndex: 1, explanation: 'They substituted mushrooms and served chili paste separately.' },
            { id: 'd16_i_l3', focus: 'vocabulary', question: 'What does Maya mean by "Portions are super generous"?', options: ['Staff speak loudly', 'You receive a satisfying, large amount of food', 'Prices change daily', 'Wait times are short'], correctIndex: 1, explanation: '"Generous portions" means ample serving sizes.' },
          ],
        },
        readingPassage: {
          title: 'The Art of Tactful Feedback at the Table',
          textType: 'Dining Etiquette Guide',
          paragraphs: [
            'Even well-run restaurants make occasional mistakes during a Friday rush—a forgotten substitution, a lukewarm soup, or a dish seasoned a little too heavily. How diners raise the issue shapes the rest of the evening. Keeping requests specific and calm ("Could we swap this for...") helps servers fix things fast rather than putting them on edge.',
            'Describing food accurately helps just as much when ordering. Knowing whether you want something light and crispy rather than creamy, or asking for spice on the side, prevents surprises before food ever leaves the kitchen.',
          ],
        },
        readingQuestions: [
          { id: 'd16_i_r1', focus: 'main_idea', question: 'Why does calm, specific feedback get faster results in busy restaurants?', options: ['Servers ignore quiet guests', 'It keeps staff relaxed and tells them clearly how to fix the issue', 'It guarantees free desserts', 'It speeds up traffic'], correctIndex: 1, explanation: 'Paragraph 1 notes specific calm requests help staff solve problems without defensiveness.' },
          { id: 'd16_i_r2', focus: 'detail', question: 'How can diners prevent flavor surprises BEFORE food is cooked?', options: ['Stay silent at ordering', 'Ask for dressings/spices on the side and name preferred textures clearly', 'Only order water', 'Wait until dessert'], correctIndex: 1, explanation: 'Paragraph 2 suggests describing preferred textures and putting sauces on the side.' },
          { id: 'd16_i_r3', focus: 'vocabulary_in_context', question: 'What does "on edge" mean in Paragraph 1?', options: ['Sitting by the door', 'Nervous, tense, or defensive', 'Working quickly', 'Excited'], correctIndex: 1, explanation: '"On edge" describes feeling anxious or defensive.' },
        ],
        writingActivity: {
          title: 'Friendly Restaurant Review & Tip',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence mini-review of a favorite café or meal. Include: (1) portion/value impression, (2) two flavor/texture adjectives ("crispy, savory, tender, bland, rich"), (3) one customization you asked for ("swap / on the side"), and (4) clean use of "too + adj" vs. "too much + noun".',
          starterTemplate: 'Last weekend I tried a cozy neighborhood kitchen called ...\nThe portions were ..., and the ... tasted ...\nI asked if I could substitute ..., and they served the sauce on the side so nothing felt too ...\nDefinitely worth visiting!',
          targetWordCount: '80–115 words',
          checklist: [
            'Did you avoid *"too much salty/sweet"* (use "too salty" or "too much salt")?',
            'Did customization phrases use "swap/substitute A for B" accurately?',
            'Are flavor and texture words vivid and natural?',
          ],
          sampleResponse: 'Last Saturday I finally tried Maple Corner Kitchen for brunch. Portions are remarkably generous, and their roasted herb potatoes arrived crisp outside yet tender inside. Because I avoid heavy butter, I asked if I could substitute sliced avocado for sausage and keep the chili oil on the side, which the server handled gladly. Some diners might find the house sourdough slightly savory rather than sweet, though it never felt too salty—and the café didn’t waste too much packaging on leftovers either. I’d happily go back!',
        },
        guidedPractice: [
          { id: 'd16_i_gp1', instruction: 'Fix excess-word & verb pairing errors', prompt: 'This sauce has too salty and too much sweet, so please change me the pasta to salad.', modelAnswer: 'This sauce has too much salt and feels too sweet, so could I swap the pasta for a salad?' },
          { id: 'd16_i_gp2', instruction: 'Soften an irritated complaint', prompt: 'My chicken is cold! Bring a hot plate!', modelAnswer: 'Excuse me, I’m sorry to trouble you—my chicken arrived a bit cold; would it be possible to warm it up?' },
        ],
        interactiveExercises: [
          { id: 'd16_i_ex1', type: 'sentence_correction', prompt: 'Fix the excess mistake: "These fries are too much salty, and there is too many pepper in the soup."', correctAnswer: 'These fries are too salty, and there is too much pepper in the soup.', acceptableAnswers: ['These fries are much too salty, and there is too much pepper in the soup.'], hint: '"Salty" is an adjective (too salty); "pepper" is uncountable (too much pepper).', explanation: 'Match "too + adj" vs. "too much + uncountable noun".' },
          { id: 'd16_i_ex2', type: 'multiple_choice', prompt: 'Pick the natural way to request a menu change:', options: ['Change me fries to salad!', 'Could I substitute a green salad for the fries, please?', 'Could you put my fries out?', 'I’m taking salad instead of you.'], correctAnswer: 'Could I substitute a green salad for the fries, please?', acceptableAnswers: ['Could I substitute a green salad for the fries, please?'], hint: 'Polite request using "substitute [new item] for [old item]".', explanation: '"Substitute/swap" sounds crisp and polite.' },
          { id: 'd16_i_ex3', type: 'fill_in_blank', prompt: 'Complete the standard restaurant preference: "Could I get the spicy glaze ___ ___ ___ so I can dip lightly?" (three words)', correctAnswer: 'on the side', acceptableAnswers: ['on the side'], hint: 'Served separately beside the main food.', explanation: '"On the side" asks for sauces or dressings in a separate dish.' },
          { id: 'd16_i_ex4', type: 'reorder_words', prompt: 'Put the calm mix-up opener in order:', correctAnswer: 'Excuse me, there seems to be a small mix-up.', acceptableAnswers: ['Excuse me, there seems to be a small mix-up'], hint: 'Start politely with "Excuse me,"', explanation: 'De-escalates service hiccups effortlessly.' },
          {
            id: 'd16_i_ex5',
            type: 'matching',
            prompt: 'Match each food adjective to its clear meaning:',
            matchingPairs: [
              { left: 'savory', right: 'Rich herb/salty flavor, not sweet' },
              { left: 'crispy', right: 'Pleasantly crunchy outside' },
              { left: 'bland', right: 'Weak or lacking seasoning' },
              { left: 'complimentary', right: 'Provided free by the restaurant' },
            ],
            hint: 'Notice flavor, texture, lack of flavor, and free service.',
            explanation: 'Accurate adjectives help servers and friends understand your taste.',
          },
        ],
        dailyQuiz: [
          { id: 'd16_int_q1', question: 'Which sentence is 100% grammatically accurate?', options: ['The broth tasted too much spicy for me.', 'The broth had too much spice and felt way too salty.', 'There are too much spices in this rice.', 'This dessert is too much sweet!'], correctIndex: 1, explanation: '"Too much + uncountable noun (spice)" and "too + adjective (salty)".' },
          { id: 'd16_int_q2', question: 'Select the best way to ask for dressing separately:', options: ['Keep dressing away.', 'Could I have the dressing on the side, please?', 'Put dressing next to me.', 'Give salad without dressing inside the bowl.'], correctIndex: 1, explanation: '"On the side" is the exact universal dining phrase.' },
          { id: 'd16_int_q3', question: 'How do you politely tell a server you received the wrong side dish?', options: ['You forgot my order again!', 'Excuse me, I think there was a slight mix-up—I actually asked for steamed veggies.', 'Take this plate away immediately!', 'Why did you bring fries?'], correctIndex: 1, explanation: 'Neutral "slight mix-up" keeps communication courteous and efficient.' },
          { id: 'd16_int_q4', question: 'Which adjective describes fries that have a firm, pleasant crunch?', options: ['bland', 'lukewarm', 'crispy', 'complimentary'], correctIndex: 2, explanation: '"Crispy" describes a crunchy golden exterior.' },
          { id: 'd16_int_q5', question: 'Complete: "That warm bowl of ramen really ___ after walking in the rain!"', options: ['substituted', 'hit the spot', 'overcharged', 'blandly ate'], correctIndex: 1, explanation: '"Hit the spot" means completely satisfying a craving or need.' },
        ],
        commonMistakes: [
          { incorrect: 'This lemon tart is too much sour.', correct: 'This lemon tart is a bit too sour.', why: 'Never put "much" after "too" right before an adjective.' },
          { incorrect: 'Could I change salad instead fries?', correct: 'Could I swap the fries for a salad? / substitute a salad for the fries?', why: 'Use "swap A for B" or "substitute [new] for [old]".' },
        ],
        revisionSummary: 'Day 16 B1–B2 sharpened real dining fluency: polite substitutions, vivid flavor/texture adjectives, "too vs. too much", and calm mix-up resolution.',
        dailyChallenge: {
          title: 'Describe & Customize Aloud',
          task: 'Pick one dish you love and speak aloud: (1) two flavor/texture adjectives, (2) one customization ("on the side / swap"), and (3) why it never feels "too salty" or "bland".',
          successTip: 'Check your "too" rule—noun takes "too much", adjective takes plain "too"!',
        },
        completionCriteria: ['Contrast too vs. too much cleanly', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 16 · Culinary Nuance, Dietary Diplomacy & Dining Hosting',
        subtitle: 'Articulating subtle taste balances, hosting guests smoothly, navigating tasting menus, and gracious service praise/critique',
        introduction:
          'At C1 level, food conversations cover much more than ordering lunch: hosting dinner guests sensitively around dietary needs, describing layered flavor profiles ("bright acidity balancing earthy mushrooms"), tipping or splitting complex group checks graciously, and giving candid yet tactful culinary feedback.',
        learningObjectives: [
          'Describe layered flavor & texture contrast precisely ("earthy", "tangy", "cloying", "velvety", "al dente", "understated").',
          'Navigate sensitive dietary restrictions as both guest and host without awkwardness.',
          'Handle serious service issues (long waits, incorrect bills, spoiled dishes) with calm executive poise.',
          'Avoid clunky clichés like *"very delicious"* in favor of evocative, grounded phrasing.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Advanced culinary English balances sensory precision (naming why a dish shines or misses) with social grace when hosting, splitting bills, or addressing service lapses.',
          whenUsed:
            'Business dinners, hosting international friends, writing thoughtful food reviews, and handling upscale or complex dining moments.',
          howItWorks:
            '1) Taste balance pairs contrast: "tart citrus cuts through rich cream"; "sweetness feels understated rather than cloying". 2) Hosting tact: check restrictions casually ahead of time ("Any allergies or preferences I should keep in mind while planning Friday’s menu?"). 3) Tactful correction: lead with appreciation before naming the flaw ("Our starters were terrific, though the risotto came out noticeably underdone").',
          correctVsIncorrect: [
            { incorrect: 'This cake is very delicious and not overly much sweet, though tell me if you don’t eat gluten.', correct: 'This cake has lovely citrus brightness without feeling cloying; by the way, please let me know if anyone avoids gluten.', why: 'Specific sensory words replace "very delicious", "cloying" replaces *"overly much sweet"*, and positive open checks prevent guest embarrassment.' },
          ],
          whyMistakesHappen:
            'Learners often fall back on repetitive "nice/good/very delicious" or feel torn between staying silent over bad food and sounding harsh.',
          comparisons: [
            {
              relatedConcept: 'Constructive Balance ("Sandwich" Diplomacy)',
              differenceSummary: 'Lead with genuine appreciation, state the objective issue neutrally, and invite a fair fix.',
              contrastExampleA: 'Blunt: My steak is practically raw and you took forty minutes!',
              contrastExampleB: 'Poised: We’re really enjoying the appetizers, though my fish seems slightly undercooked in the center—could the kitchen give it another two minutes?',
            },
          ],
          everydayUsageNotes: [
            'When splitting group bills generously without awkward math, "Why don’t we split it evenly, and I’ll cover the extra tip?" keeps evenings warm.',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Sensory Collocations, Tactful Concession Clauses (M18) & Diplomatic Modal Hedging (M14).',
        grammarRules: [
          {
            ruleTitle: 'Concessive Culinary Critique Pattern',
            pattern: 'While/Although [sincere positive], [calm specific issue] — might it be possible to...',
            explanation: 'Concession clauses keep high-stakes or business-dinner feedback respectful and effective.',
            examples: ['While the broth had wonderful depth, the noodles arrived quite soggy—could we swap for a fresh bowl?'],
          },
          {
            ruleTitle: 'Sensory Balance Vocabulary',
            pattern: 'cut through richness | balance acidity | understated sweetness | velvety texture | slightly underdone',
            explanation: 'Pair contrasting sensations rather than stacking generic "very tasty" adjectives.',
            examples: ['Pickled shallots cut nicely through the rich, velvety lentil purée.'],
          },
        ],
        vocabularyList: [
          { id: 'd16_a_v1', word: 'cloying', partOfSpeech: 'adjective', pronunciationGuide: '/ˈklɔɪɪŋ/', meaning: 'unpleasantly sweet or overly rich to the point of making you stop eating', example: 'Fresh raspberries kept the mousse balanced rather than cloying.', collocation: 'cloyingly sweet' },
          { id: 'd16_a_v2', word: 'tangy', partOfSpeech: 'adjective', pronunciationGuide: '/ˈtæŋi/', meaning: 'having a pleasant, sharp citrus or fermented taste', example: 'A tangy yogurt sauce brightened the grilled eggplant.', collocation: 'tangy dressing' },
          { id: 'd16_a_v3', word: 'velvety', partOfSpeech: 'adjective', pronunciationGuide: '/ˈvelvəti/', meaning: 'exceptionally smooth and soft in mouthfeel', example: 'Simmering slowly produced a velvety squash soup.', collocation: 'velvety texture' },
          { id: 'd16_a_v4', word: 'understated', partOfSpeech: 'adjective', pronunciationGuide: '/ˌʌndərˈsteɪtɪd/', meaning: 'subtle, refined, and not overpowering', example: 'Cardamom added an understated warmth to the coffee.', collocation: 'understated spice' },
          { id: 'd16_a_v5', word: 'accommodating', partOfSpeech: 'adjective', pronunciationGuide: '/əˈkɒmədeɪtɪŋ/', meaning: 'eager and flexible to adjust to someone’s needs', example: 'The chef was remarkably accommodating with our guest’s nut allergy.', collocation: 'remarkably accommodating' },
          { id: 'd16_a_v6', word: 'palate', partOfSpeech: 'noun', pronunciationGuide: '/ˈpælət/', meaning: 'a person’s sense of taste and appreciation for flavors', example: 'Mint sorbet refreshed the palate between courses.', collocation: 'cleanse the palate' },
        ],
        usefulPhrases: [
          { id: 'd16_a_p1', phrase: 'Cut through the richness', meaning: 'Describing how acid/bitter/crisp notes balance heavy fat', whenToUse: 'Explaining why a pairing or garnish works', example: 'A squeeze of lemon really cuts through the richness of the pasta.' },
          { id: 'd16_a_p2', phrase: 'Any dietary restrictions I should keep in mind?', meaning: 'Gracious host question before cooking or booking', whenToUse: 'Inviting friends, coworkers, or clients to eat', example: 'Before I finalize our reservation, are there any dietary restrictions I should keep in mind?' },
          { id: 'd16_a_p3', phrase: 'My compliments to the kitchen.', meaning: 'Classic gracious praise delivered through a server', whenToUse: 'Complimenting standout dishes at the end of a meal', example: 'That spiced pear tart was memorable—please pass my compliments to the kitchen!' },
        ],
        dialogue: {
          title: 'Hosting a Visiting Colleague & Handling a Delay',
          setting: 'Claire hosts a dinner guest and resolves an undercooked entrée smoothly.',
          lines: [
            { speaker: 'Claire', text: 'I’m glad they were so accommodating about seating us away from the speaker—earlier you mentioned preferring quieter rooms.' },
            { speaker: 'Guest', text: 'So thoughtful of you! And that charred eggplant starter was stellar—the tangy pomegranate glaze cut right through the velvety tahini.' },
            { speaker: 'Claire', text: 'Wait—take a look at your sea bass before cutting further. It looks slightly translucent in the middle, doesn’t it?' },
            { speaker: 'Guest', text: 'Oh, maybe just a touch underdone.' },
            { speaker: 'Claire', text: 'Excuse me—our starters were terrific, though my guest’s fish seems slightly underdone at the center. Might the kitchen sear it for two more minutes?' },
          ],
        },
        speakingActivity: {
          title: 'Sensory Review & Tactful Correction',
          instruction: 'Speak for 45 seconds giving: (1) a vivid sensory appraisal of a meal using flavor contrast ("cut through richness / tangy / velvety / understated"), and (2) a gracious concession-style kitchen fix.',
          targetPhrase: 'While the crisp roasted duck paired wonderfully with a tangy plum glaze that cut through its richness, the side risotto arrived slightly underdone—might we give it two extra minutes?',
          followUpPrompt: 'Record an inviting two-sentence host message checking guests’ dietary needs without making anyone feel inconvenient.',
          sampleResponse: 'I’d love to host dinner at our place next Friday! Before I plan the menu, please let me know if anyone has allergies, avoids dairy or gluten, or simply prefers lighter dishes—happy to accommodate everyone effortlessly.',
          pronunciationTip: 'Pause softly after "While..." concession clauses so praise registers before the gentle request.',
        },
        listeningActivity: {
          title: 'Culinary Podcast Segment on Texture',
          speakerContext: 'Listen to two food writers discussing why desserts succeed or fail.',
          scriptLines: [
            { speaker: 'Host', text: 'Too many café pastries fail not from lack of sugar, but from imbalance—frosting turns cloying when nothing tangy or bitter pushes back.' },
            { speaker: 'Chef', text: 'Exactly. Even an understated pinch of flaky salt or tart passionfruit purée cleanses the palate so a velvety chocolate mousse stays memorable right to the final bite.' },
          ],
          questions: [
            { id: 'd16_a_l1', focus: 'main_idea', question: 'Why do many desserts taste "cloying" according to the host?', options: ['Lack of cream', 'Too little sweetness', 'Imbalance when nothing tangy or bitter offsets the sugar', 'Overcooking fruit'], correctIndex: 2, explanation: 'Without tangy or bitter contrast, sugar becomes cloying.' },
            { id: 'd16_a_l2', focus: 'detail', question: 'What two examples does the chef give to restore balance?', options: ['Extra butter and cream', 'Flaky salt or tart passionfruit purée', 'Vanilla syrup', 'Crunchy cookies'], correctIndex: 1, explanation: 'The chef names "flaky salt or tart passionfruit purée."' },
            { id: 'd16_a_l3', focus: 'vocabulary', question: 'What does "understated" imply about the pinch of salt?', options: ['Harsh and overpowering', 'Subtle and quietly effective', 'Missing completely', 'Expensive'], correctIndex: 1, explanation: '"Understated" means gentle and refined rather than obvious.' },
          ],
        },
        readingPassage: {
          title: 'Dietary Inclusion as Social Grace',
          textType: 'Hospitality Essay',
          paragraphs: [
            'Asking about dietary needs ahead of a meal used to feel clinical; today, thoughtful hosts treat it as quiet hospitality. Simply writing "Let me know any allergies or preferences so everyone eats well" removes the awkwardness guests often feel about speaking up, ensuring no one sits hungry over plain bread.',
            'At restaurants, poise works similarly when mistakes happen. Pairing sincere warmth ("The broth has wonderful depth") with objective observation ("though this plate arrived lukewarm") protects both the guest’s evening and the server’s dignity.',
          ],
        },
        readingQuestions: [
          { id: 'd16_a_r1', focus: 'main_idea', question: 'What reframes asking about dietary needs as positive hospitality?', options: ['Inviting preferences warmly upfront so nobody feels reluctant or left out', 'Serving only water', 'Ignoring restrictions', 'Making guests bring their own meals'], correctIndex: 0, explanation: 'Proactive warm invitations remove guest hesitation.' },
          { id: 'd16_a_r2', focus: 'detail', question: 'How does paired praise + objective observation improve restaurant fixes?', options: ['It demands free meals', 'It protects the evening and respects staff dignity', 'It skips talking to servers', 'It hides cold food'], correctIndex: 1, explanation: 'Paragraph 2 highlights protecting both guest comfort and staff dignity.' },
          { id: 'd16_a_r3', focus: 'vocabulary_in_context', question: 'What does "clinical" mean in "used to feel clinical"?', options: ['Medical, cold, or overly formal', 'Tasty', 'Spicy', 'Generous'], correctIndex: 0, explanation: '"Clinical" means cold and impersonal, unlike warm hospitality.' },
        ],
        writingActivity: {
          title: 'Hospitality Invitation OR Food Critique',
          activityType: 'paragraph',
          instruction: 'Write a 6-sentence culinary note (either a thoughtful host invite OR a nuanced dining review). Include: (1) two high-precision sensory descriptors ("cloying / tangy / velvety / understated"), (2) a flavor-balance phrase ("cuts through..."), and (3) one concessive "While / Although..." observation OR warm dietary check.',
          starterTemplate: 'What set Saturday’s meal apart was its understated balance.\nWhile the starter leaned rich and velvety, a tangy garnish cut through ...\nNothing felt cloying, and staff remained remarkably accommodating ...',
          targetWordCount: '95–135 words',
          checklist: [
            'Did you avoid tired fillers like *"very delicious"* or *"very tasty"*?',
            'Do concession clauses balance praise and critique smoothly?',
            'Are spelling and tone poised and natural?',
          ],
          sampleResponse: 'What set Saturday’s dinner at Cedar Kitchen apart was its understated precision across every course. While the roasted root purée arrived deeply velvety, a spoonful of tangy pickled fennel cut right through the richness so nothing felt heavy. For dessert, poached figs kept the honey custard bright rather than cloying, refreshing the palate cleanly. One tiny hiccup occurred when our side greens showed up slightly lukewarm, yet our remarkably accommodating server rectified it within three minutes—making it an evening we’ll gladly repeat.',
        },
        guidedPractice: [
          { id: 'd16_a_gp1', instruction: 'Replace generic praise with layered sensory phrasing', prompt: 'The lemon sauce was very good with the very rich salmon.', modelAnswer: 'The tangy lemon sauce cut nicely through the rich salmon.' },
          { id: 'd16_a_gp2', instruction: 'Rewrite blunt table complaint as a concessive request', prompt: 'The soup tastes okay, I guess, but the noodles are raw. Replace it.', modelAnswer: 'While the broth has lovely herb depth, the noodles seem slightly underdone—might it be possible to swap for a fresh bowl?' },
        ],
        interactiveExercises: [
          { id: 'd16_a_ex1', type: 'multiple_choice', prompt: 'Pick the word describing something unpleasantly sweet:', options: ['tangy', 'velvety', 'cloying', 'understated'], correctAnswer: 'cloying', acceptableAnswers: ['cloying'], hint: 'Excess sweetness that dulls appetite.', explanation: '"Cloying" describes overly sweet or rich flavors.' },
          { id: 'd16_a_ex2', type: 'fill_in_blank', prompt: 'Complete the culinary pairing phrase (two words): "Crisp green apple slices ___ ___ the richness of aged cheese."', correctAnswer: 'cut through', acceptableAnswers: ['cut through'], hint: 'Sharp flavor balancing fat/richness.', explanation: '"Cut through the richness" is classic culinary English.' },
          { id: 'd16_a_ex3', type: 'sentence_correction', prompt: 'Elevate this clunky complaint with a concession clause: "Your salad is nice, why is my fish raw in the middle?"', correctAnswer: 'While our salads were crisp and fresh, my fish seems slightly underdone in the middle—could the kitchen cook it a bit longer?', acceptableAnswers: ['While the salad was great, my fish looks slightly underdone in the center; could we return it to the grill for two minutes?'], hint: 'Begin with "While + positive..." and add calm modal check.', explanation: 'Balanced concession achieves swift kitchen help gracefully.' },
          { id: 'd16_a_ex4', type: 'reorder_words', prompt: 'Arrange the gracious host check cleanly:', correctAnswer: 'Please let me know any dietary preferences ahead of Friday.', acceptableAnswers: ['Please let me know any dietary preferences ahead of Friday'], hint: 'Open politely with "Please let me know..."', explanation: 'Warm, pressure-free inclusion for every guest.' },
          {
            id: 'd16_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 culinary word to its precise sensation:',
            matchingPairs: [
              { left: 'velvety', right: 'Exceptionally smooth and creamy texture' },
              { left: 'tangy', right: 'Bright, sharp citrus or fermented zing' },
              { left: 'cloying', right: 'Overpoweringly sweet or heavy' },
              { left: 'accommodating', right: 'Eagerly adapting to guest needs' },
            ],
            hint: 'Notice texture, zing, excess sugar, and hospitality.',
            explanation: 'Precise vocabulary elevates everyday food conversations.',
          },
        ],
        dailyQuiz: [
          { id: 'd16_adv_q1', question: 'Which critique balances tact and clarity best at a client dinner?', options: ['This steak is terrible—take it back!', 'While the side vegetables are terrific, my steak seems slightly overcooked—might the kitchen prepare another?', 'Why did you give me bad meat?', 'I guess it’s fine even if it’s burned.'], correctIndex: 1, explanation: 'Concessive warmth + objective detail + calm ask.' },
          { id: 'd16_adv_q2', question: 'Select the accurate phrase explaining why lemon works on fried fish:', options: ['It makes the oil cloying.', 'Its tangy acidity cuts through the richness.', 'It cleanses the kitchen.', 'It turns bland textures understated.'], correctIndex: 1, explanation: 'Acidity "cuts through the richness" cleanly.' },
          { id: 'd16_adv_q3', question: 'Which adjective best describes subtle cardamom warmth in tea?', options: ['cloying', 'understated', 'lukewarm', 'clinical'], correctIndex: 1, explanation: '"Understated" signals balanced, delicate flavor.' },
          { id: 'd16_adv_q4', question: 'What does "palate" mean in "refresh the palate"?', options: ['Table plate', 'Sense of taste', 'Menu card', 'Kitchen counter'], correctIndex: 1, explanation: '"Palate" refers to your sense of taste between dishes.' },
          { id: 'd16_adv_q5', question: 'Pick the warmest message when planning a potluck or dinner for diverse friends:', options: ['Don’t come if you have allergies.', 'Feel free to share any allergies or preferences so everyone enjoys the table!', 'I’m only cooking cheese pasta.', 'Bring your own meal if you’re picky.'], correctIndex: 1, explanation: 'Proactive welcoming check prevents awkwardness cleanly.' },
        ],
        commonMistakes: [
          { incorrect: 'Please pass my compliments to the cookings—it wasn’t cloy.', correct: 'Please pass my compliments to the kitchen—it was rich without ever feeling cloying.', why: 'Say "to the kitchen" (or "to the chef") and full adjective "cloying".' },
          { incorrect: 'Mint refreshes the pallet.', correct: 'Mint refreshes the palate.', why: 'Watch spelling: "palate" (taste) vs. "pallet" (wooden shipping board) vs. "palette" (paint board).' },
        ],
        revisionSummary: 'Day 16 C1 elevated food and dining language: layered sensory contrasts, "palate/palette/pallet" clarity, dietary inclusion, and concessive dining diplomacy.',
        dailyChallenge: {
          title: 'Two-Sentence Taste Balance Review',
          task: 'Think of your favorite meal or dessert and record a 2-sentence review using one texture word ("velvety/crisp") and one contrast ("cuts through / without feeling cloying").',
          successTip: 'Skip "very delicious"—replace it with WHY the flavors work together!',
        },
        completionCriteria: ['Master C1 sensory & dining diplomacy', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 17 — Travel, Directions & Transportation
  // =========================================================================
  {
    dayNumber: 17,
    dayId: 'day_17',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Travel, Directions & Transportation',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 17 · Getting Around: Tickets, Directions & Transit Basics',
        subtitle: 'Asking clear directions, catching buses/trains, imperative steps ("Turn left"), and hotel check-in essentials',
        introduction:
          'Finding your gate, buying the right train ticket, and understanding quick street directions turn travel from stressful into fun! Today you will learn how to ask "How do I get to...?", follow clear direction commands ("Go straight, turn right"), buy one-way vs. round-trip tickets, and check into a hotel smoothly.',
        learningObjectives: [
          'Ask directions clearly ("Excuse me, how do I get to the central station?").',
          'Follow and give step-by-step direction verbs cleanly ("Go straight ahead", "Turn left at the lights", "Cross the bridge").',
          'Buy tickets and talk about transport modes accurately ("by bus", "by train", "on foot", "get on / get off").',
          'Avoid common slip-ups like *"go straightly"* or *"take off the bus"* (use "get off").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Travel English uses short, clear command verbs (imperatives) for steps and "by + transport" for how you move from place to place.',
          whenUsed:
            'Train platforms, bus stops, airport desks, street corners, and hotel lobbies.',
          howItWorks:
            '1) Imperatives drop "you": "Walk two blocks, then turn right." Never add "-ly" to "straight" ("Go straight ahead", NOT *"go straightly"*). 2) Boarding & leaving: get ON / get OFF buses, trains, bikes, planes; get IN / get OUT OF cars and taxis! 3) Mode phrase: "by bus / by subway / by train", yet walking is "on foot".',
          correctVsIncorrect: [
            { incorrect: 'Go straightly, then take off the bus at the museum.', correct: 'Go straight ahead, then get off the bus at the museum.', why: '"Straight" never takes "-ly", and leaving public transit uses "get off" (not "take off").' },
            { incorrect: 'I usually go to work by foot or in bus.', correct: 'I usually go to work on foot or by bus.', why: 'Say "on foot" for walking and "by + vehicle" (no "the") for transit.' },
          ],
          whyMistakesHappen:
            'Learners confuse "take off" (planes flying / removing a coat) with "get off" (stepping down from a bus/train), or translate "on foot" as *"by foot"*.',
          comparisons: [
            {
              relatedConcept: 'Get On/Off (Large Transit) vs. Get In/Out Of (Cars)',
              differenceSummary: 'Anything you stand/walk inside takes ON/OFF; enclosed seats you crouch into take IN/OUT OF.',
              contrastExampleA: 'Get on the #14 tram and get off after three stops.',
              contrastExampleB: 'We got into the taxi and got out near the hotel.',
            },
          ],
          everydayUsageNotes: [
            'One-way / single ticket = going there only. Round-trip / return ticket = going there AND coming back!',
          ],
        },
        grammarFocusSummary:
          'Connects Movement Prepositions (M08 T03), Direction Imperatives (M11 T07), and Clear Question Starters (M15 T02).',
        grammarRules: [
          {
            ruleTitle: 'Direction Steps & Transit Modes',
            pattern: 'Go straight ahead | Turn left/right at [landmark] | Take the [X] train | by bus / by train / on foot',
            explanation: 'Keep direction steps short and put landmarks after "at" ("Turn left at the post office").',
            examples: ['Walk past the bank and turn right at the corner.', 'Is the station close enough to go on foot?'],
          },
          {
            ruleTitle: 'Buying Tickets & Hotel Check-In',
            pattern: 'A round-trip ticket to [place], please. | Which platform does [train] leave from? | I have a reservation under [name].',
            explanation: 'Use clear, polite phrases at ticket booths and front desks.',
            examples: ['Does this bus go to the airport?', 'I have a reservation under Nadia Karim.'],
          },
        ],
        vocabularyList: [
          { id: 'd17_b_v1', word: 'round-trip', partOfSpeech: 'adjective / noun', pronunciationGuide: '/ˌraʊnd ˈtrɪp/', meaning: 'a ticket covering both traveling to a place and returning back', example: 'One round-trip ticket to Oxford, please.', collocation: 'round-trip ticket' },
          { id: 'd17_b_v2', word: 'reservation', partOfSpeech: 'noun', pronunciationGuide: '/ˌrezərˈveɪʃən/', meaning: 'an arrangement saving a hotel room, seat, or table ahead of time', example: 'Good evening, I have a reservation for three nights.', collocation: 'have a reservation' },
          { id: 'd17_b_v3', word: 'luggage', partOfSpeech: 'noun (uncountable)', pronunciationGuide: '/ˈlʌɡɪdʒ/', meaning: 'suitcases and bags carried when traveling', example: 'Can we leave our luggage here until check-in at three?', collocation: 'carry luggage' },
          { id: 'd17_b_v4', word: 'transfer', partOfSpeech: 'verb / noun', pronunciationGuide: '/ˈtrænsfɜːr/', meaning: 'to change from one bus, train, or flight to another', example: 'Take the Blue Line and transfer at Central Station.', collocation: 'transfer trains' },
          { id: 'd17_b_v5', word: 'departure', partOfSpeech: 'noun', pronunciationGuide: '/dɪˈpɑːrtʃər/', meaning: 'the act or scheduled time of leaving on a trip', example: 'Check the departure screen for gate numbers.', collocation: 'departure gate' },
          { id: 'd17_b_v6', word: 'block', partOfSpeech: 'noun', pronunciationGuide: '/blɒk/', meaning: 'the city distance between one cross street and the next', example: 'Walk straight two blocks and turn left.', collocation: 'two blocks away' },
        ],
        usefulPhrases: [
          { id: 'd17_b_p1', phrase: 'Excuse me, how do I get to...?', meaning: 'Standard polite question asking for directions', whenToUse: 'Asking locals, guards, or station staff', example: 'Excuse me, how do I get to the city museum from here?' },
          { id: 'd17_b_p2', phrase: 'Which stop should I get off at?', meaning: 'Checking where to exit a bus or subway', whenToUse: 'Asking a driver or fellow passenger', example: 'Excuse me, I’m going to Market Square—which stop should I get off at?' },
          { id: 'd17_b_p3', phrase: 'Is it within walking distance?', meaning: 'Asking if somewhere is close enough to walk comfortably', whenToUse: 'Choosing between walking or catching transit', example: 'The botanical garden looks near—is it within walking distance?' },
        ],
        dialogue: {
          title: 'Buying a Train Ticket & Asking Directions',
          setting: 'Omar buys a ticket at the station counter before visiting a museum.',
          lines: [
            { speaker: 'Omar', text: 'Good morning! One round-trip ticket to Riverpark, please.' },
            { speaker: 'Agent', text: 'Certainly—that’s twelve dollars. The 10:15 express leaves from Platform 3.' },
            { speaker: 'Omar', text: 'Thank you! Should I transfer anywhere, or is it direct?' },
            { speaker: 'Agent', text: 'Completely direct! Get off at the fourth stop—Riverpark Station.' },
            { speaker: 'Omar', text: 'Great—and how do I get to the Art Museum from the station?' },
            { speaker: 'Agent', text: 'Go straight out the main exit for two blocks, cross the bridge, and turn left. It’s within walking distance!' },
          ],
        },
        speakingActivity: {
          title: 'Step-by-Step Street Directions',
          instruction: 'Speak aloud giving clear 3-step directions from a station or home to a library or café, using "Go straight", "Turn left/right", and "on foot / get off".',
          targetPhrase: 'Take Bus 12 from the corner and get off at Oak Park. Then walk straight ahead for two blocks, turn right at the bakery, and the library is on your left.',
          followUpPrompt: 'Record a 20-second hotel check-in opener stating your reservation name and asking politely about breakfast hours and Wi-Fi.',
          sampleResponse: 'Hello! I have a reservation under Nora Haddad for two nights. Could you tell me the Wi-Fi password and what time breakfast starts tomorrow?',
          pronunciationTip: 'Pause briefly after every landmark ("at the traffic light, [pause] turn right") so listeners follow easily.',
        },
        listeningActivity: {
          title: 'Hotel Front Desk & Local Bus Info',
          speakerContext: 'Listen to a hotel clerk helping a newly arrived guest.',
          scriptLines: [
            { speaker: 'Clerk', text: 'Welcome to Bayview Hotel! Your room is on the third floor—let’s store your luggage right here if you’d like to explore before three o’clock.' },
            { speaker: 'Guest', text: 'Thanks! How do I get to Old Town Harbor from here?' },
            { speaker: 'Clerk', text: 'It’s easy! You can go on foot—just walk straight down Maple Street for four blocks—or get on the green tram outside our door and get off after two stops.' },
          ],
          questions: [
            { id: 'd17_b_l1', focus: 'detail', question: 'When can the guest check into the room?', options: ['Right now at noon', 'At three o’clock', 'Tomorrow morning', 'At five'], correctIndex: 1, explanation: 'The clerk offers luggage storage "if you’d like to explore before three o’clock."' },
            { id: 'd17_b_l2', focus: 'detail', question: 'How far is Old Town Harbor on foot?', options: ['Two minutes by plane', 'Four blocks straight down Maple Street', 'Ten subway stops', 'Too far to walk'], correctIndex: 1, explanation: '"Just walk straight down Maple Street for four blocks."' },
            { id: 'd17_b_l3', focus: 'vocabulary', question: 'After getting on the green tram, where should the guest get off?', options: ['After four blocks', 'After two stops', 'At the airport', 'At the third floor'], correctIndex: 1, explanation: '"Get off after two stops."' },
          ],
        },
        readingPassage: {
          title: 'Stress-Free Train Travel Tips',
          textType: 'Travel Checklist',
          paragraphs: [
            'Navigating a busy train station feels much easier with three simple habits. First, double-check whether you need a one-way or round-trip ticket—round-trip passes often save money when returning the same day. Keep uncountable luggage light so stepping onto crowded platforms stays effortless.',
            'Second, always check the electronic departure board ten minutes early, because platform numbers occasionally change. If you ever feel unsure on board, politely ask a neighbor: "Excuse me, does this train stop at Central Market?"',
          ],
        },
        readingQuestions: [
          { id: 'd17_b_r1', focus: 'detail', question: 'Why might a round-trip ticket be smarter for a same-day visit?', options: ['It weighs less', 'It often saves money compared to buying two single rides', 'It includes free luggage', 'It never needs a platform'], correctIndex: 1, explanation: 'Paragraph 1 states "round-trip passes often save money when returning the same day."' },
          { id: 'd17_b_r2', focus: 'detail', question: 'Why should travelers check departure boards ten minutes early?', options: ['Tickets expire fast', 'Platform numbers occasionally change', 'Buses replace trains every hour', 'Wi-Fi stops working'], correctIndex: 1, explanation: 'Paragraph 2 warns "platform numbers occasionally change."' },
          { id: 'd17_b_r3', focus: 'vocabulary_in_context', question: 'Which word in Paragraph 1 is uncountable (never takes "-s")?', options: ['tickets', 'platforms', 'luggage', 'habits'], correctIndex: 2, explanation: '"Luggage" is uncountable—never write *"luggages"*.' },
        ],
        writingActivity: {
          title: 'Simple Directions Note for a Visitor',
          activityType: 'paragraph',
          instruction: 'Write a 5-sentence message guiding an out-of-town friend from the train station or airport to your home or favorite spot. Include: transit choice ("by bus / on foot"), "get on / get off", two clear direction imperatives ("Go straight / Turn right"), and one helpful landmark.',
          starterTemplate: 'Welcome! Here is the easiest way to reach my place from the station:\nFirst, get on ... and get off at ...\nThen walk straight ... for ... blocks and turn ... at ...\nYou’ll see ... right across from ...!',
          targetWordCount: '50–85 words',
          checklist: [
            'Did you write "Go straight" (never "straightly") and "on foot" (never "by foot")?',
            'Did buses/trains use "get on / get off"?',
            'Are steps easy for a stranger to follow in order?',
          ],
          sampleResponse: 'Hi Elena! Getting from Central Station to my apartment is easy. Walk out the east exit and get on Bus 22 heading north, then get off at the third stop—Maple Square. From the stop, walk straight ahead for two blocks and turn left at the green pharmacy. My building is right across from the small park—just buzz #4B!',
        },
        guidedPractice: [
          { id: 'd17_b_gp1', instruction: 'Fix direction & transit errors', prompt: 'Go straightly two blocks, take off the subway at Oak Street, and walk by foot.', modelAnswer: 'Go straight two blocks, get off the subway at Oak Street, and go on foot.' },
          { id: 'd17_b_gp2', instruction: 'Fix uncountable luggage & car/bus pair', prompt: 'Put our luggages inside the trunk and get on the taxi quick.', modelAnswer: 'Put our luggage inside the trunk and get into the taxi quickly.' },
        ],
        interactiveExercises: [
          { id: 'd17_b_ex1', type: 'sentence_correction', prompt: 'Fix three errors: "Go straightly, take off the train at Harbor, and carry my luggages."', correctAnswer: 'Go straight, get off the train at Harbor, and carry my luggage.', acceptableAnswers: ['Go straight ahead, get off the train at Harbor, and carry my luggage.'], hint: 'Drop "-ly" on "straight", use "get off" for trains, and keep "luggage" singular.', explanation: 'Fixes adverb myth, transit phrasal verb, and uncountable noun.' },
          { id: 'd17_b_ex2', type: 'multiple_choice', prompt: 'Pick the natural phrase pair: "I commute ___ foot in good weather, or ___ train when it rains."', options: ['by / on', 'on / by', 'in / at', 'with / by'], correctAnswer: 'on / by', acceptableAnswers: ['on / by'], hint: 'Walking = "on foot"; transport = "by train".', explanation: '"On foot" vs. "by + vehicle".' },
          { id: 'd17_b_ex3', type: 'fill_in_blank', prompt: 'Complete the taxi phrase: "Hurry, the rain is starting—let’s get ___ the taxi!"', correctAnswer: 'into', acceptableAnswers: ['into', 'in'], hint: 'Cars/taxis take IN/INTO (not ON).', explanation: 'Use "get in / into" for small enclosed cars.' },
          { id: 'd17_b_ex4', type: 'reorder_words', prompt: 'Arrange the polite stop question:', correctAnswer: 'Which stop should I get off at?', acceptableAnswers: ['Which stop should I get off at'], hint: 'Start with "Which stop should I..."', explanation: 'Essential question for unfamiliar bus/train rides.' },
          {
            id: 'd17_b_ex5',
            type: 'matching',
            prompt: 'Match each travel need to its crisp everyday phrase:',
            matchingPairs: [
              { left: 'Checking distance to walk', right: 'Is it within walking distance?' },
              { left: 'Going and coming back', right: 'A round-trip ticket, please.' },
              { left: 'Changing train lines', right: 'Transfer at Central Station.' },
              { left: 'Arriving at hotel desk', right: 'I have a reservation under Chen.' },
            ],
            hint: 'Notice walk check, ticket type, changing trains, and hotel check-in.',
            explanation: 'Core travel phrases work anywhere.',
          },
        ],
        dailyQuiz: [
          { id: 'd17_beg_q1', question: 'Which direction instruction is 100% accurate?', options: ['Go straightly until the bridge.', 'Walk straight ahead two blocks and turn left at the lights.', 'Turn left in the traffic light.', 'Take off the bus on the park.'], correctIndex: 1, explanation: '"Walk straight ahead" + "turn left at" are exact.' },
          { id: 'd17_beg_q2', question: 'Complete: "Here comes Bus 19—let’s get ___ quickly!"', options: ['in', 'on', 'by', 'into'], correctIndex: 1, explanation: 'Buses and trains use "get on / get off".' },
          { id: 'd17_beg_q3', question: 'Pick the sentence free of uncountable noun errors:', options: ['Don’t forget your heavy luggages at baggage claim.', 'We stored our luggage at the front desk until three.', 'Give me two informations about the train.', 'How many luggage do you have?'], correctIndex: 1, explanation: '"Luggage" and "information" are strictly uncountable.' },
          { id: 'd17_beg_q4', question: 'Which phrase means a ticket to go AND return?', options: ['one-way ticket', 'platform ticket', 'round-trip ticket', 'transfer ticket'], correctIndex: 2, explanation: '"Round-trip" (or "return") covers both journeys.' },
          { id: 'd17_beg_q5', question: 'Complete: "The cafe is only five minutes away, so let’s go ___ foot."', options: ['by', 'with', 'on', 'at'], correctIndex: 2, explanation: 'Walking is always "on foot".' },
        ],
        commonMistakes: [
          { incorrect: 'Please help me put these luggages in the bus.', correct: 'Please help me put this luggage on the bus.', why: '"Luggage" stays singular ("this luggage"), and buses use "on".' },
          { incorrect: 'Where do I take off the subway?', correct: 'Where do I get off the subway?', why: 'Planes "take off" into the sky; passengers "get off" trains and buses.' },
        ],
        revisionSummary: 'Day 17 built confident travel fluency: clear direction steps ("Go straight, turn right"), "on foot vs. by train", "get on/off vs. get in/out", and uncountable "luggage".',
        dailyChallenge: {
          title: '60-Second Direction Guide',
          task: 'Explain aloud how to reach a park or shop from your front door using at least 2 imperatives, 1 landmark ("at the corner / across from"), and exact transit phrasing.',
          successTip: 'Double-check "go straight" (no "-ly") and "get off" (never "take off").',
        },
        completionCriteria: ['Master transit & direction phrases', 'Complete audio & reading tasks', 'Finish 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 17 · Travel Disruptions, Rebooking & Clarifying Confusing Routes',
        subtitle: 'Handling missed connections, flight/train delays, embedded polite inquiries ("Could you tell me where..."), and car/hotel hiccups',
        introduction:
          'Smooth trips rarely need much English; unexpected delays test it! Today prepares you to handle canceled trains, missed transfers, unclear boarding gates, and hotel room snags calmly using indirect questions ("Do you happen to know when the next shuttle leaves?") and phrasal travel verbs ("set off", "drop off", "pull over", "check out").',
        learningObjectives: [
          'Ask gate agents and desk staff smoothly using embedded indirect questions ("Could you tell me which gate...?").',
          'Use natural travel phrasal verbs ("set off", "check in/out", "drop off", "pick up", "run behind schedule").',
          'Navigate disruptions constructively: asking about alternative routes, standby seating, meal/hotel vouchers, or fee-free rebooking.',
          'Distinguish "travel" (verb/uncountable concept), "trip" (short journey), "journey" (act of getting there), and "commute" (daily work trip).',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Intermediate travel English blends embedded polite question order with practical problem-solving vocabulary when timetables break down.',
          whenUsed:
            'Missed connections, delayed flights, rental-car desks, hotel room swaps, and clarifying confusing city signs.',
          howItWorks:
            '1) Embedded questions drop do/does/did and use statement order: "Could you tell me where the shuttle stops?" (NOT *"where does the shuttle stop"*). 2) Travel nouns: "travel" (uncountable general concept—never *"a nice travel"*!), "trip" (short visit + return), "commute" (regular work/school trip). 3) Disruption ask: "Since my first leg was delayed, can you rebook me on the next available departure at no extra charge?"',
          correctVsIncorrect: [
            { incorrect: 'We had a lovely travel to Rome, though do you know what time does the ferry leave?', correct: 'We had a lovely trip to Rome, though do you know what time the ferry leaves?', why: 'Use countable "a trip" (never *"a travel"*), and keep statement word order inside "do you know...".' },
          ],
          whyMistakesHappen:
            'Stress at a busy airport gate makes learners revert to direct question inversion inside polite openers (*"Could you tell me where is gate 8?"* -> "...where Gate 8 is?").',
          comparisons: [
            {
              relatedConcept: 'Travel vs. Trip vs. Journey vs. Commute',
              differenceSummary: '"Travel" is uncountable; "trip" covers the whole visit; "journey" stresses the ride itself; "commute" is daily work travel.',
              contrastExampleA: 'Air travel gets busy in July, so book your weekend trip early.',
              contrastExampleB: 'The train journey took two hours, much longer than my usual 20-minute commute.',
            },
          ],
          everydayUsageNotes: [
            'Asking for a better option politely: "Would it be possible to switch to an aisle seat / a quieter room away from the elevator?"',
          ],
        },
        grammarFocusSummary:
          'Connects Indirect/Embedded Questions (M15 T02), Travel Phrasal Verbs, and Clear Direction Sequencers (M11 T07).',
        grammarRules: [
          {
            ruleTitle: 'Embedded Gate & Desk Question Order',
            pattern: 'Could you tell me / Do you know + WH-word + SUBJECT + VERB?',
            explanation: 'Put the subject right after the WH-word and move the verb to the end—no "do/does/did".',
            examples: ['Could you tell me how long the delay is?', 'Do you happen to know whether the bus stops at Terminal 1?'],
          },
          {
            ruleTitle: 'Essential Travel Phrasal Verbs',
            pattern: 'set off (start trip) | drop off (leave someone/car) | pick up (collect) | see off (say goodbye) | hold up (delay)',
            explanation: 'Separate pronoun objects in the middle ("drop it off", "pick me up").',
            examples: ['We set off at six so traffic wouldn’t hold us up.', 'I’ll drop the rental keys off before noon.'],
          },
        ],
        vocabularyList: [
          { id: 'd17_i_v1', word: 'itinerary', partOfSpeech: 'noun', pronunciationGuide: '/aɪˈtɪnəreri/', meaning: 'a planned detailed schedule of places, times, and rides for a trip', example: 'Check your email itinerary for the updated gate number.', collocation: 'travel itinerary' },
          { id: 'd17_i_v2', word: 'connection', partOfSpeech: 'noun', pronunciationGuide: '/kəˈnekʃən/', meaning: 'a second train, bus, or flight you catch right after the first', example: 'Because our flight landed late, I missed my evening connection.', collocation: 'missed connection' },
          { id: 'd17_i_v3', word: 'rebook', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːˈbʊk/', meaning: 'to reserve a replacement seat on a later flight or train', example: 'The agent kindly rebooked us onto the 4:10 train for free.', collocation: 'rebook onto the next' },
          { id: 'd17_i_v4', word: 'detour', partOfSpeech: 'noun / verb', pronunciationGuide: '/ˈdiːtʊər/', meaning: 'an alternative route taken when the normal road is blocked', example: 'Roadwork forced a ten-minute detour along the river.', collocation: 'take a detour' },
          { id: 'd17_i_v5', word: 'commute', partOfSpeech: 'noun / verb', pronunciationGuide: '/kəˈmjuːt/', meaning: 'the regular daily trip between home and work or school', example: 'Switching to cycling cut my daily commute in half.', collocation: 'daily commute' },
          { id: 'd17_i_v6', word: 'voucher', partOfSpeech: 'noun', pronunciationGuide: '/ˈvaʊtʃər/', meaning: 'a ticket or paper credit paying for a meal, room, or seat', example: 'Since the flight delayed four hours, passengers received meal vouchers.', collocation: 'meal voucher' },
        ],
        usefulPhrases: [
          { id: 'd17_i_p1', phrase: 'Do you happen to know whether...?', meaning: 'Extra-friendly indirect check when staff might be busy', whenToUse: 'Stations, hotel desks, neighborhood streets', example: 'Excuse me, do you happen to know whether this shuttle goes to Gate B?' },
          { id: 'd17_i_p2', phrase: 'We’re running slightly behind schedule.', meaning: 'Calm phrase to report a delay cleanly', whenToUse: 'Updating drivers, hosts, or pickup friends', example: 'Traffic held us up on the bridge, so we’re running slightly behind schedule.' },
          { id: 'd17_i_p3', phrase: 'At no extra charge', meaning: 'Asking or confirming a fix won’t cost additional fees', whenToUse: 'Rebooking missed connections due to carrier delays', example: 'Could you rebook me on the next express train at no extra charge?' },
        ],
        dialogue: {
          title: 'Handling a Missed Train Connection Calmly',
          setting: 'Nora speaks with a station agent after her regional bus ran late.',
          lines: [
            { speaker: 'Nora', text: 'Excuse me, our incoming bus was held up by a highway detour, and I missed the 3:15 express to Lyon.' },
            { speaker: 'Agent', text: 'Sorry to hear that! Let me scan your itinerary—was it booked as one combined ticket?' },
            { speaker: 'Nora', text: 'Yes, both legs are on the same confirmation. Could you tell me when the next train leaves, and whether you can rebook me at no extra charge?' },
            { speaker: 'Agent', text: 'Good news: since the bus delay caused it, there’s zero fee! The 4:05 regional departs from Track 7, and you don’t need to transfer.' },
            { speaker: 'Nora', text: 'What a relief—do you happen to know if there’s a quiet waiting lounge near Track 7?' },
          ],
        },
        speakingActivity: {
          title: 'Rebooking & Embedded Question Practice',
          instruction: 'Speak a 35-second interaction politely explaining why you missed a connection ("held up / detour") and asking two embedded questions ("Could you tell me when... / whether...") without inversion slips.',
          targetPhrase: 'Excuse me, heavy traffic held up our airport shuttle, so I missed the 2:00 flight. Could you tell me when the next departure leaves and whether I can rebook at no extra charge?',
          followUpPrompt: 'Describe your usual commute or a memorable trip using "trip" vs. "journey" vs. "travel" accurately.',
          sampleResponse: 'Although international travel feels tiring sometimes, our summer rail trip to Kyoto was wonderful—the scenic mountain journey alone made every mile worthwhile.',
          pronunciationTip: 'Keep statement rhythm flat and calm on embedded endings ("...when the next bus leaves" rather than choppy direct questions).',
        },
        listeningActivity: {
          title: 'Rental Car Return & Airport Shuttle',
          speakerContext: 'Listen to Sam checking shuttle details with a rental desk clerk.',
          scriptLines: [
            { speaker: 'Sam', text: 'Hi! I’m ready to drop the sedan off—everything ran smoothly on our trip! Do you happen to know how often the terminal shuttle runs?' },
            { speaker: 'Clerk', text: 'Every ten minutes! Just pull up outside Gate A; a shuttle is already loading, though roadwork near Terminal 2 is causing a short detour.' },
            { speaker: 'Sam', text: 'Thanks for the heads-up! We set off early, so ten extra minutes won’t hold us up at all.' },
          ],
          questions: [
            { id: 'd17_i_l1', focus: 'main_idea', question: 'What is Sam doing at the desk?', options: ['Renting a larger car', 'Dropping off a rental sedan and checking shuttle times', 'Canceling a flight', 'Filing a damage claim'], correctIndex: 1, explanation: 'Sam says "I’m ready to drop the sedan off" and asks about the shuttle.' },
            { id: 'd17_i_l2', focus: 'detail', question: 'Why might the terminal shuttle take slightly longer today?', options: ['A flat tire', 'Roadwork near Terminal 2 is causing a detour', 'Too many passengers', 'Fog at the runway'], correctIndex: 1, explanation: '"Roadwork near Terminal 2 is causing a short detour."' },
            { id: 'd17_i_l3', focus: 'vocabulary', question: 'Why isn’t Sam worried about the ten-minute detour?', options: ['He missed his flight already', 'They set off early with spare buffer time', 'He prefers walking', 'He is staying at the hotel'], correctIndex: 1, explanation: '"We set off early, so ten extra minutes won’t hold us up at all."' },
          ],
        },
        readingPassage: {
          title: 'Navigating Delays Without Losing Momentum',
          textType: 'Travel Problem-Solving Guide',
          paragraphs: [
            'Even seasoned travelers encounter missed connections when weather or traffic slows one leg of an itinerary. Knowing your exact phrasing ahead of time makes rebooking far smoother: instead of demanding refunds in panic, state what caused the snag briefly, show your confirmation number, and ask calmly whether staff can transfer your seat onto the next departure at no extra fee.',
            'Word choice subtly shapes clarity too. Using "trip" for the overall visit and "journey" for a long ride helps friends follow stories cleanly, while embedded questions ("Could you check where my bag was routed?") keep desk conversations respectful.',
          ],
        },
        readingQuestions: [
          { id: 'd17_i_r1', focus: 'main_idea', question: 'What approach gets missed connections solved fastest according to Paragraph 1?', options: ['Refusing to move from the line', 'Briefly stating the cause, showing confirmation, and politely asking to rebook', 'Booking a brand-new ticket online quietly', 'Leaving without luggage'], correctIndex: 1, explanation: 'Paragraph 1 recommends calm, structured rebooking steps.' },
          { id: 'd17_i_r2', focus: 'detail', question: 'How do "trip" and "journey" differ in Paragraph 2?', options: ['"Trip" means the full visit; "journey" focuses on the ride itself', 'Both mean daily commutes', 'Both are uncountable', '"Journey" is only for planes'], correctIndex: 0, explanation: 'Paragraph 2 clarifies visit ("trip") vs. the travel ride ("journey").' },
          { id: 'd17_i_r3', focus: 'vocabulary_in_context', question: 'What does "seasoned travelers" mean in Paragraph 1?', options: ['Spicy cooks', 'Experienced travelers who travel often', 'First-time tourists', 'Summer visitors'], correctIndex: 1, explanation: '"Seasoned" means experienced.' },
        ],
        writingActivity: {
          title: 'Delayed Arrival Update & Room Check Note',
          activityType: 'email',
          instruction: 'Write a 6-sentence email to a hotel front desk or friend explaining a travel delay. Include: (1) a phrasal verb ("held up / set off"), (2) "trip" or "journey" (never *"a travel"*), (3) one embedded polite question ("Could you let me know whether..."), and (4) a quiet-room or late-check-in request.',
          starterTemplate: 'Hello Harbor Desk,\nThank you for confirming our reservation under ...\nUnfortunately, heavy rain held up ..., so our train journey is running ...\nCould you let me know whether late check-in after 10:30 p.m. works smoothly?',
          targetWordCount: '80–115 words',
          checklist: [
            'Did embedded questions ("Could you tell me where / whether...") avoid do/does/did inversion?',
            'Did you avoid *"a nice travel"* (use "trip" or "journey")?',
            'Are phrasal verbs like "held up" and "drop off" placed accurately?',
          ],
          sampleResponse: 'Hello Harbor Hotel Desk, We’re really looking forward to our weekend trip under reservation #8841. Unfortunately, track work just held up our regional bus, so our journey is running nearly two hours behind schedule. Could you let me know whether front-desk check-in stays open after 11:00 p.m.? Also, if a quiet room away from the street is still available, we would greatly appreciate that swap—no problem if not! Thanks so much for keeping our booking safe.',
        },
        guidedPractice: [
          { id: 'd17_i_gp1', instruction: 'Fix travel noun & embedded question order', prompt: 'We had a great travel, though tell me when does the airport bus arrive?', modelAnswer: 'We had a great trip, though could you tell me when the airport bus arrives?' },
          { id: 'd17_i_gp2', instruction: 'Fix pronoun position inside phrasal verb', prompt: 'I’ll drop off you at Gate 4 after I pick up it.', modelAnswer: 'I’ll drop you off at Gate 4 after I pick it up.' },
        ],
        interactiveExercises: [
          { id: 'd17_i_ex1', type: 'sentence_correction', prompt: 'Fix two errors: "Did you enjoy your travel? Could you tell me where is Platform 6?"', correctAnswer: 'Did you enjoy your trip? Could you tell me where Platform 6 is?', acceptableAnswers: ['Did you enjoy your trip? Could you tell me where Platform 6 is'], hint: '"Travel" isn’t countable ("your trip"); embedded question puts "is" at the end.', explanation: 'Fixes countable "trip" and embedded word order.' },
          { id: 'd17_i_ex2', type: 'multiple_choice', prompt: 'Choose the right phrasal-verb pronoun placement:', options: ['Drop off me at the station.', 'Drop me off at the station.', 'Pick up them before six.', 'Hold up us on the bridge.'], correctAnswer: 'Drop me off at the station.', acceptableAnswers: ['Drop me off at the station.'], hint: 'Pronoun objects sit BETWEEN verb and particle.', explanation: 'Separable phrasal verbs take pronouns inside ("drop me off").' },
          { id: 'd17_i_ex3', type: 'fill_in_blank', prompt: 'Complete the disruption ask cleanly: "Because the earlier flight was canceled, could you ___ me onto the 5:00 p.m. flight?" (one verb)', correctAnswer: 'rebook', acceptableAnswers: ['rebook', 'transfer', 'move'], hint: 'Reserve onto a replacement seat (re- + book).', explanation: '"Rebook" is standard across airlines and rail desks.' },
          { id: 'd17_i_ex4', type: 'reorder_words', prompt: 'Arrange the polite embedded inquiry:', correctAnswer: 'Do you happen to know whether this tram goes downtown?', acceptableAnswers: ['Do you happen to know whether this tram goes downtown'], hint: 'Start with "Do you happen to know..."', explanation: 'Polite indirect check with smooth statement order.' },
          {
            id: 'd17_i_ex5',
            type: 'matching',
            prompt: 'Match each travel term to its clear situation:',
            matchingPairs: [
              { left: 'commute', right: 'Daily weekday trip to work' },
              { left: 'detour', right: 'Temporary route around blocked roads' },
              { left: 'set off', right: 'Leave home to begin a journey' },
              { left: 'held up', right: 'Delayed by traffic or weather' },
            ],
            hint: 'Notice work ride, road block, start, and delay.',
            explanation: 'Idiomatic travel verbs keep narration natural.',
          },
        ],
        dailyQuiz: [
          { id: 'd17_int_q1', question: 'Which sentence uses embedded question order cleanly?', options: ['Could you tell me what time does the ferry depart?', 'Do you know where is the luggage locker?', 'Could you let me know whether the shuttle is still running?', 'Can you explain why did my gate change?'], correctIndex: 2, explanation: 'Keep statement order ("the shuttle is") inside indirect questions.' },
          { id: 'd17_int_q2', question: 'Pick the sentence free of "travel/trip" noun errors:', options: ['Have a safe travel back to Dublin!', 'Our business travel lasted three days.', 'Our train trip up the coast was relaxing.', 'Thank you for a wonderful travel!'], correctIndex: 2, explanation: 'Countable singular event takes "trip", while "travel" stays uncountable ("Safe travels!" plural idiom aside).' },
          { id: 'd17_int_q3', question: 'Complete: "Road repairs forced buses to take a long ___ around Maple Bridge."', options: ['itinerary', 'detour', 'voucher', 'commute'], correctIndex: 1, explanation: 'A "detour" bypasses closed roads.' },
          { id: 'd17_int_q4', question: 'Which phrasing keeps pronoun placement right?', options: ['Can you pick up us from Terminal B?', 'Can you pick us up from Terminal B?', 'I’ll see off them at the gate.', 'Traffic held up her for forty minutes.'], correctIndex: 1, explanation: 'Put pronouns between verb and particle ("pick us up").' },
          { id: 'd17_int_q5', question: 'If your airline cancels your first flight and gives you a $15 paper credit for lunch, what is it called?', options: ['a detour', 'a commute', 'a meal voucher', 'a transfer'], correctIndex: 2, explanation: '"Meal voucher" covers food costs during carrier delays.' },
        ],
        commonMistakes: [
          { incorrect: 'Could you tell me where does the airport bus stop?', correct: 'Could you tell me where the airport bus stops?', why: 'Drop "does" inside indirect questions and put "-s" directly on "stops".' },
          { incorrect: 'We wish you a nice travel home!', correct: 'We wish you a safe trip home! (or: Safe travels!)', why: 'Never put "a" before uncountable "travel".' },
        ],
        revisionSummary: 'Day 17 B1–B2 mastered indirect gate/desk questions, "trip vs. travel vs. commute", separable travel phrasals ("drop me off"), and calm rebooking under delays.',
        dailyChallenge: {
          title: 'Five-Second Embedded Check',
          task: 'Convert three abrupt travel questions ("When is check-out?", "Where does Tram 4 go?", "Why did Gate 9 move?") aloud into warm indirect checks.',
          successTip: 'Watch the verb—move "is/does" smoothly into statement order!',
        },
        completionCriteria: ['Master embedded travel questions', 'Complete audio & reading quizzes', 'Pass 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 17 · Cross-Cultural Mobility, Logistics & Poised Escalation',
        subtitle: 'Narrating journeys vividly, navigating complex transit policy, and escalating prolonged delays tactfully yet firmly',
        introduction:
          'At C1 level, travel English covers vivid descriptive storytelling ("meandering cobblestone lanes", "seamless connections"), deciphering fine-print transit rules ("standby eligibility", "rerouting", "compensation"), and advocating for fair accommodations when major delays threaten commitments—staying composed, concise, and persuasive.',
        learningObjectives: [
          'Distinguish subtle travel verbs and idioms ("embark on", "stranded", "expedite", "reroute", "unforeseen disruption", "smooth over").',
          'Advocate firmly yet courteously when rebooking failed itineraries ("Given the missed connection under one ticket, I’d appreciate being rerouted on the next partner carrier").',
          'Use participle clauses and vivid spatial imagery to narrate journeys without choppy "and then..." chains.',
          'Avoid dramatic hyperbole in escalation emails in favor of concrete timestamps and fair remedies.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Advanced travel communication handles two registers effortlessly: evocative narrative craft when sharing adventures, and crisp policy-literate advocacy when itineraries collapse.',
          whenUsed:
            'Airline/rail compensation requests, logistics coordination for groups, hotel relocation negotiations, and engaging travel stories.',
          howItWorks:
            '1) Escalation structure: State booking reference + timeline fact -> cite carrier responsibility -> propose specific fair fix ("reroute on an alternate carrier" or "overnight accommodation voucher"). 2) Vivid travel compression: participle openers trim "and then" clutter ("Having cleared customs ahead of schedule, we hopped straight onto the harbor ferry").',
          correctVsIncorrect: [
            { incorrect: 'Having arrive late, I demand you fix me onto another flight because this airline is awful.', correct: 'Having missed our connection due to the inbound delay, might I ask to be rerouted onto the 6:15 partner departure?', why: 'Participle takes V3 ("Having missed"), passive "to be rerouted" matches policy, and firm courtesy wins results.' },
          ],
          whyMistakesHappen:
            'Fatigue during real delays triggers emotional overstatement, while storytelling relies too heavily on repetitive "we went... then we saw...".',
          comparisons: [
            {
              relatedConcept: 'Firm Escalation vs. Emotional Blame',
              differenceSummary: 'Concrete facts + specific policy remedy moves agents fast; sweeping complaints stall.',
              contrastExampleA: 'Weak: Your whole schedule is ruined and I am stranded forever!',
              contrastExampleB: 'Strong: Because this cancellation leaves me stranded overnight in Zurich, could you confirm whether hotel accommodation and tomorrow’s earliest flight are covered?',
            },
          ],
          everydayUsageNotes: [
            'Useful packing/transit idiom: "travel light" (few bags) and "off the beaten track" (quiet spots away from heavy tourist crowds).',
          ],
        },
        grammarFocusSummary:
          'Synthesizes Participle Compression (M11), Passive Rebooking Frames, and Assertive Hedging (M14–M15).',
        grammarRules: [
          {
            ruleTitle: 'Participle Narrative Flow',
            pattern: 'Having + V3 [earlier action], [Subject] + main clause | Stepping off [train], [Subject] + V',
            explanation: 'Ensure the subject after the comma actually performed the opening participle action!',
            examples: ['Stepping off the night ferry, we caught the first scent of pine and sea salt.'],
          },
          {
            ruleTitle: 'Polite Assertive Escalation Pattern',
            pattern: 'Given [verified delay], might I request to be rerouted / accommodated / reimbursed...? ',
            explanation: 'Use passive "to be rerouted / reimbursed" to focus cleanly on the solution.',
            examples: ['Given the six-hour mechanical delay, I’d like to request reimbursement for our interim transit receipt.'],
          },
        ],
        vocabularyList: [
          { id: 'd17_a_v1', word: 'stranded', partOfSpeech: 'adjective', pronunciationGuide: '/ˈstrændɪd/', meaning: 'left stuck somewhere without transport or a way to continue', example: 'Heavy fog left dozens of ferry passengers stranded on the island overnight.', collocation: 'left stranded' },
          { id: 'd17_a_v2', word: 'reroute', partOfSpeech: 'verb', pronunciationGuide: '/ˌriːˈruːt/', meaning: 'to send passengers, vehicles, or bags along a different path or carrier', example: 'Agents offered to reroute us via Frankfurt so we still made dinner.', collocation: 'reroute a passenger' },
          { id: 'd17_a_v3', word: 'unforeseen', partOfSpeech: 'adjective', pronunciationGuide: '/ˌʌnfɔːrˈsiːn/', meaning: 'not expected or predicted ahead of time', example: 'Build a two-hour buffer before weddings for unforeseen transit snags.', collocation: 'unforeseen delay' },
          { id: 'd17_a_v4', word: 'expedite', partOfSpeech: 'verb', pronunciationGuide: '/ˈekspədaɪt/', meaning: 'to make an administrative or bag-claim process happen faster', example: 'Attaching the missing-bag tag expedited courier delivery.', collocation: 'expedite delivery' },
          { id: 'd17_a_v5', word: 'meander', partOfSpeech: 'verb', pronunciationGuide: '/miˈændər/', meaning: 'to wander or wind gently along an unhurried path', example: 'Stone alleys meander uphill toward the old watchtower.', collocation: 'meander through' },
          { id: 'd17_a_v6', word: 'interim', partOfSpeech: 'adjective / noun', pronunciationGuide: '/ˈɪntərɪm/', meaning: 'temporary, covering the gap before a permanent fix arrives', example: 'We booked an interim train pass while waiting for luggage.', collocation: 'in the interim' },
        ],
        usefulPhrases: [
          { id: 'd17_a_p1', phrase: 'Off the beaten track', meaning: 'Quiet, authentic places away from crowded tourist strips', whenToUse: 'Recommending trails, villages, or hidden cafés', example: 'Renting bikes led us to a coastal bakery completely off the beaten track.' },
          { id: 'd17_a_p2', phrase: 'Might I ask to be rerouted via...?', meaning: 'Polite, policy-savvy request during airline/rail disruptions', whenToUse: 'Asking desk agents about partner carriers or alternate hubs', example: 'Since the afternoon leg canceled, might I ask to be rerouted via Chicago?' },
          { id: 'd17_a_p3', phrase: 'Travel light', meaning: 'Pack minimally for effortless movement', whenToUse: 'Advising friends on rail or multi-stop journeys', example: 'With steep station stairs in town, it really pays to travel light.' },
        ],
        dialogue: {
          title: 'Advocating Calmly During an Overnight Flight Cancellation',
          setting: 'Julian speaks with a gate supervisor after weather cancels the final hop.',
          lines: [
            { speaker: 'Julian', text: 'Good evening—having missed my connecting hop due to earlier air-traffic ground holds, I’m currently stranded without onward seating tonight.' },
            { speaker: 'Supervisor', text: 'I see your booking here. Our next direct seat doesn’t depart until 11:40 tomorrow morning.' },
            { speaker: 'Julian', text: 'Understood. Given I have a morning briefing at nine, might I ask to be rerouted on your partner airline’s 6:30 a.m. departure—and if not, could you confirm an overnight hotel voucher in the interim?' },
            { speaker: 'Supervisor', text: 'Let me check partner inventory... actually, two economy seats just opened on that 6:30 flight! Let’s print your boarding pass and expedite your checked bag transfer.' },
            { speaker: 'Julian', text: 'Thank you so much for sorting that out so swiftly!' },
          ],
        },
        speakingActivity: {
          title: 'Two-Mode Travel Voice Task',
          instruction: 'Speak for 45 seconds switching tones cleanly: first, two vivid narrative sentences using a participle opener ("Having stepped off...") and "off the beaten track"; second, one poised rebooking escalation ("might I ask to be rerouted...").',
          targetPhrase: 'Having stepped off the coastal train, we meandered along cobblestone lanes completely off the beaten track—though on our return trip, unforeseen signal faults forced us to ask politely to be rerouted via the northern loop.',
          followUpPrompt: 'Advocate aloud for a missing suitcase to be expedited to your hotel while requesting an interim essentials allowance.',
          sampleResponse: 'Since my checked luggage missed the transfer in Lisbon, could you expedite courier delivery to my hotel tonight and clarify what interim essentials allowance covers toiletries?',
          pronunciationTip: 'Deliver numbers, flight times, and booking facts evenly—calm pace projects quiet credibility.',
        },
        listeningActivity: {
          title: 'Group Tour Leader Briefing',
          speakerContext: 'Listen to a tour coordinator smoothing over a rail strike.',
          scriptLines: [
            { speaker: 'Coordinator', text: 'Quick update, everyone: due to an unforeseen morning rail suspension between towns, we’ve arranged a private coach to reroute our group straight to the harbor.' },
            { speaker: 'Coordinator', text: 'Having packed light yesterday really pays off today—loading will stay breezy, and those wishing to explore cafes off the beaten track will actually gain forty extra minutes on the coast!' },
          ],
          questions: [
            { id: 'd17_a_l1', focus: 'main_idea', question: 'How did the coordinator solve the morning rail suspension?', options: ['Canceled the harbor visit', 'Arranged a private coach to reroute the group', 'Asked everyone to stay at the hotel', 'Booked flights'], correctIndex: 1, explanation: 'They arranged a private coach to reroute everyone straight to the harbor.' },
            { id: 'd17_a_l2', focus: 'detail', question: 'What unexpected silver lining did traveling light create?', options: ['Half-price tickets', 'Smooth loading and forty extra minutes at the coast', 'Complimentary hotel nights', 'Shorter ferry crossings'], correctIndex: 1, explanation: 'Quick coach loading saved time, adding forty minutes at the coast.' },
            { id: 'd17_a_l3', focus: 'vocabulary', question: 'Which phrase describes quiet cafes away from crowded tourist strips?', options: ['in the interim', 'off the beaten track', 'unforeseen disruption', 'expedited'], correctIndex: 1, explanation: '"Off the beaten track" describes quieter, less-touristed places.' },
          ],
        },
        readingPassage: {
          title: 'Why Prepared Language Beats Frustration at Disruption Desks',
          textType: 'Travel Strategy Essay',
          paragraphs: [
            'During widespread weather cancellations, customer-service desks process hundreds of exhausted passengers per hour. Travelers who open with sweeping complaints rarely jump the queue; by contrast, those who summarize their timeline in fifteen crisp seconds—"Having arrived late from Madrid, I missed the final hop; might we check partner rerouting or an overnight voucher?"—give agents clear parameters to act on immediately.',
            'Outside logistics, the same concise control transforms travel storytelling. Replacing monotonous "then we saw" lists with participle compression ("Winding uphill past terraced gardens, the footpath opened onto...") invites listeners directly into the scene.',
          ],
        },
        readingQuestions: [
          { id: 'd17_a_r1', focus: 'main_idea', question: 'Why do crisp 15-second summaries help disruption agents act faster?', options: ['They skip showing passports', 'They hand agents clear facts and concrete options immediately', 'They force airlines to buy new planes', 'They eliminate weather delays'], correctIndex: 1, explanation: 'Clear parameters let agents check partner routing or vouchers right away.' },
          { id: 'd17_a_r2', focus: 'detail', question: 'What stylistic problem does Paragraph 2 warn against in travel writing?', options: ['Using too few nouns', 'Monotonous "then we saw" chains instead of participle flow', 'Packing light', 'Naming gardens'], correctIndex: 1, explanation: 'Paragraph 2 suggests participle clauses to replace flat sequential lists.' },
          { id: 'd17_a_r3', focus: 'vocabulary_in_context', question: 'What does "parameters" refer to in Paragraph 1?', options: ['Luggage weights', 'Clear facts and boundaries an agent needs to make a decision', 'Airport parking meters', 'Seat belts'], correctIndex: 1, explanation: 'Specific constraints and goals let agents execute solutions smoothly.' },
        ],
        writingActivity: {
          title: 'Poised Travel Claim OR Vivid Mini-Chronicle',
          activityType: 'email',
          instruction: 'Write a 6-sentence formal claim email following an overnight transit delay (OR a vivid travel vignette). Include: (1) one accurate participle opener ("Having missed..."), (2) "stranded" or "unforeseen", (3) "reroute" or "expedite", and (4) "interim" reimbursement request.',
          starterTemplate: 'Dear Passenger Relations,\nHaving missed our evening connection on May 14 due to an unforeseen mechanical hold, we were left stranded ...\nBecause no same-evening rerouting was available, we incurred modest interim costs for ...\nI have attached receipts below and kindly ask you to expedite reimbursement.',
          targetWordCount: '95–135 words',
          checklist: [
            'Does the subject after the opening participle phrase actually match the doer (zero dangling participles)?',
            'Are "unforeseen", "stranded", "reroute", and "interim" deployed naturally?',
            'Is tone firm, factual, and courteous?',
          ],
          sampleResponse: 'Dear Passenger Relations, Having missed our 8:20 p.m. connection in Zurich on May 14 due to an unforeseen outbound mechanical hold (Booking #KT492), my colleague and I were left stranded overnight. Because agents confirmed no partner carrier could reroute us until 7:15 the next morning, we booked a modest airport room and simple meals in the interim. Both itemized receipts and our delayed boarding stubs are attached clearly below. Given the six-hour arrival disruption under a single through-ticket, I would greatly appreciate your help to expedite reimbursement within your standard policy window.',
        },
        guidedPractice: [
          { id: 'd17_a_gp1', instruction: 'Fix the dangling participle & angry escalation', prompt: 'Standing at the empty gate, the agent told me nobody can help; give me a hotel now!', modelAnswer: 'Standing at the empty gate without onward flights, I calmly asked the agent whether we could be rerouted or issued an interim hotel voucher.' },
          { id: 'd17_a_gp2', instruction: 'Compress choppy narration using a participle opener', prompt: 'We left our heavy bags at the locker and then we wandered slowly through quiet hillside streets.', modelAnswer: 'Having stored our heavy bags in a station locker, we meandered through quiet hillside streets.' },
        ],
        interactiveExercises: [
          { id: 'd17_a_ex1', type: 'sentence_correction', prompt: 'Fix the dangling participle: "Stepping off the ferry, the misty lighthouse greeted us immediately."', correctAnswer: 'Stepping off the ferry, we spotted the misty lighthouse immediately.', acceptableAnswers: ['Stepping off the ferry, we immediately saw the misty lighthouse.'], hint: 'Make the subject right after the comma the human who stepped off the ferry (not the lighthouse!).', explanation: 'Avoids comic dangling modifiers ("the lighthouse stepping off the ferry").' },
          { id: 'd17_a_ex2', type: 'multiple_choice', prompt: 'Pick the word meaning "temporary, covering the gap before normal travel resumes":', options: ['unforeseen', 'interim', 'stranded', 'meandering'], correctAnswer: 'interim', acceptableAnswers: ['interim'], hint: 'Temporary meal/hotel expenses in the meantime.', explanation: '"Interim" captures short-term bridge solutions.' },
          { id: 'd17_a_ex3', type: 'fill_in_blank', prompt: 'Complete the policy-savvy passive request: "Given the canceled leg, might I ask to be ___ via Munich?" (one past participle)', correctAnswer: 'rerouted', acceptableAnswers: ['rerouted', 'rebooked', 'transferred'], hint: 'Sent along an alternate travel path (re- + route).', explanation: '"To be rerouted via [hub]" is crisp and idiomatic.' },
          { id: 'd17_a_ex4', type: 'reorder_words', prompt: 'Assemble the concise travel tip cleanly:', correctAnswer: 'Hidden hillside villages sit well off the beaten track.', acceptableAnswers: ['Hidden hillside villages sit well off the beaten track'], hint: 'End with the idiom "off the beaten track".', explanation: 'Celebrates authentic places away from tourist crowds.' },
          {
            id: 'd17_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 travel term to its real context:',
            matchingPairs: [
              { left: 'expedite', right: 'Speed up delayed bag delivery' },
              { left: 'stranded', right: 'Stuck overnight without transit' },
              { left: 'meander', right: 'Wander slowly down winding lanes' },
              { left: 'unforeseen', right: 'Sudden storm nobody predicted' },
            ],
            hint: 'Notice speed, stuck, stroll, and surprise.',
            explanation: 'Nuanced travel verbs span both adventure and disruption.',
          },
        ],
        dailyQuiz: [
          { id: 'd17_adv_q1', question: 'Which sentence avoids a dangling participle?', options: ['Waiting on Platform 4, the announcement startled commuters.', 'Having checked our bags early, we enjoyed a relaxed espresso before boarding.', 'Running toward Gate 9, my heavy suitcase broke a wheel.', 'Arriving in Lisbon at dawn, the warm sun welcomed us.'], correctIndex: 1, explanation: '"We" performed "having checked", matching the subject after the comma cleanly.' },
          { id: 'd17_adv_q2', question: 'Which phrase politely asks an airline to put you onto another carrier’s flight?', options: ['Reroute my plane right now!', 'Might I ask to be rerouted onto the next partner carrier departure?', 'You left me unforeseen!', 'Expedite my commute immediately!'], correctIndex: 1, explanation: 'Hedged modal + passive "to be rerouted" is diplomatic and exact.' },
          { id: 'd17_adv_q3', question: 'What does "meander through old alleys" evoke?', options: ['Sprinting frantically for a bus', 'Winding unhurriedly along curving paths', 'Arguing about luggage', 'Canceling an itinerary'], correctIndex: 1, explanation: '"Meander" captures relaxed wandering.' },
          { id: 'd17_adv_q4', question: 'Complete: "Because baggage took two days to arrive, the airline reimbursed ___ clothing purchases."', options: ['stranded', 'interim', 'meandered', 'off-track'], correctIndex: 1, explanation: '"Interim" purchases cover the temporary gap until luggage arrives.' },
          { id: 'd17_adv_q5', question: 'Which escalation note is most likely to resolve a refund quickly?', options: ['Your service is horrible and ruined my whole life!', 'Attached are booking #92B, delay timestamps, and two hotel receipts; could you expedite reimbursement?', 'Why do airlines always stay unforeseen?', 'Never mind, keep my money.'], correctIndex: 1, explanation: 'Facts, booking ID, receipts, and specific calm action drive swift claims.' },
        ],
        commonMistakes: [
          { incorrect: 'Walking through the station, a helpful sign appeared.', correct: 'Walking through the station, we spotted a helpful sign.', why: 'Keep the human walker right after the comma so the sign isn’t "walking".' },
          { incorrect: 'Storms left us stranding at the harbor.', correct: 'Storms left us stranded at the harbor.', why: 'Passengers feel passive "stranded" (past participle adjective), never "stranding".' },
        ],
        revisionSummary: 'Day 17 C1 unified participle storytelling without dangling modifiers, "off the beaten track", policy-savvy rebooking ("reroute / interim / expedite"), and composed claim writing.',
        dailyChallenge: {
          title: 'Two-Part Travel Compression',
          task: 'Speak aloud one 2-sentence travel memory starting with "Having + past participle..." and zero dangling modifiers.',
          successTip: 'Check your subject immediately after the comma!',
        },
        completionCriteria: ['Eliminate dangling travel participles', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },

  // =========================================================================
  // DAY 18 — Health, Feelings & Everyday Problems
  // =========================================================================
  {
    dayNumber: 18,
    dayId: 'day_18',
    weekLabel: 'Week 3 · Practical English in Real Life',
    weekTheme: 'Health, Feelings & Everyday Problems',
    levels: {
      Beginner: {
        level: 'Beginner',
        cefrReference: 'A1-A2',
        title: 'Day 18 · Symptoms, Feelings & Simple Everyday Fixes',
        subtitle: 'Explaining headaches, colds, and moods clearly with "have a...", "feel...", and "-ed / -ing" adjectives',
        introduction:
          'Whether you need cough drops at a pharmacy, want to explain why you missed class, or want to cheer up a tired friend, clear health and feelings vocabulary helps immediately. Today covers common symptoms ("have a sore throat"), -ed vs. -ing mood words ("tired vs. tiring"), and warm, supportive replies.',
        learningObjectives: [
          'Describe common symptoms accurately using "have a headache / a fever / a cold / a sore throat" (never *"I have headache"*).',
          'Distinguish personal feelings ("I feel tired / bored / worried") from causes ("a tiring walk / a boring movie").',
          'Ask for simple advice or medicine at a pharmacy and respond kindly when friends feel unwell.',
          'Use Present Perfect simply for recent experiences or broken objects ("I’ve lost my keys", "Have you seen a doctor?").',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Health & feelings phrases tell listeners what hurts ("My back hurts / I have a stomachache"), how you feel emotionally ("stressed, relieved, exhausted"), and what small fix helps.',
          whenUsed:
            'Pharmacies, clinics, calling in sick politely, and checking on friends or family.',
          howItWorks:
            '1) Symptom count rule: Always put "a" before "-ache" problems and colds: "a headache", "a fever", "a cough", "a sore throat". (Plural toothache/earache/backache often take "a" too: "a backache", or "My back hurts"). 2) Feelings: People feel "-ed" ("I feel exhausted"); situations/things are "-ing" ("Work was exhausting").',
          correctVsIncorrect: [
            { incorrect: 'I am having very headache, and yesterday was so tired!', correct: 'I have a bad headache, and yesterday was so tiring!', why: 'Use simple "have a + headache" (with "a"), and "-ing" ("tiring") for the tiring day!' },
            { incorrect: 'My friend is boring because the movie is bored.', correct: 'My friend is bored because the movie is boring.', why: 'Person’s feeling = "-ed" ("bored"); boring cause = "-ing" ("boring").' },
          ],
          whyMistakesHappen:
            'Dropping "a" in "have a cold / a headache" and swapping "-ed" with "-ing" are two of the most common A1–A2 habits—both are easy to fix once pictured clearly.',
          comparisons: [
            {
              relatedConcept: '-ED (Inside Feeling) vs. -ING (Outside Cause)',
              differenceSummary: 'Think: -ED = what I feel inside; -ING = what makes me feel that way.',
              contrastExampleA: 'I feel relieved because the clinic test was encouraging.',
              contrastExampleB: 'Long waiting rooms make patients feel bored and restless.',
            },
          ],
          everydayUsageNotes: [
            'Warm English reply when someone says "I have a terrible cold": "I’m sorry to hear that! Get plenty of rest and drink warm fluids."',
          ],
        },
        grammarFocusSummary:
          'Connects -ed/-ing Feeling Adjectives (M06 T11), Health Advice Modals (M14 T04), and Recent-Problem Present Perfect (M12 T03).',
        grammarRules: [
          {
            ruleTitle: 'Describing Symptoms Three Simple Ways',
            pattern: 'I have a [headache / cold / fever] | My [back / throat / knee] hurts | I feel [dizzy / tired / sick]',
            explanation: 'Remember "a" before "headache, cold, fever, cough, stomachache".',
            examples: ['She has a sore throat.', 'My shoulder hurts today.', 'I feel dizzy when standing fast.'],
          },
          {
            ruleTitle: 'Recent Everyday Problems + Present Perfect',
            pattern: 'I’ve lost [key/wallet] | Have you taken [medicine]? | You should rest.',
            explanation: 'Use "have/has + V3" for fresh problems affecting right now.',
            examples: ['Oh no, I’ve lost my umbrella!', 'Have you drunk enough water today?'],
          },
        ],
        vocabularyList: [
          { id: 'd18_b_v1', word: 'symptom', partOfSpeech: 'noun', pronunciationGuide: '/ˈsɪmptəm/', meaning: 'a physical sign showing illness, such as a cough or fever', example: 'A runny nose and sore throat are common cold symptoms.', collocation: 'mild symptoms' },
          { id: 'd18_b_v2', word: 'pharmacy', partOfSpeech: 'noun', pronunciationGuide: '/ˈfɑːrməsi/', meaning: 'a store where medicine and health items are sold', example: 'Let’s stop by the pharmacy for cough drops.', collocation: 'corner pharmacy' },
          { id: 'd18_b_v3', word: 'allergy', partOfSpeech: 'noun', pronunciationGuide: '/ˈælərdʒi/', meaning: 'a body reaction to food, pollen, dust, or medicine', example: 'I have a mild allergy to spring tree pollen.', collocation: 'seasonal allergy' },
          { id: 'd18_b_v4', word: 'exhausted', partOfSpeech: 'adjective', pronunciationGuide: '/ɪɡˈzɔːstɪd/', meaning: 'completely tired with almost zero energy left', example: 'After walking ten miles, both hikers felt exhausted.', collocation: 'feel exhausted' },
          { id: 'd18_b_v5', word: 'relieved', partOfSpeech: 'adjective', pronunciationGuide: '/rɪˈliːvd/', meaning: 'happy and relaxed after worrying about something', example: 'I’m so relieved you found your lost passport!', collocation: 'feel relieved' },
          { id: 'd18_b_v6', word: 'prescription', partOfSpeech: 'noun', pronunciationGuide: '/prɪˈskrɪpʃən/', meaning: 'a doctor’s signed note allowing a pharmacy to give specific medicine', example: 'Pick up your prescription at the back counter.', collocation: 'fill a prescription' },
        ],
        usefulPhrases: [
          { id: 'd18_b_p1', phrase: 'I’m coming down with a cold.', meaning: 'Natural idiom meaning you are just starting to get sick', whenToUse: 'Explaining early sniffles or tiredness', example: 'Sorry I can’t come tonight—I think I’m coming down with a cold.' },
          { id: 'd18_b_p2', phrase: 'Take it easy today.', meaning: 'Warm advice telling someone to rest and avoid hard work', whenToUse: 'Supporting a sick or tired friend', example: 'Drink some herbal tea and take it easy today!' },
          { id: 'd18_b_p3', phrase: 'What seems to be the trouble?', meaning: 'Friendly question asked by a pharmacist, doctor, or helper', whenToUse: 'Starting a pharmacy or clinic conversation', example: 'Hello there—what seems to be the trouble today?' },
        ],
        dialogue: {
          title: 'At the Neighborhood Pharmacy',
          setting: 'Leo asks a pharmacist for simple cold relief before a weekend.',
          lines: [
            { speaker: 'Pharmacist', text: 'Good afternoon! What seems to be the trouble today?' },
            { speaker: 'Leo', text: 'Hi! I’ve felt exhausted since yesterday, and now I have a sore throat and a mild headache.' },
            { speaker: 'Pharmacist', text: 'Do you have a fever or any allergies to medicine?' },
            { speaker: 'Leo', text: 'No allergies, and no fever—just a stuffy nose and a cough.' },
            { speaker: 'Pharmacist', text: 'Okay, these honey throat lozenges and saline spray should help without making you sleepy. You should also drink warm water and get plenty of rest!' },
            { speaker: 'Leo', text: 'That’s a relief—thank you so much for your advice!' },
          ],
        },
        speakingActivity: {
          title: 'Symptom Check & Kind Advice',
          instruction: 'Speak two short turns aloud: (1) describe two mild symptoms ("I have a...") plus how you feel ("-ed"), and (2) give warm friendly advice to a sick friend ("You should... / Take it easy").',
          targetPhrase: 'Hi, I think I’m coming down with a cold—I have a sore throat and I feel quite tired after a long, tiring week. Could you recommend any tea or lozenges?',
          followUpPrompt: 'Record a kind voice message responding to a friend who lost their house key ("Oh no! Have you checked...?").',
          sampleResponse: 'Oh no, losing your keys is so stressful! Have you checked your coat pocket or asked the café across the street? Stay calm—I’m sure they’ll turn up soon!',
          pronunciationTip: 'Stress "-ED" feelings cleanly ("ex-HAUS-ted", "re-LIEVED") and link "have a" softly ("have-uh cold").',
        },
        listeningActivity: {
          title: 'Calling in Sick Politely',
          speakerContext: 'Listen to Maya leaving a short morning message for her team lead.',
          scriptLines: [
            { speaker: 'Maya', text: 'Morning, Sam! Sorry for the short notice—I woke up with a sore throat and a bad headache, and I think I’m coming down with a fever.' },
            { speaker: 'Maya', text: 'I’m taking the day off to rest and see a nurse if symptoms don’t improve. I’ve already sent today’s notes to Priya so nothing gets delayed. Thanks for understanding!' },
          ],
          questions: [
            { id: 'd18_b_l1', focus: 'main_idea', question: 'Why is Maya taking the day off?', options: ['She missed her bus', 'She woke up with a sore throat, headache, and possible fever', 'She is traveling abroad', 'Her laptop broke'], correctIndex: 1, explanation: 'Maya reports a sore throat, headache, and possible fever.' },
            { id: 'd18_b_l2', focus: 'detail', question: 'How did Maya make sure work stays on track?', options: ['She ignored emails', 'She already sent today’s notes to Priya', 'She scheduled an evening meeting', 'She came into the office anyway'], correctIndex: 1, explanation: '"I’ve already sent today’s notes to Priya so nothing gets delayed."' },
            { id: 'd18_b_l3', focus: 'vocabulary', question: 'What does "coming down with" mean?', options: ['Recovering completely from', 'Starting to catch an illness', 'Running downstairs', 'Feeling excited about'], correctIndex: 1, explanation: '"Coming down with" means beginning to show illness symptoms.' },
          ],
        },
        readingPassage: {
          title: 'Three Quick Habits for Cold Season',
          textType: 'Health & Wellness Note',
          paragraphs: [
            'When cold weather arrives, crowded trains and dry indoor air leave many people exhausted or sniffly. Simple daily habits lower stress on your body: wash your hands after riding public transit, keep a bottle of water on your desk, and aim for seven or eight hours of sleep.',
            'If you already have a sore throat or mild cough, staying home for one quiet day helps you recover faster and protects coworkers too. Most pharmacists gladly suggest over-the-counter remedies—just mention any food or medicine allergies first.',
          ],
        },
        readingQuestions: [
          { id: 'd18_b_r1', focus: 'main_idea', question: 'What is this passage mainly sharing?', options: ['How to run a marathon', 'Simple habits for preventing and recovering from seasonal colds', 'Hospital surgery rules', 'How to become a pharmacist'], correctIndex: 1, explanation: 'Both paragraphs list practical daily cold prevention and recovery advice.' },
          { id: 'd18_b_r2', focus: 'detail', question: 'What should you tell a pharmacist before buying cold remedies?', options: ['Your favorite hobby', 'Any food or medicine allergies you have', 'How fast you walk', 'Your bus number'], correctIndex: 1, explanation: 'Paragraph 2 advises "just mention any food or medicine allergies first."' },
          { id: 'd18_b_r3', focus: 'vocabulary_in_context', question: 'What are "over-the-counter remedies"?', options: ['Medicines you can buy directly at a pharmacy without a doctor’s prescription', 'Expensive hospital stays', 'Kitchen spices', 'Gym memberships'], correctIndex: 0, explanation: 'Over-the-counter medicines require no prescription.' },
        ],
        writingActivity: {
          title: 'Friendly Check-In or Sick-Day Note',
          activityType: 'email',
          instruction: 'Write a 5-sentence message (either calling in sick politely OR cheering up a stressed/unwell friend). Include: one symptom ("have a..."), one "-ed" feeling vs. "-ing" cause, one Present Perfect recent update ("I’ve taken / checked"), and one piece of kind advice ("should / Take it easy").',
          starterTemplate: 'Hi ...\nI’m writing because ...\nRight now I feel ... after such a ... week.\nI’ve already ...\nHopefully after resting today, tomorrow will feel much better!',
          targetWordCount: '50–80 words',
          checklist: [
            'Did symptom nouns include "a" ("a headache", "a fever", "a sore throat")?',
            'Did "-ed" match feelings and "-ing" match causes?',
            'Is tone warm and considerate?',
          ],
          sampleResponse: 'Hi Sam, I’m writing early because I woke up with a sore throat and a mild fever. After such a tiring week of rainy commutes, I feel completely exhausted today! I’ve already taken some vitamin tea and sent my client files to Ben so nothing falls behind. My pharmacist suggested resting all afternoon—take care, and I’ll check back in tomorrow morning!',
        },
        guidedPractice: [
          { id: 'd18_b_gp1', instruction: 'Fix symptom articles & -ed/-ing error', prompt: 'I have headache and fever, and my job was very exhausted.', modelAnswer: 'I have a headache and a fever, and my job was very exhausting.' },
          { id: 'd18_b_gp2', instruction: 'Respond warmly to a friend’s everyday problem', prompt: 'Friend: "I feel so stressed—I’ve lost my apartment key!"', modelAnswer: 'Oh no, that sounds really stressful! Have you checked your backpack pockets yet?' },
        ],
        interactiveExercises: [
          { id: 'd18_b_ex1', type: 'sentence_correction', prompt: 'Fix the symptoms & feeling adjectives: "My sister has cold, and she feels very tiring."', correctAnswer: 'My sister has a cold, and she feels very tired.', acceptableAnswers: ['My sister has a cold, and she feels very tired'], hint: 'Add "a" before "cold" and change cause "-ing" to feeling "-ed".', explanation: '"Has a cold" + person feels "tired".' },
          { id: 'd18_b_ex2', type: 'multiple_choice', prompt: 'Choose the right pair: "Everyone felt ___ after the ___ hike."', options: ['exhausting / exhausted', 'exhausted / exhausting', 'exhaust / exhausting', 'relieving / relieved'], correctAnswer: 'exhausted / exhausting', acceptableAnswers: ['exhausted / exhausting'], hint: 'People = -ed; hike = -ing.', explanation: 'People feel exhausted; the hike is exhausting.' },
          { id: 'd18_b_ex3', type: 'fill_in_blank', prompt: 'Complete the idiomatic sickness starter: "I think I’m coming ___ with a cold." (one preposition/particle)', correctAnswer: 'down', acceptableAnswers: ['down'], hint: 'Come ___ with a cold/flu.', explanation: '"Come down with" = start getting ill.' },
          { id: 'd18_b_ex4', type: 'reorder_words', prompt: 'Put the comforting response in order:', correctAnswer: 'Take it easy and get plenty of rest.', acceptableAnswers: ['Take it easy and get plenty of rest'], hint: 'Start with "Take it easy..."', explanation: 'Warm, natural encouragement for someone unwell.' },
          {
            id: 'd18_b_ex5',
            type: 'matching',
            prompt: 'Match each problem or feeling to its clearest phrase:',
            matchingPairs: [
              { left: 'Throat pain', right: 'I have a sore throat.' },
              { left: 'Positive emotion after worry', right: 'I feel so relieved!' },
              { left: 'Fresh missing item', right: "I've lost my house keys." },
              { left: 'Warm rest advice', right: 'Drink warm fluids and take it easy.' },
            ],
            hint: 'Notice physical symptom, emotion, recent loss, and advice.',
            explanation: 'Simple phrases cover daily health and setbacks calmly.',
          },
        ],
        dailyQuiz: [
          { id: 'd18_beg_q1', question: 'Which sentence describes symptoms accurately?', options: ['I have strong headache since morning.', 'I have a bad headache and a sore throat.', 'My throat has hurt a cold.', 'I am having fever right now.'], correctIndex: 1, explanation: 'Use simple "have a bad headache / a sore throat".' },
          { id: 'd18_beg_q2', question: 'Complete: "Walking up six flights of stairs was ___, so now I feel ___."', options: ['tired / tiring', 'tiring / tired', 'tired / tired', 'tiring / tiring'], correctIndex: 1, explanation: 'Cause = "tiring"; personal feeling = "tired".' },
          { id: 'd18_beg_q3', question: 'Pick the sentence using Present Perfect cleanly for an everyday problem:', options: ['Oh no, I’ve lose my wallet!', 'Oh no, I’ve lost my wallet!', 'I did lost my wallet just now.', 'I am losing my wallet yesterday.'], correctIndex: 1, explanation: '"Have + lost" (V3) expresses a fresh loss affecting now.' },
          { id: 'd18_beg_q4', question: 'What is the friendly idiom meaning "start getting sick"?', options: ['coming down with', 'getting off', 'taking out', 'passing over'], correctIndex: 0, explanation: '"Coming down with a cold/flu."' },
          { id: 'd18_beg_q5', question: 'Which reply sounds kindest when a classmate says "I feel stressed about tomorrow’s check-up"?', options: ['Don’t be boring!', 'I understand—take it easy tonight and get some good sleep.', 'You mustn’t go.', 'Where is your prescription?'], correctIndex: 1, explanation: 'Warm empathy + "take it easy" encourages calmly.' },
        ],
        commonMistakes: [
          { incorrect: 'I felt so boring during the two-hour delay.', correct: 'I felt so bored during the two-hour delay.', why: 'Calling yourself "boring" means you put other people to sleep; say "I felt bored"!' },
          { incorrect: 'She has fever and cough since Tuesday.', correct: 'She has had a fever and a cough since Tuesday.', why: 'Keep "a" before fever/cough and use "has had" for something continuing from Tuesday up to now.' },
        ],
        revisionSummary: 'Day 18 built practical health and problem fluency: symptoms with "have a...", "-ed vs. -ing" feelings, "coming down with", warm support, and Present Perfect for fresh problems.',
        dailyChallenge: {
          title: 'Two-Side Pharmacy Check',
          task: 'Speak aloud a quick 4-line pharmacy interaction naming 2 symptoms, stating zero allergies, and thanking the pharmacist for clear advice.',
          successTip: 'Keep "a" before headache/cold/fever—never say *"I have fever"*.',
        },
        completionCriteria: ['Contrast -ed vs. -ing feelings', 'Finish audio & reading quizzes', 'Pass 5 exercises', 'Score 70%+ on Quiz'],
      },
      Intermediate: {
        level: 'Intermediate',
        cefrReference: 'B1-B2',
        title: 'Day 18 · Nuanced Emotions, Ongoing Health & Everyday Problem-Solving',
        subtitle: 'Describing stress, burnout, and recovery precisely ("burned out", "on the mend", "cope with"), plus Present Perfect Continuous for lasting issues',
        introduction:
          'Saying simply "I’m tired" or "I’m stressed" barely scratches the surface of real life. Intermediate fluency lets you pinpoint whether you feel "overwhelmed", "frustrated", "under the weather", or "relieved", report how long a headache or problem has lasted ("I’ve been feeling dizzy since noon"), and brainstorm practical solutions together.',
        learningObjectives: [
          'Use Present Perfect Continuous ("I’ve been coughing all morning", "My laptop has been freezing") for ongoing unresolved problems.',
          'Upgrade plain "sad/tired/worried" with exact emotional adjectives ("overwhelmed", "anxious", "frustrated", "grateful", "burned out").',
          'Apply everyday health & coping idioms naturally ("under the weather", "on the mend", "cope with", "work out a fix").',
          'Distinguish sympathetic listening replies ("That sounds exhausting") from dismissive "Don’t worry about it".',
        ],
        estimatedMinutes: 25,
        mainExplanation: {
          whatItMeans:
            'Present Perfect Continuous ("have/has been + -ing") connects an ongoing problem that started earlier directly to the present moment—telling a doctor, mechanic, or friend HOW LONG it has continued.',
          whenUsed:
            'Clinic visits ("I’ve been sneezing since Monday"), tech glitches ("The Wi-Fi has been dropping all week"), and supportive talks about stress or work-life balance.',
          howItWorks:
            '1) Ongoing duration = "have/has been + V-ing + for/since": "My lower back has been aching since Friday." Note: stative verbs like "have/know" keep Present Perfect Simple ("I’ve had this cold for three days", NOT *"have been having"*). 2) Active listening validates before advising: "That sounds genuinely overwhelming—what’s weighing on you most?"',
          correctVsIncorrect: [
            { incorrect: 'I am having this migraine since yesterday morning, and I am frustrating.', correct: 'I’ve had this migraine since yesterday morning, and I feel frustrated.', why: 'Duration continuing to now uses "I’ve had" (stative), not "am having"; personal feelings use "-ed" ("frustrated").' },
            { incorrect: 'The printer breaks down all week.', correct: 'The printer has been breaking down all week.', why: 'Repeated glitches continuing up to right now take Present Perfect Continuous.' },
          ],
          whyMistakesHappen:
            'Learners often use Present Continuous ("I’m coughing since noon") instead of shifting back to "I’ve been coughing since noon", or try "-ing" on stative "have".',
          comparisons: [
            {
              relatedConcept: 'Present Perfect Simple (State) vs. Continuous (Ongoing Symptom/Action)',
              differenceSummary: 'Stative verbs ("have a cold", "be dizzy") stay simple; active symptoms/glitches ("cough", "ache", "freeze") take "-ing".',
              contrastExampleA: 'Stative: I’ve had a low fever for two days.',
              contrastExampleB: 'Active: I’ve been coughing heavily since Wednesday night.',
            },
          ],
          everydayUsageNotes: [
            'Friendly recovery phrases: "under the weather" = slightly unwell; "on the mend" = starting to feel noticeably better!',
          ],
        },
        grammarFocusSummary:
          'Deepens Emotion/Participle Adjectives (M06), Duration Present Perfect (M12 T03), and Empathy/Advice Modals (M14 T04).',
        grammarRules: [
          {
            ruleTitle: 'Medical & Tech Duration Pattern',
            pattern: 'Active: have/has been V-ing + for/since | Stative: have/has had / been + for/since',
            explanation: 'Use "since" before a starting point ("since 8:00 a.m.") and "for" before a length ("for four days").',
            examples: ['My knee has been aching for three days.', 'I’ve been dizzy since breakfast.'],
          },
          {
            ruleTitle: 'Validating Feelings Before Problem-Solving',
            pattern: 'That sounds [overwhelming / frustrating]. | Have you tried + -ing? | Why don’t we + base verb?',
            explanation: 'Acknowledge emotion first ("That sounds tough"), then suggest gentle fixes with "Have you tried + -ing?".',
            examples: ['That sounds really stressful! Have you tried turning off notifications after eight?'],
          },
        ],
        vocabularyList: [
          { id: 'd18_i_v1', word: 'overwhelmed', partOfSpeech: 'adjective', pronunciationGuide: '/ˌəʊvərˈwelmd/', meaning: 'feeling buried under too many tasks, worries, or emotions at once', example: 'With three deadlines colliding, Nina felt completely overwhelmed.', collocation: 'feel overwhelmed' },
          { id: 'd18_i_v2', word: 'frustrated', partOfSpeech: 'adjective', pronunciationGuide: '/frʌˈstreɪtɪd/', meaning: 'annoyed and impatient because something blocks progress', example: 'He felt frustrated after the app kept crashing mid-upload.', collocation: 'deeply frustrated' },
          { id: 'd18_i_v3', word: 'cope', partOfSpeech: 'verb', pronunciationGuide: '/kəʊp/', meaning: 'to manage and deal calmly with a difficult situation', example: 'Short afternoon walks help me cope with heavy workweeks.', collocation: 'cope with stress' },
          { id: 'd18_i_v4', word: 'recovery', partOfSpeech: 'noun', pronunciationGuide: '/rɪˈkʌvəri/', meaning: 'the process of returning to normal health or strength', example: 'Steady hydration speeds up cold recovery.', collocation: 'speedy recovery' },
          { id: 'd18_i_v5', word: 'glitch', partOfSpeech: 'noun / verb', pronunciationGuide: '/ɡlɪtʃ/', meaning: 'a sudden small error in software, equipment, or plans', example: 'A tiny audio glitch cut off the first ten seconds.', collocation: 'technical glitch' },
          { id: 'd18_i_v6', word: 'burnout', partOfSpeech: 'noun', pronunciationGuide: '/ˈbɜːrnaʊt/', meaning: 'extreme physical and mental exhaustion caused by prolonged stress', example: 'Taking real lunch breaks protects teams from burnout.', collocation: 'prevent burnout' },
        ],
        usefulPhrases: [
          { id: 'd18_i_p1', phrase: 'Feeling a bit under the weather', meaning: 'Slightly sick, run-down, or not 100% yourself', whenToUse: 'Casual updates to friends or coworkers', example: 'I’m feeling a bit under the weather today, so I’ll join the call from home.' },
          { id: 'd18_i_p2', phrase: 'Finally on the mend!', meaning: 'Starting to recover noticeably from illness or injury', whenToUse: 'Sharing good health progress after a rough few days', example: 'Thanks for checking in—my fever broke yesterday, so I’m finally on the mend!' },
          { id: 'd18_i_p3', phrase: 'Have you tried + -ing...?', meaning: 'Gentle, non-bossy way to offer a helpful fix', whenToUse: 'Troubleshooting everyday problems or discomfort', example: 'That neck stiffness sounds rough—have you tried raising your laptop screen?' },
        ],
        dialogue: {
          title: 'Checking on a Stressed Teammate',
          setting: 'Tarek and Priya grab tea after noticing a long, glitchy week.',
          lines: [
            { speaker: 'Tarek', text: 'Hey Priya, how are you holding up? You mentioned feeling a bit under the weather earlier.' },
            { speaker: 'Priya', text: 'Better physically—I’m finally on the mend after that flu! Honestly, though, I’ve been feeling overwhelmed because our scheduling portal has been glitching all morning.' },
            { speaker: 'Tarek', text: 'Oh, that sounds deeply frustrating—especially right after being sick! Have you had a chance to eat lunch yet?' },
            { speaker: 'Priya', text: 'Not yet—I’ve been staring at error messages since ten.' },
            { speaker: 'Tarek', text: 'Step away for twenty minutes! Have you tried restarting the browser cache? Let’s grab soup first and troubleshoot together after.' },
          ],
        },
        speakingActivity: {
          title: 'Symptom Timeline & Empathetic Response',
          instruction: 'Speak two connected turns aloud: (1) report an ongoing health or tech problem using Present Perfect Continuous ("has/have been -ing since/for"), and (2) give an empathetic check-in using "That sounds..." + "Have you tried + -ing?".',
          targetPhrase: 'My eyes have been aching since Wednesday because the office glare feels overwhelming. Have you tried dimming the overhead lamp or taking ten-minute screen breaks?',
          followUpPrompt: 'Describe one practical habit that helps you cope with busy weeks without reaching burnout.',
          sampleResponse: 'Whenever my calendar starts feeling overwhelming, I block thirty screen-free minutes right after lunch to walk outside—that simple reset helps me cope far better than extra caffeine.',
          pronunciationTip: 'Contract "I’ve been" smoothly (/aɪv bɪn/) while stressing the main action ("COUGH-ing / ACH-ing").',
        },
        listeningActivity: {
          title: 'Clinic Nurse Triage Call',
          speakerContext: 'Listen to Sam describing an ongoing cold to a clinic nurse.',
          scriptLines: [
            { speaker: 'Nurse', text: 'Hi Sam, how long have you been experiencing these symptoms?' },
            { speaker: 'Sam', text: 'I’ve had a scratchy throat for four days, and I’ve been coughing heavily at night since Wednesday—it’s been pretty exhausting.' },
            { speaker: 'Nurse', text: 'I understand—waking up coughing is really draining. Have you tried propping an extra pillow up and running a cool humidifier before scheduling an in-person check?' },
          ],
          questions: [
            { id: 'd18_i_l1', focus: 'detail', question: 'How long has Sam had a scratchy throat?', options: ['Since breakfast', 'For four days', 'For two weeks', 'Only at night'], correctIndex: 1, explanation: 'Sam states "I’ve had a scratchy throat for four days."' },
            { id: 'd18_i_l2', focus: 'detail', question: 'When did the heavy nighttime coughing begin?', options: ['Last Monday', 'Since Wednesday', 'Four hours ago', 'This afternoon'], correctIndex: 1, explanation: '"I’ve been coughing heavily at night since Wednesday."' },
            { id: 'd18_i_l3', focus: 'vocabulary', question: 'What two practical fixes does the nurse suggest with "Have you tried..."?', options: ['Strong espresso', 'Propping an extra pillow and using a humidifier', 'Sleeping less', 'Jogging outside'], correctIndex: 1, explanation: 'She suggests an extra pillow and a cool humidifier.' },
          ],
        },
        readingPassage: {
          title: 'Why Listening Beats Quick Fixes During Tough Weeks',
          textType: 'Wellbeing & Communication Note',
          paragraphs: [
            'When someone shares that they feel overwhelmed or under the weather, friends often jump straight into rapid-fire advice: "Just sleep early! Do yoga!" While well-meaning, rushing past the emotion can accidentally make speakers feel unheard. Opening first with quiet validation—"That sounds exhausting; no wonder you feel drained"—builds instant trust.',
            'Once a friend feels heard, gentle exploratory phrasing works wonders. Suggestions framed with "Have you tried + -ing?" or "Would a fresh pair of eyes help?" invite collaboration rather than pressure, helping people cope steadily and move back on the mend.',
          ],
        },
        readingQuestions: [
          { id: 'd18_i_r1', focus: 'main_idea', question: 'What mistake do helpful friends sometimes make according to Paragraph 1?', options: ['Asking too many questions', 'Jumping into rapid advice before acknowledging how the person feels', 'Listening too quietly', 'Offering soup'], correctIndex: 1, explanation: 'Rushing straight into advice skips emotional validation.' },
          { id: 'd18_i_r2', focus: 'detail', question: 'Why does "Have you tried + -ing?" work better than commands?', options: ['It creates zero pressure and invites collaboration', 'It guarantees instant cures', 'It avoids mentioning the problem', 'It hides mistakes'], correctIndex: 0, explanation: 'Paragraph 2 notes gentle suggestions feel collaborative rather than pushy.' },
          { id: 'd18_i_r3', focus: 'vocabulary_in_context', question: 'What does "drained" mean in "feel drained"?', options: ['Wet from rain', 'Emptied of energy; emotionally and physically tired', 'Very happy', 'Confused by maps'], correctIndex: 1, explanation: '"Drained" vividly means depleted of energy.' },
        ],
        writingActivity: {
          title: 'Supportive Note & Problem-Solving Message',
          activityType: 'email',
          instruction: 'Write a 6-sentence supportive message to a friend who has been stressed or unwell (OR a clear clinic/tech message explaining an ongoing issue). Include: (1) Present Perfect Continuous ("have/has been -ing for/since"), (2) stative Present Perfect ("I’ve had / been"), (3) two exact emotion/state terms ("overwhelmed / frustrated / on the mend / under the weather"), and (4) "Have you tried + -ing?".',
          starterTemplate: 'Hey Jordan,\nSorry to hear you’ve been feeling ...\nDealing with ... since ... sounds genuinely ...\nHave you tried ...?\nWhenever you’re ready, I’m happy to help—hope you’re on the mend soon!',
          targetWordCount: '80–115 words',
          checklist: [
            'Did active durations use "have/has been + -ing", while stative "have/be" stayed simple ("have had / have been")?',
            'Did "Have you tried..." take "-ing" cleanly?',
            'Is the tone empathetic and encouraging?',
          ],
          sampleResponse: 'Hey Jordan, I was so sorry to hear you’ve been feeling under the weather while your home router has been dropping calls all week! Dealing with a lingering cold and noisy tech glitches since Tuesday sounds genuinely exhausting. Honestly, anyone would feel frustrated trying to work like that. Have you tried switching to a mobile hotspot for tomorrow’s morning check-in so you don’t feel overwhelmed? Take things gently tonight—if I can drop off groceries or notes, just text, and I hope you’re on the mend soon!',
        },
        guidedPractice: [
          { id: 'd18_i_gp1', instruction: 'Fix tense duration & stative verb slips', prompt: 'I am having this cough since Monday and my ear is aching all day.', modelAnswer: 'I’ve had this cough since Monday, and my ear has been aching all day.' },
          { id: 'd18_i_gp2', instruction: 'Fix feeling adjective & "Have you tried" syntax', prompt: 'He feels very frustrating; have you tried restart it?', modelAnswer: 'He feels very frustrated; have you tried restarting it?' },
        ],
        interactiveExercises: [
          { id: 'd18_i_ex1', type: 'sentence_correction', prompt: 'Fix two tense errors: "She is coughing since Friday, and she is having a sore throat for three days."', correctAnswer: 'She has been coughing since Friday, and she has had a sore throat for three days.', acceptableAnswers: ['She has been coughing since Friday, and she has had a sore throat for three days'], hint: 'Duration up to now uses Present Perfect Continuous ("has been coughing") and stative "has had".', explanation: 'Fixes Present Continuous + "since/for" trap and stative "have".' },
          { id: 'd18_i_ex2', type: 'multiple_choice', prompt: 'Pick the sentence with accurate grammar and natural empathy:', options: ['Don’t feel frustrating! Try fix it.', 'That sounds really overwhelming—have you tried taking a quick screen break?', 'I am feeling very tiring since noon.', 'Why didn’t you just coping?'], correctAnswer: 'That sounds really overwhelming—have you tried taking a quick screen break?', acceptableAnswers: ['That sounds really overwhelming—have you tried taking a quick screen break?'], hint: 'Validation + "Have you tried + -ing?".', explanation: 'Matches "-ing" cause ("overwhelming") and gerund suggestion.' },
          { id: 'd18_i_ex3', type: 'fill_in_blank', prompt: 'Complete the recovery idiom (three words): "After resting all weekend, I’m finally ___ ___ ___!"', correctAnswer: 'on the mend', acceptableAnswers: ['on the mend'], hint: 'Getting healthier again ("on the ___").', explanation: '"On the mend" means recovering nicely.' },
          { id: 'd18_i_ex4', type: 'reorder_words', prompt: 'Put the ongoing-glitch report in order:', correctAnswer: 'Our kitchen heater has been clicking all morning.', acceptableAnswers: ['Our kitchen heater has been clicking all morning'], hint: 'Start with "Our kitchen heater..."', explanation: 'Present Perfect Continuous highlights ongoing annoyance.' },
          {
            id: 'd18_i_ex5',
            type: 'matching',
            prompt: 'Match each B1–B2 health or stress phrase to its exact sense:',
            matchingPairs: [
              { left: 'under the weather', right: 'Slightly unwell or run-down' },
              { left: 'on the mend', right: 'Noticeably recovering now' },
              { left: 'overwhelmed', right: 'Buried under too many demands' },
              { left: 'burnout', right: 'Deep exhaustion from ongoing overwork' },
            ],
            hint: 'Notice mild illness, recovery, overload, and exhaustion.',
            explanation: 'Precise words build sharper emotional intelligence in English.',
          },
        ],
        dailyQuiz: [
          { id: 'd18_int_q1', question: 'Which sentence reports an ongoing health symptom accurately?', options: ['My wrist is hurting since yesterday morning.', 'My wrist has been aching since yesterday morning.', 'I am having a cold for five days.', 'She has been having a fever since noon.'], correctIndex: 1, explanation: 'Active "ache" takes Present Perfect Continuous ("has been aching since...").' },
          { id: 'd18_int_q2', question: 'Select the accurate suggestion format:', options: ['Have you tried to restart your phone?', 'Have you tried restarting your phone?', 'Have you try restarting your phone?', 'Did you tried restarting?'], correctIndex: 1, explanation: '"Have you tried + -ing?" suggests a practical experiment cleanly.' },
          { id: 'd18_int_q3', question: 'Which idiom fits best when texting a friend you feel slightly sick?', options: ['on the mend', 'under the weather', 'hitting the spot', 'off the beaten track'], correctIndex: 1, explanation: '"Under the weather" means feeling slightly unwell.' },
          { id: 'd18_int_q4', question: 'Complete: "Without real rest breaks, steady work pressure can lead to ___."', options: ['recovery', 'burnout', 'glitch', 'mend'], correctIndex: 1, explanation: '"Burnout" names chronic exhaustion from prolonged stress.' },
          { id: 'd18_int_q5', question: 'Pick the most empathetic first response to "I’ve been stuck fixing spreadsheets for six hours and nothing saves!"', options: ['You should save better!', 'That sounds unbelievably frustrating—would a fresh pair of eyes help?', 'Why are you so frustrating?', 'You mustn’t complain.'], correctIndex: 1, explanation: 'Validate frustration first, then offer calm support.' },
        ],
        commonMistakes: [
          { incorrect: 'I’ve been having this headache for two hours.', correct: 'I’ve had this headache for two hours.', why: 'Ownership/symptom "have" stays in Present Perfect Simple ("I’ve had"), never continuous.' },
          { incorrect: 'Don’t worry, you’ll cope the problem.', correct: 'Don’t worry, you’ll cope with the problem.', why: '"Cope" always requires preposition "with" before the challenge.' },
        ],
        revisionSummary: 'Day 18 B1–B2 elevated health and troubleshooting communication: Present Perfect Continuous timelines, stative limits, nuanced stress words, and empathetic listening.',
        dailyChallenge: {
          title: 'Validate Then Suggest',
          task: 'Record a 25-second empathetic reply to an imaginary friend complaining about a rough week—open with validation ("That sounds...") before offering one gentle "Have you tried + -ing?".',
          successTip: 'Remember "cope WITH" and keep stative "have" out of "-ing" duration!',
        },
        completionCriteria: ['Master symptom timelines & empathy frames', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
      Advanced: {
        level: 'Advanced',
        cefrReference: 'C1-C2',
        title: 'Day 18 · Emotional Granularity, Resilience & Delicate Boundaries',
        subtitle: 'Articulating complex states ("apprehensive, disillusioned, resilient"), setting kind boundaries, and diffusing interpersonal friction',
        introduction:
          'At C1 level, expressing health, well-being, and everyday problems goes hand-in-hand with emotional granularity and graceful boundaries. Being able to tell "wary" from "apprehensive", "disheartened" from "apathetic", or turn down an extra request kindly while protecting your health keeps adult relationships sustainable and clear.',
        learningObjectives: [
          'Distinguish subtle emotional states ("apprehensive", "disheartened", "reassured", "exasperated", "resilient").',
          'Express empathy without toxic positivity ("It’s completely understandable that you feel...") and decline gracefully to prevent burnout.',
          'Use natural idiomatic health/problem expressions ("take a toll on", "weather the storm", "keep things in perspective", "on the bright side").',
          'Report symptoms and root causes clearly in medical or delicate personal contexts without exaggeration.',
        ],
        estimatedMinutes: 30,
        mainExplanation: {
          whatItMeans:
            'Emotional granularity lets speakers name exact internal friction—allowing healthier troubleshooting, fairer medical descriptions, and boundaries stated without guilt.',
          whenUsed:
            'Setting sustainable work limits, supporting friends through tough seasons, clarifying nuanced symptoms with physicians, and resolving household or team strain.',
          howItWorks:
            '1) Precise pairs: "apprehensive" = quietly uneasy looking ahead; "exasperated" = worn out by repeated irritation; "disheartened" = discouraged after setbacks. 2) Compassionate boundary formula: Affirm shared value + state honest bandwidth constraint + offer realistic alternative ("I’d love to pitch in on the launch, though taking on another evening shift would take a toll on my recovery—could I handle Friday’s edits instead?").',
          correctVsIncorrect: [
            { incorrect: 'I am very sad and angry because my schedule breaks my health; no, I won’t do it.', correct: 'Taking on back-to-back evening shifts has been taking a toll on my sleep, so to stay reliable this month I need to decline Thursday’s extra session.', why: 'Specific physiological impact ("taking a toll on my sleep") + calm boundary protects relationships far better than blunt refusal.' },
          ],
          whyMistakesHappen:
            'Over-relying on broad labels ("stressed / sad") hides whether someone needs practical help, rest, or reassurance—and sudden boundaries often feel blunt without affirming goodwill first.',
          comparisons: [
            {
              relatedConcept: 'Apprehensive vs. Exasperated vs. Disheartened',
              differenceSummary: 'Apprehensive = uneasy ahead; Exasperated = irritated by repeated delays; Disheartened = losing heart after effort.',
              contrastExampleA: 'Patients often feel apprehensive prior to test results yet reassured once doctors explain next steps.',
              contrastExampleB: 'Repeated website timeouts left applicants exasperated rather than merely confused.',
            },
          ],
          everydayUsageNotes: [
            'Validating calmly without false cheer: "That sounds genuinely taxing—give yourself permission to step back tonight."',
          ],
        },
        grammarFocusSummary:
          'Integrates Nuanced Emotional Lexicon, Concession Boundaries (M18), and Present Perfect Impact Frames (M12).',
        grammarRules: [
          {
            ruleTitle: 'Boundary-Setting Without Guilt Pattern',
            pattern: 'While I’d love to [help], [reason / toll on bandwidth] means I need to decline — could we [alternative]?',
            explanation: 'Warm concession + clear personal limit + constructive alternative sustains mutual respect.',
            examples: ['While I appreciate you thinking of me, my current workload leaves little margin for an extra committee this quarter.'],
          },
          {
            ruleTitle: 'Impact Idioms for Wellbeing & Stress',
            pattern: 'take a toll on [noun] | weigh heavily on | put things in perspective | bounce back from',
            explanation: 'Pair idioms accurately ("take a toll ON", "bounce back FROM").',
            examples: ['Months of irregular sleep eventually take a toll on concentration.'],
          },
        ],
        vocabularyList: [
          { id: 'd18_a_v1', word: 'apprehensive', partOfSpeech: 'adjective', pronunciationGuide: '/ˌæprɪˈhensɪv/', meaning: 'anxious or uneasy that something upcoming might go badly', example: 'He felt understandably apprehensive before his first physical therapy session.', collocation: 'understandably apprehensive' },
          { id: 'd18_a_v2', word: 'exasperated', partOfSpeech: 'adjective', pronunciationGuide: '/ɪɡˈzæspəreɪtɪd/', meaning: 'intensely irritated and worn down by repeated problems', example: 'Three unanswered support tickets left her exasperated.', collocation: 'sound exasperated' },
          { id: 'd18_a_v3', word: 'disheartened', partOfSpeech: 'adjective', pronunciationGuide: '/dɪsˈhɑːrtənd/', meaning: 'having lost confidence or enthusiasm after disappointment', example: 'Try not to feel disheartened by one slow recovery week.', collocation: 'feel disheartened' },
          { id: 'd18_a_v4', word: 'resilient', partOfSpeech: 'adjective', pronunciationGuide: '/rɪˈzɪliənt/', meaning: 'able to recover steadily after illness, stress, or setbacks', example: 'Consistent sleep and community ties keep people remarkably resilient.', collocation: 'remarkably resilient' },
          { id: 'd18_a_v5', word: 'taxing', partOfSpeech: 'adjective', pronunciationGuide: '/ˈtæksɪŋ/', meaning: 'demanding great physical or mental energy', example: 'Driving long hours through mountain fog proved deeply taxing.', collocation: 'mentally taxing' },
          { id: 'd18_a_v6', word: 'reassured', partOfSpeech: 'adjective', pronunciationGuide: '/ˌriːəˈʃʊərd/', meaning: 'made calmer and free from earlier doubts or fears', example: 'Listening carefully to the nurse’s plan left the family reassured.', collocation: 'feel reassured' },
        ],
        usefulPhrases: [
          { id: 'd18_a_p1', phrase: 'Take a toll on...', meaning: 'Gradually harm or drain health, energy, or patience', whenToUse: 'Explaining cumulative strain calmly', example: 'Constant evening notifications really take a toll on mental recovery.' },
          { id: 'd18_a_p2', phrase: 'It’s completely understandable that...', meaning: 'Validating tough emotions without minimizing them', whenToUse: 'Supporting friends, colleagues, or family members', example: 'It’s completely understandable that you feel disheartened after waiting three weeks.' },
          { id: 'd18_a_p3', phrase: 'Keep things in perspective', meaning: 'Pause and judge a setback’s real size calmly', whenToUse: 'Regaining balance during stressful problems', example: 'Stepping outside for twenty minutes helped me keep things in perspective.' },
        ],
        dialogue: {
          title: 'Setting a Kind Boundary During Recovery',
          setting: 'Claire declines an extra weekend shift gracefully while protecting recovery.',
          lines: [
            { speaker: 'Devon', text: 'Hey Claire, thanks for sharing how taxing that lingering sinus infection has been—are you finally feeling reassured after today’s check-up?' },
            { speaker: 'Claire', text: 'Much more reassured, thanks! The doctor confirmed nothing is serious, though rushing back too hard would definitely take a toll on my recovery.' },
            { speaker: 'Devon', text: 'Makes total sense. Any chance you could still cover Saturday morning’s welcome table, or should I tap someone else?' },
            { speaker: 'Claire', text: 'While I’d truly love to greet everyone, taking on an early weekend shift right now would push me backward. Could I take over Tuesday’s follow-up emails from home instead?' },
            { speaker: 'Devon', text: 'Done—protect your rest first, and Tuesday emails help hugely!' },
          ],
        },
        speakingActivity: {
          title: 'Granular Empathy & Graceful Boundary',
          instruction: 'Speak a 45-second response: (1) validate a friend’s feeling using exact C1 words ("understandably apprehensive / disheartened"), and (2) state a calm personal limit using "While I’d love to..." + "take a toll on...".',
          targetPhrase: 'It’s completely understandable that you feel exasperated after three delayed calls; while I’d love to join late tonight to help troubleshoot, another late evening would take a toll on my focus—could we tackle it fresh at eight tomorrow?',
          followUpPrompt: 'Explain aloud what habits keep you resilient when life feels unexpectedly taxing.',
          sampleResponse: 'Whenever weeks grow mentally taxing, naming specifically whether I feel apprehensive or merely overtired helps immediately. Keeping morning walks intact and declining non-essential favors lets me bounce back without lingering resentment.',
          pronunciationTip: 'Keep "-ed" feelings crisp without swallowing final syllables ("ex-AS-per-a-ted", "dis-HEAR-tened").',
        },
        listeningActivity: {
          title: 'Workplace Wellbeing Roundtable',
          speakerContext: 'Listen to two mentors discussing emotional precision and boundaries.',
          scriptLines: [
            { speaker: 'Mentor A', text: 'People often feel disheartened not because tasks are hard, but because unclear priorities leave everyone exasperated by Friday.' },
            { speaker: 'Mentor B', text: 'True—and when colleagues protect sleep and politely decline overload before stress takes a heavy toll, the entire team actually proves far more resilient over the year.' },
          ],
          questions: [
            { id: 'd18_a_l1', focus: 'main_idea', question: 'What often leaves workers feeling exasperated or disheartened according to Mentor A?', options: ['Difficult tasks alone', 'Unclear priorities across the week', 'Too many lunch breaks', 'Short commutes'], correctIndex: 1, explanation: 'Mentor A points to "unclear priorities" rather than task difficulty.' },
            { id: 'd18_a_l2', focus: 'detail', question: 'What long-term benefit comes from setting polite limits early?', options: ['Fewer team lunches', 'Greater team resilience across the year', 'Longer Friday calls', 'Higher stress'], correctIndex: 1, explanation: 'Mentor B explains protecting sleep keeps the team "far more resilient over the year."' },
            { id: 'd18_a_l3', focus: 'vocabulary', question: 'Which phrase means "gradually cause harm or drain energy"?', options: ['bounce back', 'take a heavy toll', 'feel reassured', 'keep perspective'], correctIndex: 1, explanation: '"Take a toll on" describes cumulative wear or harm.' },
          ],
        },
        readingPassage: {
          title: 'The Practical Power of Naming Feelings Precisely',
          textType: 'Psychology & Communication Essay',
          paragraphs: [
            'Psychologists describe emotional granularity—the ability to label distinct feelings rather than collapsing everything into "good" or "bad"—as a surprisingly practical life skill. Distinguishing "apprehensive" about an upcoming medical result from "exasperated" by noisy neighbors immediately points toward different responses: preparation and reassurance in one case, a calm boundary conversation in the other.',
            'Crucially, precise self-awareness pairs well with gracious boundaries. When declining requests to protect health, affirming goodwill before citing bandwidth ("While I’d gladly assist next week, taking on extra shifts right now takes too heavy a toll on recovery") preserves warmth while holding firm.',
          ],
        },
        readingQuestions: [
          { id: 'd18_a_r1', focus: 'main_idea', question: 'Why is "emotional granularity" practical according to Paragraph 1?', options: ['It replaces doctors', 'Naming specific emotions points clearly to the right action', 'It eliminates all problems', 'It uses shorter words'], correctIndex: 1, explanation: 'Knowing whether you feel apprehensive vs. exasperated clarifies what fix you actually need.' },
          { id: 'd18_a_r2', focus: 'detail', question: 'How does a gracious boundary balance warmth and firmness?', options: ['By saying yes reluctantly', 'By affirming goodwill first before stating an honest bandwidth limit', 'By ignoring emails', 'By exaggerating symptoms'], correctIndex: 1, explanation: 'Paragraph 2 shows affirming goodwill + citing realistic bandwidth keeps respect intact.' },
          { id: 'd18_a_r3', focus: 'vocabulary_in_context', question: 'What does "collapsing everything into" mean in Paragraph 1?', options: ['Breaking buildings', 'Lumping distinct nuances together under broad crude labels', 'Fixing mistakes', 'Writing quickly'], correctIndex: 1, explanation: '"Collapsing" blurs fine differences under generic words like "bad".' },
        ],
        writingActivity: {
          title: 'Compassionate Boundary or Check-In Email',
          activityType: 'email',
          instruction: 'Write a 6-sentence note politely declining an extra commitment to safeguard health/energy (OR deeply reassuring an anxious friend). Include: (1) validation ("It’s completely understandable..."), (2) two high-precision state words ("taxing / apprehensive / reassured / resilient / exasperated"), (3) "take a toll on", and (4) a warm concession boundary with an alternative.',
          starterTemplate: 'Hi Taylor,\nIt’s completely understandable that ...\nAfter a particularly taxing stretch ..., taking on ... would take a heavy toll on ...\nWhile I’d love to ..., could I support by ... instead?\nKeeping things in perspective, ...',
          targetWordCount: '95–135 words',
          checklist: [
            'Are C1 emotional adjectives matched cleanly to cause ("taxing") vs. person ("exasperated / apprehensive")?',
            'Does "take a toll on" govern its noun smoothly?',
            'Does the boundary preserve mutual warmth while staying unambiguous?',
          ],
          sampleResponse: 'Hi Taylor, Thank you so much for inviting me to lead Saturday’s neighborhood cleanup—it’s completely understandable that everyone feels eager after waiting through spring rain. Honestly, though, wrapping up two taxing family errands alongside a lingering cold has left me slightly apprehensive about overcommitting this weekend. Pushing straight through Saturday morning would take a heavy toll on my recovery, so while I’d love to join on site, I need to sit this round out. Instead, could I organize the supply list and handle morning reminder texts from home so you feel reassured everything is covered?',
        },
        guidedPractice: [
          { id: 'd18_a_gp1', instruction: 'Upgrade blunt refusal into a resilient concession boundary', prompt: 'I can’t do Thursday’s meeting because I’m very tired and angry.', modelAnswer: 'While I appreciate the invite, back-to-back shifts have been deeply taxing and are taking a toll on my rest—could I send written notes before noon Thursday instead?' },
          { id: 'd18_a_gp2', instruction: 'Choose the exact emotional adjective', prompt: 'After three canceled appointments, Maya felt completely (apprehensive / exasperated / reassured).', modelAnswer: 'After three canceled appointments, Maya felt completely exasperated.' },
        ],
        interactiveExercises: [
          { id: 'd18_a_ex1', type: 'multiple_choice', prompt: 'Which adjective best describes feeling uneasy BEFORE an uncertain check-up?', options: ['exasperated', 'apprehensive', 'taxing', 'cloying'], correctAnswer: 'apprehensive', acceptableAnswers: ['apprehensive'], hint: 'Quiet forward-looking worry.', explanation: '"Apprehensive" means anxious about an upcoming outcome.' },
          { id: 'd18_a_ex2', type: 'fill_in_blank', prompt: 'Complete the idiom (three words): "Long periods of poor sleep eventually take a ___ ___ focus and mood." (two words after "a")', correctAnswer: 'toll on', acceptableAnswers: ['toll on', 'heavy toll on'], hint: 'Gradual cost/wear ("take a ___ ___").', explanation: '"Take a toll on" expresses cumulative drain.' },
          { id: 'd18_a_ex3', type: 'sentence_correction', prompt: 'Fix the adjective-to-role mismatch: "This three-hour commute is very exasperated, leaving drivers taxing."', correctAnswer: 'This three-hour commute is very taxing, leaving drivers exasperated.', acceptableAnswers: ['This three-hour commute is deeply taxing, leaving drivers exasperated.'], hint: 'Swap the cause ("taxing") and human state ("exasperated").', explanation: 'Situations are "taxing"; people feel "exasperated".' },
          { id: 'd18_a_ex4', type: 'reorder_words', prompt: 'Put the validating reflection in order:', correctAnswer: 'It is completely understandable that you feel disheartened.', acceptableAnswers: ['It is completely understandable that you feel disheartened', 'It’s completely understandable that you feel disheartened.'], hint: 'Open with "It is completely understandable..."', explanation: 'Empathy without toxic positivity.' },
          {
            id: 'd18_a_ex5',
            type: 'matching',
            prompt: 'Match each C1 wellbeing word to its exact nuance:',
            matchingPairs: [
              { left: 'disheartened', right: 'Discouraged after repeated setbacks' },
              { left: 'reassured', right: 'Calmed after earlier uncertainty' },
              { left: 'resilient', right: 'Able to bounce back steadily' },
              { left: 'taxing', right: 'Draining mental or physical energy' },
            ],
            hint: 'Notice discouragement, relief, recovery strength, and energy cost.',
            explanation: 'Granular emotional words communicate exact needs clearly.',
          },
        ],
        dailyQuiz: [
          { id: 'd18_adv_q1', question: 'Which sentence pairs cause and feeling accurately?', options: ['A taxing afternoon left everyone feeling remarkably exasperated.', 'An exasperated afternoon left everyone feeling taxing.', 'Her recovery proved apprehensive to hear.', 'We felt deeply taxing after sitting in traffic.'], correctIndex: 0, explanation: 'Cause = "taxing"; affected people = "exasperated".' },
          { id: 'd18_adv_q2', question: 'Select the strongest boundary-setting response that protects health without burning bridges:', options: ['No, stop asking me for weekends!', 'While I’d gladly pitch in next week, covering another late shift would take a toll on my recovery—might we split prep Friday instead?', 'I suppose I have to even though it hurts me.', 'Maybe yes, maybe no—don’t blame me if I cancel.'], correctIndex: 1, explanation: 'Affirmation + clear limit + practical alternative.' },
          { id: 'd18_adv_q3', question: 'Which word fits: "Hearing clear test results left the worried family deeply ___"?', options: ['exasperated', 'reassured', 'disheartened', 'taxing'], correctIndex: 1, explanation: '"Reassured" means comforted and relieved of worry.' },
          { id: 'd18_adv_q4', question: 'Complete: "Daily journaling helps learners keep minor slips ___ so frustration never spirals."', options: ['on the mend', 'in perspective', 'under a toll', 'exasperated'], correctIndex: 1, explanation: '"Keep things in perspective" maintains calm proportion.' },
          { id: 'd18_adv_q5', question: 'What makes "It’s completely understandable that you feel disheartened" effective support?', options: ['It blames the speaker', 'It validates emotion directly instead of brushing worries aside', 'It forces a solution right away', 'It changes the topic'], correctIndex: 1, explanation: 'Honest validation helps people feel genuinely heard.' },
        ],
        commonMistakes: [
          { incorrect: 'Overwork took a tall on her health.', correct: 'Overwork took a toll on her health.', why: 'Watch spelling: "toll" (cost/damage), not "tall" (height).' },
          { incorrect: 'He felt very tiring and disheartening.', correct: 'He felt very tired and disheartened.', why: 'People feel "-ed" ("tired", "disheartened"), never "-ing".' },
        ],
        revisionSummary: 'Day 18 C1 refined emotional precision ("apprehensive, exasperated, disheartened, reassured"), "take a toll on", and guilt-free boundary conversations.',
        dailyChallenge: {
          title: 'Two-Sentence Boundary Rehearsal',
          task: 'Speak aloud one kind "While I’d love to..., taking that on right now would take a toll on..., so could I..." boundary for a busy week.',
          successTip: 'Keep your tone calm and matter-of-fact—clear limits need no over-apologizing!',
        },
        completionCriteria: ['Master emotional granularity & boundaries', 'Pass audio & reading tasks', 'Complete 5 exercises', 'Achieve 70%+ on Quiz'],
      },
    },
  },
];
