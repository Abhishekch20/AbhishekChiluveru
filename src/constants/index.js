import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import project4 from "../assets/project-4.png";
import moongladeProject from "../assets/moonglade-project.png";
import chitchatProject from "../assets/chitchat-project.png";
import newnetProject from "../assets/newnet-project.png";
import renewhouseProject from "../assets/renewhouse-project.svg";
import monrowProject from "../assets/monrow-project.png";
import velzaProject from "../assets/velza-project.png";
import cctvBiharProject from "../assets/cctv-bihar-project.png";
import vellankiFoodsProject from "../assets/vellanki-foods-project.png";
import anikaFarmProject from "../assets/anika-farm-project.webp";

export const HERO_CONTENT = `I'm Abhishek, a freelance developer working remotely with local, national and international clients. I build Shopify stores, WordPress and WooCommerce websites, mobile apps and full-stack web apps for businesses, then automate the busywork with WhatsApp flows, chatbots and calling bots.`;

export const ABOUT_TEXT = `I'm a Shopify, WordPress, WooCommerce and full-stack developer who likes turning a business problem into something that actually ships. I work across the whole build, from the storefront and the UI to the backend, the database and the automations behind it.

Day to day I work with React.js, Node.js, Express.js, MongoDB, MySQL, WordPress, WooCommerce and Shopify. Alongside client work, I keep building my skills in data analytics and machine learning.`;

export const ABOUT_LEAD = `I'm Abhishek. I build the online stores, websites and automations that local businesses run on, and I stay around after launch, wherever they are.`;

// Featured client work, shown in the dark "Live sites" section.
export const FEATURED_PROJECTS = [
  {
    title: "Vellanki Foods",
    kind: "Shopify store",
    image: vellankiFoodsProject,
    url: "https://vellankifoods.com/",
    summary: "A food brand's Shopify store, taken from setup to launch-ready.",
    points: [
      "Store setup and eCommerce section configuration",
      "Products and collections organised for browsing",
      "Responsive layout across phone and desktop",
    ],
    technologies: ["Shopify", "Store Setup", "eCommerce"],
  },
  {
    title: "Monrow Footwear",
    kind: "Shopify store",
    image: monrowProject,
    url: "https://www.monrow.in/",
    summary: "A footwear brand's storefront built around the product, not the template.",
    points: [
      "Responsive, product-focused shopping experience",
      "Collection pages and checkout-ready setup",
      "Brand-aligned eCommerce presentation",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript"],
  },
  {
    title: "Velza India",
    kind: "WordPress + WooCommerce",
    image: velzaProject,
    url: "https://velza.in/",
    summary: "A WooCommerce store with a clean catalog and conversion-focused sections.",
    points: [
      "Product catalog structure and store setup",
      "Customer-friendly navigation",
      "Conversion-focused eCommerce sections",
    ],
    technologies: ["WordPress", "WooCommerce", "Elementor"],
  },
  {
    title: "CCTV Bihar",
    kind: "WordPress + WooCommerce",
    image: cctvBiharProject,
    url: "https://cctvbihar.com/",
    summary: "A security-equipment store built from scratch to final launch.",
    points: [
      "End-to-end WooCommerce configuration",
      "Product structure and store setup",
      "Responsive page design",
    ],
    technologies: ["WordPress", "WooCommerce", "Elementor"],
  },
  {
    title: "NewNet Secure Transactions",
    kind: "Migration + redesign",
    image: newnetProject,
    url: "https://newnet.com",
    summary: "Moved a client site from Duda to WordPress and redesigned it on the way.",
    points: [
      "Duda to WordPress migration, rebuilt in Elementor",
      "Modern responsive UI/UX redesign",
      "Image compression, asset handling and cross-browser testing",
    ],
    technologies: ["WordPress", "Elementor", "UI/UX"],
  },
  {
    title: "Moonglade Atelier",
    kind: "Creative agency site",
    image: moongladeProject,
    url: "https://www.moongladeatelier.com/",
    summary: "An animated agency site with page transitions and an interactive 3D feel.",
    points: [
      "Animated page transitions and modern routing",
      "Reusable UI components",
      "Three.js visuals tuned for a polished brand presence",
    ],
    technologies: ["React.js", "TypeScript", "Three.js", "Framer Motion"],
  },
];

// The rest, shown as an expandable list under "More projects".
export const MORE_PROJECTS = [
  {
    title: "Anika Farm",
    type: "Client",
    tagline: "Shopping app for Android and iOS",
    status: "Live",
    image: anikaFarmProject,
    description:
      "Built Anika Farm's shopping app for both Android and iOS, taking it through development and store review to launch. It's live on Google Play and the App Store.",
    technologies: ["Mobile App", "Android", "iOS"],
    url: "",
    playStore: "https://play.google.com/store/apps/details?id=in.anikafarm.app",
    appStore: "https://apps.apple.com/in/app/anika-farm/id6833831489",
  },
  {
    title: "Urban Psychotic",
    type: "Client",
    tagline: "Shopify eCommerce store",
    status: "Live",
    image: project2,
    description:
      "Complete Shopify store setup with theme customization, payment gateway integration, automated shipping, discount systems and third-party apps, tuned for a smooth checkout.",
    technologies: ["Shopify", "Liquid", "JavaScript"],
    url: "https://urbanpsychotic.com",
  },
  {
    title: "RenewHouse",
    type: "Build",
    tagline: "Home renovation website",
    status: "Built",
    image: renewhouseProject,
    description:
      "A full renovation business website in WordPress and Elementor, with hero, services, process, portfolio, testimonials, FAQs and CTA-focused service pages.",
    technologies: ["WordPress", "Elementor", "UI/UX"],
    url: "",
  },
  {
    title: "NexGen",
    type: "Product",
    tagline: "Platform connecting developers and customers",
    status: "Live",
    image: project1,
    description:
      "A Next.js platform for custom website services, with user authentication, database integration and a scalable content workflow for clients and developers.",
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB"],
    url: "https://nexxgenn.netlify.app/",
    github: "https://github.com/Abhishekch20/NexGen-Connects-Developers-Customers",
  },
  {
    title: "Chit-Chat",
    type: "Product",
    tagline: "Real-time chat application",
    status: "Live",
    image: chitchatProject,
    description:
      "Instant messaging over Socket.io, with group rooms through unique room IDs and a simple responsive interface for session-based conversations.",
    technologies: ["Node.js", "Socket.io", "JavaScript"],
    url: "https://chit-chat-5e9g.onrender.com/",
    github: "https://github.com/Abhishekch20/CHIT-CHAT-Chat-Application-",
  },
  {
    title: "Sign Language Recognition",
    type: "ML",
    tagline: "Real-time ASL fingerspelling, 95.79% accuracy",
    status: "Research",
    image: project3,
    description:
      "A CNN-based model that turns hand gestures into text in real time, built to help deaf and speech-impaired people communicate.",
    technologies: ["Python", "TensorFlow", "OpenCV"],
    url: "",
    github: "https://github.com/Abhishekch20/SIGN-LANGUAGE-RECOGNITION",
  },
  {
    title: "Fuel Type Classification",
    type: "ML",
    tagline: "Vehicle fuel-type model, 99% accuracy",
    status: "Research",
    image: project4,
    description:
      "Classifies vehicle fuel types from a 2023 vehicle sales dataset. Random Forest reached 99% accuracy, ahead of KNN and other baselines.",
    technologies: ["Python", "Scikit-Learn", "Pandas"],
    url: "",
    github: "https://github.com/Abhishekch20/FUEL-TYPE-CLASSIFICATION",
  },
];

export const SERVICES = [
  {
    title: "Shopify & eCommerce",
    text: "Shopify stores and WooCommerce shops set up end to end: products, collections, payments, shipping and a checkout that converts.",
  },
  {
    title: "Websites & apps",
    text: "WordPress business sites, migrations and redesigns, custom React and Node.js web apps, and mobile apps for Android and iOS.",
  },
  {
    title: "Marketing & automation",
    text: "Digital marketing, lead capture, WhatsApp automation, chatbots and calling bots that answer customers while you work.",
  },
];

export const CLIENT_REACH = ["Local clients", "National clients", "International clients"];

export const HIGHLIGHTS = [
  { title: "Stores that sell", text: "Shopify and WooCommerce builds for food, footwear, fashion and electronics brands, live and taking orders." },
  { title: "Clean migrations", text: "Moved a live business site from Duda to WordPress and rebuilt the design without losing what worked." },
  { title: "Apps in both stores", text: "Anika Farm, a mobile app built for Android and iOS and live on Google Play and the App Store." },
  { title: "Applied ML", text: "A 95.79% accurate sign-language recogniser and a 99% accurate fuel-type classifier." },
];

export const FAQS = [
  {
    q: "What does Abhishek do?",
    a: "He builds Shopify stores, WordPress and WooCommerce websites and full-stack web apps for businesses, and sets up digital marketing and automation such as WhatsApp flows, chatbots and calling bots.",
  },
  {
    q: "Do you work with clients outside your city?",
    a: "Yes. I work remotely with local, national and international clients, so where your business is based doesn't matter.",
  },
  {
    q: "Can you migrate my existing website?",
    a: "Yes. I've moved sites between platforms (for example Duda to WordPress) and redesigned them along the way, with performance tuning and cross-browser testing.",
  },
  {
    q: "How do I start a project?",
    a: "Send a short brief through the form below, or by email. I'll reply with next steps and a rough plan.",
  },
];

// Web3Forms access key for the contact form (free at web3forms.com, sent to your email).
// It's safe to keep in front-end code: it can only deliver messages to your inbox.
export const WEB3FORMS_KEY = "3a8b9c3f-efc5-4216-9a3a-8dbbeff1bcea";

export const CONTACT = {
  email: "abhishekchiluveru1@gmail.com",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Abhishekch20" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-chiluveru-a72a37260/" },
  { label: "Instagram", href: "https://www.instagram.com/abhishekchiluveru_/" },
  { label: "X", href: "https://twitter.com/AbhishekCh119" },
];
