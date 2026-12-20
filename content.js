/* ==========================================================
   EDIT ME: everything on the site comes from this file.
   - Change the text between the quotes. Keep the quotes and commas.
   - To add an item, copy one { ... }, block and paste it below.
   - To hide something, empty it: "" for text, [] for a list.
   - Need a " inside your text? Write \" instead.
   ========================================================== */
const PROFILE = {
  name: "Your Name",
  firstName: "YourName",          // short name used in small labels
  role: "Your Job Title",
  about: [
    "Hi, I'm Your Name. Say in one or two sentences who you are and what you do.",
    "Add a second paragraph about what you're good at and what you're looking for.",
  ],

  // Contact
  location: "City, Country",
  email: "you@example.com",
  phone: "+00 000 000 0000",
  links: [
    { label: "GitHub",   url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username" },
  ],

  // Put your own CV in the assets folder with this same name
  cv: "assets/cv.pdf",

  experience: [
    {
      title: "Job Title", company: "Company Name", dates: "Jan 2025 – Present",
      points: [
        "Something you built, improved or were responsible for.",
        "A result with a number in it, if you have one.",
      ],
    },
    {
      title: "Intern", company: "Another Company", dates: "Jun – Sep 2024",
      points: ["What you worked on and what you learned."],
    },
  ],

  projects: [
    {
      name: "Project One", stack: ["HTML", "CSS", "JavaScript"],
      description: "What it does and who it's for.",
      link: "https://github.com/your-username/project-one",   // "" for no link
    },
    {
      name: "Project Two", stack: ["Python"],
      description: "The problem it solves and how you built it.",
      link: "",
    },
  ],

  education: [
    { school: "University Name", degree: "Bachelor of Something", dates: "2022 – 2026" },
    { school: "School Name",     degree: "High school diploma",   dates: "Graduated 2022" },
  ],

  skills: [
    { group: "Programming", items: ["Language 1", "Language 2", "Language 3"] },
    { group: "Tools",       items: ["Git", "GitHub"] },
  ],
  languages: ["English (fluent)", "Another language (native)"],

  certificates: [
    { name: "Certificate Name", issuer: "Issuer", date: "Jan 2026" },
  ],

  activities: [
    { name: "Club, hobby or volunteering", detail: "What you do there." },
  ],
};
