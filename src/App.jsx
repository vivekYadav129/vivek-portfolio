import {
  SiGooglegemini,
  SiScikitlearn,
  SiCodechef,
  SiGeeksforgeeks,
  SiX,
} from "react-icons/si";
import "./interactions.css";
import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  BrainCircuit,
  Files,
  Network,
  Search,
  Trees,
  ChartSpline,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Menu,
  X,
  Asterisk,
} from "lucide-react";
import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiApachemaven,
  SiTailwindcss,
  SiLeetcode,
  SiBootstrap,
  SiVite,
  SiHibernate,
} from "react-icons/si";
import "@fontsource-variable/bricolage-grotesque";
import { portfolioData as data } from "./data/portfolioData";
const { hero, contact, experience } = data;
const sections = [
  "Services",
  "Skills",
  "Experience",
  "Education",
  "Projects",
  "Contact",
];
const aiSkills = [
  [
    "Generative AI",
    ["Gemini", SiGooglegemini, "#85acff"],
    ["OpenAI", BrainCircuit, "#77dec5"],
    ["RAG", Files, "#d7adff"],
  ],
  [
    "Vector search",
    ["Embeddings", Network, "#eac2ff"],
    ["pgvector", SiPostgresql, "skyblue"],
    ["Cosine similarity", Search, "#fed375"],
  ],
  [
    "Machine learning",
    ["scikit-learn", SiScikitlearn, "#ffad64"],
    ["Random forest", Trees, "#9bdfaa"],
    ["Logistic regression", ChartSpline, "#87ceff"],
  ],
];
const skills = [
  [
    "Languages",
    ["Java", FaJava, "salmon"],
    ["JavaScript", FaJs, "gold"],
    ["Python", FaPython, "skyblue"],
  ],
  [
    "Backend",
    ["Spring Boot", SiSpringboot, "yellowgreen"],
    ["Hibernate", SiHibernate, "wheat"],
    ["Maven", SiApachemaven, "hotpink"],
  ],
  [
    "Frontend",
    ["React", FaReact, "cyan"],
    ["HTML", FaHtml5, "coral"],
    ["CSS", FaCss3Alt, "skyblue"],
  ],
  [
    "Databases",
    ["PostgreSQL", SiPostgresql, "skyblue"],
    ["MySQL", SiMysql, "orange"],
    ["MongoDB", SiMongodb, "mediumseagreen"],
  ],
  [
    "Development",
    ["Git", FaGitAlt, "tomato"],
    ["GitHub", FaGithub, "white"],
    ["Postman", SiPostman, "coral"],
  ],
  [
    "UI & tooling",
    ["Tailwind", SiTailwindcss, "turquoise"],
    ["Bootstrap", SiBootstrap, "plum"],
    ["Vite", SiVite, "gold"],
  ],
];
const profiles = [
  [
    "LeetCode",
    SiLeetcode,
    "https://leetcode.com/u/vivek_yadav18/",
    "vivek_yadav18",
    "Active coder",
    "#ffb54a",
    "I solve data structure and algorithm problems in Java. I compare time and space complexity, then refine solutions using hashing, two pointers and sliding windows.",
  ],
  [
    "GeeksforGeeks",
    SiGeeksforgeeks,
    "https://www.geeksforgeeks.org/profile/vy270dba9",
    "vy270dba9",
    "DSA practice",
    "#76db96",
    "I practice linked lists, searching and sorting in Java. I also review object-oriented design, SQL and database concepts for backend interviews.",
  ],
  [
    "GitHub",
    FaGithub,
    hero.githubUrl,
    "vivekYadav129",
    "Project repositories",
    "#e5e5df",
    "Explore my implementations of document retrieval in Cognivault AI, canvas editing in Matty and model evaluation in QuantEdge ML.",
  ],
  [
    "LinkedIn",
    FaLinkedin,
    hero.linkedinUrl,
    "vivekyadav129",
    "Open to work",
    "#76baff",
    "I’m a 2027 B.Tech IT candidate with Java and full-stack internship experience. Connect with me about Spring Boot, API development and graduate engineering roles.",
  ],
  [
    "X (Twitter)",
    SiX,
    "https://x.com/VivekYa73922404",
    "VivekYa73922404",
    "Developer network",
    "#e4e2fa",
    "I’m interested in how developers test APIs, evaluate AI-generated answers and deploy full-stack applications. I welcome technical discussions and project feedback.",
  ],
  [
    "CodeChef",
    SiCodechef,
    "https://www.codechef.com/users/vivek_129dev",
    "vivek_129dev",
    "Contest practice",
    "#e6ae87",
    "I practice timed programming in Java. I use input constraints to choose an algorithm and test boundary cases before submitting.",
  ],
];
const projects = [
  ...data.projects.slice(0, 2),
  {
    title: "QuantEdge ML",
    description:
      "I used scikit-learn to compare logistic regression and random forest models on historical stock data. I backtested the trading signals against a buy-and-hold baseline. The dashboard shows returns alongside risk.",
    techStack: ["Python", "Streamlit", "scikit-learn"],
    features: [
      "RSI and moving averages",
      "Backtesting",
      "Sharpe ratio and maximum drawdown",
    ],
    githubUrl: hero.githubUrl + "/-Quant-ML",
  },
  data.projects[2],
];
function Actions() {
  return (
    <div className="actions">
      <a href={"mailto:" + contact.email}>Get in touch</a>
      <a href={hero.resumePath} download="Vivek-Kumar-Yadav-Resume.pdf">
        <Download size={16} /> Résumé
      </a>
    </div>
  );
}
function Work({ item, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "-32%"]);
  const reduce = useReducedMotion();
  return (
    <article ref={ref}>
      <strong>0{i + 1}.</strong>
      <div>
        <a
          className="browser"
          href={item.liveUrl || item.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            "Open " + item.title + (item.liveUrl ? " demo" : " source code")
          }
        >
          <span className="viewTag" aria-hidden="true">
            <span>↗</span> {item.liveUrl ? "View" : "Code"}
          </span>
          <small>● ● ●　 /　 {item.title}</small>
          <div className="screen">
            <motion.div style={{ y: reduce ? 0 : y }} className={"art art" + i}>
              {item.preview ? (
                <img src={item.preview} alt={item.title + " homepage"} />
              ) : (
                <>
                  <b>{item.title}</b>
                  <svg viewBox="0 0 400 110" aria-hidden="true">
                    {Array.from({ length: 50 }, (_, k) => (
                      <rect
                        key={k}
                        x={k * 8}
                        y={95 - k - 17 * Math.sin(k / 3)}
                        width="5"
                        height={15 + k + 17 * Math.sin(k / 3)}
                        fill="currentColor"
                      />
                    ))}
                  </svg>
                  <small>Illustrative preview</small>
                </>
              )}
            </motion.div>
          </div>
        </a>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <small>{item.techStack.join(" · ")}</small>
        <details>
          <summary>Project details</summary>
          <ul>
            {item.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </details>
        <div className="links">
          {item.liveUrl && <a href={item.liveUrl}>Live demo ↗</a>}
          {item.githubUrl && (
            <a href={item.githubUrl}>Project repositories ↗</a>
          )}
        </div>
      </div>
    </article>
  );
}
export default function App() {
  const menu = useRef(null);
  useEffect(() => {
    const fine = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const nodes = document.querySelectorAll(
      ".toggle,.actions a,footer a:last-child,.browser,.grid > *, .timeline > div,.school",
    );
    function follow(event) {
      if (!fine.matches || event.pointerType === "touch") return;
      const el = event.currentTarget;
      const box = el.getBoundingClientRect();
      const x = event.clientX - box.left,
        y = event.clientY - box.top;
      const set = (name, value) => el.style.setProperty(name, value + "px");
      set("--px", x);
      set("--py", y);
      if (el.matches(".browser")) {
        set("--tagX", Math.min(x + 15, box.width - 108));
        set("--tagY", Math.min(y + 15, box.height - 54));
      } else if (el.matches(".toggle,.actions a,footer a:last-child")) {
        set("--dx", (x - box.width / 2) * 0.22);
        set("--dy", (y - box.height / 2) * 0.28);
      }
    }
    function reset(event) {
      for (const key of ["--dx", "--dy"])
        event.currentTarget.style.removeProperty(key);
    }
    for (const el of nodes) {
      el.addEventListener("pointermove", follow);
      el.addEventListener("pointerleave", reset);
    }
    return () => {
      for (const el of nodes) {
        el.removeEventListener("pointermove", follow);
        el.removeEventListener("pointerleave", reset);
      }
    };
  }, []);
  const links = sections.map((s) => (
    <a
      key={s}
      href={"#" + s.toLowerCase()}
      onClick={() => menu.current.close()}
    >
      {s}
    </a>
  ));
  return (
    <>
      <button
        className="toggle"
        aria-label="Open menu"
        onClick={() => menu.current.showModal()}
      >
        <Menu />
      </button>
      <dialog ref={menu}>
        <button aria-label="Close menu" onClick={() => menu.current.close()}>
          <X />
        </button>
        {links}
        <a href="#profiles" onClick={() => menu.current.close()}>
          Coding profiles
        </a>
        <a href="#about" onClick={() => menu.current.close()}>
          About
        </a>
      </dialog>
      <header id="home">
        <nav>
          <b>
            VIVEK<sup>©</sup>
          </b>
          <small>
            Java backend developer
            <br />
            Kanpur, India
          </small>
          {links}
        </nav>
        <h1>
          VIVEK YADAV
          <Asterisk strokeWidth={3.7} />
        </h1>
        <div className="intro">
          <div>
            <ArrowDownRight size={38} strokeWidth={1} />
            <p>
              I’m Vivek Kumar Yadav. I build Java APIs and React apps that help
              people search documents, create designs and explore data.
            </p>
            <Actions />
          </div>
          <img src="/vivek.jpg" alt="Vivek Kumar Yadav" />
          <div className="status">
            <small>Open to internships & graduate roles</small>
            <b>B.Tech ’27</b>
          </div>
        </div>
      </header>
      <main>
        <section id="services">
          <h2>What I do /</h2>
          <div className="serviceIntro">
            <small>✳ Services</small>
            <p>
              I build Java APIs, React applications and AI tools that let
              readers check the source behind an answer.
            </p>
          </div>
          <div className="serviceStack">
            {[
              [
                "Java backend development",
                "For Cognivault AI, I built Spring Boot APIs for document uploads, search and quizzes. I secured requests with JWT and tested access rules and invalid inputs.",
                [
                  "REST APIs with Spring Boot",
                  "JWT and role-based access",
                  "64 automated tests passed locally",
                ],
                "✦",
              ],
              [
                "Full-stack applications",
                "For Matty, I connected a React canvas to Spring Boot so users can sign in, upload images and reopen saved designs. Cloudinary stores the images and MongoDB stores design data.",
                [
                  "Interactive canvas editor",
                  "Cloudinary image uploads",
                  "Design storage in MongoDB",
                ],
                "✳",
              ],
              [
                "Document search with AI",
                "I split documents into passages and use vector search to find the sources behind each answer.",
                [
                  "PDF, DOCX and TXT processing",
                  "Semantic search with pgvector",
                  "Cited answers with Gemini or OpenAI",
                ],
                "✺",
              ],
            ].map(([title, body, items, symbol], i) => (
              <div className="service" key={title} style={{ "--step": i }}>
                <div className="serviceHead">
                  <b>( 0{i + 1} )</b>
                  <h3>{title}</h3>
                  <span aria-hidden="true">{symbol}</span>
                </div>
                <div className="serviceBody">
                  <p>{body}</p>
                  <ol>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="skills">
          <h2>
            Skills &amp;
            <br /> technologies
          </h2>
          <div className="grid">
            {[...skills, ...aiSkills].map(([s, ...list]) => (
              <div
                key={s}
                className={
                  aiSkills.some(([title]) => title === s)
                    ? "ai-skill"
                    : undefined
                }
              >
                <small>✦ {s}</small>
                <div className="icons">
                  {list.map(([name, Icon, color]) => (
                    <span key={name}>
                      <Icon color={color} />
                      {name}
                    </span>
                  ))}
                </div>
                {s === "Generative AI" && (
                  <p>
                    <b>Cognivault AI</b> uses retrieval-augmented generation
                    (RAG) to answer questions with citations. The backend
                    supports Gemini and OpenAI.
                  </p>
                )}
                {s === "Vector search" && (
                  <p>
                    <b>Cognivault AI</b> converts document passages and
                    questions into embeddings, then ranks passages by cosine
                    similarity in PostgreSQL.
                  </p>
                )}
                {s === "Machine learning" && (
                  <p>
                    <b>QuantEdge ML</b> compares two classifiers to estimate
                    whether the next trading day’s closing price will be higher.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
        <section id="experience">
          <h2>Work experience</h2>
          <div className="timeline">
            {[1, 0, 2].map((i) => (
              <div key={i}>
                <small>
                  {["Mar – May 2026", "Sep – Oct 2026", "Indian Railways"][i]}
                </small>
                <h3>{i === 2 ? "Industrial Intern" : experience[i].role}</h3>
                <b>{experience[i].company}</b>
                <p>{experience[i].description}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="education">
          <h2>Education</h2>
          <div className="school">
            <small>2023 — 2027 · Kanpur</small>
            <h3>B.Tech in Information Technology</h3>
            <p>
              University Institute of Engineering &amp; Technology, Chhatrapati
              Shahu Ji Maharaj University
            </p>
            <b>TCS CodeVita · Global rank 6,023</b>
          </div>
        </section>
        <div className="ticker" aria-hidden="true">
          {[1, 2, 3, 4].map((i) => (
            <span key={i}>Java Developer ✦ Full Stack Developer ✦ </span>
          ))}
        </div>
        <section id="projects">
          <h2>Selected works / (04)</h2>
          {projects.map((item, i) => (
            <Work key={item.title} item={item} i={i} />
          ))}
        </section>
        <section id="profiles">
          <small>✦ Contest practice &amp; social</small>
          <h2>Coding profiles</h2>
          <div className="codingSummary">
            <span>Active coder</span>
            <p>
              I practice algorithms in Java on LeetCode, GeeksforGeeks and
              CodeChef.
            </p>
            <b>TCS CodeVita · Global rank 6,023</b>
          </div>
          <div className="grid">
            {profiles.map(
              ([name, Icon, url, handle, badge, accent, description]) => (
                <a
                  className="profile"
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ "--accent": accent }}
                >
                  <div>
                    <Icon aria-hidden="true" />
                    <span>{badge}</span>
                  </div>
                  <h3>{name}</h3>
                  <code>@{handle}</code>
                  <p>{description}</p>
                  <div>
                    {name === "GitHub"
                      ? "Visit GitHub"
                      : name === "LinkedIn"
                        ? "Connect on LinkedIn"
                        : name === "X (Twitter)"
                          ? "Visit X profile"
                          : "View coding profile"}{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </div>
                </a>
              ),
            )}
          </div>
        </section>
        <section id="about" className="split">
          <img src="/vivek.jpg" loading="lazy" alt="" />
          <div>
            <h2>About me</h2>
            <p>
              I’m a final-year IT student in Kanpur. I like working on problems
              where I can check the result. For Cognivault AI, that meant
              building a set of 100 questions, including 20 the documents
              couldn’t answer.
            </p>
            <p>
              I’m looking for a Java backend or full-stack role where I can
              build APIs, write tests and learn through code reviews.
            </p>
          </div>
        </section>
        <section id="contact">
          <small>Available for opportunities</small>
          <h2>
            Let’s work
            <br />
            together
          </h2>
          <Actions />
          <a href={"mailto:" + contact.email}>{contact.email}</a>
        </section>
      </main>
      <footer>
        <b>© Vivek Kumar Yadav</b>
        {profiles.map(([s, , url]) => (
          <a key={s} href={url} target="_blank" rel="noopener noreferrer">
            {s}
          </a>
        ))}
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
