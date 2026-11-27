const questions = [
  {
    id: "math-linear", subject: "Mathematics", track: "Science", type: "Objective", topic: "Algebra",
    prompt: "If 2x + 3 = 11, what is the value of x?",
    options: ["3", "4", "5", "7"], correct: 1,
    answer: "Subtract 3 from both sides: 2x = 8. Divide by 2, so x = 4.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "bio-photosynthesis", subject: "Biology", track: "Science", type: "Objective", topic: "Cell biology",
    prompt: "Which cell structure is the main site of photosynthesis in a green plant?",
    options: ["Mitochondrion", "Chloroplast", "Nucleus", "Cell membrane"], correct: 1,
    answer: "The chloroplast contains chlorophyll, which absorbs light energy for photosynthesis.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "chem-mixture", subject: "Chemistry", track: "Science", type: "Objective", topic: "Separation techniques",
    prompt: "Which method is most suitable for separating sand from water?",
    options: ["Filtration", "Distillation", "Chromatography", "Crystallisation"], correct: 0,
    answer: "Sand is insoluble in water and is trapped by filter paper while water passes through.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "physics-force", subject: "Physics", track: "Science", type: "Objective", topic: "Measurement",
    prompt: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Newton", "Pascal"], correct: 2,
    answer: "Force is measured in newtons (N), named after the physicist Isaac Newton.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "english-plural", subject: "English Language", track: "Arts", type: "Objective", topic: "Grammar",
    prompt: "Choose the correct plural form of “criterion.”",
    options: ["Criterions", "Criteria", "Criterias", "Criterion"], correct: 1,
    answer: "“Criteria” is the plural form of “criterion.”",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "government-arms", subject: "Government", track: "Arts", type: "Objective", topic: "Government",
    prompt: "Which arm of government is primarily responsible for interpreting laws?",
    options: ["Executive", "Legislature", "Judiciary", "Civil service"], correct: 2,
    answer: "The judiciary interprets laws and settles disputes through the courts.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "economics-cost", subject: "Economics", track: "Commercial", type: "Objective", topic: "Basic concepts",
    prompt: "The next best alternative given up when making a choice is called what?",
    options: ["Fixed cost", "Opportunity cost", "Profit", "Demand"], correct: 1,
    answer: "Opportunity cost is the value of the next best alternative forgone when a choice is made.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "accounting-equation", subject: "Accounting", track: "Commercial", type: "Objective", topic: "Accounting equation",
    prompt: "Which equation is the foundation of double-entry bookkeeping?",
    options: ["Assets = Capital − Liabilities", "Assets = Liabilities + Capital", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"],
    correct: 1, answer: "The accounting equation is Assets = Liabilities + Capital (or owner's equity).",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "math-quadratic", subject: "Mathematics", track: "Science", type: "Theory", topic: "Algebra",
    prompt: "Solve the equation x² − 5x + 6 = 0. Show your working.",
    answer: "Factorise: x² − 5x + 6 = (x − 2)(x − 3) = 0. Therefore x = 2 or x = 3.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "bio-skeleton", subject: "Biology", track: "Science", type: "Theory", topic: "Support and movement",
    prompt: "State two functions of the human skeleton.",
    answer: "Any two: it supports the body, protects internal organs, provides attachment for muscles, or helps movement.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "chem-change", subject: "Chemistry", track: "Science", type: "Theory", topic: "Matter",
    prompt: "Give one difference between a physical change and a chemical change.",
    answer: "A physical change does not produce a new substance and is often reversible; a chemical change produces one or more new substances.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "physics-speed", subject: "Physics", track: "Science", type: "Theory", topic: "Motion",
    prompt: "A learner walks 120 m in 60 s. Calculate the learner’s average speed.",
    answer: "Average speed = distance ÷ time = 120 m ÷ 60 s = 2 m/s.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "government-arms-theory", subject: "Government", track: "Arts", type: "Theory", topic: "Government",
    prompt: "Name the three main arms of government.",
    answer: "The three main arms are the legislature, the executive, and the judiciary.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "economics-scarcity-theory", subject: "Economics", track: "Commercial", type: "Theory", topic: "Basic concepts",
    prompt: "Explain what economists mean by scarcity.",
    answer: "Scarcity means that resources are limited while people's wants are many, so choices must be made about how resources are used.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "commerce-trade", subject: "Commerce", track: "Commercial", type: "Objective", topic: "Trade",
    prompt: "What is the main purpose of a wholesaler in the chain of distribution?",
    options: ["Sell goods directly to consumers in small quantities", "Buy in bulk from producers and sell to retailers", "Manufacture raw materials", "Transport passengers"],
    correct: 1, answer: "A wholesaler buys goods in large quantities, usually from producers, and sells smaller quantities to retailers.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  },
  {
    id: "literature-character", subject: "Literature", track: "Arts", type: "Objective", topic: "Literary terms",
    prompt: "What is the term for the sequence of events in a story?",
    options: ["Setting", "Plot", "Theme", "Mood"], correct: 1,
    answer: "Plot is the sequence of connected events that make up a story.",
    exams: ["WAEC", "NECO", "JAMB", "GCSE"]
  }
];

const subjects = [
  { name: "Mathematics", track: "Science", icon: "∑", color: "#f0edff", ink: "#8066df" },
  { name: "English Language", track: "Arts", icon: "Aa", color: "#fff1e9", ink: "#e18b60" },
  { name: "Biology", track: "Science", icon: "❋", color: "#eaf7ef", ink: "#45a878" },
  { name: "Chemistry", track: "Science", icon: "⚗", color: "#eaf4ff", ink: "#5294cd" },
  { name: "Physics", track: "Science", icon: "ϟ", color: "#fff4df", ink: "#d59e43" },
  { name: "Government", track: "Arts", icon: "⌂", color: "#f5edff", ink: "#9870d7" },
  { name: "Economics", track: "Commercial", icon: "↗", color: "#e9f7f3", ink: "#48a78d" },
  { name: "Accounting", track: "Commercial", icon: "▤", color: "#fff0f2", ink: "#d7798c" },
  { name: "Commerce", track: "Commercial", icon: "◈", color: "#fff3e8", ink: "#d99152" },
  { name: "Literature", track: "Arts", icon: "❝", color: "#f1efff", ink: "#8071d0" }
];

const subjectConcepts = {
  Mathematics: [
    "Integer|A whole number that may be positive, negative, or zero|Using −3 to represent a temperature below zero|Integers help describe quantities in everyday calculations.",
    "Fraction|A number representing part of a whole|Three out of four equal pieces is 3/4|Fractions express parts and ratios precisely.",
    "Percentage|A fraction expressed out of one hundred|25% means 25 out of every 100|Percentages make comparisons and discounts easier.",
    "Ratio|A comparison of two quantities by division|A ratio of 2:3 compares two red objects with three blue ones|Ratios are used to compare quantities and scale recipes.",
    "Variable|A letter or symbol representing an unknown or changing value|In 4x + 1, x is the variable|Variables help represent unknown quantities in formulas.",
    "Coefficient|The numerical factor multiplying a variable|In 7y, the coefficient of y is 7|Coefficients show how many units of a variable are present.",
    "Equation|A mathematical statement that two expressions are equal|x + 5 = 12 is an equation|Equations help find unknown values.",
    "Factor|A number or expression that divides another exactly|3 and 4 are factors of 12|Factors are used to simplify and solve expressions.",
    "Prime number|A whole number greater than one with exactly two factors|7 is prime because only 1 and 7 divide it exactly|Prime numbers are the building blocks of whole-number factors.",
    "Angle|The amount of turn between two lines meeting at a point|A right angle measures 90 degrees|Angles describe turns and are used in geometric designs.",
    "Perimeter|The total distance around a two-dimensional shape|A square of side 4 cm has perimeter 16 cm|Perimeter helps calculate boundary lengths.",
    "Area|The amount of surface covered by a two-dimensional shape|A rectangle 3 cm by 5 cm has area 15 cm²|Area is used to measure surfaces such as floors and fields.",
    "Mean|The sum of a set of values divided by the number of values|The mean of 2, 4, and 6 is 4|The mean summarizes the average of a data set.",
    "Probability|A measure of how likely an event is to happen|The chance of heads on a fair coin is 1/2|Probability helps describe uncertainty and risk.",
    "Coordinate|A number or ordered pair locating a point|The point (2, 3) is two units across and three units up|Coordinates locate positions on graphs and maps."
  ],
  "English Language": [
    "Noun|A word that names a person, place, thing, or idea|Teacher, Lagos, book, and kindness are nouns|Nouns identify the people and things a sentence discusses.",
    "Verb|A word that expresses an action or state|In “The bird flies,” flies is the verb|Verbs tell what a subject does or is.",
    "Adjective|A word that describes or gives more information about a noun|In “a bright lamp,” bright is an adjective|Adjectives make descriptions more precise.",
    "Adverb|A word that modifies a verb, adjective, or another adverb|In “She spoke softly,” softly is an adverb|Adverbs show how, when, or where an action happens.",
    "Pronoun|A word used in place of a noun|She replaces the name of a girl in a sentence|Pronouns avoid unnecessary repetition of nouns.",
    "Preposition|A word that shows a relationship such as place, time, or direction|In “The bag is under the desk,” under is a preposition|Prepositions explain relationships between words.",
    "Conjunction|A word that joins words, phrases, or clauses|And joins two ideas in “tea and bread”|Conjunctions connect ideas smoothly.",
    "Tense|The verb form that indicates the time of an action|“Walked” indicates a past action|Tense helps readers understand when events happen.",
    "Subject-verb agreement|The grammatical matching of a subject with its verb|“The pupil writes” uses a singular subject and verb|Agreement makes sentences grammatically clear.",
    "Synonym|A word with the same or a similar meaning as another word|“Begin” is a synonym of “start”|Synonyms add variety without changing the intended meaning.",
    "Antonym|A word with an opposite meaning to another word|“Ancient” is an antonym of “modern”|Antonyms help express contrast.",
    "Phrase|A group of related words without a complete subject-verb idea|“Under the old bridge” is a phrase|Phrases add detail to sentences.",
    "Clause|A group of words containing a subject and a verb|“The rain stopped” is a clause|Clauses form the building blocks of complex sentences.",
    "Punctuation|Marks used to organize writing and show pauses or meaning|A full stop marks the end of a statement|Punctuation helps readers interpret sentences correctly.",
    "Inference|A conclusion drawn from clues and evidence in a text|A reader infers a character is tired from their yawning|Inference helps readers understand ideas that are not stated directly."
  ],
  Biology: [
    "Cell|The smallest unit capable of carrying out life processes|A cheek cell is one cell from the human body|Cells form the basic structure of living organisms.",
    "Nucleus|The cell structure that contains genetic material and controls activities|A typical animal cell has a nucleus surrounded by cytoplasm|The nucleus stores instructions used by the cell.",
    "Cell membrane|A selectively permeable boundary around a cell|It allows some substances to enter a cell and others to leave|It helps regulate what moves into and out of cells.",
    "Cytoplasm|The jelly-like material inside a cell where many reactions occur|Many cell reactions take place in the cytoplasm|It supports cell structures and provides a place for reactions.",
    "Chlorophyll|The green pigment that absorbs light energy in plants|Chlorophyll gives many leaves their green colour|It captures light energy needed for photosynthesis.",
    "Photosynthesis|The process by which green plants use light to make glucose from carbon dioxide and water|A plant makes glucose in its leaves in sunlight|It stores light energy as chemical energy in food.",
    "Respiration|The process that releases energy from food in living cells|Muscle cells respire to release energy for movement|It supplies energy for life processes.",
    "Diffusion|The net movement of particles from a higher to a lower concentration|A smell spreads through a room from its source|It allows substances to move down a concentration gradient.",
    "Osmosis|The movement of water through a selectively permeable membrane|Water enters a plant root cell through its membrane|It helps cells gain or lose water.",
    "Tissue|A group of similar cells working together for a function|Muscle tissue contains cells adapted for contraction|Tissues combine to perform specialized jobs.",
    "Organ|A body structure made of different tissues working together|The heart contains tissues that pump blood|Organs carry out important body functions.",
    "Habitat|The natural place where an organism lives|A pond is a habitat for frogs and aquatic plants|Habitats provide organisms with resources and shelter.",
    "Producer|An organism that makes its own food, usually using light energy|Green grass is a producer in a food chain|Producers supply energy to other organisms.",
    "Consumer|An organism that obtains energy by eating other organisms|A goat is a consumer when it feeds on grass|Consumers transfer energy through food chains.",
    "Food chain|A sequence showing how energy passes between organisms through feeding|Grass → grasshopper → frog shows a food chain|Food chains show feeding relationships in an ecosystem."
  ],
  Chemistry: [
    "Atom|The smallest particle of an element that retains its chemical properties|A helium atom contains protons, neutrons, and electrons|Atoms are the basic units from which matter is built.",
    "Element|A pure substance made of only one kind of atom|Copper is an element made of copper atoms|Elements are the simplest substances in chemical classification.",
    "Compound|A substance formed when different elements chemically combine in fixed proportions|Water is a compound of hydrogen and oxygen|Compounds have properties different from their constituent elements.",
    "Mixture|Two or more substances physically combined without a fixed ratio|Air is a mixture of several gases|Mixtures can often be separated by physical methods.",
    "Solute|The substance that dissolves in a solvent|Sugar is the solute in sweetened water|A solute forms part of a solution.",
    "Solvent|The substance that dissolves a solute|Water is the solvent in salt water|Solvents help dissolve and distribute other substances.",
    "Solution|A uniform mixture formed when a solute dissolves in a solvent|Salt water is a solution|Solutions provide an even mixture of substances.",
    "Filtration|A method using a porous barrier to separate an insoluble solid from a liquid|Filter paper separates sand from water|Filtration separates suspended solids from fluids.",
    "Evaporation|The change of a liquid into vapour at its surface|Water evaporates from a puddle on a warm day|Evaporation can recover a dissolved solid from a solution.",
    "Distillation|A separation method involving evaporation followed by condensation|Pure water can be collected from salt water by distillation|It separates liquids or recovers a solvent based on boiling points.",
    "Acid|A substance that produces hydrogen ions in aqueous solution|Vinegar contains acetic acid|Acids react with bases and change indicators.",
    "Base|A substance that neutralizes an acid; soluble bases are called alkalis|Sodium hydroxide is a soluble base|Bases are used in neutralization and cleaning products.",
    "Indicator|A substance that changes colour to show whether a solution is acidic or alkaline|Litmus turns red in an acidic solution|Indicators help identify the nature of solutions.",
    "Oxidation|A chemical process involving gain of oxygen or loss of electrons|Iron rusting involves oxidation|Oxidation explains reactions such as rusting and combustion.",
    "Conservation of mass|The principle that matter is not created or destroyed in a chemical reaction|A sealed reaction vessel has the same total mass before and after reaction|It helps balance chemical equations and account for reactants."
  ],
  Physics: [
    "Distance|The total length of the path travelled|Walking 3 m forward and 2 m back covers 5 m of distance|Distance measures the length of a journey.",
    "Displacement|The straight-line change in position in a specified direction|Moving 3 m forward then 2 m back gives 1 m forward displacement|Displacement describes both change in position and direction.",
    "Speed|The distance travelled per unit time|A cyclist covers 100 m in 20 s at 5 m/s|Speed compares how quickly distances are covered.",
    "Velocity|The rate of change of displacement in a specified direction|A car travelling north at 10 m/s has a velocity|Velocity includes direction as well as rate of motion.",
    "Acceleration|The rate at which velocity changes with time|A car speeding up from rest is accelerating|Acceleration describes changes in motion.",
    "Force|A push or pull that can change an object's motion or shape|A kick applies a force to a stationary ball|Forces explain changes in movement and shape.",
    "Mass|The amount of matter in an object|A balance can compare the mass of two objects|Mass is a measure of matter and is measured in kilograms.",
    "Weight|The gravitational force acting on an object|An object's weight on Earth is the gravitational pull on its mass|Weight describes the effect of gravity on an object.",
    "Energy|The capacity to do work or cause change|A raised stone has gravitational potential energy|Energy transfers explain changes in physical systems.",
    "Work|Energy transferred when a force moves an object through a distance|Lifting a box transfers energy by doing work against gravity|Work measures energy transferred by a force.",
    "Power|The rate of doing work or transferring energy|A powerful motor transfers energy quickly|Power compares how quickly work is done.",
    "Friction|A force that opposes motion between surfaces in contact|Friction between shoes and ground helps prevent slipping|Friction affects motion and can provide grip.",
    "Density|Mass per unit volume|An object with mass 20 g and volume 10 cm³ has density 2 g/cm³|Density helps predict whether substances float or sink.",
    "Pressure|Force acting per unit area|A sharp pin creates high pressure on a small area|Pressure explains effects of forces on surfaces and fluids.",
    "Electric current|The rate of flow of electric charge|A current flows through a lamp in a closed circuit|Current describes the movement of charge in circuits."
  ],
  Government: [
    "Constitution|The fundamental rules and principles by which a state is governed|A country's constitution may set out citizens' rights|A constitution defines powers and limits government authority.",
    "Democracy|A system in which people participate in choosing or influencing their government|Citizens choose representatives in an election|Democracy gives citizens a role in public decision-making.",
    "Sovereignty|The supreme authority of a state to govern itself|An independent state makes its own laws|Sovereignty describes a state's independence and authority.",
    "Citizenship|The legal membership of a person in a state, with rights and duties|A citizen may vote if they meet legal requirements|Citizenship defines a person's formal relationship with a state.",
    "Franchise|The legal right to vote in an election|A qualified adult uses the franchise to choose a representative|Voting allows citizens to participate in selecting leaders.",
    "Legislature|The arm of government responsible for making laws|A parliament debates and passes bills|The legislature represents citizens in law-making.",
    "Executive|The arm of government responsible for implementing laws and policies|A ministry carries out government policy|The executive administers public affairs.",
    "Judiciary|The arm of government that interprets laws and settles legal disputes|A court interprets the law in a case|The judiciary upholds justice and the rule of law.",
    "Rule of law|The principle that everyone, including leaders, is subject to the law|A public official can be tried under the same law as others|It limits arbitrary power and supports equal treatment.",
    "Federalism|A system that divides powers between central and regional governments|A constitution assigns some responsibilities to states and others to the centre|It allows different levels of government to share authority.",
    "Election|A formal process in which voters choose candidates or decide an issue|Voters cast ballots to select a local representative|Elections provide a peaceful method of choosing leaders.",
    "Political party|An organized group seeking political power through elections|A party presents candidates and a policy programme|Parties organize political participation and offer policy choices.",
    "Civil service|The permanent public workforce that helps implement government policy|A ministry's administrative staff serve successive governments|It provides continuity in public administration.",
    "Pressure group|An organization seeking to influence public policy without directly taking power|A workers' association campaigns for safer workplaces|Pressure groups bring shared interests to public attention.",
    "Human rights|Basic freedoms and protections belonging to people|Freedom of expression is a human right|Rights protect dignity and liberty."
  ],
  Economics: [
    "Scarcity|The condition in which limited resources cannot satisfy all human wants|A family has limited income but many possible needs|Scarcity makes choice necessary.",
    "Choice|The selection of one option from available alternatives|A student chooses between buying a book or a snack|Choice is the response to scarcity.",
    "Opportunity cost|The value of the next best alternative forgone when a choice is made|If study is chosen over a game, the forgone game is an opportunity cost|It reveals the real cost of making a choice.",
    "Demand|The quantity of a good consumers are willing and able to buy at different prices|More people may buy a product when its price falls|Demand helps explain consumer behaviour and market prices.",
    "Supply|The quantity of a good producers are willing and able to sell at different prices|A farmer offers more produce when prices make production worthwhile|Supply describes producers' contribution to a market.",
    "Market|An arrangement through which buyers and sellers exchange goods or services|A village market brings traders and customers together|Markets enable exchange and price formation.",
    "Price|The amount of money paid for a good or service|A buyer pays 500 naira for a notebook|Prices communicate information about value and scarcity.",
    "Production|The creation of goods or provision of services to satisfy wants|A bakery turns ingredients into bread|Production creates goods and services people can use.",
    "Consumption|The use of goods and services to satisfy wants|A household consumes electricity by using appliances|Consumption is the final use of many goods and services.",
    "Factors of production|The resources used to produce goods and services|Land, labour, capital, and enterprise contribute to output|They identify the main inputs used in production.",
    "Labour|Human physical or mental effort used in production|A mechanic repairs a vehicle using skilled labour|Labour contributes skills and effort to producing output.",
    "Capital|Man-made assets used to produce other goods and services|A sewing machine helps a tailor produce clothes|Capital can improve productive capacity.",
    "Inflation|A sustained rise in the general level of prices over time|A basket of everyday goods costs more than before|Inflation affects purchasing power and living costs.",
    "Taxation|Compulsory payments collected by government from people or businesses|Income tax is paid according to applicable rules|Taxes help fund public services.",
    "Budget|A plan of expected income and expenditure for a period|A family lists its monthly income and planned spending|Budgets help people and governments manage resources."
  ],
  Accounting: [
    "Asset|A resource controlled by a business that has economic value|Cash in a business bank account is an asset|Assets are resources available to support business operations.",
    "Liability|An amount a business owes to another party|An unpaid supplier invoice is a liability|Liabilities record obligations that must be settled.",
    "Capital|The owner's investment in a business|Money introduced by an owner increases business capital|Capital represents the owner's claim in the business.",
    "Drawings|Cash or goods taken by an owner for personal use|An owner removes cash from the business for private spending|Drawings keep personal withdrawals separate from business expenses.",
    "Revenue|Income earned from ordinary business activities|A shop earns revenue by selling goods|Revenue measures income generated by business operations.",
    "Expense|A cost incurred to earn revenue or operate a business|Rent paid for a shop is an expense|Expenses help determine whether a business made a profit.",
    "Debit|The left-hand side of an account in double-entry bookkeeping|An increase in an asset is normally recorded on the debit side|Debit and credit entries keep account records balanced.",
    "Credit|The right-hand side of an account in double-entry bookkeeping|An increase in capital is normally recorded on the credit side|Credit and debit entries record the two sides of transactions.",
    "Ledger|The main book containing individual accounts|A cash account can be maintained in the ledger|Ledgers organize transactions by account.",
    "Journal|A book of original entry where transactions are first recorded|A dated credit purchase is first recorded in the appropriate journal|Journals provide a chronological record of transactions.",
    "Trial balance|A list of ledger balances used to check whether total debits equal total credits|Equal debit and credit columns give an arithmetical check|It helps identify some posting errors before preparing statements.",
    "Balance sheet|A statement showing assets, liabilities, and capital at a particular date|A business prepares one at the end of its financial year|It summarizes a business's financial position.",
    "Profit|The excess of revenue over expenses for a period|Revenue of 80,000 minus expenses of 60,000 gives profit of 20,000|Profit indicates whether income exceeded costs.",
    "Depreciation|The gradual allocation of an asset's depreciable cost over its useful life|A vehicle loses value as it is used over several years|It recognizes the use of a long-term asset over time.",
    "Double entry|A system recording each transaction in at least two accounts|A cash sale affects both cash and sales accounts|It helps maintain the accounting equation and complete records."
  ],
  Commerce: [
    "Trade|The buying and selling of goods and services|A shop buys rice from a supplier and sells it to customers|Trade enables goods to move between buyers and sellers.",
    "Home trade|Trade carried out within the boundaries of one country|A trader in Kano sells goods to a shop in Lagos|It supports exchange among regions of one country.",
    "Foreign trade|The exchange of goods and services between different countries|A business imports machinery from another country|It allows countries to exchange goods internationally.",
    "Wholesaler|A trader who buys goods in bulk and resells them, usually to retailers|A wholesaler supplies cartons of soap to neighbourhood shops|Wholesalers connect manufacturers with retailers.",
    "Retailer|A trader who sells goods in small quantities to final consumers|A local shop sells one bar of soap to a customer|Retailers make goods accessible to consumers.",
    "Producer|A person or business that makes goods or provides services|A farmer grows maize for sale|Producers create the goods and services used in an economy.",
    "Consumer|A person who buys or uses goods and services to satisfy wants|A student uses a purchased exercise book|Consumers create demand for goods and services.",
    "Advertising|Communication intended to inform or persuade people about a product or service|A radio message announces a new product|Advertising helps customers learn about products.",
    "Insurance|A contract providing financial protection against specified risks in return for a premium|A business insures its stock against covered losses|Insurance helps individuals and businesses manage risk.",
    "Transport|The movement of people or goods from one place to another|A lorry carries farm produce to a city market|Transport connects producers, sellers, and customers.",
    "Warehousing|The storage of goods before they are needed or sold|Grain is stored safely until it is taken to market|Warehousing helps balance supply over time.",
    "Banking|Financial services that include keeping deposits and providing payment facilities|A customer deposits savings in a bank account|Banks help people store and transfer money.",
    "Communication|The exchange of information between people or organizations|A supplier confirms an order by email|Communication helps businesses coordinate transactions.",
    "E-commerce|The buying and selling of goods or services using electronic networks|A customer orders a book through an online shop|It allows transactions to take place through digital channels.",
    "Division of labour|The splitting of production into specialized tasks performed by different workers|One worker assembles a part while another packages the product|Specialization can increase workers' skill and output."
  ],
  Literature: [
    "Plot|The sequence and arrangement of events in a story|A mystery reveals clues before explaining the crime|Plot gives a literary work its structure.",
    "Setting|The time and place in which a literary work occurs|A story may take place in a village during a drought|Setting shapes the atmosphere and circumstances of a story.",
    "Character|A person or figure represented in a literary work|A novel may follow a young student as its central figure|Characters carry actions and ideas within a work.",
    "Theme|A central idea or message explored in a literary work|A story may explore the consequences of greed|Themes help readers consider a work's deeper meaning.",
    "Conflict|A struggle between opposing forces in a literary work|A character struggles between family duty and personal ambition|Conflict creates tension and drives events.",
    "Protagonist|The main character whose experiences often drive the story|The reader follows the central character's choices|The protagonist gives a story its main point of view.",
    "Antagonist|A character or force opposing the protagonist|A rival challenges the main character's goal|The antagonist creates opposition and conflict.",
    "Imagery|Descriptive language that appeals to the senses|A writer describes warm bread filling a room with a rich smell|Imagery helps readers picture or sense a scene.",
    "Simile|A comparison using words such as “like” or “as”|“The child ran like the wind” is a simile|Similes make descriptions vivid through comparison.",
    "Metaphor|A direct comparison that describes one thing as another|“Time is a thief” is a metaphor|Metaphors communicate ideas through imaginative comparison.",
    "Personification|Giving human qualities or actions to something non-human|“The leaves danced” gives leaves a human action|Personification can make descriptions more expressive.",
    "Irony|A contrast between expectation and what actually happens or is meant|A fire station burns down in an unexpected twist|Irony can create humour, surprise, or criticism.",
    "Tone|The writer's or speaker's attitude conveyed through language|Formal word choices can create a serious tone|Tone helps readers recognize attitude and mood.",
    "Dialogue|Spoken exchange between characters in a literary work|Two characters discuss their plans in a play|Dialogue reveals character and advances events.",
    "Stage direction|An instruction in a play indicating action, movement, or delivery|“[She exits quietly.]” guides an actor's movement|Stage directions help performers and readers imagine a performance."
  ]
};

function createChoices(correctText, distractors, seed) {
  const alternatives = [...new Set(distractors.filter((choice) => choice !== correctText))].slice(0, 3);
  while (alternatives.length < 3) alternatives.push(`Another possible answer ${alternatives.length + 1}`);
  const correctIndex = seed % 4;
  const options = alternatives;
  options.splice(correctIndex, 0, correctText);
  return { options, correct: correctIndex };
}

function createGeneratedBank() {
  const seeds = [...questions];
  subjects.forEach(({ name: subject, track }) => {
    const concepts = (subjectConcepts[subject] || []).map((line) => {
      const [term, meaning, example, importance] = line.split("|");
      return { term, meaning, example, importance };
    });
    const subjectSeeds = seeds.filter((question) => question.subject === subject);
    const seedObjective = subjectSeeds.find((question) => question.type === "Objective");
    const seedTheory = subjectSeeds.find((question) => question.type === "Theory");
    const otherTerms = concepts.map((concept) => concept.term);
    const generatedObjectives = [];

    concepts.forEach((concept, index) => {
      const definitionChoices = createChoices(concept.term, otherTerms, index);
      generatedObjectives.push({
        id: `${subject}-definition-${index + 1}`, subject, track, type: "Objective", topic: concept.term,
        prompt: `Which term is described by this definition: ${concept.meaning}?`,
        ...definitionChoices, answer: `${concept.term}: ${concept.meaning}`,
        exams: ["WAEC", "NECO", "JAMB", "GCSE"], originalPractice: true
      });

      const exampleChoices = createChoices(concept.term, otherTerms, index + 1);
      generatedObjectives.push({
        id: `${subject}-example-${index + 1}`, subject, track, type: "Objective", topic: concept.term,
        prompt: `Which term is best illustrated by this example: ${concept.example}?`,
        ...exampleChoices, answer: `${concept.term}: ${concept.meaning}`,
        exams: ["WAEC", "NECO", "JAMB", "GCSE"], originalPractice: true
      });
    });

    concepts.slice(0, 4).forEach((concept, index) => {
      const importanceChoices = createChoices(concept.importance, concepts.map((item) => item.importance), index + 2);
      generatedObjectives.push({
        id: `${subject}-importance-${index + 1}`, subject, track, type: "Objective", topic: concept.term,
        prompt: `What is one importance of ${concept.term.toLowerCase()}?`,
        ...importanceChoices, answer: concept.importance,
        exams: ["WAEC", "NECO", "JAMB", "GCSE"], originalPractice: true
      });
    });

    if (!seedObjective) throw new Error(`Missing objective starter question for ${subject}.`);
    questions.push(...generatedObjectives.slice(0, 34));

    let theoryConcepts = concepts;
    if (seedTheory) {
      const followUpConcept = concepts[0];
      seedTheory.prompt = "Answer both parts.";
      seedTheory.subQuestions = [
        { prompt: seedTheory.prompt === "Answer both parts." ? seedTheory.topic : seedTheory.prompt, answer: seedTheory.answer },
        { prompt: `Give one example or application of ${followUpConcept.term.toLowerCase()}.`, answer: followUpConcept.example }
      ];
      seedTheory.subQuestions[0].prompt = {
        "math-quadratic": "Solve x² − 5x + 6 = 0 and show your working.",
        "bio-skeleton": "State two functions of the human skeleton.",
        "chem-change": "State one difference between a physical change and a chemical change.",
        "physics-speed": "A learner walks 120 m in 60 s. Calculate the average speed.",
        "government-arms-theory": "Name the three main arms of government.",
        "economics-scarcity-theory": "Explain what economists mean by scarcity."
      }[seedTheory.id];
      theoryConcepts = concepts.slice(1);
    }

    theoryConcepts.forEach((concept, index) => {
      questions.push({
        id: `${subject}-theory-${index + 1}`, subject, track, type: "Theory", topic: concept.term,
        prompt: "Answer both parts.",
        subQuestions: [
          { prompt: `a) Define or explain ${concept.term.toLowerCase()}.`, answer: concept.meaning },
          { prompt: `b) Give one example or application of ${concept.term.toLowerCase()}.`, answer: concept.example }
        ],
        exams: ["WAEC", "NECO", "JAMB", "GCSE"], originalPractice: true
      });
    });

    const subjectQuestions = questions.filter((question) => question.subject === subject);
    const objectiveCount = subjectQuestions.filter((question) => question.type === "Objective").length;
    const theoryCount = subjectQuestions.filter((question) => question.type === "Theory").length;
    if (objectiveCount !== 35 || theoryCount !== 15 || subjectQuestions.length !== 50) {
      throw new Error(`Question bank for ${subject} must contain 35 objective and 15 theory questions.`);
    }
  });
  if (new Set(questions.map((question) => question.id)).size !== questions.length) {
    throw new Error("Question IDs must be unique.");
  }
}

createGeneratedBank();

const storageKey = "studynest-progress-v1";
const timedTestKey = "studynest-timed-test-v1";
const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
const savedTest = JSON.parse(localStorage.getItem(timedTestKey) || "null");
const progress = {
  answered: stored.answered && typeof stored.answered === "object" ? stored.answered : {},
  saved: Array.isArray(stored.saved) ? stored.saved : [],
  streak: Number.isFinite(stored.streak) ? stored.streak : 0,
  lastStudyDate: typeof stored.lastStudyDate === "string" ? stored.lastStudyDate : "",
  dailyDate: typeof stored.dailyDate === "string" ? stored.dailyDate : "",
  dailyAnswered: Number.isFinite(stored.dailyAnswered) ? stored.dailyAnswered : 0
};
let timedTest = savedTest && Array.isArray(savedTest.questionIds) && savedTest.answers && Number.isFinite(savedTest.startedAt)
  ? savedTest
  : null;
let visibleCount = timedTest ? timedTest.questionIds.length : 5;
let toastTimer;
let timerInterval;
const questionList = document.getElementById("question-list");
const examFilter = document.getElementById("exam-filter");
const subjectFilter = document.getElementById("subject-filter");
const typeFilter = document.getElementById("type-filter");
const searchInput = document.getElementById("search-input");

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function persistTimedTest() {
  if (timedTest) localStorage.setItem(timedTestKey, JSON.stringify(timedTest));
  else localStorage.removeItem(timedTestKey);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function recordDailyAttempt() {
  const today = dateKey(new Date());
  if (progress.dailyDate !== today) progress.dailyAnswered = 0;
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.streak = progress.lastStudyDate === dateKey(yesterday) ? progress.streak + 1 : 1;
    progress.lastStudyDate = today;
  }
  progress.dailyDate = today;
  progress.dailyAnswered += 1;
}

function getFilteredQuestions() {
  if (timedTest) {
    return timedTest.questionIds.map((id) => questions.find((question) => question.id === id)).filter(Boolean);
  }
  const exam = examFilter.value;
  const subject = subjectFilter.value;
  const type = typeFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  return questions.filter((question) => {
    const matchesExam = exam === "All" || question.exams.includes(exam);
    const matchesSubject = subject === "All" || question.subject === subject;
    const matchesType = type === "All" || question.type === type;
    const matchesSearch = !query || [question.prompt, question.subject, question.topic, question.track]
      .some((value) => value.toLowerCase().includes(query));
    return matchesExam && matchesSubject && matchesType && matchesSearch;
  });
}

function renderQuestion(question, index) {
  const article = document.createElement("article");
  article.className = "question-card";
  article.dataset.questionId = question.id;
  let selectedIndex = null;
  const isTimedQuestion = Boolean(timedTest && timedTest.questionIds.includes(question.id));
  const previousAttempt = isTimedQuestion ? timedTest.answers[question.id] : progress.answered[question.id];
  const meta = document.createElement("div");
  meta.className = "question-meta";
  meta.innerHTML = `<span class="tag">${question.subject}</span><span class="tag tag-type">${question.type}</span><span class="tag tag-track">${question.track}</span><span class="question-number">Q${index + 1}</span>`;
  const prompt = document.createElement("p");
  prompt.className = "question-text";
  prompt.textContent = question.prompt;
  article.append(meta, prompt);

  if (question.type === "Objective") {
    const options = document.createElement("div");
    options.className = "options-list";
    question.options.forEach((option, optionIndex) => {
      const optionEl = document.createElement("button");
      optionEl.type = "button";
      optionEl.className = "option option-button";
      optionEl.innerHTML = `<b>${String.fromCharCode(65 + optionIndex)}.</b> `;
      optionEl.append(document.createTextNode(option));
      if (previousAttempt && previousAttempt.selected === optionIndex) optionEl.classList.add(previousAttempt.correct ? "correct" : "incorrect");
      if (previousAttempt && optionIndex === question.correct) optionEl.classList.add("correct");
      optionEl.disabled = Boolean(previousAttempt);
      optionEl.addEventListener("click", () => {
        selectedIndex = optionIndex;
        options.querySelectorAll(".option-button").forEach((button) => button.classList.remove("selected"));
        optionEl.classList.add("selected");
      });
      options.append(optionEl);
    });
    article.append(options);
  } else {
    const parts = document.createElement("div");
    parts.className = "theory-parts";
    (question.subQuestions || []).forEach((subQuestion, partIndex) => {
      const wrapper = document.createElement("div");
      wrapper.className = "theory-part";
      const label = document.createElement("label");
      const inputId = `${question.id}-part-${partIndex + 1}`;
      label.htmlFor = inputId;
      label.textContent = subQuestion.prompt;
      const textarea = document.createElement("textarea");
      textarea.id = inputId;
      textarea.dataset.partIndex = partIndex;
      textarea.placeholder = "Write your answer here...";
      textarea.value = previousAttempt && previousAttempt.responses
        ? previousAttempt.responses[partIndex] || ""
        : isTimedQuestion && timedTest.drafts[question.id]
          ? timedTest.drafts[question.id][partIndex] || ""
          : "";
      textarea.disabled = Boolean(previousAttempt);
      textarea.addEventListener("input", () => {
        if (!isTimedQuestion || previousAttempt) return;
        if (!timedTest.drafts[question.id]) timedTest.drafts[question.id] = [];
        timedTest.drafts[question.id][partIndex] = textarea.value;
        persistTimedTest();
      });
      wrapper.append(label, textarea);
      parts.append(wrapper);
    });
    article.append(parts);
  }

  const answer = document.createElement("div");
  answer.className = "answer-area";
  if (previousAttempt) answer.classList.add("visible");
  if (question.type === "Objective" && previousAttempt) {
    answer.innerHTML = `<strong>${previousAttempt.correct ? "Correct!" : "Answer:"}</strong> ${question.options[question.correct]}. ${question.answer}`;
  } else if (question.type === "Theory") {
    const title = document.createElement("strong");
    title.textContent = "Suggested answers:";
    answer.append(title);
    (question.subQuestions || []).forEach((subQuestion, partIndex) => {
      const answerLine = document.createElement("p");
      answerLine.textContent = `${String.fromCharCode(97 + partIndex)}) ${subQuestion.answer}`;
      answer.append(answerLine);
    });
  }
  article.append(answer);

  const actions = document.createElement("div");
  actions.className = "question-actions";
  const reveal = document.createElement("button");
  reveal.type = "button";
  reveal.className = "show-answer";
  reveal.textContent = question.type === "Objective"
    ? previousAttempt ? "Answer checked" : "Choose an option above"
    : answer.classList.contains("visible") ? "Hide suggested answers" : "View suggested answers →";
  if (question.type === "Objective" && !previousAttempt) {
    reveal.textContent = "Check my answer →";
    reveal.addEventListener("click", () => {
      if (selectedIndex === null) {
        showToast("Choose an option before checking your answer.");
        return;
      }
      const isCorrect = selectedIndex === question.correct;
      submitQuestionAnswer(question, { correct: isCorrect, selected: selectedIndex });
      showToast(isCorrect ? "That’s right! Nice work." : "Good try! Review the suggested answer.");
    });
  } else if (question.type === "Theory") {
    reveal.addEventListener("click", () => {
      const isVisible = answer.classList.toggle("visible");
      reveal.textContent = isVisible ? "Hide suggested answers" : "View suggested answers →";
    });
  } else {
    reveal.disabled = true;
  }
  actions.append(reveal);

  if (question.type === "Theory") {
    const complete = document.createElement("button");
    complete.type = "button";
    complete.className = "show-answer";
    complete.textContent = previousAttempt ? "Completed" : isTimedQuestion ? "Submit both answers →" : "Mark both parts complete";
    complete.disabled = Boolean(previousAttempt);
    complete.addEventListener("click", () => {
      const responses = [...article.querySelectorAll("textarea")].map((textarea) => textarea.value.trim());
      if (responses.length !== 2 || responses.some((response) => !response)) {
        showToast("Answer both theory parts before submitting.");
        return;
      }
      submitQuestionAnswer(question, { completed: true, responses });
      showToast("Both theory parts completed.");
    });
    actions.append(complete);
  }

  const save = document.createElement("button");
  save.type = "button";
  save.className = `save-question${progress.saved.includes(question.id) ? " saved" : ""}`;
  save.textContent = progress.saved.includes(question.id) ? "♥ Saved" : "♡ Save";
  save.setAttribute("aria-label", progress.saved.includes(question.id) ? "Remove saved question" : "Save question");
  save.addEventListener("click", () => {
    const savedIndex = progress.saved.indexOf(question.id);
    if (savedIndex >= 0) {
      progress.saved.splice(savedIndex, 1);
      save.textContent = "♡ Save";
      save.classList.remove("saved");
      save.setAttribute("aria-label", "Save question");
      showToast("Removed from your saved questions.");
    } else {
      progress.saved.push(question.id);
      save.textContent = "♥ Saved";
      save.classList.add("saved");
      save.setAttribute("aria-label", "Remove saved question");
      showToast("Saved for a quick review.");
    }
    persist();
  });
  actions.append(save);
  article.append(actions);
  return article;
}

function submitQuestionAnswer(question, response) {
  if (timedTest && timedTest.questionIds.includes(question.id)) {
    timedTest.answers[question.id] = response;
    delete timedTest.drafts[question.id];
    if (Object.keys(timedTest.answers).length === timedTest.questionIds.length) {
      timedTest.completedAt = Date.now();
      timedTest.elapsedMs = timedTest.completedAt - timedTest.startedAt;
      window.clearInterval(timerInterval);
      showToast(`Test complete in ${formatDuration(timedTest.elapsedMs)}.`);
    }
    persistTimedTest();
  }
  progress.answered[question.id] = response;
  recordDailyAttempt();
  persist();
  updateProgress();
  renderQuestions();
}

function renderQuestions() {
  const filtered = getFilteredQuestions();
  const fragment = document.createDocumentFragment();
  questionList.replaceChildren();
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = "<span>✧</span>No questions match those filters yet. Try another subject or search.";
    questionList.append(empty);
  } else {
    filtered.slice(0, visibleCount).forEach((question, index) => fragment.append(renderQuestion(question, index)));
    questionList.append(fragment);
  }
  document.getElementById("load-more").hidden = filtered.length <= visibleCount;
  updateTimerDisplay();
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours ? `${hours} hr ` : ""}${String(minutes).padStart(2, "0")} min ${String(seconds).padStart(2, "0")} sec`;
}

function updateTimerDisplay() {
  const readout = document.getElementById("timer-readout");
  const startButton = document.getElementById("timed-test-button");
  const exitButton = document.getElementById("exit-test-button");
  if (!timedTest) {
    readout.hidden = true;
    startButton.hidden = false;
    startButton.disabled = false;
    exitButton.hidden = true;
    return;
  }
  const completed = Boolean(timedTest.completedAt);
  readout.hidden = false;
  startButton.hidden = completed;
  startButton.disabled = true;
  exitButton.hidden = !completed;
  document.getElementById("timer-display").textContent = formatDuration(
    completed ? timedTest.elapsedMs : Date.now() - timedTest.startedAt
  );
  document.getElementById("timer-progress").textContent =
    `${Object.keys(timedTest.answers).length} / ${timedTest.questionIds.length} complete`;
}

function setTestFiltersDisabled(disabled) {
  [examFilter, subjectFilter, typeFilter, searchInput].forEach((control) => {
    control.disabled = disabled;
  });
}

function startTimedTest() {
  const subject = subjectFilter.value;
  if (subject === "All") {
    showToast("Choose a subject before starting its timed test.");
    subjectFilter.focus();
    return;
  }
  const subjectQuestions = questions.filter((question) => question.subject === subject);
  if (subjectQuestions.length < 50) {
    showToast(`${subject} does not have 50 questions yet.`);
    return;
  }
  timedTest = {
    subject,
    questionIds: subjectQuestions.slice(0, 50).map((question) => question.id),
    answers: {},
    drafts: {},
    startedAt: Date.now(),
    completedAt: null,
    elapsedMs: null
  };
  examFilter.value = "All";
  typeFilter.value = "All";
  searchInput.value = "";
  visibleCount = 50;
  setTestFiltersDisabled(true);
  persistTimedTest();
  renderQuestions();
  window.clearInterval(timerInterval);
  timerInterval = window.setInterval(updateTimerDisplay, 1000);
  showToast(`${subject} timed test started. The timer stops after all 50 questions.`);
}

function exitTimedTest() {
  if (!timedTest || !timedTest.completedAt) return;
  const result = formatDuration(timedTest.elapsedMs);
  timedTest = null;
  persistTimedTest();
  setTestFiltersDisabled(false);
  visibleCount = 5;
  renderQuestions();
  showToast(`Your 50-question test took ${result}.`);
}

function updateProgress() {
  const attempted = Object.keys(progress.answered).length;
  const scoredAnswers = Object.values(progress.answered).filter((entry) => typeof entry.correct === "boolean");
  const correct = scoredAnswers.filter((entry) => entry.correct).length;
  const today = dateKey(new Date());
  const dailyAnswered = progress.dailyDate === today ? progress.dailyAnswered : 0;
  document.getElementById("stat-questions").textContent = questions.length;
  document.getElementById("question-count").textContent = questions.length;
  document.getElementById("stat-answered").textContent = attempted;
  document.getElementById("stat-accuracy").textContent = scoredAnswers.length ? `${Math.round((correct / scoredAnswers.length) * 100)}%` : "—";
  document.getElementById("stat-streak").textContent = progress.streak;
  document.getElementById("goal-count").textContent = `${Math.min(dailyAnswered, 3)} / 3`;
  document.getElementById("goal-progress").style.width = `${Math.min(dailyAnswered / 3, 1) * 100}%`;
  document.getElementById("progress-empty").hidden = attempted > 0;
  document.getElementById("progress-summary").hidden = attempted === 0;
  document.getElementById("progress-correct").textContent = correct;
  document.getElementById("progress-total").textContent = attempted;
  document.getElementById("progress-percent").textContent = scoredAnswers.length ? `${Math.round((correct / scoredAnswers.length) * 100)}%` : "0%";
  renderStreakDays();
}

function renderStreakDays() {
  const today = new Date();
  const mondayOffset = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - mondayOffset);
  const todayKey = dateKey(today);
  const lastStudy = progress.lastStudyDate ? new Date(`${progress.lastStudyDate}T00:00:00`) : null;
  const streakStart = lastStudy && progress.streak
    ? new Date(lastStudy.getFullYear(), lastStudy.getMonth(), lastStudy.getDate() - progress.streak + 1)
    : null;
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
  document.querySelector(".streak-days").replaceChildren(...dayLabels.map((label, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    const dayKey = dateKey(day);
    const element = document.createElement("span");
    element.textContent = label;
    if (dayKey === todayKey) element.className = "day-today";
    else if (streakStart && day >= streakStart && day <= lastStudy) element.className = "day-done";
    return element;
  }));
}

function setSubject(subject) {
  subjectFilter.value = subject;
  visibleCount = 5;
  renderQuestions();
  document.getElementById("questions").scrollIntoView({ behavior: "smooth" });
}

function renderSubjects() {
  const subjectNames = [...new Set(questions.map((question) => question.subject))].sort();
  subjectNames.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    subjectFilter.append(option);
  });
  const subjectGrid = document.getElementById("subject-grid");
  subjectGrid.replaceChildren();
  subjects.forEach((subject) => {
    if (!subjectNames.includes(subject.name)) return;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "subject-tile";
    tile.innerHTML = `<span class="subject-symbol" style="background:${subject.color};color:${subject.ink}">${subject.icon}</span><span><strong>${subject.name}</strong><span>${subject.track}</span></span>`;
    tile.addEventListener("click", () => setSubject(subject.name));
    subjectGrid.append(tile);
  });
}

function navigateTo(view) {
  const titles = { overview: "Overview", questions: "Question bank", subjects: "My subjects", progress: "My progress" };
  document.getElementById("breadcrumb-current").textContent = titles[view] || "Question bank";
  document.querySelectorAll(".side-nav .nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  if (view === "questions") document.getElementById("questions").scrollIntoView({ behavior: "smooth" });
  if (view === "subjects") document.getElementById("subjects").scrollIntoView({ behavior: "smooth" });
  if (view === "progress") document.getElementById("progress").scrollIntoView({ behavior: "smooth" });
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll(".nav-link[data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo(link.dataset.view);
  });
});
document.querySelectorAll(".exam-nav").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    examFilter.value = link.dataset.exam;
    visibleCount = 5;
    renderQuestions();
    navigateTo("questions");
  });
});
[examFilter, subjectFilter, typeFilter].forEach((filter) => filter.addEventListener("change", () => {
  visibleCount = 5;
  renderQuestions();
}));
searchInput.addEventListener("input", () => {
  visibleCount = 5;
  renderQuestions();
});
document.getElementById("load-more").addEventListener("click", () => {
  visibleCount += 5;
  renderQuestions();
});
document.getElementById("timed-test-button").addEventListener("click", startTimedTest);
document.getElementById("exit-test-button").addEventListener("click", exitTimedTest);
document.getElementById("jump-to-questions").addEventListener("click", () => navigateTo("questions"));
document.getElementById("goal-button").addEventListener("click", () => {
  const next = questions.find((question) => !progress.answered[question.id]);
  if (next) setSubject(next.subject);
  else {
    showToast("You’ve practised every question here. Great work!");
    navigateTo("questions");
  }
});
document.getElementById("browse-subjects").addEventListener("click", () => navigateTo("questions"));
document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("studynest-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

const currentDate = new Date();
document.getElementById("today-label").textContent = currentDate.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
const hour = currentDate.getHours();
document.getElementById("greeting").innerHTML = hour < 12 ? "Good morning. <span>You’ve got this.</span>" : hour < 17 ? "Small steps. <span>Big results.</span>" : "Good evening. <span>Keep growing.</span>";
if (localStorage.getItem("studynest-theme") === "dark") document.body.classList.add("dark");
renderSubjects();
if (timedTest) {
  const validTest = timedTest.questionIds.length === 50
    && timedTest.questionIds.every((id) => questions.some((question) => question.id === id));
  if (!validTest) {
    timedTest = null;
    persistTimedTest();
  } else {
    timedTest.drafts = timedTest.drafts || {};
    subjectFilter.value = timedTest.subject;
    visibleCount = 50;
    setTestFiltersDisabled(true);
  }
}
renderQuestions();
updateProgress();
if (timedTest && !timedTest.completedAt) timerInterval = window.setInterval(updateTimerDisplay, 1000);