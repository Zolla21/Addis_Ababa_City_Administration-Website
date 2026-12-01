import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Developer | Zelalem Fissiha Demssie",
  description: "Fullstack developer, data analyst, machine learning researcher, and lecturer. View selected work, experience, education, and contact links.",
};

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "Kotlin", "Swift", "C++", "C", "R", "Rust"],
  },
  {
    title: "Web development",
    skills: ["React", "Next.js", "Angular", "Node.js", "NestJS", "Express.js", "REST APIs", "PHP", "Django", "Tailwind CSS"],
  },
  {
    title: "Data and machine learning",
    skills: ["Pandas", "NumPy", "Matplotlib", "Power BI", "TensorFlow", "PyTorch", "Keras", "XGBoost", "OpenCV", "Scikit-learn"],
  },
  {
    title: "Databases and engineering",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Firebase", "Oracle", "Git", "GitHub", "Agile", "Software QA"],
  },
];

const experience = [
  {
    period: "Nov 2026–Present",
    organization: "Five Star Elevator Manufacturing PLC · Addis Ababa, Ethiopia · On-site",
    role: "Information Technology Auditor",
    description: "Provide independent assurance on information systems, IT infrastructure, network security, and IT governance.",
    responsibilities: [
      "Develop the company’s IT audit framework and risk-based audit program.",
      "Assess IT security, access controls, backups, and disaster recovery.",
      "Review IT policies, procedures, and regulatory compliance.",
      "Evaluate software development practices, application security, and vulnerabilities.",
      "Identify IT risks, report audit findings, and recommend corrective actions.",
      "Advise management on technology strategy, IT governance, and digital transformation.",
    ],
    frameworks: ["COBIT", "ISO/IEC 27001", "NIST CSF", "CIS Controls", "OWASP"],
  },
  {
    period: "2025–Present",
    organization: "Ethiopian Public Service University",
    role: "Fullstack Developer",
    description: "Develop web applications using React, Next.js, Node.js, PostgreSQL, and REST APIs. Contribute to requirements analysis, database design, implementation, and maintainable application delivery.",
  },
  {
    period: "Current",
    organization: "Ethiopian Public Service University",
    role: "Data Analyst, ML Researcher & Lecturer",
    description: "Analyze institutional, business, software, and education data. Apply machine learning to software defect prediction and student performance analysis, teach computing, develop curricula, and supervise capstone projects.",
  },
  {
    period: "2017–2025",
    organization: "Ambo University",
    role: "Lecturer & IT Officer",
    description: "Taught computer science subjects including Python, artificial intelligence, databases, computer networks, and software engineering. Contributed to software lifecycle activities, quality assurance, deployment, and documentation.",
  },
  {
    period: "2016–2017",
    organization: "Welkesa and Chilalo Media",
    role: "Digital Marketing Officer",
    description: "Supported digital marketing, website and blog management, and digital content development.",
  },
];

const education = [
  {
    period: "2025–2026 · In progress",
    qualification: "MSc in Project Management",
    institution: "Florida Southeast University (FUSE), USA",
  },
  {
    period: "2024–2025",
    qualification: "Higher Diploma Program in Teaching in Higher Education",
    institution: "Ambo University",
  },
  {
    period: "2019–2021",
    qualification: "MSc in Software Engineering",
    institution: "Bahir Dar University, Bahir Dar Institute of Technology · GPA 3.79/4.00",
    detail: "Thesis: Class Imbalance Software Defect Prediction Model Using Machine Learning",
  },
  {
    period: "2012–2016",
    qualification: "BSc in Computer Science",
    institution: "Ambo University · GPA 3.76/4.00",
    detail: "Final project: Web Based Drug Store Management System for Ethiopian Red Cross Pharmacy",
  },
];

const projects = [
  {
    category: "AI & Machine Learning",
    title: "Deep Learning Framework for Automated Software Defect Prediction",
    description: "A machine learning framework for predicting software defects and supporting software quality assurance.",
    tags: ["Python", "Deep Learning", "Software QA"],
  },
  {
    category: "Education Technology",
    title: "Integrated Lecture Lab Framework Using Machine Learning",
    description: "An ML-supported framework designed to strengthen practical programming instruction and laboratory learning.",
    tags: ["Machine Learning", "Programming Education", "EdTech"],
  },
  {
    category: "Education Data",
    title: "Student Academic Performance Prediction System",
    description: "A predictive pipeline to identify students who may be at academic risk and support earlier intervention.",
    tags: ["Python", "Predictive Analytics", "Education"],
  },
  {
    category: "Digital Literacy",
    title: "Digital Literacy & ICT Integration Training",
    description: "Coordinated digital literacy training to help teachers integrate technology into teaching and learning.",
    tags: ["Training", "ICT Integration", "Education"],
  },
];

const certifications: [string, string, string][] = [
  ["2025", "Big Data, GIS & Data Visualization", "Power BI and humanitarian data analysis training"],
  ["2025", "Udacity Technology Nanodegrees", "AI Fundamentals, Programming Fundamentals, Data Analysis Fundamentals, and Android Developer Fundamentals"],
  ["2025", "Virtual Classroom English Methodology", "Peace Corps USA, seven-month virtual classroom program"],
  ["2025", "Building in Open edX Studio", "OEX101 training, Ministry of Education e-SHE"],
  ["2024", "Master Class for Teaching Online", "ASU Online / e-SHE"],
  ["2017", "Algorithm Design Award", "First place, 2nd Annual Programming Week, Dire Dawa University"],
  ["Recognition", "Community Service Training", "Basic Computer Skills training for the Ambo City Administration and Housing Office"],
];

const profileLinks = {
  portfolio: "https://zolla21.github.io/",
  cv: "https://zolla21.github.io/documents/Zelalem_Fissiha_CV.pdf",
  github: "https://github.com/Zolla21",
  linkedin: "https://www.linkedin.com/in/zelalem-fissiha-4b8345180/",
  email: "mailto:zelexbest@gmail.com",
  phone: "tel:+251909547594",
};

export default function DeveloperPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <Header />

      <section className="relative overflow-hidden bg-[#071F33] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(212,167,44,0.18),transparent_30%),linear-gradient(120deg,#071F33,#123B5D)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#E8BD49]">
              <span className="h-[2px] w-10 bg-[#D4A72C]" /> Developer profile
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Zelalem Fissiha Demssie
            </h1>
            <p className="mt-5 text-xl font-semibold text-white/85 sm:text-2xl">
              Fullstack Developer <span className="text-[#D4A72C]">·</span> IT Auditor <span className="text-[#D4A72C]">·</span> AI Researcher <span className="text-[#D4A72C]">·</span> Lecturer
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              I build web applications, analyze data, and apply machine learning to practical problems. As an IT auditor, I conduct risk-based system audits and assess information systems, IT infrastructure, network security, and governance. I also teach, conduct research, develop curricula, and mentor the next generation of computing professionals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profileLinks.cv} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#D4A72C] px-5 py-3 text-sm font-bold text-[#071F33] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F0C95E]">
                Download CV <span aria-hidden="true">↓</span>
              </a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#D4A72C] hover:text-[#F0C95E]">
                About me <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <SocialLink href={profileLinks.github} label="GitHub" />
              <SocialLink href={profileLinks.linkedin} label="LinkedIn" />
              <SocialLink href={profileLinks.portfolio} label="Portfolio" />
              <SocialLink href={profileLinks.email} label="Email" external={false} />
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat value="6+" label="Years of experience" />
              <Stat value="40+" label="Capstone projects supervised" />
              <Stat value="ML" label="Applied research" />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] border border-[#D4A72C]/30" />
            <div className="absolute -inset-1 rounded-[1.7rem] bg-[#D4A72C]/20 blur-xl" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/10 p-2 shadow-2xl">
              <Image
                src="/images/zelalem.jpg"
                alt="Portrait of Zelalem Fissiha Demssie"
                width={640}
                height={640}
                priority
                className="aspect-square w-full rounded-[1.1rem] object-cover"
              />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.1rem] bg-gradient-to-t from-[#071F33]/95 via-[#071F33]/65 to-transparent px-6 pb-6 pt-16">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#E8BD49]">Ethiopia</p>
                <p className="mt-1 text-lg font-bold text-white">Technology, research & education</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-[#F4F7F9] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading eyebrow="About me" title="Building technology with purpose" />
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>I am a fullstack developer, data analyst, machine learning researcher, and lecturer with more than six years of experience across higher education, software development, applied research, and technology-enabled problem solving.</p>
            <p>At Ethiopian Public Service University’s College of Computing and Digitalization, Department of Information Systems, I contribute to software development, data analysis, teaching, curriculum development, and research. My development work includes React, Next.js, Node.js, REST APIs, and relational databases. My analytics work uses Python and machine learning to turn data into useful insights.</p>
            <p>I have supervised more than 40 capstone projects, contributed to outcome-based curriculum development, and delivered community-focused digital skills training. I value practical learning, collaborative problem solving, and technology that improves educational and organizational outcomes.</p>
            <a href={profileLinks.phone} className="inline-flex items-center gap-2 font-bold text-[#123B5D] transition hover:text-[#B98F20]">Let’s work together <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Technical expertise" title="Skills & technologies" description="A toolkit spanning software development, analytics, and machine learning." />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D4A72C]/70 hover:shadow-lg">
                <h3 className="text-lg font-bold text-[#123B5D]">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => <span key={skill} className="rounded-full bg-[#F4F7F9] px-3 py-1.5 text-xs font-medium text-slate-600">{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 bg-[#F4F7F9] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Professional journey" title="Experience" description="Software development, data analysis, teaching, research, and academic leadership." />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {experience.map((item, index) => (
              <article key={`${item.organization}-${item.role}`} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="absolute left-0 top-0 h-full w-1 bg-[#D4A72C]" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#D4A72C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#123B5D]">{item.period}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#123B5D]">{item.role}</h3>
                <p className="mt-1 text-sm font-semibold text-[#B98F20]">{item.organization}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
                {"responsibilities" in item && item.responsibilities && (
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A72C]" aria-hidden="true" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {"frameworks" in item && item.frameworks && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.frameworks.map((framework) => (
                      <span key={framework} className="rounded-full bg-[#D4A72C]/15 px-3 py-1 text-xs font-semibold text-[#123B5D]">{framework}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
            <article className="rounded-2xl bg-[#123B5D] p-6 text-white shadow-sm lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E8BD49]">Academic leadership</p>
              <h3 className="mt-2 text-xl font-bold">Curriculum Development, Quality Assurance & Project Advising</h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-white/70">Led outcome-based curriculum development teams, supported course delivery and examination quality audits, served on a national exit examination task force, developed course modules, and advised student industrial projects.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Academic background" title="Education" description="Academic preparation in project management, teaching, software engineering, and computer science." />
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <article key={item.qualification} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B98F20]">{item.period}</p>
                <h3 className="mt-3 text-lg font-bold text-[#123B5D]">{item.qualification}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.institution}</p>
                {item.detail && <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-500">{item.detail}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-[#F4F7F9] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Selected work" title="Featured projects" description="Software development, machine learning, and digital skills initiatives." />
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D4A72C]/70 hover:shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#B98F20]">{project.category}</p>
                <h3 className="mt-3 text-xl font-bold leading-snug text-[#123B5D]">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-[#F4F7F9] px-3 py-1 text-xs font-medium text-slate-600">{tag}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="mt-7 text-center">
            <a href={profileLinks.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-[#123B5D] px-5 py-3 text-sm font-bold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white">Explore full portfolio <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section id="research" className="scroll-mt-24 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Research & publications" title="Computing research for real-world challenges" description="Applied research across machine learning, software quality, education, and digital transformation." />
          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
            <article className="rounded-2xl bg-[#123B5D] p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#E8BD49]">Research interests</p>
              <p className="mt-4 leading-7 text-white/75">My research explores data-driven approaches to software defect prediction, wireless sensor network optimization, and student performance analysis, with the aim of developing practical, reliable solutions for evidence-based decisions.</p>
              <div className="mt-5 flex flex-wrap gap-2">{["Machine Learning & AI", "Software Quality", "Data Analytics", "Educational Data Mining", "Wireless Sensor Networks", "Digital Transformation"].map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80">{item}</span>)}</div>
            </article>
            <div className="space-y-4">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B98F20]">Journal article · 2022</p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#123B5D]">Optimization of LEACH Protocol in Wireless Sensor Network Using Machine Learning</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Computational Intelligence and Neuroscience, Article 5393251.</p>
                <a href="https://doi.org/10.1155/2022/5393251" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] hover:text-[#B98F20]">Read published article <span aria-hidden="true">↗</span></a>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B98F20]">Research manuscript · 2020</p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#123B5D]">Software Defect Prediction Using Feature Selection and SVM on a Highly Imbalanced Dataset</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Research on software defect prediction using filter-based feature selection and Support Vector Machine algorithms.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="certifications" className="scroll-mt-24 bg-[#F4F7F9] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Recognition & professional development" title="Certificates & training" description="Selected learning, professional development, and recognition." />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {certifications.map(([year, title, detail]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B98F20]">{year}</p>
                <h3 className="mt-2 font-bold text-[#123B5D]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-[#071F33] py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#E8BD49]">Let’s connect</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Have a project or opportunity?</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/70">I welcome collaboration in software development, data analytics, machine learning research, academic work, and digital transformation.</p>
              <a href={profileLinks.email} className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#D4A72C] px-5 py-3 text-sm font-bold text-[#071F33] transition hover:bg-[#F0C95E]">Start a conversation <span aria-hidden="true">→</span></a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ContactCard label="Email" value="zelexbest@gmail.com" href={profileLinks.email} />
              <ContactCard label="Phone" value="+251 909 547 594" href={profileLinks.phone} />
              <ContactCard label="GitHub" value="github.com/Zolla21" href={profileLinks.github} />
              <ContactCard label="LinkedIn" value="View profile" href={profileLinks.linkedin} />
              <ContactCard label="Portfolio" value="zolla21.github.io" href={profileLinks.portfolio} />
              <ContactCard label="Curriculum Vitae" value="View / download CV" href={profileLinks.cv} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em] text-[#B98F20]"><span className="h-[2px] w-8 bg-[#D4A72C]" />{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#123B5D] md:text-4xl">{title}</h2>
      {description && <p className="mt-3 leading-7 text-slate-600">{description}</p>}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"><p className="text-2xl font-extrabold text-[#E8BD49]">{value}</p><p className="mt-1 text-xs leading-5 text-white/60">{label}</p></div>;
}

function SocialLink({ href, label, external = true }: { href: string; label: string; external?: boolean }) {
  return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-[#D4A72C]/70 hover:bg-white/10 hover:text-[#F0C95E]">{label}<span aria-hidden="true" className="text-xs">↗</span></a>;
}

function ContactCard({ label, value, href }: { label: string; value: string; href: string }) {
  const external = href.startsWith("https://");
  return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group rounded-xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-0.5 hover:border-[#D4A72C]/50 hover:bg-white/10">
    <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#E8BD49]">{label}</span>
    <span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white/85"><span className="truncate">{value}</span><span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span></span>
  </a>;
}
