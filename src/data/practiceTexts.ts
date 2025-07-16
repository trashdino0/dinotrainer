
export const difficultyLevels = {
  beginner: {
    name: 'Beginner',
    emoji: '🌱',
    description: 'Simple words and common letters'
  },
  intermediate: {
    name: 'Intermediate', 
    emoji: '🌿',
    description: 'Mixed case with punctuation'
  },
  advanced: {
    name: 'Advanced',
    emoji: '🌳',
    description: 'Complex sentences with symbols'
  }
};

export const programmingLanguages = {
  javascript: { name: 'JavaScript', emoji: '🟨', extension: '.js' },
  python: { name: 'Python', emoji: '🐍', extension: '.py' },
  typescript: { name: 'TypeScript', emoji: '🔷', extension: '.ts' },
  java: { name: 'Java', emoji: '☕', extension: '.java' },
  cpp: { name: 'C++', emoji: '⚡', extension: '.cpp' },
  html: { name: 'HTML', emoji: '🌐', extension: '.html' },
  css: { name: 'CSS', emoji: '🎨', extension: '.css' },
  react: { name: 'React', emoji: '⚛️', extension: '.jsx' }
};
//just testing
// Beginner difficulty texts - simple words
const beginnerTexts = {
  dinosaur: [
    "big dino ran fast in the sun",
    "small rex ate fish by the lake",
    "green leaf fell on baby dino head",
    "old bone was found in the mud",
    "tiny egg sat safe in the nest"
  ],
  quotes: [
    "be kind to all",
    "try your best each day",
    "smile when you can",
    "help a friend today",
    "learn one new thing"
  ],
  facts: [
    "cats have nine lives",
    "fish swim in blue water",
    "birds can fly high up",
    "dogs are loyal pets",
    "the sun is very hot"
  ],
  stories: [
    "once a cat found a hat",
    "the boy had a red ball",
    "she saw a big tree fall",
    "he ran to get his mom",
    "they went to the park"
  ]
};

// Intermediate difficulty texts - mixed case with punctuation
const intermediateTexts = {
  dinosaur: [
    "The mighty Tyrannosaurus Rex stalked through the dense Jurassic forest, searching for prey.",
    "Gentle Brontosaurus munched on tall fern leaves while baby dinosaurs played nearby.",
    "Velociraptors hunted in packs, using their intelligence and sharp claws to catch food.",
    "Flying Pterodactyls soared high above the ancient landscape, casting shadows below.",
    "Triceratops defended their territory with three powerful horns and a sturdy frill."
  ],
  quotes: [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "It is during our darkest moments that we must focus to see the light. - Aristotle",
    "Believe you can and you're halfway there. - Theodore Roosevelt"
  ],
  facts: [
    "Octopuses have three hearts and blue blood, making them one of the most unique creatures in the ocean.",
    "Honey never spoils - archaeologists have found edible honey in ancient Egyptian tombs over 3000 years old.",
    "A group of flamingos is called a 'flamboyance' and they can only eat with their heads upside down.",
    "Bananas are berries, but strawberries aren't - botanical classification can be quite surprising!",
    "The human brain uses about 20% of the body's total energy despite weighing only 2% of body weight."
  ],
  stories: [
    "The old lighthouse keeper watched the storm approach, knowing that ships would need his guiding light tonight.",
    "Sarah discovered a mysterious key in her grandmother's attic that opened a door she had never noticed before.",
    "The last bookstore in the city was closing, but the owner had one final surprise for his loyal customers.",
    "Every morning at sunrise, the old man fed the seagulls, not knowing that one of them was watching him with unusual intelligence.",
    "The time capsule buried fifty years ago was finally opened, revealing secrets that changed everything the town thought they knew."
  ]
};

// Advanced difficulty texts - complex with symbols and numbers
const advancedTexts = {
  dinosaur: [
    "\"The Cretaceous period (145-66 million years ago) witnessed extraordinary dinosaur evolution,\" explained Dr. Smith, \"including species like Carnotaurus with 2 prominent horns & speeds reaching 35+ mph!\"",
    "Paleontologists discovered that Therizinosaurus possessed claws measuring 3.3 feet (1 meter) in length—making them 50% larger than any previously known specimens from the Late Cretaceous epoch.",
    "The recently unearthed Argentinosaurus weighed approximately 100 tons (200,000 lbs), making it 15x heavier than modern elephants & requiring daily consumption of 1,000+ kg of vegetation.",
    "DNA analysis (impossible but theoretical) suggests that if T-Rex lived today, their bite force would exceed 12,800 pounds per square inch—roughly 2.5x stronger than modern saltwater crocodiles!",
    "Fossil evidence indicates that Microraptor possessed 4 wings with iridescent black feathers, enabling gliding distances of 40+ meters at speeds approaching 25 mph during the Barremian stage (~125 MYA)."
  ],
  quotes: [
    "\"Success isn't just about what you accomplish in your life; it's about what you inspire others to do.\" - Unknown (Achievement = Inspiration × Actions²)",
    "\"The electromagnetic spectrum encompasses radio waves, microwaves, infrared radiation, visible light, ultraviolet rays, X-rays, and gamma rays.\" - Physics Textbook",
    "\"Quantum mechanics describes the behavior of matter and energy at the atomic and subatomic level, challenging our classical understanding of physics.\" - Scientific Journal",
    "\"Cryptocurrency transactions are verified through cryptographic algorithms and recorded on distributed ledgers called blockchains.\" - Tech Analysis",
    "\"Machine learning algorithms can identify patterns in vast datasets that would be impossible for humans to detect manually.\" - AI Research"
  ],
  facts: [
    "The probability of life existing elsewhere in the universe can be estimated using the Drake Equation: N = R* × fp × ne × fl × fi × fc × L (where N represents civilizations in our galaxy).",
    "At approximately 299,792,458 meters per second, light travels fast enough to circle Earth's equator 7.5 times in just 1 second—yet still takes 8+ minutes to reach us from the Sun!",
    "The human genome contains ~3.2 billion base pairs (A, T, G, C) arranged across 23 chromosome pairs, with only 0.1% genetic variation between individuals worldwide.",
    "Compound interest follows the formula A = P(1 + r/n)^(nt), where $1,000 invested at 7% annually becomes $7,612.26 after 30 years without additional contributions.",
    "The pH scale ranges from 0-14, where each unit represents a 10x change in acidity; battery acid (pH ~0.5) is 1,000,000x more acidic than pure water (pH 7.0)."
  ],
  stories: [
    "\"The quantum computer hummed softly in the background as Dr. Chen entered the final algorithm: while(universe.exists()) { reality.probability += 0.001; }—knowing that this 47-character line of code might fundamentally alter our understanding of existence itself.\"",
    "The ancient manuscript revealed coordinates (37.2431° N, 115.7930° W) leading to a hidden chamber where archaeological evidence suggested advanced mathematics—including the formula π ≈ 22/7—had been discovered 2,000+ years before European scholars.",
    "\"Error 404: Reality Not Found,\" flashed across every screen simultaneously at 3:33 AM on March 15th, 2024, as the world's interconnected systems displayed the impossible message that would change everything we thought we knew about digital consciousness.",
    "The time traveler's journal contained precise calculations: \"Temporal displacement requires 1.21 gigawatts of power & velocity exceeding 88 mph; paradox probability increases exponentially with each 24-hour deviation from original timeline (P = e^(t/24)).\"",
    "\"Welcome to simulation #4,729,501,337,\" appeared in binary code across the night sky: 01010111 01100101 01101100 01100011 01101111 01101101 01100101—visible only to those who understood that reality might be nothing more than elaborate programming.\""
  ]
};

export const textCategories = [
  {
    id: 'dinosaur',
    name: 'Dinosaur Adventures',
    emoji: '🦕',
    texts: intermediateTexts.dinosaur // Default to intermediate
  },
  {
    id: 'quotes',
    name: 'Inspiring Quotes',
    emoji: '💭',
    texts: intermediateTexts.quotes
  },
  {
    id: 'programming',
    name: 'Code Snippets',
    emoji: '💻',
    texts: {
      javascript: [
        "function calculateSum(a, b) { return a + b; }",
        "const users = await fetch('/api/users').then(res => res.json());",
        "const filtered = items.filter(item => item.active).map(item => item.name);",
        "if (user.isAuthenticated && user.role === 'admin') { console.log('Access granted'); }",
        "const debounce = (func, delay) => { let timeoutId; return (...args) => { clearTimeout(timeoutId); timeoutId = setTimeout(() => func.apply(null, args), delay); }; };"
      ],
      python: [
        "def fibonacci(n): return n if n <= 1 else fibonacci(n-1) + fibonacci(n-2)",
        "class Animal: def __init__(self, name): self.name = name",
        "data = [x**2 for x in range(10) if x % 2 == 0]",
        "with open('file.txt', 'r') as f: content = f.read()",
        "import pandas as pd; df = pd.read_csv('data.csv')"
      ],
      typescript: [
        "interface User { id: number; name: string; email?: string; }",
        "const fetchUser = async (id: number): Promise<User> => { return await api.get(`/users/${id}`); };",
        "type Status = 'pending' | 'completed' | 'failed';",
        "class Repository<T> { private items: T[] = []; add(item: T): void { this.items.push(item); } }",
        "const config: Partial<AppConfig> = { theme: 'dark', enableFeature: true };"
      ],
      java: [
        "public class Calculator { public int add(int a, int b) { return a + b; } }",
        "List<String> names = Arrays.asList(\"Alice\", \"Bob\", \"Charlie\");",
        "Optional<User> user = userRepository.findById(userId);",
        "Stream<Integer> numbers = Stream.of(1, 2, 3, 4, 5).filter(n -> n % 2 == 0);",
        "try { connection = DriverManager.getConnection(url, username, password); } catch (SQLException e) { e.printStackTrace(); }"
      ],
      cpp: [
        "#include <iostream>\nusing namespace std;\nint main() { cout << \"Hello World!\" << endl; return 0; }",
        "vector<int> nums = {1, 2, 3, 4, 5}; sort(nums.begin(), nums.end());",
        "class Shape { public: virtual double area() = 0; virtual ~Shape() {} };",
        "template<typename T> T maximum(T a, T b) { return (a > b) ? a : b; }",
        "unique_ptr<int[]> arr = make_unique<int[]>(10);"
      ],
      html: [
        "<div class=\"container\"><h1>Welcome to our website</h1><p>This is a paragraph.</p></div>",
        "<form action=\"/submit\" method=\"post\"><input type=\"text\" name=\"username\" required><button type=\"submit\">Submit</button></form>",
        "<nav><ul><li><a href=\"#home\">Home</a></li><li><a href=\"#about\">About</a></li></ul></nav>",
        "<table><thead><tr><th>Name</th><th>Age</th></tr></thead><tbody><tr><td>John</td><td>25</td></tr></tbody></table>",
        "<img src=\"image.jpg\" alt=\"Description\" class=\"responsive-image\" loading=\"lazy\">"
      ],
      css: [
        ".container { display: flex; justify-content: center; align-items: center; min-height: 100vh; }",
        "@media (max-width: 768px) { .sidebar { display: none; } .main { width: 100%; } }",
        ".button:hover { background-color: #007bff; transform: translateY(-2px); transition: all 0.3s ease; }",
        "body { font-family: 'Roboto', sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }",
        ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }"
      ],
      react: [
        "const [count, setCount] = useState(0); const increment = () => setCount(prev => prev + 1);",
        "useEffect(() => { const timer = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(timer); }, []);",
        "const UserCard = ({ user }: { user: User }) => <div className=\"card\"><h3>{user.name}</h3><p>{user.email}</p></div>;",
        "const { data, loading, error } = useQuery(GET_USERS); if (loading) return <Spinner />; if (error) return <Error />;",
        "const context = createContext<ThemeContextType | undefined>(undefined); export const useTheme = () => { const ctx = useContext(context); if (!ctx) throw new Error('useTheme must be used within ThemeProvider'); return ctx; };"
      ]
    }
  },
  {
    id: 'facts',
    name: 'Amazing Facts',
    emoji: '🤓',
    texts: intermediateTexts.facts
  },
  {
    id: 'stories',
    name: 'Short Stories',
    emoji: '📚',
    texts: intermediateTexts.stories
  }
];

export const getTextsByDifficulty = (category: string, difficulty: 'beginner' | 'intermediate' | 'advanced', language?: string) => {
  if (category === 'programming' && language) {
    const programmingCategory = textCategories.find(cat => cat.id === 'programming');
    if (programmingCategory && typeof programmingCategory.texts === 'object') {
      return (programmingCategory.texts as any)[language] || [];
    }
    return [];
  }

  // For non-programming categories, return texts based on difficulty
  let textsToUse: string[] = [];
  
  switch (difficulty) {
    case 'beginner':
      textsToUse = (beginnerTexts as any)[category] || [];
      break;
    case 'intermediate':
      textsToUse = (intermediateTexts as any)[category] || [];
      break;
    case 'advanced':
      textsToUse = (advancedTexts as any)[category] || [];
      break;
    default:
      textsToUse = (intermediateTexts as any)[category] || [];
  }
  
  // Fallback to intermediate if no texts found for the difficulty
  if (textsToUse.length === 0) {
    textsToUse = (intermediateTexts as any)[category] || ['The quick brown fox jumps over the lazy dog.'];
  }
  
  return textsToUse;
};
