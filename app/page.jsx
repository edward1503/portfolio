import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Sparkles, Fingerprint, ChartNoAxesCombined, Table2 } from "lucide-react";
import Header from "@/components/Header";
import ProjectPreview from "@/components/ProjectPreview";
import { profile, projects, featuredProjects, additionalProjects, education, experience, honors, skillGroups, assetPath, services, inquiry } from "@/lib/profile";

const dimensions = { "vlearn-interface.png": [1440, 900], "retrieval-benchmark.png": [1798, 1043], "retrieval-console.png": [1366, 768], "air-quality-architecture.png": [2585, 961] };
const explorations = [projects[2], ...additionalProjects];
const explorationIcons = [Table2, Fingerprint, ChartNoAxesCombined];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="hero-shell">
        <Header homeHref={assetPath("")} />
        <main id="main">
          <section className="hero container" aria-labelledby="hero-title">
            <div className="hero-topline"><span><i className="status-dot" /> Available for freelance projects</span><span>Vietnam · UTC+7</span></div>
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="hero-greeting" data-reveal>Hi, I’m Nguyễn Đôn Đức (Edward).</p>
                <h1 id="hero-title"><span className="heading-line"><span data-reveal="line">Python & data.</span></span><span className="heading-line"><span data-reveal="line" data-delay="90"><em>AI research.</em></span></span></h1>
                <p className="hero-description" data-reveal data-delay="120">I automate spreadsheet work and build search tools that cite their sources. My research explores how AI systems find and use evidence.</p>
                <div className="hero-actions">
                  <a className="button cobalt-button" href="#services">View services <ArrowDown size={18} /></a>
                  <a className="inline-action" href="#research">Explore research <ArrowDown size={16} /></a>
                </div>
              </div>
              <div className="portrait-stage" data-reveal data-delay="120">
                <div className="portrait-orbit" aria-hidden="true" />
                <div className="portrait-frame"><img src={profile.avatar} alt="Nguyễn Đôn Đức, also known as Edward" width="460" height="460" fetchPriority="high" /></div>
                <span className="portrait-sticker"><Sparkles size={19} /> AI research & engineering</span>
                <div className="portrait-caption"><span>Currently</span><strong>Research Assistant @ CAIR<br />M.Sc. Computer Science @ VinUniversity</strong></div>
              </div>
            </div>
            <div className="hero-signature" aria-hidden="true"><span className="hero-signature-word">EDWARD</span><span className="signature-arrow">↗</span></div>
            <div className="hero-bottom"><span>Retrieval · AI products · Data systems</span><a href="#projects">SCROLL TO EXPLORE <ArrowDown size={15} /></a></div>
          </section>
          <section id="services" className="services-section" aria-labelledby="services-heading">
            <div className="container">
              <div className="section-heading">
                <div><p className="section-index">01 / FREELANCE SERVICES</p><h2 id="services-heading">How I can help</h2></div>
                <p>From a single broken script to a full search system, we’ll agree on a first deliverable and how to test it.</p>
              </div>
              {services.map((service) => (
                <article className="service-row" key={service.name}>
                  <h3>{service.name}</h3>
                  <div>
                    <p>{service.summary}</p>
                    {service.slug ? (
                      <Link className="inline-action" href={"/work/" + service.slug + "/"}>{service.proof} <ArrowRight size={16} /></Link>
                    ) : (
                      <a className="inline-action" href={service.url} target="_blank" rel="noopener noreferrer">{service.proof} <ArrowUpRight size={16} /></a>
                    )}
                  </div>
                  <a className="inline-action brief-link" aria-label={"Email Edward about " + service.name} href={inquiry(service.name, service.prompt)}>
                    Discuss this project <Mail size={17} />
                  </a>
                </article>
              ))}
              <p className="brief-note">Send a redacted example and your preferred timeline. I’ll review the scope before quoting a price.</p>
            </div>
          </section>
          <section id="projects" className="work-section" aria-labelledby="work-heading">
            <div className="container">
              <div data-reveal className="section-heading"><div><p className="section-index">02 / SELECTED WORK</p><h2 id="work-heading">Selected projects</h2></div><p>Open a case study to see my role, the implementation and the results.</p></div>
              <div className="work-grid">
                {featuredProjects.map((project, index) => (
                  <article data-reveal data-delay={index === 1 ? 100 : 0} className={"work-card work-card-" + project.slug + " theme-" + project.theme} key={project.slug}>
                    <div className="work-card-heading"><span className="project-number">0{index + 1}</span><span className="project-category">{project.category}</span><Link data-magnetic className="round-link" href={"/work/" + project.slug + "/"} aria-label={"Read " + project.name + " case study"}><ArrowUpRight size={25} /></Link></div>
                    <div className="work-card-copy"><Link href={"/work/" + project.slug + "/"}><h3>{project.featureTitle}</h3></Link><p>{project.summary}</p></div>
                    <ProjectPreview name={project.name} caption={project.previewLabel} wide={project.slug === "air-quality"} previews={project.previews.map((preview) => ({ ...preview, src: assetPath("projects/" + preview.src), width: dimensions[preview.src][0], height: dimensions[preview.src][1] }))} />
                    <div className="work-card-footer"><span>{project.slug === "hotpotqa" ? "60.08% full-support Recall@10 · test run" : project.slug === "vlearn" ? "Team project / Full-stack & DevOps lead" : "AWS / Quality-gated ETL"}</span><Link href={"/work/" + project.slug + "/"}>Case study <ArrowRight size={17} /></Link></div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="explorations-section" aria-labelledby="explorations-heading">
            <div className="container">
              <div data-reveal className="section-heading compact-heading"><div><p className="section-index">03 / MORE PROJECTS</p><h2 id="explorations-heading">Data analysis & modeling</h2></div><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">All projects on GitHub <ArrowUpRight size={18} /></a></div>
              <div className="exploration-grid">
                {explorations.map((project, index) => { const Icon = explorationIcons[index]; return (
                  <a data-reveal data-delay={index * 60} className="exploration-card" key={project.name} href={project.href} target="_blank" rel="noopener noreferrer">
                    <div className="exploration-top"><span className="exploration-icon"><Icon size={28} strokeWidth={1.5} /></span><ArrowUpRight size={23} /></div>
                    <p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.summary}</p><div className="tag-list">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </a>
                ); })}
              </div>
            </div>
          </section>
          <section id="about" className="about-section container" aria-labelledby="about-heading">
            <div data-reveal className="about-heading"><p className="section-index">04 / A LITTLE ABOUT ME</p><h2 id="about-heading">About Edward</h2></div>
            <div className="about-grid">
              <div data-reveal className="about-copy"><p className="large-copy">I’m a research assistant at VinUniversity’s Center for AI Research and an MSc student in Computer Science.</p><p>{profile.summary}</p><p>I work in English and Vietnamese and take on part-time projects from Ho Chi Minh City.</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">More about me on LinkedIn <ArrowUpRight size={18} /></a></div>
              <div data-reveal className="about-toolbox"><p className="eyebrow">MY TOOLBOX</p>{skillGroups.map((group) => <div className="toolbox-group" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}<p className="toolbox-note">Start with the problem. Choose the tools that fit.</p></div>
            </div>
          </section>
          <section id="experience" className="experience-section container" aria-labelledby="experience-heading">
            <div data-reveal className="section-heading compact-heading"><div><p className="section-index">05 / THE JOURNEY</p><h2 id="experience-heading">Experience & education</h2></div></div>
            <div className="journey-grid"><div><h3 className="column-label">Experience</h3>{experience.map((item) => <article data-reveal className="journey-item" key={item.role}><span className="journey-period">{item.period}</span><h4>{item.role}</h4><p className="journey-organization">{item.shortOrganization || item.organization}</p><p>{item.summary}</p></article>)}</div><div><h3 className="column-label">Education</h3>{education.map((item) => <article data-reveal className="education-item" key={item.degree}><span className="journey-period">{item.period}</span><h4>{item.degree}</h4><p>{item.institution}</p>{item.detail && <span className="education-detail">{item.detail}</span>}</article>)}</div></div>
            <div className="recognition-strip">{honors.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
          <section id="research" className="research-section container" aria-labelledby="research-heading">
            <p className="section-index">06 / RESEARCH</p><div className="research-grid"><div><h2 id="research-heading">AI research</h2><p>I study how retrieval systems gather evidence and how forecasting models behave on financial data.</p>
              <a className="inline-action" href={inquiry("Research collaboration", "Research question and proposed collaboration:")}>Discuss research <Mail size={16} /></a></div><div>
              <Link className="research-item" href="/work/hotpotqa/">
                <div className="research-meta"><span>RETRIEVAL BENCHMARK / 2026</span><ArrowRight size={22} /></div>
                <h3>Can search find every supporting document?</h3>
                <p>On 7,405 test queries, full-support Recall@10 rose from 51.75% to 60.08%. The cost was higher p95 latency, from 0.76s to 1.60s.</p>
              </Link>
              <a data-reveal className="research-item" href="https://doi.org/10.1007/978-3-032-03751-0_8" target="_blank" rel="noopener noreferrer"><div className="research-meta"><span>FIRST AUTHOR / ICDAM 2025</span><ArrowUpRight size={22} /></div><h3>Comparative Analysis of LSTM, Transformer-Based LSTM and Transformer-Based GRU for Stock Price Prediction: An Implementation in Vietnam Market</h3><p>Led the research design, supervised implementation and experiments, and presented the work at ICDAM 2025. Published by Springer.</p></a>
              <article data-reveal className="research-item"><div className="research-meta"><span>UNDERGRADUATE THESIS / 2025</span></div><h3>Hybrid-Log Loss for deep-learning regression</h3><p>Explored a combined loss formulation using characteristics of L₁ and L₂ losses, with comparison against conventional and blended losses on regression datasets.</p></article>
            </div></div>
          </section>
          <section id="contact" className="contact-section" aria-labelledby="contact-heading">
            <div className="container"><div data-reveal className="contact-top"><span className="section-index">PROJECTS & RESEARCH</span><span>English or Vietnamese · UTC+7</span></div><a data-reveal className="contact-title" href={"mailto:" + profile.email}><h2 id="contact-heading">Let’s talk.</h2><span className="contact-arrow"><ArrowUpRight strokeWidth={1.2} /></span></a><div data-reveal className="contact-bottom"><a className="email-link" href={"mailto:" + profile.email}><Mail size={20} />{profile.email}</a><div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={15} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={15} /></a><a href={profile.huggingFace} target="_blank" rel="noopener noreferrer">Hugging Face<ArrowUpRight size={15} /></a></div></div><footer className="site-footer"><span>© 2026 Nguyễn Đôn Đức / Edward</span><span>Research. Build. Refine.</span><a href="#main">Back to top ↑</a></footer></div>
          </section>
        </main>
      </div>
    </>
  );
}
