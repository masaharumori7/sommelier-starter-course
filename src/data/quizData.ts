export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface WeekQuiz {
  week: number;
  title: string;
  questions: QuizQuestion[];
}

export const quizData: WeekQuiz[] = [
  {
    week: 1,
    title: "Introduction to Wine and the Sommelier Profession",
    questions: [
      {
        id: 1,
        question: "Where did wine production likely originate, based on archaeological evidence?",
        options: ["Ancient Greece", "Ancient Mesopotamia", "Ancient Rome", "Ancient Egypt"],
        correctAnswer: 1,
        explanation: "Archaeological evidence from Hajji Firuz Tepe in ancient Mesopotamia, dating to around 6000 BCE, shows traces of grape residue in clay jars, marking the earliest known wine production, a sacred practice tied to rituals."
      },
      {
        id: 2,
        question: "Which task is NOT a core responsibility of a sommelier in a restaurant setting?",
        options: ["Curating a wine list", "Harvesting grapes in the vineyard", "Advising on food and wine pairings", "Managing cellar conditions"],
        correctAnswer: 1,
        explanation: "Sommeliers focus on curating wine lists, pairing wines with food, and managing cellars, but grape harvesting is a viticultural task performed by vineyard workers, not part of their hospitality role."
      },
      {
        id: 3,
        question: "Which country leads global wine production with 4.8 billion liters annually?",
        options: ["France", "Italy", "Spain", "United States"],
        correctAnswer: 1,
        explanation: "Italy produces 4.8 billion liters of wine annually, surpassing France’s 4.2 billion liters, with diverse styles from regions like Piedmont, Tuscany, and Sicily driving its global dominance."
      },
      {
        id: 4,
        question: "During which historical period did monasteries become key preservers of winemaking knowledge?",
        options: ["Ancient times (pre-500 CE)", "Medieval period (500-1500 CE)", "Renaissance (1400-1600 CE)", "Modern era (1800-present)"],
        correctAnswer: 1,
        explanation: "From 500 CE, monasteries in regions like Burgundy and Mosel preserved and refined winemaking techniques during the Middle Ages, laying the foundation for Europe’s finest wine regions."
      }
    ]
  },
  {
    week: 2,
    title: "Grape Varieties and Their Characteristics",
    questions: [
      {
        id: 1,
        question: "Which red grape variety is known for bold, full-bodied wines with high tannins (8-12 g/L) and blackcurrant flavors?",
        options: ["Pinot Noir", "Merlot", "Cabernet Sauvignon", "Sangiovese"],
        correctAnswer: 2,
        explanation: "Cabernet Sauvignon produces bold, full-bodied wines with robust tannins (8-12 g/L) and flavors of blackcurrant, cassis, cedar, and graphite, thriving in regions like Bordeaux and Napa Valley."
      },
      {
        id: 2,
        question: "Which flavor profile best characterizes Sauvignon Blanc?",
        options: ["Buttery and oaky", "Grassy and citrusy", "Sweet and floral", "Spicy and smoky"],
        correctAnswer: 1,
        explanation: "Sauvignon Blanc is renowned for its vibrant acidity (6-8 g/L) and grassy, citrusy notes like gooseberry and passion fruit, shining in regions like Loire’s Sancerre and New Zealand’s Marlborough."
      },
      {
        id: 3,
        question: "Which Spanish grape is the backbone of Rioja’s red wines, offering leather and red fruit notes?",
        options: ["Sangiovese", "Tempranillo", "Malbec", "Grenache"],
        correctAnswer: 1,
        explanation: "Tempranillo, Spain’s noble grape, defines Rioja with leather, tobacco, and red fruit flavors, enhanced by oak aging that adds vanilla complexity, supported by 5-9 g/L tannins."
      },
      {
        id: 4,
        question: "What distinguishes Pinot Noir’s flavor and style from other red grape varieties?",
        options: ["High tannins and deep color", "Light body and red fruit flavors", "Spicy and full-bodied", "Sweet and jammy profile"],
        correctAnswer: 1,
        explanation: "Pinot Noir is celebrated for its elegant, light to medium-bodied wines with delicate tannins (4-6 g/L) and red fruit flavors like cherry and raspberry, shining in Burgundy and Oregon."
      }
    ]
  },
  {
    week: 3,
    title: "Viticulture – The Science of Grape Growing",
    questions: [
      {
        id: 1,
        question: "What does the concept of ‘terroir’ encompass in viticulture?",
        options: ["Grape variety selection", "Winemaking techniques", "Soil, climate, topography, and human care", "Wine aging methods"],
        correctAnswer: 2,
        explanation: "Terroir refers to the unique combination of soil, climate, topography, and human practices that shape a wine’s flavor, creating inimitable expressions like Champagne’s crisp minerality from chalky soils."
      },
      {
        id: 2,
        question: "Which soil type is prized in Burgundy for enhancing Pinot Noir’s finesse?",
        options: ["Sandy soil", "Clay soil", "Limestone soil", "Volcanic soil"],
        correctAnswer: 2,
        explanation: "Limestone-rich soils in Burgundy’s Côte d’Or provide excellent drainage and impart mineral complexity, enhancing Pinot Noir’s refined finesse and elegant structure."
      },
      {
        id: 3,
        question: "How is climate change impacting viticulture globally?",
        options: ["Advancing harvests by 2-3 weeks", "Enabling new regions like England", "Altering wine styles with lower acidity", "All of the above"],
        correctAnswer: 3,
        explanation: "Climate change advances harvests by 2-3 weeks, opens new regions like England’s Sussex for sparkling wines, and reduces acidity by 1-2 g/L in regions like Bordeaux, reshaping wine styles."
      },
      {
        id: 4,
        question: "What defines biodynamic viticulture in vineyard management?",
        options: ["Using synthetic fertilizers", "Following lunar cycles and holistic practices", "Relying solely on mechanical harvesting", "Growing grapes indoors"],
        correctAnswer: 1,
        explanation: "Biodynamic viticulture integrates organic practices with lunar cycles and holistic preparations, treating vineyards as ecosystems, as seen in wineries like California’s Benziger."
      }
    ]
  },
  {
    week: 4,
    title: "Vinification – The Winemaking Process",
    questions: [
      {
        id: 1,
        question: "What is the primary difference between red and white wine production?",
        options: ["Grape varieties used", "Fermentation temperature range", "Skin contact during fermentation", "Type of aging vessel"],
        correctAnswer: 2,
        explanation: "Red wines ferment with grape skins for 7-21 days to extract color and tannins (8-12 g/L), while white wines are pressed immediately to avoid skin contact, preserving fresh, delicate flavors."
      },
      {
        id: 2,
        question: "What does malolactic fermentation achieve in winemaking?",
        options: ["Converts sugar to alcohol", "Converts malic acid to lactic acid", "Adds sulfur dioxide for stability", "Enhances oak flavors"],
        correctAnswer: 1,
        explanation: "Malolactic fermentation converts sharp malic acid (2-3 g/L) to softer lactic acid, adding creamy complexity to reds like Merlot and some whites like Chardonnay."
      },
      {
        id: 3,
        question: "Which method defines the production of traditional Champagne and Cava?",
        options: ["Charmat method", "Traditional method (Méthode Champenoise)", "Tank fermentation", "Carbonation injection"],
        correctAnswer: 1,
        explanation: "The traditional method involves secondary fermentation in the bottle for 12-36 months, creating fine bubbles and complex brioche notes, as seen in Champagne and Cava."
      },
      {
        id: 4,
        question: "What characterizes natural winemaking practices?",
        options: ["Heavy sulfur use for preservation", "Minimal intervention with wild yeasts", "Mandatory sterile filtration", "Industrial yeast for consistency"],
        correctAnswer: 1,
        explanation: "Natural winemaking emphasizes minimal intervention, using wild yeasts, minimal sulfur (<50 ppm), and often avoiding fining or filtration to preserve authentic grape expression."
      }
    ]
  },
  {
    week: 5,
    title: "Major Wine Regions of the World",
    questions: [
      {
        id: 1,
        question: "Which Bordeaux subregion is renowned for Merlot-dominant blends due to its clay soils?",
        options: ["Médoc", "Graves", "Right Bank (Pomerol/Saint-Émilion)", "Sauternes"],
        correctAnswer: 2,
        explanation: "Bordeaux’s Right Bank, including Pomerol and Saint-Émilion, favors Merlot for its plush, elegant wines, thriving on clay and limestone soils, unlike the Cabernet-focused Left Bank."
      },
      {
        id: 2,
        question: "Which grape variety is Barossa Valley, Australia, most celebrated for?",
        options: ["Cabernet Sauvignon", "Shiraz", "Pinot Noir", "Chardonnay"],
        correctAnswer: 1,
        explanation: "Barossa Valley is renowned for its powerful Shiraz, crafted from century-old vines on sandy loam, delivering concentrated, spicy reds with black pepper and plum notes."
      },
      {
        id: 3,
        question: "Which New Zealand region is globally acclaimed for its grassy, tropical Sauvignon Blanc?",
        options: ["Hawke’s Bay", "Central Otago", "Marlborough", "Canterbury"],
        correctAnswer: 2,
        explanation: "Marlborough’s cool climate and gravelly soils produce vibrant Sauvignon Blanc with grassy, tropical notes, exporting 1.5 million cases yearly and setting a global standard."
      },
      {
        id: 4,
        question: "What makes ice wine production unique in Canada’s Okanagan Valley?",
        options: ["Desert climate conditions", "Grapes frozen on the vine", "Volcanic soil influence", "High-altitude vineyards"],
        correctAnswer: 1,
        explanation: "Ice wine requires grapes to freeze naturally on the vine, concentrating sugars for intensely sweet wines, a specialty of Okanagan Valley’s cool climate and 200 wineries."
      }
    ]
  },
  {
    week: 6,
    title: "Wine Tasting Theory",
    questions: [
      {
        id: 1,
        question: "Which five basic tastes are detected by the tongue during wine tasting?",
        options: ["Sweet, sour, bitter, salty, spicy", "Sweet, sour, bitter, salty, umami", "Sweet, acidic, tannic, fruity, earthy", "Dry, off-dry, medium, sweet, dessert"],
        correctAnswer: 1,
        explanation: "The tongue detects sweet (glucose at 2-3 g/L), sour (acidity at 5-8 g/L), bitter (tannins at 4-12 g/L), salty, and umami. Spicy and astringent are sensations, not tastes."
      },
      {
        id: 2,
        question: "What is retronasal aroma in the context of wine tasting?",
        options: ["Aromas detected when swirling the glass", "Aromas perceived through sniffing", "Aromas detected via the nasal passage during tasting", "Aromas from the wine’s finish"],
        correctAnswer: 2,
        explanation: "Retronasal aroma occurs when wine vapors travel from the mouth to olfactory receptors via the nasal passage during tasting, contributing 80% of a wine’s flavor perception."
      },
      {
        id: 3,
        question: "What role do tannins play in a wine’s sensory profile?",
        options: ["Add sweetness and body", "Enhance acidity and freshness", "Provide structure and astringency", "Increase alcohol warmth"],
        correctAnswer: 2,
        explanation: "Tannins (4-12 g/L) contribute structure, astringency, and aging potential, primarily in red wines from grape skins and oak, creating a tactile, grippy mouthfeel."
      },
      {
        id: 4,
        question: "What is the correct sequence for evaluating a wine’s characteristics?",
        options: ["Taste, smell, sight", "Sight, taste, smell", "Sight, smell, taste", "Smell, sight, taste"],
        correctAnswer: 2,
        explanation: "Wine evaluation follows a systematic order: sight (color, clarity, viscosity), smell (aromas), and taste (palate analysis), ensuring a comprehensive assessment of quality and character."
      }
    ]
  },
  {
    week: 7,
    title: "Wine Service and Storage",
    questions: [
      {
        id: 1,
        question: "What is the optimal temperature for long-term wine storage to preserve quality?",
        options: ["45°F (7°C)", "55°F (13°C)", "65°F (18°C)", "Room temperature (70°F/21°C)"],
        correctAnswer: 1,
        explanation: "A stable 55°F (13°C) slows aging and prevents cork damage, while fluctuations above 5°F risk oxidation or seepage within 6-12 months, compromising wine quality."
      },
      {
        id: 2,
        question: "Why are cork-sealed wine bottles stored horizontally?",
        options: ["Saves cellar space", "Keeps the cork moist to prevent oxidation", "Improves label visibility", "Facilitates easier access"],
        correctAnswer: 1,
        explanation: "Horizontal storage keeps corks moist, ensuring an airtight seal to prevent oxidation. Screw caps and synthetic closures allow upright storage without this concern."
      },
      {
        id: 3,
        question: "What is cork taint (TCA), and how is it identified in wine?",
        options: ["Sweet aroma from sugar", "Musty, wet cardboard aroma from contaminated corks", "Vinegar-like smell from bacteria", "Rotten egg smell from sulfur"],
        correctAnswer: 1,
        explanation: "Cork taint, caused by TCA (2,4,6-trichloroanisole), affects 2-5% of cork-sealed wines, imparting a musty, wet cardboard aroma at 2-6 ppt, muting fruit flavors."
      },
      {
        id: 4,
        question: "Which wines benefit most from decanting before service?",
        options: ["Only white wines", "All wines equally", "Young tannic reds and aged wines with sediment", "Light, fruit-forward wines"],
        correctAnswer: 2,
        explanation: "Decanting softens young, tannic reds like Barolo (1-2 hours) and removes sediment from aged wines like Bordeaux (30-60 minutes), enhancing flavor and clarity."
      }
    ]
  },
  {
    week: 8,
    title: "Food and Wine Pairing Principles",
    questions: [
      {
        id: 1,
        question: "What is the core principle of weight matching in food and wine pairing?",
        options: ["Pair heavy foods with light wines", "Pair light foods with heavy wines", "Match the intensity of food and wine", "Always pair red wine with meat"],
        correctAnswer: 2,
        explanation: "Matching intensity ensures harmony: light dishes like poached fish pair with crisp wines like Pinot Grigio, while bold dishes like steak align with robust reds like Cabernet Sauvignon."
      },
      {
        id: 2,
        question: "Why do high-acid wines pair effectively with rich, fatty foods?",
        options: ["They contrast sweetness", "They cut through richness", "They match intensity", "They enhance umami"],
        correctAnswer: 1,
        explanation: "High-acid wines (5-8 g/L), like Riesling, cut through the richness of fatty foods like cream sauces, cleansing the palate and balancing flavors for a cohesive experience."
      },
      {
        id: 3,
        question: "Which wine style is best suited for pairing with spicy cuisine?",
        options: ["High-tannin reds", "High-alcohol whites", "Off-dry wines with good acidity", "Aged, complex reds"],
        correctAnswer: 2,
        explanation: "Off-dry wines like Riesling (8-15 g/L sugar, 45-48°F) with high acidity soothe capsaicin’s heat, while high-alcohol wines (>14% ABV) amplify spice, disrupting balance."
      },
      {
        id: 4,
        question: "Which pairing reflects a classic regional tradition rooted in culinary heritage?",
        options: ["Sushi with Barolo", "Fish and chips with Champagne", "Chianti with Tuscan pasta", "Curry with ice wine"],
        correctAnswer: 2,
        explanation: "Chianti at 55-60°F (13-16°C) with Tuscan pasta is a time-honored regional pairing, harmonizing Sangiovese’s tart cherry and acidity with tomato-based dishes."
      }
    ]
  }
];
