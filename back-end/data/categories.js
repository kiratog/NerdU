const CATEGORY_RULES = {
    science: {
        veryStrong: [
            "scientific discovery",
            "scientific experiment",
            "scientific research",
            "scientific method",
            "scientific breakthrough",
            "peer reviewed study",
            "scientific paper",
            "science documentary"
        ],

        strong: [
            "science",
            "science experiment",
            "scientific study",
            "scientific explanation",
            "hypothesis testing",
            "empirical evidence",
            "clinical trial",
            "research paper",
            "scientific consensus"
        ],

        medium: [
            "experiment",
            "research",
            "scientist",
            "hypothesis",
            "laboratory",
            "lab work",
            "data analysis",
            "field study",
            "peer review"
        ],

        negative: [
            "science fiction",
            "sci-fi movie",
            "sci-fi trailer",
            "science fiction novel",
            "science joke",
            "science pun"
        ]
    },

    physics: {
        veryStrong: [
            "quantum mechanics",
            "quantum field theory",
            "quantum physics",
            "general relativity",
            "special relativity",
            "particle physics",
            "electromagnetism",
            "thermodynamics",
            "string theory",
            "standard model of physics",
            "nuclear physics",
            "condensed matter physics",
            "higgs boson",
            "particle accelerator"
        ],

        strong: [
            "physics",
            "physicist",
            "classical mechanics",
            "astrophysics",
            "wave function",
            "schrodinger equation",
            "newton's laws",
            "laws of physics",
            "electromagnetic field",
            "spacetime",
            "quark",
            "photon"
        ],

        medium: [
            "momentum",
            "kinematics",
            "dynamics",
            "gravity",
            "acceleration",
            "force",
            "velocity",
            "mass",
            "energy",
            "wave",
            "particle",
            "entropy",
            "friction",
            "torque"
        ],

        negative: [
            "physics engine tutorial",
            "game physics tutorial",
            "physics simulation in javascript",
            "physics simulation in python",
            "coding physics engine",
            "unity physics engine",
            "unreal engine physics",
            "roblox physics script"
        ]
    },

    biology: {
        veryStrong: [
            "molecular biology",
            "cell biology",
            "human biology",
            "genetics",
            "physiology",
            "microbiology",
            "evolution",
            "evolutionary biology",
            "developmental biology",
            "neurobiology",
            "genomics",
            "gene editing",
            "crispr"
        ],

        strong: [
            "biology",
            "human anatomy",
            "taste buds",
            "sensory system",
            "digestive system",
            "nervous system",
            "human body",
            "immune system",
            "biological process",
            "life science"
        ],

        medium: [
            "cell",
            "dna",
            "gene",
            "protein",
            "organ",
            "tissue",
            "taste",
            "smell",
            "perception",
            "organism",
            "enzyme",
            "hormone",
            "bacteria",
            "virus",
            "species",
            "ecosystem",
            "anatomy",
            "mitosis"
        ],

        negative: [
            "anatomy of a scene",
            "anatomy of a song",
            "anatomy of a movie",
            "anatomy of a hit"
        ]
    },

    astronomy: {
        veryStrong: [
            "astrophysics",
            "cosmology",
            "black hole",
            "neutron star",
            "exoplanet",
            "dark matter",
            "dark energy",
            "stellar evolution",
            "big bang theory",
            "james webb space telescope",
            "hubble space telescope",
            "gravitational waves",
            "cosmic microwave background"
        ],

        strong: [
            "astronomy",
            "solar system",
            "planetary science",
            "space science",
            "galaxy",
            "supernova",
            "solar flare",
            "solar storm",
            "nasa mission",
            "space exploration",
            "mars rover"
        ],

        medium: [
            "sun",
            "star",
            "planet",
            "moon",
            "orbit",
            "telescope",
            "universe",
            "nebula",
            "asteroid",
            "comet",
            "rocket",
            "spacecraft",
            "astronaut",
            "observatory",
            "interstellar",
            "light year"
        ],

        negative: [
            "big bang theory show",
            "big bang theory episode",
            "big bang theory cast",
            "sheldon cooper"
        ]
    },

    chemistry: {
        veryStrong: [
            "organic chemistry",
            "inorganic chemistry",
            "physical chemistry",
            "electrochemistry",
            "chemical synthesis",
            "periodic table",
            "chemical bonding",
            "chemistry experiment",
            "chemistry lab"
        ],

        strong: [
            "chemistry",
            "chemical reaction",
            "molecular chemistry",
            "polymer chemistry",
            "lab experiment",
            "titration",
            "chemical formula",
            "reaction mechanism"
        ],

        medium: [
            "molecule",
            "compound",
            "chemical",
            "reaction",
            "element",
            "atom",
            "polymer",
            "acid",
            "base",
            "catalyst",
            "solvent",
            "ph level",
            "oxidation"
        ],

        negative: [
            "on screen chemistry",
            "dating chemistry",
            "relationship chemistry",
            "couples chemistry",
            "chemistry between them"
        ]
    },

    programming: {
        veryStrong: [
            "programming tutorial",
            "coding tutorial",
            "software engineering",
            "web development",
            "backend development",
            "frontend development",
            "full stack development",
            "data structures and algorithms",
            "data structures",
            "object oriented programming",
            "software development",
            "coding interview",
            "system design interview",
            "node.js",
            "react native"
        ],

        strong: [
            "programming",
            "javascript",
            "typescript",
            "python programming",
            "java development",
            "c++",
            "c#",
            "rust programming",
            "golang",
            "algorithms",
            "software developer",
            "debugging code",
            "github repository",
            "rest api",
            "software architecture",
            "unit testing",
            "react.js",
            "vue.js",
            "next.js"
        ],

        medium: [
            "coding",
            "code",
            "developer",
            "software",
            "github",
            "api",
            "framework",
            "database",
            "compiler",
            "open source",
            "python",
            "java",
            "rust",
            "ide",
            "syntax",
            "function",
            "variable",
            "npm",
            "docker",
            "git"
        ],

        negative: [
            "ball python",
            "reticulated python",
            "python snake care",
            "monty python",
            "java coffee",
            "cup of java",
            "rust game",
            "rust gameplay",
            "rust survival game",
            "remove rust from metal",
            "golf course",
            "obstacle course"
        ]
    },

    "ai-ml": {
        veryStrong: [
            "machine learning",
            "deep learning",
            "neural network",
            "large language model",
            "llm",
            "ai agent",
            "ai agents",
            "llm agent",
            "agentic ai",
            "agentic systems",
            "generative ai",
            "generative model",
            "text generation",
            "natural language processing",
            "computer vision",
            "reinforcement learning",
            "transformer model",
            "machine learning operations",
            "algorithmic bias",
            "algorithmic justice",
            "ai ethics",
            "prompt engineering",
            "retrieval augmented generation",
            "stable diffusion",
            "diffusion model"
        ],

        strong: [
            "artificial intelligence",
            "foundation model",
            "chatgpt",
            "openai",
            "anthropic ai",
            "chatbot",
            "ai model",
            "language model",
            "neural net",
            "facial recognition",
            "ai alignment",
            "ai safety",
            "ai fairness"
        ],

        medium: [
            "embedding",
            "model training",
            "inference",
            "dataset",
            "classification",
            "regression",
            "fine tuning",
            "gpu",
            "tensor",
            "gradient descent",
            "training data",
            "prompt",
            "vector database"
        ],

        negative: [
            "llm degree",
            "master of laws",
            "llm law degree",
            "llm admissions",
            "law school admissions"
        ]
    },

    electronics: {
        veryStrong: [
            "circuit design",
            "printed circuit board",
            "pcb design",
            "embedded electronics",
            "embedded systems",
            "circuit design tutorial",
            "electronic circuit design"
        ],

        strong: [
            "electronics",
            "microcontroller",
            "digital electronics",
            "analog electronics",
            "integrated circuit",
            "circuit board",
            "power supply design"
        ],

        medium: [
            "arduino",
            "esp32",
            "raspberry pi",
            "resistor",
            "capacitor",
            "transistor",
            "diode",
            "voltage",
            "current",
            "oscilloscope",
            "sensor",
            "breadboard",
            "soldering",
            "gpio",
            "pwm"
        ],

        negative: [
            "consumer electronics deals",
            "electronics store haul"
        ]
    },

    robotics: {
        veryStrong: [
            "robotics",
            "robot control",
            "motion planning",
            "robot navigation",
            "autonomous robot",
            "robot arm",
            "humanoid robot",
            "swarm robotics",
            "robot programming"
        ],

        strong: [
            "robot",
            "robotic arm",
            "mobile robotics",
            "industrial robotics",
            "mechatronics",
            "autonomous vehicle",
            "self driving car",
            "drone technology",
            "c++",
            "arduino",
            "sensor",
            "sensors"
        ],

        medium: [
            "ros",
            "servo",
            "actuator",
            "lidar",
            "slam",
            "autonomous",
            "quadcopter",
            "gripper",
            "pid controller"
        ],

        negative: [
            "robot vacuum review",
            "roomba review"
        ]
    },

    engineering: {
        veryStrong: [
            "mechanical engineering",
            "electrical engineering",
            "aerospace engineering",
            "civil engineering",
            "systems engineering",
            "engineering design",
            "structural engineering",
            "engineering design process"
        ],

        strong: [
            "engineering",
            "control engineering",
            "engineering project",
            "cad design",
            "finite element analysis",
            "engineering marvel"
        ],

        medium: [
            "prototype",
            "invention",
            "mechanical",
            "manufacturing",
            "mechanism",
            "control system",
            "blueprint",
            "load bearing",
            "stress analysis"
        ],

        negative: [
            "social engineering scam",
            "social engineering attack",
            "phishing attack"
        ]
    },

    mathematics: {
        veryStrong: [
            "number theory",
            "linear algebra",
            "differential equations",
            "abstract algebra",
            "mathematical analysis",
            "discrete mathematics",
            "probability theory",
            "topology",
            "graph theory",
            "mathematical logic",
            "real analysis"
        ],

        strong: [
            "mathematics",
            "calculus",
            "mathematical proof",
            "math olympiad",
            "math competition",
            "trigonometry"
        ],

        medium: [
            "algebra",
            "geometry",
            "probability",
            "statistics",
            "equation",
            "theorem",
            "proof",
            "matrix",
            "integral",
            "derivative",
            "combinatorics",
            "vector",
            "polynomial",
            "prime number"
        ],

        negative: [
            "math meme",
            "math riddle prank"
        ]
    },

    philosophy: {
        veryStrong: [
            "epistemology",
            "metaphysics",
            "ontology",
            "existentialism",
            "phenomenology",
            "philosophy of mind",
            "philosophy of science",
            "philosophy of mathematics",
            "philosophy of physics",
            "philosophy of biology",
            "philosophy of technology",
            "philosophy of artificial intelligence",
            "philosophy of language",
            "political philosophy",
            "moral philosophy",
            "philosophy of religion",
            "philosophy of logic",
            "philosophy of education",
            "philosophy of engineering",
            "philosophy of medicine",
            "philosophy of psychology",
            "philosophy of economics",
            "ethics of technology",
            "ai ethics",
            "philosophy"
        ],

        strong: [
            "philosophical argument",
            "philosophical question",
            "philosophical theory",
            "philosophical thought experiment",
            "philosophical analysis",
            "ethical theory",
            "moral argument",
            "nature of reality",
            "nature of consciousness",
            "nature of knowledge",
            "nature of truth",
            "meaning of existence",
            "meaning of life",
            "mind body problem",
            "problem of consciousness",
            "problem of induction",
            "problem of universals"
        ],

        medium: [
            "free will",
            "determinism",
            "moral responsibility",
            "personal identity",
            "objective morality",
            "subjective morality",
            "what is truth",
            "what is knowledge",
            "what is reality",
            "what is consciousness",
            "ship of theseus",
            "trolley problem",
            "brain in a vat",
            "chinese room",
            "experience machine",
            "veil of ignorance",
            "problem of evil",
            "problem of other minds",
            "problem of free will",
            "demarcation problem",
            "gettier problem",
            "newcomb's problem",
            "justice"
        ],

        negative: [
            "philosophy quotes",
            "philosophy memes",
            "philosophy shorts",
            "motivational philosophy",
            "stoic motivation",
            "daily stoicism"
        ]
    },

    psychology: {
        veryStrong: [
            "cognitive psychology",
            "behavioral science",
            "cognitive science",
            "developmental psychology",
            "social psychology",
            "clinical psychology",
            "psychological research",
            "psychological study",
            "psychology experiment",
            "cognitive bias",
            "abnormal psychology",
            "evolutionary psychology"
        ],

        strong: [
            "psychology",
            "neuroscience",
            "behavioral psychology",
            "positive psychology",
            "personality psychology"
        ],

        medium: [
            "memory",
            "perception",
            "behavior",
            "cognition",
            "decision making",
            "learning",
            "attention",
            "personality",
            "motivation",
            "emotion",
            "habit",
            "mental health",
            "therapy"
        ],

        negative: [
            "zodiac sign personality",
            "astrology reading",
            "horoscope",
            "psychology facts shorts"
        ]
    },

    history: {
        veryStrong: [
            "ancient history",
            "medieval history",
            "modern history",
            "military history",
            "history of science",
            "history of technology",
            "historical documentary",
            "world war two",
            "world war one",
            "cold war history",
            "ancient civilization"
        ],

        strong: [
            "history",
            "civilization",
            "world war",
            "revolution",
            "historian",
            "archaeological discovery"
        ],

        medium: [
            "historical",
            "empire",
            "war",
            "dynasty",
            "archaeology",
            "ancient",
            "medieval",
            "battle",
            "kingdom",
            "monarchy"
        ],

        negative: [
            "history game",
            "history quiz",
            "alternate history game",
            "history trivia",
            "civilization game",
            "total war game"
        ]
    },

    art: {
        veryStrong: [
            "visual art",
            "digital art",
            "fine art",
            "art history",
            "color theory",
            "art tutorial",
            "digital painting",
            "concept art"
        ],

        strong: [
            "painting",
            "sculpture",
            "illustration",
            "animation",
            "watercolor",
            "oil painting",
            "character design"
        ],

        medium: [
            "drawing",
            "sketch",
            "artist",
            "canvas",
            "composition",
            "perspective",
            "creative process",
            "art style",
            "color palette",
            "brush technique"
        ],

        negative: []
    },

    technology: {
        veryStrong: [
            "emerging technology",
            "future technology",
            "battery technology",
            "energy technology",
            "electric vehicle technology",
            "renewable energy technology",
            "biotechnology",
            "nanotechnology",
            "quantum computing",
            "space technology",
            "3d printing technology"
        ],

        strong: [
            "technology",
            "innovation",
            "energy storage",
            "tech industry",
            "disruptive technology"
        ],

        medium: [
            "tech",
            "battery",
            "electric vehicle",
            "future",
            "invention",
            "startup",
            "silicon valley",
            "tech company",
            "research and development"
        ],

        negative: [
            "phone review",
            "laptop review",
            "tech unboxing",
            "gadget review",
            "unboxing",
            "which phone should i buy",
            "best phone 2026"
        ]
    }
};

module.exports = CATEGORY_RULES;