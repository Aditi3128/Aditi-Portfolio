export const projects = [
  {
    id: 'filmyfunds',
    title: 'FilmyFunds',
    tagline: "India's First Fan-to-Film Investment Platform",
    description:
      'FilmyFunds is a crowdfunding platform where movie fans can invest in upcoming Bollywood and regional film projects, own a stake, and earn a share of box office profits. Built for both filmmakers (to raise funds and engage fans) and investors (to browse, back, and track film projects).',
    longDescription:
      'FilmyFunds bridges the gap between passionate moviegoers and independent filmmakers by creating a secure, transparent investment ecosystem. Fans explore upcoming film projects, invest real money for an equity stake, receive exclusive content access, and earn profits when the film succeeds commercially.\n\nKey features include:\n- Browse & discover upcoming Indian film projects\n- Invest and own a verified stake in films\n- Real-time project tracking dashboard\n- Secure payments via industry-standard gateways\n- Filmmaker verification system to prevent fraud\n- Refer & Earn program for community growth\n- Profit distribution when film generates revenue',
    category: 'Full Stack',
    image: '/project-filmyfunds.svg',
    banner: '/project-filmyfunds.svg',
    problem:
      'Independent filmmakers often struggle to raise capital while movie fans have no credible way to participate financially in the films they believe in.',
    solution:
      'Built a full-stack investment platform where investors can browse verified film projects, back them securely, and track updates through a dashboard while filmmakers manage listings, funding, and engagement.',
    outcome:
      'Turned a startup concept into a polished platform story with investor trust layers, secure payments, and clearer creator-to-community funding workflows.',
    features: [
      'Browse -> Invest -> Track -> Profit user journey',
      'Secure payment gateway integration',
      'Verified filmmaker profiles only',
      'Real-time investment tracking dashboard',
      'Refer & Earn referral system',
      'Role-based access (Investor / Filmmaker)',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'JWT Auth', 'Tailwind CSS', 'Cloudinary'],
    github: '',
    githubUrl: '',
    live: 'https://filmyfunds.com',
    liveUrl: 'https://filmyfunds.com',
    images: ['/filmyfunds-1.png', '/filmyfunds-2.png'],
    status: 'Live',
    color: '#0d9488',
    featured: true,
  },
  {
    id: 'ai-tile-visualizer',
    title: 'AI Tile Visualizer',
    tagline: 'Developed an AI-based tile visualizer using OpenCV and image processing to preview tile layouts directly on room photos.',
    category: 'AI Visualization',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Customers and interior teams often struggle to imagine how tile patterns and finishes will actually look inside a real room before making a design decision.',
    solution:
      'Built an image-processing workflow with Python, OpenCV, and NumPy to detect target surfaces, apply tile textures with perspective-aware overlays, and compare different pattern options through a lightweight UI.',
    outcome:
      'Made showroom-style visual comparisons faster and more convincing, which helps reduce guesswork during material selection and client discussions.',
    features: [
      'Room image upload and surface preview flow',
      'Texture overlay logic for multiple tile finishes and patterns',
      'Comparison-ready interface for quick switching between options',
      'Backend-ready architecture for future model improvements',
    ],
    techStack: ['Python', 'OpenCV', 'NumPy', 'Flask', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Aditi3128',
    live: 'https://tilesitsolutions.com/3d-ar-tile-viewer/living_room/living_room.html',
    featured: true,
  },
  {
    id: '3d-house-designer',
    title: '3D House Designer',
    tagline: 'Created a 3D house design interface with configurable layouts, material previews, and product-style walkthrough interactions.',
    category: '3D Interface',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Static plans do not communicate room proportions, material changes, or the overall feel of a home layout well enough during design presentations.',
    solution:
      'Designed a React-based configurator with Three.js scenes, reusable room sections, interactive camera controls, and animated UI panels to make design exploration feel more like a real product experience.',
    outcome:
      'Turned abstract layout decisions into something users could inspect and understand visually, making the project stronger for presentations and portfolio review.',
    features: [
      'Interactive 3D scene navigation and camera controls',
      'Material and lighting customization for surfaces',
      'Reusable layout modules for multiple room types',
      'Smooth transitions and mobile-aware fallbacks',
    ],
    techStack: ['React', 'Three.js', 'JavaScript', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    github: 'https://github.com/Aditi3128',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 'icyco',
    title: 'Icyco',
    tagline: 'Built a full-stack ice cream brand website with cart flow, product discovery, dine-in locator, and AI-assisted user interactions.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Local food brands need a modern storefront that supports product browsing, cart management, and customer engagement without relying on a basic static catalogue.',
    solution:
      'Developed a MERN-based e-commerce experience for Icyco with product listing, category filtering, cart interactions, EmailJS-powered enquiries, and a dine-in locator to support both online orders and in-store discovery.',
    outcome:
      'The project became a stronger example of how a niche product brand can be presented through a polished full-stack shopping flow with both commerce and customer-support features.',
    features: [
      'Product catalogue with search and category-based filtering',
      'Cart flow with quantity updates and checkout-oriented interactions',
      'Dine-in store locator for offline customer engagement',
      'Customer enquiry flow using EmailJS integration',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'EmailJS', 'Tailwind CSS'],
    github: 'https://github.com/Aditi3128/IcyCo',
    live: 'http://aditi3128.github.io/Icyco/',
    featured: true,
  },
  {
    id: 'speechtovoiceconverter',
    title: 'Speech to Voice Converter',
    tagline: 'Created a browser-based speech-to-text and voice playback tool using native Web Speech APIs for fast interaction without a backend.',
    category: 'Web Tool',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Users often need a lightweight voice utility for converting spoken input into text and replaying content through speech without installing software or using paid APIs.',
    solution:
      'Built a frontend-only tool using JavaScript, the Web Speech API, and voice controls to capture live speech, convert it into text, and play it back with configurable browser voices.',
    outcome:
      'The project demonstrates practical browser API usage and delivers a simple assistive utility that works quickly for demos, learning, and accessibility-oriented workflows.',
    features: [
      'Real-time speech-to-text conversion in the browser',
      'Text-to-speech playback with available voice options',
      'Simple UI for starting, stopping, and replaying content',
      'No backend dependency for the core functionality',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Web Speech API'],
    github: 'https://github.com/Aditi3128/SpeechtoVoiceConverter',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 'atm-software',
    title: 'ATM Software',
    tagline: 'Developed a Java OOP-based ATM transaction system covering deposit, withdrawal, balance inquiry, and mini statement flows.',
    category: 'Java OOP',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Core banking logic is a strong use case for demonstrating object-oriented programming, but academic examples often stay too abstract and do not reflect user-facing transaction flows.',
    solution:
      'Built a console-based ATM system in Java using OOP concepts such as encapsulation, inheritance, and structured transaction handling for balance inquiry, cash withdrawal, deposit, and mini statement operations.',
    outcome:
      'The project became a clear demonstration of Java fundamentals applied to a realistic banking use case and is easy to explain in interviews or academic presentations.',
    features: [
      'Balance inquiry, deposit, withdrawal, and mini statement operations',
      'Console-driven workflow for ATM transaction handling',
      'Java OOP principles applied through structured classes and methods',
      'Clean logic for transaction flow and basic validation',
    ],
    techStack: ['Java', 'Core Java', 'OOP', 'Console Application'],
    github: 'https://github.com/Aditi3128/ATM-Software',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 'stylecarte',
    title: 'Stylecarte E-commerce',
    tagline: 'Designed a style-focused e-commerce storefront inspired by marketplace UX with product browsing, collection-based layout, and shopper-first presentation.',
    category: 'Frontend E-commerce',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80&auto=format&fit=crop',
    problem:
      'Fashion and lifestyle storefronts need strong visual merchandising, but many student projects stop at basic cards and do not capture the feel of a real shopping interface.',
    solution:
      'Created an e-commerce-style shopping UI with category-led browsing, promotional sections, and product-centric layouts inspired by large consumer marketplace experiences.',
    outcome:
      'This project strengthened the presentation side of my frontend work by showing how layout, hierarchy, and product imagery can create a more convincing shopping experience.',
    features: [
      'Marketplace-style landing layout with promotional sections',
      'Product browsing interface with collection-driven organization',
      'Visual emphasis on product cards, offers, and shopping flow',
      'Frontend-first build focused on e-commerce presentation quality',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Frontend UI'],
    github: 'https://github.com/Aditi3128/E-commerce-Stylecarte',
    live: 'https://example.com',
    featured: true,
  },
]
