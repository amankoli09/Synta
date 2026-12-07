import Link from "next/link";
import Image from "next/image";
import { BookOpen, Braces, FileText, ShieldCheck } from "lucide-react";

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
    </div>
  );
}
