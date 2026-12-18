import { ArrowUpRight, BrainCircuit } from "lucide-react";

export default function Founder() {
  return (
    <main className="editorial-page">
      <nav className="editorial-nav">
        <a href="/" className="brand">
          <span className="brand-mark"><BrainCircuit /></span>
          <span>SVCORE AI<small>Founder story</small></span>
        </a>
        <div className="editorial-links">
          <a href="/">Home</a>
          <a href="/blog">Blog</a>
          <a href="/admin">Admin</a>
          <a href="/login">Login</a>
        </div>
      </nav>

      <section className="founder-hero">
        <div>
          <span className="eyebrow">FOUNDER · SVCORE AI</span>
          <h1>Building AI that makes your knowledge useful.</h1>
          <p>
            I'm Shivam Vishwakarma, founder of SVCORE AI. I am working on a practical, India-focused way for people and teams to turn their own documents into reliable AI-powered support—without replacing the people who make important decisions.
          </p>
          <a
            className="button button-primary"
            href="https://shivamvishwakarmadata.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            View Portfolio <ArrowUpRight />
          </a>
        </div>
        <div className="founder-photo">
          <img
            src="https://raw.githubusercontent.com/shivam12aj/SVCORE-AI/main/founder.jpg"
            alt="Shivam Vishwakarma, founder of SVCORE AI"
            width={480}
            height={640}
            loading="eager"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
              filter: "none"
            }}
          />
          <span>Shivam Vishwakarma · Founder</span>
        </div>
      </section>

      <section className="founder-story">
        <span className="eyebrow">WHY SVCORE AI</span>
        <h2>Your knowledge. Clear answers. Human control.</h2>
        <p>
          People and teams keep valuable knowledge in PDFs, Word documents, spreadsheets, manuals, policies and notes. SVCORE AI is being developed to make that information easier to search, understand and use through natural conversation.
        </p>
        <p>
          The principle is simple: you control the information you provide, the assistant retrieves relevant passages, and you remain responsible for important decisions. If an answer is missing, outdated or unclear, SVCORE AI should say so rather than invent details.
        </p>
        <p>
          This is an independent product project. No partnership, endorsement, live deployment or customer result is claimed unless formally verified.
        </p>
      </section>

      <footer className="editorial-footer">SVCORE AI · Independent product initiative</footer>
    </main>
  );
}
