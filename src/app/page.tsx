import DigitalTwinChat from "@/components/DigitalTwinChat";

const journey = [
  {
    company: "Fidelity Investments",
    role: "Software Developer",
    period: "May 2022 - Present",
    location: "Dallas-Fort Worth Metroplex",
    highlights: [
      "Modernized the enterprise Brokerage Notification Solution into a cloud-native event-driven platform.",
      "Designed NextGen architecture for high-volume ingestion, routing, enrichment, and distribution.",
      "Built Kafka pipelines and AWS-based services for secure, scalable customer alerts.",
      "Delivered Event Router, Processor, Formatter, and Aggregation services.",
      "Automated infrastructure with Terraform/Terracore and CI/CD with Jenkins.",
    ],
  },
  {
    company: "Deloitte",
    role: "Software Developer",
    period: "Mar 2022 - May 2022",
    location: "Dallas, TX",
    highlights: [
      "Supported the Integrated Eligibility System (IES) caseworker portal.",
      "Performed root-cause analysis, debugging, and defect resolution across environments.",
      "Improved stability and traceability with structured troubleshooting and documentation.",
    ],
  },
  {
    company: "7-Eleven",
    role: "Java / AWS R&D Full Stack Software Developer",
    period: "Sep 2019 - Mar 2022",
    location: "Irving, TX",
    highlights: [
      "Engineered the DEX Fuel Server platform with FSM-driven fueling operations.",
      "Integrated EMV payment processing and AWS IoT, Lambda, DynamoDB, SNS, SQS.",
      "Built multi-region resilience and real-time fuel price delivery.",
    ],
  },
  {
    company: "Cognizant",
    role: "Programmer Analyst Trainee",
    period: "Aug 2016 - Jun 2017",
    location: "Greater Hyderabad Area",
    highlights: [
      "Administered TriZetto Facets workflows and resolved module failures.",
      "Built SQL-based remediation steps and reporting dashboards.",
      "Collaborated across teams to improve reliability and compliance.",
    ],
  },
  {
    company: "Delta Technology and Management Services Pvt. Ltd.",
    role: "Java Developer Intern",
    period: "Dec 2014 - Jan 2015",
    location: "India",
    highlights: [
      "Built Spring MVC and Hibernate components with REST services.",
      "Delivered reusable UI modules with JSP, JSTL, and custom tags.",
      "Implemented IoC/DI patterns and optimized database queries.",
    ],
  },
];

const highlights = [
  {
    title: "Enterprise Eventing",
    description:
      "Architected a NextGen event routing platform for brokerage alerts with Kafka and AWS-native services.",
  },
  {
    title: "Cloud Modernization",
    description:
      "Migrated legacy mainframe workloads to microservices with secure global delivery and WAF protection.",
  },
  {
    title: "Industrial IoT",
    description:
      "Built resilient fuel management systems with IoT messaging, EMV payments, and multi-region failover.",
  },
];

const coreExpertise = [
  "Event-driven architecture and streaming pipelines",
  "AWS cloud-native systems and microservices",
  "Enterprise modernization and migration strategy",
  "Secure, scalable notification and workflow platforms",
  "Reliability engineering with observability and automation",
];

const techStack = [
  "Java",
  "Spring",
  "Spring Boot",
  "Kafka",
  "AWS EKS",
  "AWS Lambda",
  "DynamoDB",
  "SNS/SQS",
  "CloudFront",
  "WAF/Shield",
  "Step Functions",
  "Terraform",
  "Terracore",
  "Jenkins",
  "Node.js",
  "SQL/MySQL",
];

const portfolio = [
  {
    title: "NextGen Event Router",
    summary: "High-volume alert routing for enterprise brokerage platforms.",
    status: "Case study in progress",
  },
  {
    title: "DEX Fuel Server",
    summary: "Industrial IoT platform for secure fueling operations.",
    status: "Architecture brief coming soon",
  },
  {
    title: "Eligibility Modernization",
    summary: "Workflow stability and data verification systems for public aid.",
    status: "Delivery notes in progress",
  },
];

const languages = [
  "Telugu (Native or Bilingual)",
  "English (Full Professional)",
  "Hindi (Full Professional)",
  "Tamil",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="floating-orb absolute -top-64 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="floating-orb delay absolute bottom-0 right-0 h-[420px] w-[420px] translate-x-1/3 rounded-full bg-fuchsia-500/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(30,41,59,0.4),_transparent_55%)]" />
      </div>

      <div className="relative">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Enterprise Meets Edgy
            </p>
            <h1 className="font-display text-2xl font-semibold text-white">
              Vamsi Koneru
            </h1>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#about">
              About
            </a>
            <a className="transition hover:text-white" href="#journey">
              Journey
            </a>
            <a className="transition hover:text-white" href="#portfolio">
              Portfolio
            </a>
            <a className="transition hover:text-white" href="#digital-twin">
              Digital Twin
            </a>
            <a className="transition hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-14">
          <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
                Java / AWS AI Software Developer
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
              </div>
              <div className="space-y-6">
                <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
                  Building cloud-native systems that move fast and scale with
                  precision.
                </h2>
                <p className="text-lg text-slate-300">
                  Experienced Java/AWS developer specializing in enterprise
                  modernization, event-driven architecture, and resilient
                  microservices. Focused on high-volume platforms that deliver
                  real-time customer outcomes.
                </p>
                <p className="text-sm text-slate-400">
                  Dallas, Texas, United States
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500/90 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.4)] transition hover:bg-cyan-400"
                  href="https://www.linkedin.com/in/vamsi-koneru-437b8baa/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View LinkedIn
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
                  href="/vamsi_linkedin.pdf"
                >
                  Download Profile PDF
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600"
                  href="mailto:vamsi.koneru1@gmail.com"
                >
                  vamsi.koneru1@gmail.com
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="tilt-card rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-[0_0_35px_rgba(15,23,42,0.6)]"
                >
                  <h3 className="font-display text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="about"
            className="tilt-card mt-20 grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-10 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="space-y-5">
              <h3 className="font-display text-2xl text-white">About me</h3>
              <p className="text-slate-300">
                I design and deliver resilient event-driven platforms that
                modernize enterprise systems without compromising reliability.
                From brokerage notifications to industrial IoT, my work centers
                on secure, scalable cloud-native services that keep customers
                informed in real time.
              </p>
              <p className="text-slate-300">
                I partner with product, infrastructure, and security teams to
                translate complex business goals into performant systems with
                automated delivery pipelines and measurable outcomes.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm uppercase tracking-[0.35em] text-slate-400">
                Core Expertise
              </h4>
              <ul className="space-y-3 text-sm text-slate-200">
                {coreExpertise.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="journey" className="mt-20 space-y-10">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl text-white">
                  Career Journey
                </h3>
                <p className="text-sm text-slate-400">
                  Building enterprise-scale platforms across finance, retail,
                  and public services.
                </p>
              </div>
              <div className="hidden rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300 md:block">
                2014 - Present
              </div>
            </div>
            <div className="relative space-y-8">
              <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan-400/60 via-slate-700/70 to-fuchsia-500/40" />
              {journey.map((role, index) => {
                const isCurrent = index === 0;
                return (
                  <div
                    key={`${role.company}-${role.role}`}
                    className="relative pl-12"
                  >
                    <span className="absolute left-[6px] top-8 h-4 w-4 rounded-full border border-cyan-300/80 bg-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                    <div className="tilt-card relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_55%)]" />
                      <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                          <h4 className="font-display text-xl text-white">
                            {role.company}
                          </h4>
                          <p className="text-sm text-slate-300">{role.role}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                          {isCurrent && (
                            <span className="rounded-full border border-cyan-400/60 bg-cyan-500/10 px-3 py-1 text-cyan-200">
                              Current
                            </span>
                          )}
                          <span className="rounded-full border border-slate-700/70 bg-slate-950/60 px-3 py-1">
                            {role.period}
                          </span>
                          <span className="rounded-full border border-slate-700/70 bg-slate-950/60 px-3 py-1">
                            {role.location}
                          </span>
                        </div>
                      </div>
                      <ul className="relative mt-6 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
                        {role.highlights.map((item) => (
                          <li
                            key={item}
                            className="rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="tilt-card rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
              <h3 className="font-display text-2xl text-white">
                Tech Stack Focus
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Enterprise-grade tools that power secure, scalable delivery.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {techStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-800 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="tilt-card rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
              <h3 className="font-display text-2xl text-white">
                Publications & Education
              </h3>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="text-white">
                    Continuous Bus Monitoring Framework for Indian Open/Public
                    Transportation
                  </p>
                  <p className="mt-1 text-slate-400">Publication</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="text-white">
                    Master of Science, Computer Science
                  </p>
                  <p className="mt-1 text-slate-400">
                    University at Albany, SUNY
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="text-white">
                    Bachelor of Technology, Computer Science
                  </p>
                  <p className="mt-1 text-slate-400">
                    Amrita Vishwa Vidyapeetham, Coimbatore
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="text-white">Languages</p>
                  <p className="mt-2 text-slate-400">
                    {languages.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="portfolio" className="mt-20 space-y-8">
            <div>
              <h3 className="font-display text-2xl text-white">Portfolio</h3>
              <p className="text-sm text-slate-400">
                Reserved for upcoming case studies and delivery snapshots.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {portfolio.map((item) => (
                <div
                  key={item.title}
                  className="tilt-card rounded-3xl border border-slate-800 bg-slate-900/60 p-6"
                >
                  <h4 className="font-display text-lg text-white">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm text-slate-300">{item.summary}</p>
                  <div className="mt-6 inline-flex rounded-full border border-slate-700/60 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="digital-twin" className="mt-20">
            <DigitalTwinChat />
          </section>

          <section
            id="contact"
            className="tilt-card mt-20 rounded-3xl border border-slate-800 bg-slate-900/70 p-10"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display text-2xl text-white">
                  Let&apos;s build the next enterprise platform.
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Open to opportunities in Java, AWS, and event-driven system
                  design.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  href="mailto:vamsi.koneru1@gmail.com"
                >
                  Start a conversation
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-950/60 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60"
                  href="https://www.linkedin.com/in/vamsi-koneru-437b8baa/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
