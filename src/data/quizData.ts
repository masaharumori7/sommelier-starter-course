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
        explanation: "Archaeological evidence from Hajji Firuz Tepe in ancient Mesopotamia, dating to around 6000 BCE, shows traces of grape residue in clay jars, marking the earliest known wine production."
      },
      {
        id: 2,
        question: "Which task is NOT a core responsibility of a sommelier in a restaurant setting?",
        options: ["Curating a wine list", "Harvesting grapes in the vineyard", "Advising on food and wine pairings", "Managing cellar conditions"],
        correctAnswer: 1,
        explanation: "Harvesting grapes is a viticultural task. Sommeliers curate lists, advise pairings, and manage cellars."
      },
      {
        id: 3,
        question: "Which country produced approximately 48 million hectoliters of wine in 2023, leading global production?",
        options: ["France", "Italy", "Spain", "United States"],
        correctAnswer: 0,
        explanation: "France produced about 48 million hectoliters of wine in 2023, making it the world's top producer, followed by Italy with approximately 40 million hectoliters."
      },
      {
        id: 4,
        question: "During which historical period did monasteries become key preservers of winemaking knowledge?",
        options: ["Ancient times (pre-500 CE)", "Medieval period (500-1500 CE)", "Renaissance (1400-1600 CE)", "Modern era (1800-present)"],
        correctAnswer: 1,
        explanation: "From 500 CE, monasteries in Burgundy and Mosel preserved and refined winemaking techniques during the Middle Ages."
      },
      {
        id: 5,
        question: "What innovation in the 17th century revolutionized wine aging and storage?",
        options: ["Steel tanks", "Glass bottles and corks", "Synthetic closures", "Concrete vessels"],
        correctAnswer: 1,
        explanation: "The introduction of glass bottles and cork closures allowed wine to age gracefully over decades."
      },
      {
        id: 6,
        question: "Which responsibility often extends a sommelier’s role beyond wine alone?",
        options: ["Winemaking", "Overseeing broader beverage programs", "Vineyard irrigation", "Producing spirits"],
        correctAnswer: 1,
        explanation: "Many sommeliers oversee holistic beverage programs including spirits, cocktails, beer, and non-alcoholics."
      },
      {
        id: 7,
        question: "Which four countries produce more than half of the world’s wine volume?",
        options: ["France, Italy, Spain, United States", "France, Germany, Chile, Australia", "Italy, Spain, Argentina, Chile", "United States, France, Italy, Australia"],
        correctAnswer: 0,
        explanation: "France, Italy, Spain, and the United States produce over 50% of global wine volume."
      },
      {
        id: 8,
        question: "What percentage of global wine production is accounted for by the top 28 wine-producing countries?",
        options: ["50%", "65%", "85%", "95%"],
        correctAnswer: 2,
        explanation: "Approximately 85% of world wine production comes from the top 28 producing countries."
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
        explanation: "Cabernet Sauvignon produces bold, full-bodied wines with robust tannins and flavors of blackcurrant, cassis, cedar, and graphite."
      },
      {
        id: 2,
        question: "Which flavor profile best characterizes Sauvignon Blanc?",
        options: ["Buttery and oaky", "Grassy and citrusy", "Sweet and floral", "Spicy and smoky"],
        correctAnswer: 1,
        explanation: "Sauvignon Blanc is renowned for vibrant acidity and grassy, citrusy notes like gooseberry and passion fruit."
      },
      {
        id: 3,
        question: "Which Spanish grape is the backbone of Rioja’s red wines, offering leather and red fruit notes?",
        options: ["Sangiovese", "Tempranillo", "Malbec", "Grenache"],
        correctAnswer: 1,
        explanation: "Tempranillo defines Rioja with leather, tobacco, red fruit flavors, enhanced by oak aging."
      },
      {
        id: 4,
        question: "What distinguishes Pinot Noir’s flavor and style from other red grape varieties?",
        options: ["High tannins and deep color", "Light body and red fruit flavors", "Spicy and full-bodied", "Sweet and jammy profile"],
        correctAnswer: 1,
        explanation: "Pinot Noir is celebrated for elegant, light to medium body with delicate tannins and red fruit flavors."
      },
      {
        id: 5,
        question: "Which white grape is called the 'chameleon' for adapting to many winemaking styles?",
        options: ["Chardonnay", "Riesling", "Viognier", "Albariño"],
        correctAnswer: 0,
        explanation: "Chardonnay adapts from crisp, mineral-driven Chablis to rich, buttery Napa styles."
      },
      {
        id: 6,
        question: "Which lesser-known red variety makes Barolo and Barbaresco?",
        options: ["Grenache", "Nebbiolo", "Touriga Nacional", "Cinsault"],
        correctAnswer: 1,
        explanation: "Nebbiolo produces structured, tannic wines with rose, tar, and cherry notes."
      },
      {
        id: 7,
        question: "Which Greek grape makes mineral-driven whites from Santorini?",
        options: ["Assyrtiko", "Moschofilero", "Xinomavro", "Agiorgitiko"],
        correctAnswer: 0,
        explanation: "Assyrtiko thrives in volcanic soils of Santorini, producing crisp, saline wines."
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
        explanation: "Terroir refers to the unique combination of soil, climate, topography, and human practices shaping a wine’s flavor."
      },
      {
        id: 2,
        question: "Which soil type is prized in Burgundy for enhancing Pinot Noir’s finesse?",
        options: ["Sandy soil", "Clay soil", "Limestone soil", "Volcanic soil"],
        correctAnswer: 2,
        explanation: "Limestone-rich soils in Burgundy provide excellent drainage and mineral complexity for Pinot Noir."
      },
      {
        id: 3,
        question: "How is climate change impacting viticulture globally?",
        options: ["Advancing harvests by 2-3 weeks", "Enabling new regions like England", "Altering wine styles with lower acidity", "All of the above"],
        correctAnswer: 3,
        explanation: "Climate change causes earlier harvests, opens new regions, and reduces acidity in many areas."
      },
      {
        id: 4,
        question: "What defines biodynamic viticulture in vineyard management?",
        options: ["Using synthetic fertilizers", "Following lunar cycles and holistic practices", "Relying solely on mechanical harvesting", "Growing grapes indoors"],
        correctAnswer: 1,
        explanation: "Biodynamic viticulture integrates organic practices with lunar cycles and holistic treatments."
      },
      {
        id: 5,
        question: "What is the effect of diurnal temperature swings on grapes?",
        options: ["Higher disease resistance", "Balance of acidity and flavor ripeness", "Increased yields", "Delayed flowering"],
        correctAnswer: 1,
        explanation: "Cool nights combined with warm days balance acidity and promote flavor development."
      },
      {
        id: 6,
        question: "Why are cover crops planted in vineyards?",
        options: ["To decrease yields", "To enrich soils and prevent erosion", "To increase water usage", "To simplify harvesting"],
        correctAnswer: 1,
        explanation: "Cover crops nurture soil health, protect from erosion, and promote biodiversity."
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
        explanation: "Red wines ferment with skins for color and tannin extraction; whites are pressed immediately to avoid skin contact."
      },
      {
        id: 2,
        question: "What does malolactic fermentation achieve in winemaking?",
        options: ["Converts sugar to alcohol", "Converts malic acid to lactic acid", "Adds sulfur dioxide for stability", "Enhances oak flavors"],
        correctAnswer: 1,
        explanation: "Malolactic fermentation softens acidity by converting sharper malic acid to softer lactic acid."
      },
      {
        id: 3,
        question: "Which method defines the production of traditional Champagne and Cava?",
        options: ["Charmat method", "Traditional method (Méthode Champenoise)", "Tank fermentation", "Carbonation injection"],
        correctAnswer: 1,
        explanation: "Traditional method induces secondary fermentation inside the bottle for fine bubbles and complexity."
      },
      {
        id: 4,
        question: "What characterizes natural winemaking practices?",
        options: ["Heavy sulfur use", "Minimal intervention with wild yeasts", "Mandatory sterile filtration", "Industrial yeast for consistency"],
        correctAnswer: 1,
        explanation: "Natural wines use minimal intervention, native yeasts, and little to no sulfur additions."
      },
      {
        id: 5,
        question: "What is the effect of lees aging on white wines?",
        options: ["Increases fruitiness", "Adds creamy, nutty, brioche flavors", "Reduces acidity", "Causes spoilage"],
        correctAnswer: 1,
        explanation: "Lees contact develops texture and complex flavors such as brioche and nuttiness."
      },
      {
        id: 6,
        question: "What is fining in winemaking?",
        options: ["Filtering out yeast", "Clarifying wine and softening tannins", "Adding sugar", "Increasing acidity"],
        correctAnswer: 1,
        explanation: "Fining agents clarify wine and smooth harsh tannins for balanced mouthfeel."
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
        explanation: "Right Bank areas Pomerol and Saint-Émilion primarily produce Merlot-based wines on clay and limestone."
      },
      {
        id: 2,
        question: "Which grape variety is Barossa Valley, Australia, most celebrated for?",
        options: ["Cabernet Sauvignon", "Shiraz", "Pinot Noir", "Chardonnay"],
        correctAnswer: 1,
        explanation: "The Barossa Valley is famous for its concentrated, spicy Shiraz wines."
      },
      {
        id: 3,
        question: "Which New Zealand region is globally acclaimed for its grassy, tropical Sauvignon Blanc?",
        options: ["Hawke’s Bay", "Central Otago", "Marlborough", "Canterbury"],
        correctAnswer: 2,
        explanation: "Marlborough produces sauvignon blanc with characteristically vibrant, grassy, and tropical notes."
      },
      {
        id: 4,
        question: "What makes ice wine production unique in Canada’s Okanagan Valley?",
        options: ["Desert climate conditions", "Grapes frozen on the vine", "Volcanic soil influence", "High-altitude vineyards"],
        correctAnswer: 1,
        explanation: "Ice wine is made from grapes naturally frozen on the vine, concentrating sugar and flavors."
      },
      {
        id: 5,
        question: "Which Italian grape dominates Tuscany’s Chianti?",
        options: ["Nebbiolo", "Cabernet Sauvignon", "Sangiovese", "Tempranillo"],
        correctAnswer: 2,
        explanation: "Sangiovese is the primary grape of Chianti, known for tart cherry and savory notes."
      },
      {
        id: 6,
        question: "Which Spanish sparkling wine uses the traditional method?",
        options: ["Txakolina", "Ribera del Duero", "Cava", "Sherry"],
        correctAnswer: 2,
        explanation: "Cava uses méthode traditionelle, primarily with Macabeo, Parellada, and Xarel-lo grapes."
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
        explanation: "The tongue detects sweet, sour, bitter, salty, and umami; spicy and astringent are sensations, not tastes."
      },
      {
        id: 2,
        question: "What is retronasal aroma in the context of wine tasting?",
        options: ["Aromas detected when swirling the glass", "Aromas perceived through sniffing", "Aromas detected via the nasal passage during tasting", "Aromas from the wine’s finish"],
        correctAnswer: 2,
        explanation: "Retronasal aroma refers to scents sensed when wine vapors travel from the mouth through the nasal passage during tasting."
      },
      {
        id: 3,
        question: "What role do tannins play in a wine’s sensory profile?",
        options: ["Add sweetness and body", "Enhance acidity and freshness", "Provide structure and astringency", "Increase alcohol warmth"],
        correctAnswer: 2,
        explanation: "Tannins give structure and an astringent, drying sensation important in red wines."
      },
      {
        id: 4,
        question: "What is the correct sequence for evaluating a wine’s characteristics?",
        options: ["Taste, smell, sight", "Sight, taste, smell", "Sight, smell, taste", "Smell, sight, taste"],
        correctAnswer: 2,
        explanation: "The evaluation sequence is sight first, then smell, and finally taste."
      },
      {
        id: 5,
        question: "Which aroma is characteristic of aged Riesling?",
        options: ["Vanilla", "Petrol", "Banana", "Black cherry"],
        correctAnswer: 1,
        explanation: "Aged Riesling often develops petrol or kerosene aromas as a signature characteristic."
      },
      {
        id: 6,
        question: "What does a long finish suggest about a wine’s quality?",
        options: ["Low balance", "Poor structure", "Higher quality and complexity", "Faulty bottle"],
        correctAnswer: 2,
        explanation: "A long finish (30+ seconds) is an indicator of superior quality."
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
        explanation: "Stable 55°F slows aging and prevents cork damage, maintaining wine quality."
      },
      {
        id: 2,
        question: "Why are cork-sealed wine bottles stored horizontally?",
        options: ["Saves cellar space", "Keeps the cork moist to prevent oxidation", "Improves label visibility", "Facilitates easier access"],
        correctAnswer: 1,
        explanation: "Horizontal storage keeps corks moist and airtight, preventing oxidation."
      },
      {
        id: 3,
        question: "What is cork taint (TCA), and how is it identified in wine?",
        options: ["Sweet aroma from sugar", "Musty, wet cardboard aroma from contaminated corks", "Vinegar-like smell from bacteria", "Rotten egg smell from sulfur"],
        correctAnswer: 1,
        explanation: "Cork taint is caused by TCA and imparts musty, wet cardboard aromas."
      },
      {
        id: 4,
        question: "Which wines benefit most from decanting before service?",
        options: ["Only white wines", "All wines equally", "Young tannic reds and aged wines with sediment", "Light, fruit-forward wines"],
        correctAnswer: 2,
        explanation: "Decanting softens young tannic reds and removes sediment in aged wines."
      },
      {
        id: 5,
        question: "What glass shape is best suited for Pinot Noir?",
        options: ["Tall Bordeaux glass", "Wide Burgundy glass", "Flute", "Small bowl glass"],
        correctAnswer: 1,
        explanation: "A wide Burgundy glass enhances Pinot Noir’s delicate aromas."
      },
      {
        id: 6,
        question: "Which storage condition most rapidly damages wine?",
        options: ["Stable temperature", "Proper humidity", "Exposure to light and vibration", "Dark, still cellar"],
        correctAnswer: 2,
        explanation: "Light exposure and vibration accelerate wine degradation."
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
        explanation: "Matching intensity creates harmony between food and wine."
      },
      {
        id: 2,
        question: "Why do high-acid wines pair effectively with rich, fatty foods?",
        options: ["They contrast sweetness", "They cut through richness", "They match intensity", "They enhance umami"],
        correctAnswer: 1,
        explanation: "Acidic wines cleanse the palate by cutting through fat."
      },
      {
        id: 3,
        question: "Which wine style is best suited for pairing with spicy cuisine?",
        options: ["High-tannin reds", "High-alcohol whites", "Off-dry wines with good acidity", "Aged, complex reds"],
        correctAnswer: 2,
        explanation: "Off-dry whites with acid soothe spice heat, while high alcohol aggravates it."
      },
      {
        id: 4,
        question: "Which pairing reflects a classic regional tradition rooted in culinary heritage?",
        options: ["Sushi with Barolo", "Fish and chips with Champagne", "Chianti with Tuscan pasta", "Curry with ice wine"],
        correctAnswer: 2,
        explanation: "Chianti with Tuscan pasta is a time-honored pairing reflective of regional tradition."
      },
      {
        id: 5,
        question: "What happens if a wine is less sweet than the dessert it accompanies?",
        options: ["The pairing enhances", "The wine tastes sour or thin", "Sweetness balances acidity", "The wine tastes fuller"],
        correctAnswer: 1,
        explanation: "A wine less sweet than dessert will taste sour, unbalanced, and thin."
      },
      {
        id: 6,
        question: "How does salt in food affect red wine tannins?",
        options: ["Enhances tannin astringency", "Softens tannins and acidity perception", "Masks fruit flavors", "Increases bitterness"],
        correctAnswer: 1,
        explanation: "Salt softens tannins and acidity, making red wines taste smoother and fruitier."
      }
    ]
  }
];

