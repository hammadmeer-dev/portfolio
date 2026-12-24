// All the words, links and pictures on the site live here.

export const person = {
  name: "Hammad Meer",
  email: "hammad24197@gmail.com",
  resume: "/Hammad_Farooq_Meer.pdf",
  photo: "/hammad-meer.jpg",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/hammadmeer-dev" },
  { name: "LinkedIn", href: "https://pk.linkedin.com/in/hammad-meer-dev" },
  { name: "Instagram", href: "https://www.instagram.com/hammadmeer_dev/" },
  { name: "Facebook", href: "https://www.facebook.com/hammad.mir.338?mibextid=ZbWKwL" },
];

export const services = [
  { id: "interfaces", title: "Interfaces", text: "Fast, responsive screens in React and Tailwind CSS, with motion where it helps." },
  { id: "apis", title: "APIs", text: "Node.js and Express endpoints that are clear to call and quick to answer." },
  { id: "data", title: "Databases", text: "MongoDB collections shaped around how the app reads and writes." },
  { id: "auth", title: "Sign-in", text: "Accounts protected with JSON Web Tokens, from first login to log out." },
  { id: "payments", title: "Payments", text: "Stripe checkout, built and verified in test mode." },
  { id: "wordpress", title: "WordPress", text: "Plugin screens and block editor tools, rebuilt as React components." },
] as const;

export type ServiceId = (typeof services)[number]["id"];

// 29 tools plus the counter tile fill the 6 by 5 grid.
export const tools: { name: string; src: string; dark?: boolean }[] = [
  { name: "HTML", src: "/html.png" },
  { name: "CSS", src: "/css.png" },
  { name: "JavaScript", src: "/js.png" },
  { name: "TypeScript", src: "/ts.png" },
  { name: "PHP", src: "/tools/php.svg" },
  { name: "React", src: "/react.png" },
  { name: "Next.js", src: "/next.png", dark: true },
  { name: "Redux Toolkit", src: "/redux.png" },
  { name: "Tailwind CSS", src: "/tailwind.png" },
  { name: "Material UI", src: "/mui.png" },
  { name: "Framer Motion", src: "/framer.png" },
  { name: "Vite", src: "/tools/vite.svg" },
  { name: "Node.js", src: "/node-js.png" },
  { name: "Express", src: "/express.png", dark: true },
  { name: "WordPress", src: "/tools/wordpress.svg" },
  { name: "MongoDB", src: "/mongodb.png" },
  { name: "MySQL", src: "/mysql.png" },
  { name: "Supabase", src: "/tools/supabase.svg" },
  { name: "Firebase", src: "/Firebase.png" },
  { name: "Git", src: "/tools/git.svg" },
  { name: "GitHub", src: "/tools/github.svg" },
  { name: "Docker", src: "/tools/docker.svg" },
  { name: "AWS", src: "/tools/aws.svg" },
  { name: "Netlify", src: "/tools/netlify.svg" },
  { name: "Vercel", src: "/tools/vercel.svg" },
  { name: "Railway", src: "/tools/railway.svg" },
  { name: "Postman", src: "/tools/postman.svg" },
  { name: "Stripe", src: "/tools/stripe.svg" },
  { name: "Cloudinary", src: "/tools/cloudinary.svg" },
];

export const jobs = [
  {
    company: "WPBrigade",
    role: "Software engineer",
    when: "Oct 2025 to Apr 2026",
    text: "Moved older WordPress plugin screens to React on LoginPress, Analytify and Simple Social Buttons, and worked on MERN apps from front end to back end.",
  },
  {
    company: "WSolutionz",
    role: "WordPress designer",
    when: "Jun 2021 to Mar 2022",
    text: "Designed and built websites for export companies in Pakistan, working directly with each client on layout, branding, speed and search.",
  },
];

// Thumbnails are placeholder drawings. To use your own, replace the files in
// public/thumbs (1440 x 686 pixels) and update the alt text here.
export const projects = [
  {
    title: "Traveler",
    tone: "blue",
    text: "A social network for people who travel. They share trips, follow each other, and get AI travel suggestions and live updates.",
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, JWT",
    src: "/thumbs/traveler.png",
    alt: "Illustration of Traveler: a route over mountains beside a shared trip post",
    href: "https://truetraveler.netlify.app/",
    action: "Visit Traveler",
  },
  {
    title: "Craftkit",
    tone: "orange",
    text: "A free, open-source resume builder. Pick a template, watch the page update as you type, and export a PDF that hiring software can read.",
    stack: "Next.js, full stack",
    src: "/thumbs/craftkit.png",
    alt: "Illustration of Craftkit: a form on the left filling in a resume on the right",
    href: "https://craftkit.netlify.app/",
    action: "Visit Craftkit",
  },
  {
    title: "Foodie",
    tone: "ink",
    text: "An online store for groceries and fast food, with product filters, a cart, secure sign-in and Stripe checkout in test mode.",
    stack: "React, Redux Toolkit, Tailwind CSS, Node.js, Express, MongoDB, Stripe",
    src: "/thumbs/foodie.png",
    alt: "Illustration of Foodie: a grid of groceries beside a shopping cart",
    href: "https://github.com/hammadm1r/Foodie-App",
    action: "View the code",
  },
];
