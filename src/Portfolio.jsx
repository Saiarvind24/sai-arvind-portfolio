import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import styles from "./Portfolio.module.css";
import emailjs from "@emailjs/browser";
import { Reveal, RevealGroup, RevealItem } from "./components/Reveal";
import { ScrambleText, TypeLine } from "./components/Terminal";

const sections = [
  "OVERVIEW",
  "ORGLIDE",
  "WORK",
  "EDUCATION",
  "CERTIFICATIONS",
  "SKILLS",
  "ARTIST",
  "CONTACT",
];

const navLabels = {
  OVERVIEW: "~/overview",
  ORGLIDE: "~/orglide",
  WORK: "~/work",
  EDUCATION: "~/education",
  CERTIFICATIONS: "~/certs",
  SKILLS: "~/stack",
  ARTIST: "~/artist",
  CONTACT: "~/contact",
};

/* ORGLIDE: trimmed flagship capabilities */
const orglideCapabilities = [
  { tag: "platform", title: "Multi-Tenant Governance", desc: "Tenant-scoped isolation across data, events, and audit, with organization-level RBAC enforced at every service boundary." },
  { tag: "ai", title: "Event-Driven Orchestration", desc: "A Kafka-backed pipeline that coordinates matching, review, memory, and forecast workers through a tracked job lifecycle." },
  { tag: "trust", title: "Immutable Audit Chains", desc: "Append-only, hash-linked records spanning every AI decision and human action, tamper-evident and fully reconstructable." },
  { tag: "memory", title: "Vector Compliance Memory", desc: "pgvector-backed precedent layer so every closed control becomes context the next decision can draw on." },
  { tag: "ops", title: "Real-Time Telemetry", desc: "Live pipeline health and job state streamed to an operator console over WebSocket, for visibility without polling." },
  { tag: "security", title: "Secure Evidence Infrastructure", desc: "Encrypted, lineage-tracked documents with signed retrieval, retention, and legal-hold workflows." },
];

const orglideFacts = [
  { value: "multi_tenant", label: "governance architecture" },
  { value: "event_driven", label: "AI orchestration" },
  { value: "immutable", label: "audit + evidence chain" },
  { value: "vector_native", label: "compliance memory" },
];

const socials = [
  { href: "https://github.com/Saiarvind24", img: "./github-icon-2.svg", label: "GitHub" },
  { href: "https://www.linkedin.com/in/sai-arvind-vs-5051b421b/", img: "./linkedln logo 1.png", label: "LinkedIn" },
  { href: "https://www.youtube.com/@SAMUSIQ", img: "./youtube logo.png", label: "YouTube" },
  { href: "https://www.instagram.com/ft_sai_arvind/", img: "./pngwing.com (3).png", label: "Instagram" },
  { href: "https://open.spotify.com/artist/1ynHbHmxY8pnVWAv9B8e4f?si=ne0oFUgDS7-KiXQ9v6qeIg", img: "./pngwing.com.png", label: "Spotify" },
];

const techStack = [
  { img: "./Java.png", name: "Java" },
  { img: "./Python.png", name: "Python" },
  { img: "./Javascript.png", name: "JavaScript" },
  { img: "./htmllogo.png", name: "HTML" },
  { img: "./csslogo.png", name: "CSS" },
  { img: "./React.png", name: "React" },
  { img: "./mongodblogo.png", name: "MongoDB" },
  { img: "./sql.png", name: "MySQL" },
  { img: "./awslogo.png", name: "AWS" },
  { img: "./Microsoft_Azure_Logo.png", name: "Azure" },
  { img: "./docker.png", name: "Docker" },
  { img: "./Git.png", name: "Git" },
];

/* code-comment style section header */
function SectionHead({ cmd, title, lead, index }) {
  return (
    <div className={styles.sectionHead}>
      <div className={styles.sectionCmd}>
        <span className={styles.prompt}>sai@portfolio</span>
        <span className={styles.promptPath}>:~$</span>
        <TypeLine className={styles.cmdText} text={cmd} />
      </div>
      <ScrambleText as="h2" className={styles.sectionTitle} text={title} />
      {lead && <p className={styles.sectionLead}>{lead}</p>}
    </div>
  );
}

export default function SaiArvindPortfolio() {
  const [activeSection, setActiveSection] = useState("OVERVIEW");
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("");

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const formRef = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_obo7wp7",
        "template_vxm8oyb",
        formRef.current,
        "RcjRcMbd_c4u1Hicl"
      )
      .then(
        () => {
          alert("Message sent successfully ✓");
          formRef.current.reset();
        },
        (error) => {
          console.error(error);
          alert("Failed to send message. Please try again.");
        }
      );
  };

  const sectionRefs = useRef(
    sections.reduce((acc, sec) => {
      acc[sec] = React.createRef();
      return acc;
    }, {})
  );

  const scrollToSection = (section) => {
    sectionRefs.current[section].current?.scrollIntoView({ behavior: "smooth" });
  };

  /* live clock for the status bar */
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  /* Active nav + header state */
  useEffect(() => {
    let ticking = false;
    let currentSectionRef = "OVERVIEW";

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollMiddle = window.innerHeight / 2;
        let closestSection = "OVERVIEW";
        let smallestDistance = Infinity;
        sections.forEach((sec) => {
          const element = sectionRefs.current[sec]?.current;
          if (!element) return;
          const rect = element.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          const distance = Math.abs(scrollMiddle - sectionCenter);
          if (distance < smallestDistance) {
            smallestDistance = distance;
            closestSection = sec;
          }
        });
        if (currentSectionRef !== closestSection) {
          currentSectionRef = closestSection;
          setActiveSection(closestSection);
        }
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fade = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className={styles.page}>
      <div className={styles.bgFx} aria-hidden="true">
        <div className={styles.bgGrid} />
        <i className={styles.sq} />
        <i className={styles.sq} />
        <i className={styles.sq} />
        <i className={styles.sq} />
        <i className={styles.sq} />
      </div>
      <div className={styles.scanlines} aria-hidden="true" />

      {/* ===== LIGHTBOX ===== */}
      {lightboxSrc && (
        <div className={styles.lightboxOverlay} onClick={() => setLightboxSrc(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightboxSrc(null)} aria-label="Close">
            [esc]
          </button>
          <img src={lightboxSrc} alt="" className={styles.lightboxImage} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      {/* ===== SCROLL PROGRESS ===== */}
      <motion.div className={styles.scrollProgress} style={{ scaleX: progressScaleX }} />

      {/* ===== HEADER ===== */}
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
        <button className={styles.brand} onClick={() => scrollToSection("OVERVIEW")} aria-label="Back to top">
          <span className={styles.brandName}>sai_arvind_vs</span>
          <span className={styles.brandExt}>.java</span>
        </button>

        <button className={styles.hamburger} onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu">
          {menuOpen ? "[x]" : "[≡]"}
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => {
                scrollToSection(sec);
                setMenuOpen(false);
              }}
              className={`${styles.navItem} ${activeSection === sec ? styles.navActive : ""}`}
            >
              {navLabels[sec]}
            </button>
          ))}
        </nav>

        <a
          className={styles.resumeBtn}
          href="/Sai_Arvind_Portfolio_CV.pdf"
          download="Sai Arvind VS - Resume.pdf"
        >
          resume<span className={styles.resumeArrow}>&#8595;</span>
        </a>

        <button className={styles.contactBtn} onClick={() => scrollToSection("CONTACT")}>
          hire()<span className={styles.blinkInline}>_</span>
        </button>
      </header>

      <main className={styles.main}>
        {/* ========= HERO ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          animate="visible"
          ref={sectionRefs.current.OVERVIEW}
          className={styles.hero}
        >
          <div className={styles.terminalWindow}>
            <div className={styles.termBar}>
              <span className={styles.termDots}>
                <i /><i /><i />
              </span>
              <span className={styles.termTitle}>SaiArvind.java · jshell · 96×32</span>
            </div>
            <div className={styles.termBody}>
              <div className={styles.termLine}>
                <span className={styles.prompt}>sai@portfolio</span>
                <span className={styles.promptPath}>:~$</span>
                <TypeLine className={styles.cmdText} text="java SaiArvind --profile" speed={55} />
              </div>

              <ScrambleText as="h1" className={styles.heroName} text="Sai Arvind VS" trigger="mount" duration={1100} />
              <p className={styles.heroRole}>
                <span className={styles.rolePart}>software &amp; platform engineer</span>
                <span className={styles.roleSep}>::</span>
                <span className={styles.rolePart}>founder @ <a href="https://www.orglide.com" target="_blank" rel="noreferrer" className={styles.inlineLink}>ORGLIDE</a></span>
                <span className={styles.roleSep}>::</span>
                <span className={styles.rolePart}>musician</span>
              </p>

              <div className={styles.termLine} style={{ marginTop: "22px" }}>
                <span className={styles.prompt}>sai@portfolio</span>
                <span className={styles.promptPath}>:~$</span>
                <TypeLine className={styles.cmdText} text="cat Summary.java" speed={55} startDelay={700} />
              </div>
              <p className={styles.heroLead}>
                I build software that runs in production: distributed backends,
                AI pipelines, and the cloud infrastructure behind them. As founder
                of <strong>ORGLIDE</strong>, I built an enterprise AI governance
                platform end-to-end. Off the clock, a musician with 500K+ streams
                across 123 countries.
              </p>

              <div className={styles.heroActions}>
                <button className={styles.btnPrimary} onClick={() => scrollToSection("WORK")}>
                  <span className={styles.btnArrow}>&gt;</span> viewWork()
                </button>
                <button className={styles.btnGhost} onClick={() => scrollToSection("CONTACT")}>
                  contact()
                </button>
              </div>

              <div className={styles.socialRow}>
                <span className={styles.socialLabel}>// connect</span>
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label} aria-label={s.label}>
                    <img src={s.img} alt={s.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.portraitWindow}>
            <div className={styles.termBar}>
              <span className={styles.termDots}><i /><i /><i /></span>
              <span className={styles.termTitle}>~/portrait.jpg</span>
            </div>
            <div className={styles.portrait}>
              <img src="/IMG_6784.JPG.jpeg" alt="Sai Arvind VS" />
              <span className={styles.portraitTag}>// Dublin, Ireland</span>
            </div>
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= ORGLIDE ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.ORGLIDE}
          className={styles.section}
        >
          <div className={styles.sectionHead}>
            <div className={styles.sectionCmd}>
              <span className={styles.prompt}>sai@portfolio</span>
              <span className={styles.promptPath}>:~$</span>
              <TypeLine className={styles.cmdText} text="cat Orglide.java  // flagship · founder" />
            </div>
            <div className={styles.orglideHead}>
              <div className={styles.orglideIdentity}>
                <div className={styles.orglideLogo}>
                  <img src="/Orglide Design logo.png" alt="ORGLIDE" />
                </div>
                <div>
                  <ScrambleText as="h2" className={styles.sectionTitle} text="ORGLIDE" />
                  <p className={styles.orglideSub}>enterprise_ai_governance_platform</p>
                </div>
              </div>
              <div className={styles.orglideMeta}>
                <span>founder &amp; lead platform engineer</span>
                <span className={styles.orglideMetaDim}>2025 → present · ireland</span>
              </div>
            </div>
          </div>

          <p className={styles.sectionLead}>
            ORGLIDE is an enterprise AI governance platform for regulated industries.
            I architected and engineered it end-to-end: the distributed services, the
            event-driven AI orchestration, the audit and evidence systems, and the
            operational intelligence layer that ties them together.
          </p>

          <RevealGroup className={styles.cardGrid3} stagger={0.06}>
            {orglideCapabilities.map((c, i) => (
              <RevealItem key={i} className={styles.featureCard}>
                <span className={styles.cardTag}>#{c.tag}</span>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardDesc}>{c.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className={styles.factStrip}>
            {orglideFacts.map((f, i) => (
              <div key={i} className={styles.fact}>
                <span className={styles.factValue}>{f.value}</span>
                <span className={styles.factLabel}>{f.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.linkRow}>
            <a href="https://www.orglide.com" target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              <span className={styles.btnArrow}>&gt;</span> orglide.com
            </a>
            <a href="https://www.linkedin.com/company/orglide/" target="_blank" rel="noreferrer" className={styles.btnGhost}>
              company on linkedin
            </a>
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= WORK ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.WORK}
          className={styles.section}
        >
          <SectionHead
            cmd="ls src/main/java/projects"
            title="Engineering Projects"
            lead="Alongside ORGLIDE, a selection of platforms, AI systems, and client engagements I've architected and shipped."
          />

          {/* LINGOBRIDGE */}
          <div className={styles.project}>
            <div className={styles.projectHead}>
              <ScrambleText as="h3" className={styles.projectTitle} text="LingoBridge" />
              <span className={styles.projectMeta}>multilingual_communication_platform</span>
            </div>
            <div className={styles.gallery}>
              {["1", "2", "3", "4", "6", "7"].map((n) => (
                <button key={n} className={styles.galleryItem} onClick={() => setLightboxSrc(`./lingo ${n}.jpg`)}>
                  <img src={`./lingo ${n}.jpg`} alt={`LingoBridge screen ${n}`} />
                </button>
              ))}
            </div>
            <p className={styles.projectBody}>
              A fully functional multilingual communication platform with real-time
              translation for text, audio, and documents. Speech-to-text with instant
              translation, document and media uploads with transcripts, OTP-based
              registration, and per-user chat controls. Translation latency cut by ~60%
              using Azure Cognitive Services, with ~95% accuracy in testing.
            </p>
            <div className={styles.tagRow}>
              {["Spring Boot", "Azure AI", "REST APIs", "CI/CD", "Cloud Native", "Speech-to-Text"].map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>

          {/* REAL-TIME VISUAL AI */}
          <div className={styles.project}>
            <div className={styles.projectHead}>
              <ScrambleText as="h3" className={styles.projectTitle} text="Real-Time Visual AI Inference" />
              <span className={styles.projectMeta}>local_vision_language_system</span>
            </div>
            <div className={styles.projectSplit}>
              <div className={styles.projectVideoWrap}>
                <div className={styles.termBar}>
                  <span className={styles.termDots}><i /><i /><i /></span>
                  <span className={styles.termTitle}>java Inference --live</span>
                </div>
                <video className={styles.projectVideo} autoPlay loop muted playsInline>
                  <source src="./Linkdn post .mov" type="video/mp4" />
                </video>
              </div>
              <div className={styles.projectSplitText}>
                <p className={styles.projectBody}>
                  A low-latency system that continuously analyzes a video stream and
                  produces immediate scene descriptions, running entirely on local
                  hardware.
                </p>
                <ul className={styles.projectList}>
                  <li><strong>Backend:</strong> llama.cpp inference engine with all 33 model layers offloaded to an NVIDIA RTX 3050 GPU for rapid response.</li>
                  <li><strong>Model:</strong> HuggingFace SmolVLM-500M, a compact multimodal vision-language model.</li>
                  <li><strong>Frontend:</strong> React + Vite managing the webcam feed and rendering AI-generated captions.</li>
                  <li><strong>Integration:</strong> Engineered the full frontend-backend API path, resolving CORS for a stable connection.</li>
                </ul>
                <div className={styles.tagRow}>
                  {["Python", "CUDA", "Computer Vision", "LLM", "React", "C++", "CMake"].map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* MEDICAL CHATBOT */}
          <div className={styles.project}>
            <div className={styles.projectHead}>
              <ScrambleText as="h3" className={styles.projectTitle} text="Medical Assistant Chatbot" />
              <span className={styles.projectMeta}>nlp_emotion_aware_conversation</span>
            </div>
            <p className={styles.projectBody}>
              A medical-assistant chatbot built around a responsive React interface,
              with NLP models trained in TensorFlow for accurate understanding of health
              queries. Emotion-aware responses use Transformer architectures and OpenAI
              APIs to adapt to detected user sentiment, with a structured deployment built
              for long-term reliability.
            </p>
            <div className={styles.tagRow}>
              {["NLP", "React", "TensorFlow", "Transformers", "OpenAI API"].map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>

          {/* FREELANCE */}
          <div className={styles.project}>
            <div className={styles.projectHead}>
              <ScrambleText as="h3" className={styles.projectTitle} text="Freelance Software Engineer" />
              <span className={styles.projectMeta}>independent_client_delivery · 2023-2024</span>
            </div>

            <div className={styles.subProject}>
              <h4 className={styles.subProjectTitle}>Ticketing Platform · AWS Cloud System</h4>
              <span className={styles.subProjectRole}>head_of_core_committee</span>
              <p className={styles.projectBody}>
                Led the end-to-end build of a serverless-inspired AWS event platform:
                authentication, authorization, messaging queues, error handling, and
                distributed persistence. A celebrity announcement drove viral demand; the
                highly available architecture (Stripe payments, NoSQL persistence,
                deployment automation, Docker) absorbed a 45× surge to 90,000 users with
                zero downtime.
              </p>
              <div className={styles.tagRow}>
                {["AWS", "EC2", "ELB", "Docker", "Stripe", "NoSQL", "Auto Scaling"].map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>

            <div className={styles.subProjectDivider} />

            <div className={styles.subProject}>
              <h4 className={styles.subProjectTitle}>Farmvalli Organics · Cloud E-Commerce Platform</h4>
              <p className={styles.projectBody}>
                Owned delivery of a globally distributed client platform: enterprise API
                design, relational and NoSQL persistence, authentication flows, and
                translating business requirements into scalable backend architecture.
                Shipped well-tested, documented code in Java, Python, and Node.js with REST
                APIs and Jenkins CI/CD.
              </p>
              <div className={styles.tagRow}>
                {["Java", "Python", "Node.js", "REST APIs", "CI/CD", "Jenkins"].map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= EDUCATION ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.EDUCATION}
          className={styles.section}
        >
          <SectionHead cmd="cat Education.java" title="Education" />

          <div className={styles.eduGrid}>
            <div className={styles.eduCard}>
              <div className={styles.eduLogo}>
                <img src="./university-college-dublin4379.jpg" alt="University College Dublin" />
              </div>
              <div className={styles.eduContent}>
                <h3>University College Dublin, Ireland</h3>
                <h4>MSc Computer Science · CGPA 3.29/4.2 (2:1)</h4>
                <p>
                  Software Engineering, Generative AI, Cloud Computing, ML in Python,
                  Data Science in Python, Data Programming with R, Big Data Programming,
                  Information Visualisation.
                </p>
                <span className={styles.eduYear}>2024 → 2025</span>
              </div>
            </div>

            <div className={styles.eduCard}>
              <div className={styles.eduLogo}>
                <img src="./kcg logo.jpg" alt="KCG College of Technology" />
              </div>
              <div className={styles.eduContent}>
                <h3>KCG College of Technology (Anna University), Chennai, India</h3>
                <h4>B.E. Computer Science & Engineering · CGPA 7.9/10 (2:1)</h4>
                <p>
                  Object-Oriented Programming, Artificial Intelligence, Cloud Computing,
                  Machine Learning, Probability & Queuing Theory, Data Structures, DBMS,
                  Distributed Systems.
                </p>
                <span className={styles.eduYear}>2020 → 2024</span>
              </div>
            </div>
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= CERTIFICATIONS ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.CERTIFICATIONS}
          className={styles.section}
        >
          <SectionHead cmd="cat Certifications.java" title="Certifications" />

          <div className={styles.certGrid}>
            {[
              { img: "./Amazon_orange.png", title: "Amazon Certified Junior Software Developer (Ongoing)", desc: "Professional software engineering practices, cloud-native development, debugging workflows, and production-ready system design." },
              { img: "./Linkedin learning logo.png", title: "LinkedIn Learning · Java Engineering Track", desc: "Advanced paths in Java, Data Structures, the Java Collections Framework, Lambdas & Streams, and enterprise programming." },
              { img: "./Oracle-Symbol.png", title: "Oracle Java Foundations", desc: "Object-oriented programming, JVM fundamentals, core Java syntax, and software development best practices." },
              { img: "./university-college-dublin4379.jpg", title: "UCD Advantage Award", desc: "Recognition for leadership, innovation initiatives, professional development, and university engagement." },
              { img: "./NASA_Wormball_logo.png", title: "NASA Space Apps Challenge", desc: "Global innovation challenge building data-driven climate visualization systems from real scientific datasets." },
            ].map((c, i) => (
              <div key={i} className={styles.certCard}>
                <div className={styles.certLogo}>
                  <img src={c.img} alt="" />
                </div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= SKILLS ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.SKILLS}
          className={styles.section}
        >
          <SectionHead cmd="cat pom.xml" title="Tech Stack" />

          <div className={styles.skillGrid}>
            {techStack.map((s) => (
              <div key={s.name} className={styles.skillCard}>
                <div className={styles.skillLogo}>
                  <img src={s.img} alt={s.name} />
                </div>
                <h3>{s.name}</h3>
              </div>
            ))}
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= ARTIST & ACHIEVEMENTS ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.ARTIST}
          className={styles.section}
        >
          <SectionHead cmd="cat Artist.java  // beyond engineering" title="Artist & Achievements" />

          <div className={`${styles.artistText} ${expanded ? styles.artistExpanded : ""}`}>
            <p>
              I'm a software engineer who also plays the keyboard, and I've put real
              years into both. I studied Computer Science and build software for a
              living; I trained on the keyboard through Trinity College London,
              Grades 1 to 7.
            </p>
            <p>
              The two sides overlap more than people expect. Music taught me timing,
              structure, and how much practice a hard thing actually takes. Engineering
              taught me how to build systems that hold up under load. I've gone from
              playing classical pieces on stage to shipping backend services, and I try
              to get both right.
            </p>
            <p>
              I release my own music on YouTube and Spotify, where it has passed half a
              million streams across 123 countries. I don't treat the code and the music
              as two separate careers. They're just how I work.
            </p>
          </div>
          <button type="button" className={styles.readMoreBtn} onClick={() => setExpanded((p) => !p)}>
            {expanded ? "// show less" : "// read more →"}
          </button>

          <div className={styles.achievementGrid}>
            <div className={styles.achievementCard}>
              <div className={styles.achievementLogo}>
                <img src="./India_Br.webp" alt="India Book of Records" />
              </div>
              <h3>India Book of Records</h3>
              <h4>most people playing mozart symphony 25 (1st movement) on keyboard</h4>
              <p>
                An event in which 75 people, including V. S. Sai Arvind, performed Mozart
                Symphony 25 (1st movement) on electronic keyboard, April 28, 2013,
                Kumara Raja Muthaiah Hall, Chennai.
              </p>
            </div>

            <div className={styles.achievementCard}>
              <div className={styles.achievementLogo}>
                <img src="./trinity_college_london_logo_1.png" alt="Trinity College London" />
              </div>
              <h3>Trinity College London</h3>
              <p>
                Passed the keyboard graded exams from Grade 1 through Grade 7, each with
                a merit, over several years of practice.
              </p>
            </div>

            <div className={styles.achievementCard}>
              <div className={styles.achievementLogo}>
                <img src="./pngwing.com.png" alt="Spotify" />
              </div>
              <h3>500K+ Streams</h3>
              <p>
                Independently scaled a music production project to 500,000+ total streams,
                reaching listeners in 123 countries with strong engagement across the USA,
                UK, and India.
              </p>
            </div>

            <div className={styles.achievementCard}>
              <div className={styles.achievementLogoDual}>
                <img src="./VijayTakkarLogo.webp.png" alt="Vijay Television" />
                <img src="./TTF.png" alt="Vijay Takkar" />
              </div>
              <h3>Vijay Television · Vijay Takkar</h3>
              <p>
                KCG Band secured finalist status among 50 statewide teams and achieved
                Runner-Up in the televised finals.
              </p>
            </div>
          </div>

          <div className={styles.artistVideoWrap}>
            <div className={styles.termBar}>
              <span className={styles.termDots}><i /><i /><i /></span>
              <span className={styles.termTitle}>java Reel --play</span>
            </div>
            <video className={styles.artistVideo} autoPlay loop muted playsInline>
              <source src="./Web Video 2(main).mp4" type="video/mp4" />
            </video>
          </div>

          <div className={styles.resumeCard}>
            <div>
              <span className={styles.resumeCmd}>// download Resume.pdf</span>
              <h3 className={styles.resumeTitle}>Download Resume</h3>
              <p className={styles.resumeDesc}>A one-page overview of experience, skills, and education.</p>
            </div>
            <a href="/Sai_Arvind_Portfolio_CV.pdf" download="Sai Arvind VS - Resume.pdf" className={styles.btnPrimary}>
              <span className={styles.btnArrow}>&gt;</span> downloadCV()
            </a>
          </div>
        </motion.section>

        <div className={styles.divider} />

        {/* ========= CONTACT ========= */}
        <motion.section
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          ref={sectionRefs.current.CONTACT}
          className={styles.section}
        >
          <SectionHead
            cmd="java Contact --init"
            title="Let's work together"
            lead="Open to engineering roles, platform and AI infrastructure work, and collaborations. Send a message and I'll get back to you."
          />

          <form ref={formRef} onSubmit={sendEmail} className={styles.contactForm}>
            <div className={styles.formRow}>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>String name =</span>
                <input name="user_name" placeholder='"your name"' required />
              </label>
              <label className={styles.field}>
                <span className={styles.fieldLabel}>String email =</span>
                <input name="user_email" type="email" placeholder='"you@domain.com"' required />
              </label>
            </div>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>String message =</span>
              <textarea name="message" placeholder='"what are we building?"' rows={5} required />
            </label>
            <button type="submit" className={styles.btnPrimary}>
              <span className={styles.btnArrow}>&gt;</span> sendMessage()
            </button>
          </form>

          <p className={styles.contactDirect}>
            <span className={styles.contactDirectLabel}>// contact</span>
            <a href="mailto:vssaiarvind@gmail.com" className={styles.contactDirectLink}>
              vssaiarvind@gmail.com
            </a>
          </p>
        </motion.section>

        <footer className={styles.footer}>
          <span className={styles.footerName}>sai_arvind_vs<span className={styles.brandExt}>.java</span></span>
          <div className={styles.footerSocial}>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label} aria-label={s.label}>
                <img src={s.img} alt={s.label} />
              </a>
            ))}
          </div>
          <span className={styles.footerNote}>// © 2026 · all rights reserved</span>
        </footer>
      </main>

      {/* ===== STATUS BAR ===== */}
      <div className={styles.statusBar}>
        <span className={styles.statusItem}><span className={styles.statusDot} /> {activeSection.toLowerCase()}</span>
        <span className={styles.statusItemDim}>utf-8</span>
        <span className={styles.statusItemDim}>java · spring</span>
        <span className={styles.statusSpacer} />
        <span className={styles.statusItemDim}>dublin</span>
        <span className={styles.statusItem}>{clock}</span>
      </div>
    </div>
  );
}
