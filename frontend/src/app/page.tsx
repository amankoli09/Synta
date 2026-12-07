import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Braces,
  FileCode2,
  FileText,
  GitCompareArrows,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <div className="landing">
      <div className="landing-bar">
        <Link className="landing-brand" href="/" aria-label="Synta home">
          <Image
            className="synta-logo"
            src="/synta-logo.png"
            alt="Synta"
            width={42}
            height={42}
            priority
          />
        </Link>
        <Link className="landing-nav-link" href="/dashboard">
          Open workspace
        </Link>
      </div>

      <div className="landing-content">
        <section className="landing-intro">
          <div className="landing-kicker">
            <span /> YOUR DOCUMENTATION WORKSPACE
          </div>
          <h1>
            Understand your code.
            <br />
            Document it with clarity.
          </h1>
          <p>
            Turn source code into structured explanations, function references,
            and user guides — all in one simple workspace.
          </p>
          <Link className="landing-primary" href="/dashboard">
            Go to dashboard
          </Link>
          <div className="landing-note">
            <ShieldCheck size={15} /> Your documentation workspace, ready when
            you are.
          </div>
        </section>

        <section
          className="landing-preview"
          aria-label="Documentation workflow preview"
        >
          <div className="preview-top">
            <div className="preview-title">
              <span className="preview-icon">
                <Braces size={17} />
              </span>
              <span>
                Documentation workspace<small>From source to explanation</small>
              </span>
            </div>
            <span className="preview-label">OVERVIEW</span>
          </div>
          <div className="preview-code">
            <div className="preview-code-label">
              SOURCE CODE <span>Python</span>
            </div>
            <pre>
              <span>1</span> def greet(name):{"\n"}
              <span>2</span> return f&quot;Hello, {"{"}name{"}"}!&quot;{"\n"}
              <span>3</span>
              {"\n"}
              <span>4</span> print(greet(&quot;Alex&quot;))
            </pre>
          </div>
          <div className="preview-result">
            <div className="preview-result-title">
              <span className="preview-icon">
                <FileText size={16} />
              </span>
              <div>
                <strong>Generated documentation</strong>
                <small>Clear, structured, ready to review</small>
              </div>
            </div>
            <div className="preview-line long" />
            <div className="preview-line" />
            <div className="preview-line short" />
          </div>
        </section>
      </div>

      <div className="landing-footer">
        <span>
          <BookOpen size={15} /> Explain code for any audience
        </span>
        <span>
          <FileText size={15} /> Save and export documentation
        </span>
        <span>
          <ShieldCheck size={15} /> Review and test sample programs
        </span>
      </div>

      <section className="landing-workflow" aria-labelledby="workflow-heading">
        <div className="landing-section-heading">
          <div>
            <div className="landing-kicker">
              <span /> THE WORKFLOW
            </div>
            <h2 id="workflow-heading">From code to clarity.</h2>
            <p>
              A simple path from source code to documentation you can review and
              share.
            </p>
          </div>
          <span className="workflow-caption">A SIMPLE, CONNECTED PROCESS</span>
        </div>

        <div
          className="workflow-graph"
          aria-label="Workflow: add source code, analyze with Gemini, review documentation"
        >
          <div className="workflow-node">
            <span className="workflow-node-icon">
              <FileCode2 size={21} />
            </span>
            <div>
              <strong>Source code</strong>
              <small>Paste, upload, or choose a sample</small>
            </div>
          </div>
          <div className="workflow-connector" aria-hidden="true">
            <span />
          </div>
          <div className="workflow-node workflow-node-center">
            <span className="workflow-node-icon">
              <Sparkles size={21} />
            </span>
            <div>
              <strong>AI analysis</strong>
              <small>Gemini interprets your code</small>
            </div>
          </div>
          <div className="workflow-connector" aria-hidden="true">
            <span />
          </div>
          <div className="workflow-node">
            <span className="workflow-node-icon">
              <FileText size={21} />
            </span>
            <div>
              <strong>Documentation</strong>
              <small>Review, save, and export</small>
            </div>
          </div>
        </div>
        <p className="workflow-disclaimer">
          AI-generated documentation should always be reviewed against the
          original code.
        </p>
      </section>

      <section
        className="landing-capabilities"
        aria-labelledby="capabilities-heading"
      >
        <div className="landing-section-heading">
          <div>
            <div className="landing-kicker">
              <span /> MADE FOR UNDERSTANDING
            </div>
            <h2 id="capabilities-heading">Everything in its place.</h2>
            <p>
              Explore your code from the first explanation to the final review.
            </p>
          </div>
        </div>
        <div className="capability-grid">
          <article className="capability-card">
            <span className="capability-icon">
              <BookOpen size={19} />
            </span>
            <h3>Explain the details</h3>
            <p>
              Break down logic, functions, and behavior for your chosen
              audience.
            </p>
          </article>
          <article className="capability-card">
            <span className="capability-icon">
              <GitCompareArrows size={19} />
            </span>
            <h3>Compare perspectives</h3>
            <p>
              See how different prompts approach the same code and record your
              evaluation.
            </p>
          </article>
          <article className="capability-card">
            <span className="capability-icon">
              <Layers3 size={19} />
            </span>
            <h3>Keep your work together</h3>
            <p>
              Return to saved documentation, review sample results, and export
              your work.
            </p>
          </article>
        </div>
        <div className="landing-bottom-cta">
          <div>
            <h2>Ready to get started?</h2>
            <p>Open the workspace and bring your code.</p>
          </div>
          <Link className="landing-primary" href="/dashboard">
            Go to dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
