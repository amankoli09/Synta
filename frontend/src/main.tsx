"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import { jsPDF } from "jspdf";
import {
  LayoutDashboard,
  FileCode2,
  GitCompareArrows,
  ShieldCheck,
  History,
  Settings,
  PanelLeft,
  Plus,
  Code2,
  ArrowUpRight,
  Search,
  Download,
  Copy,
  Trash2,
  Upload,
  Play,
  Check,
  FileText,
} from "lucide-react";
type Any = Record<string, any>;
const api = async (path: string, options?: RequestInit) => {
  let r: Response;
  try {
    r = await fetch("/api" + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw Error(
      "Cannot connect to the backend. Check that the app is running and try again.",
    );
  }
  let j;
  try {
    j = await r.json();
  } catch {
    throw Error(
      "The server returned an unexpected response. Please try again.",
    );
  }
  if (!r.ok) throw Error(j.error || "Request failed");
  return j.data;
};
const post = (x: unknown) => ({ method: "POST", body: JSON.stringify(x) });
const langs = [
  "Python",
  "C",
  "C++",
  "C#",
  "Go",
  "Java",
  "JavaScript",
  "TypeScript",
  "React / JSX",
  "React / TSX",
  "Next.js / TypeScript",
  "Node.js / JavaScript",
  "Express / JavaScript",
  "Vue",
  "Angular / TypeScript",
  "Svelte",
  "Django / Python",
  "Flask / Python",
  "Spring Boot / Java",
  "ASP.NET / C#",
  "Flutter / Dart",
  "Rust",
  "Kotlin",
  "Swift",
  "PHP",
  "Ruby",
  "Dart",
  "Scala",
  "R",
  "Julia",
  "MATLAB",
  "Bash / Shell",
  "PowerShell",
  "Objective-C",
  "Perl",
  "Lua",
  "Elixir",
  "Haskell",
  "Solidity",
  "SQL",
  "HTML",
  "CSS",
  "SCSS",
  "JSON",
  "YAML",
  "XML",
  "Markdown",
  "Dockerfile",
  "Terraform / HCL",
  "Plain text",
];
const extensionLanguages: Record<string, string> = {
  py: "Python",
  c: "C",
  h: "C",
  cpp: "C++",
  cc: "C++",
  cxx: "C++",
  hpp: "C++",
  cs: "C#",
  go: "Go",
  java: "Java",
  js: "JavaScript",
  jsx: "JavaScript",
  mjs: "JavaScript",
  ts: "TypeScript",
  tsx: "TypeScript",
  rs: "Rust",
  kt: "Kotlin",
  kts: "Kotlin",
  swift: "Swift",
  php: "PHP",
  rb: "Ruby",
  dart: "Dart",
  scala: "Scala",
  r: "R",
  jl: "Julia",
  m: "MATLAB",
  sh: "Bash / Shell",
  bash: "Bash / Shell",
  ps1: "PowerShell",
  pl: "Perl",
  lua: "Lua",
  ex: "Elixir",
  exs: "Elixir",
  hs: "Haskell",
  sol: "Solidity",
  sql: "SQL",
  html: "HTML",
  htm: "HTML",
  css: "CSS",
  scss: "SCSS",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  xml: "XML",
  md: "Markdown",
  tf: "Terraform / HCL",
  txt: "Plain text",
};
const editorLanguages: Record<string, string> = {
  Python: "python",
  C: "c",
  "C++": "cpp",
  "C#": "csharp",
  Go: "go",
  Java: "java",
  JavaScript: "javascript",
  TypeScript: "typescript",
  "React / JSX": "javascript",
  "React / TSX": "typescript",
  "Next.js / TypeScript": "typescript",
  "Node.js / JavaScript": "javascript",
  "Express / JavaScript": "javascript",
  Vue: "html",
  "Angular / TypeScript": "typescript",
  Svelte: "html",
  "Django / Python": "python",
  "Flask / Python": "python",
  "Spring Boot / Java": "java",
  "ASP.NET / C#": "csharp",
  "Flutter / Dart": "dart",
  Rust: "rust",
  Kotlin: "kotlin",
  Swift: "swift",
  PHP: "php",
  Ruby: "ruby",
  Dart: "dart",
  Scala: "scala",
  R: "r",
  Julia: "julia",
  MATLAB: "matlab",
  "Bash / Shell": "shell",
  PowerShell: "powershell",
  "Objective-C": "objective-c",
  Perl: "perl",
  Lua: "lua",
  Elixir: "elixir",
  Haskell: "haskell",
  Solidity: "sol",
  SQL: "sql",
  HTML: "html",
  CSS: "css",
  SCSS: "scss",
  JSON: "json",
  YAML: "yaml",
  XML: "xml",
  Markdown: "markdown",
  Dockerfile: "dockerfile",
  "Terraform / HCL": "hcl",
  "Plain text": "plaintext",
};
function LanguageSelect({
  value,
  onChange,
  label = "Programming language",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const custom = !langs.includes(value);
  return (
    <div className="language-picker">
      <select
        aria-label={label}
        value={custom ? "__custom__" : value}
        onChange={(e) =>
          onChange(e.target.value === "__custom__" ? "" : e.target.value)
        }
      >
        {langs.map((language) => (
          <option key={language}>{language}</option>
        ))}
        <option value="__custom__">Other (type a language)</option>
      </select>
      {custom && (
        <input
          aria-label={`Custom ${label.toLowerCase()}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter language or technology"
          maxLength={40}
        />
      )}
    </div>
  );
}
const audiences = [
  "Beginner",
  "Student",
  "Developer",
  "Technical professional",
];
const formats = [
  "Detailed documentation",
  "Concise documentation",
  "Technical reference",
  "Beginner-friendly explanation",
];
const initial = {
  projectName: "",
  sourceCode: "",
  language: "Python",
  purpose: "",
  audience: "Student",
  format: "Detailed documentation",
};
const tabs = [
  ["overview", "Overview"],
  ["codeExplanation", "Code explanation"],
  ["functionDocumentation", "Functions"],
  ["commentedCode", "Commented code"],
  ["userGuide", "User guide"],
  ["limitations", "Limitations"],
];
function download(name: string, text: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function markdown(d: Any) {
  return (
    `# ${d.projectName}\n\nLanguage: ${d.language}\nGenerated: ${d.createdAt || "Date unavailable"}\nModel: ${d.model || "Not recorded"}\nReview: ${d.reviewStatus || "Not reviewed"}\n${d.reviewNotes ? `Review notes: ${d.reviewNotes}\n` : ""}\n## Original source code\n\n\`\`\`${d.language}\n${d.sourceCode}\n\`\`\`\n\n` +
    tabs
      .map(
        ([k, l]) =>
          `## ${l}\n\n${k === "commentedCode" ? "```\n" + d.output[k] + "\n```" : d.output[k]}`,
      )
      .join("\n\n")
  );
}
function pdf(title: string, body: string) {
  const doc = new jsPDF();
  let y = 25,
    inCode = false;
  const ensure = (space: number) => {
    if (y + space > 277) {
      doc.addPage();
      y = 22;
    }
  };
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(35);
  doc.text("SYNTA", 16, 14);
  doc.setDrawColor(225);
  doc.line(16, 18, 194, 18);
  for (const raw of body.split("\n")) {
    if (raw.trim().startsWith("```")) {
      inCode = !inCode;
      y += 2;
      continue;
    }
    if (!raw.trim()) {
      y += 3;
      continue;
    }
    const heading = !inCode && /^(#{1,3})\s+(.+)$/.exec(raw);
    const text = heading
      ? heading[2]
      : inCode
        ? raw
        : raw
            .replace(/\*\*/g, "")
            .replace(/`/g, "")
            .replace(/^\s*[-*]\s+/, "- ");
    doc.setFont(inCode ? "courier" : "helvetica", heading ? "bold" : "normal");
    doc.setFontSize(
      heading ? (heading[1].length === 1 ? 18 : 13) : inCode ? 8 : 10,
    );
    doc.setTextColor(heading ? 30 : 65);
    const lines: string[] = doc.splitTextToSize(
      text || " ",
      inCode ? 170 : 178,
    );
    const lineHeight = heading ? 7 : inCode ? 4.5 : 5.4;
    if (heading) {
      ensure(lineHeight + 6);
      y += 4;
    }
    for (const line of lines) {
      ensure(lineHeight + 2);
      if (inCode) {
        doc.setFillColor(246, 246, 248);
        doc.rect(16, y - 3.5, 178, lineHeight, "F");
      }
      doc.text(line, inCode ? 19 : 16, y);
      y += lineHeight;
    }
  }
  const count = doc.getNumberOfPages();
  for (let i = 1; i <= count; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(130);
    doc.setDrawColor(230);
    doc.line(16, 283, 194, 283);
    doc.text(`Synta · ${i} / ${count}`, 16, 290);
  }
  doc.save(title.replace(/[^a-z0-9_-]+/gi, "-").replace(/^-|-$/g, "") + ".pdf");
}
export default function App() {
  const [page, S] = useState("Overview"),
    [collapsed, C] = useState(false),
    [data, D] = useState<Any>({ ...initial }),
    [output, O] = useState<Any | null>(null),
    [tab, T] = useState("overview"),
    [samples, SS] = useState<Any[]>([]),
    [stats, ST] = useState<Any | null>(null),
    [history, H] = useState<Any[]>([]),
    [results, R] = useState<Any[]>([]),
    [comparisons, SC] = useState<Any[]>([]),
    [comparison, CO] = useState<Any | null>(null),
    [health, HE] = useState<Any | null>(null),
    [settings, SE] = useState<Any>(initial),
    [busy, B] = useState(""),
    [error, E] = useState(""),
    [notice, N] = useState(""),
    [search, Q] = useState(""),
    [filter, F] = useState("All"),
    [date, SD] = useState(""),
    [sort, SO] = useState("Newest"),
    [selected, SEL] = useState("custom"),
    [compareData, CD] = useState({ ...initial }),
    [editorReady, ER] = useState(false),
    [editorFallback, EF] = useState(false),
    [mobileMenu, MM] = useState(false),
    [initializing, INIT] = useState(true);
  useEffect(() => {
    if (page !== "Documentation Generator") {
      ER(false);
      EF(false);
      return;
    }
    if (editorReady) return;
    const timer = setTimeout(() => EF(true), 8000);
    return () => clearTimeout(timer);
  }, [page, editorReady]);
  const refresh = async () => {
    try {
      const [a, b, c, d, e, f, g] = await Promise.all([
        api("/dashboard"),
        api("/samples"),
        api("/documentation"),
        api("/tests/results"),
        api("/health"),
        api("/settings"),
        api("/prompts/comparisons"),
      ]);
      ST(a);
      SS(b);
      H(c);
      R(d);
      HE(e);
      SE(f);
      SC(g);
    } catch (e) {
      HE(null);
      E((e as Error).message);
    } finally {
      INIT(false);
    }
  };
  useEffect(() => {
    api("/settings")
      .then((f) =>
        D((prev) => ({
          ...prev,
          language: f.language,
          audience: f.audience,
          format: f.format,
        })),
      )
      .catch(() => {});
    refresh();
  }, []);
  const update = (key: string, value: string) =>
    D((prev) => ({ ...prev, [key]: value }));
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      N("Copied to clipboard.");
    } catch {
      E("Unable to copy. Please check your browser clipboard permissions.");
    }
  };
  const saveSettings = async () => {
    try {
      await api("/settings", { method: "PUT", body: JSON.stringify(settings) });
      D((prev) => ({
        ...prev,
        language: settings.language,
        audience: settings.audience,
        format: settings.format,
      }));
      N("Preferences saved.");
    } catch (e) {
      E((e as Error).message);
    }
  };
  const saveReview = async (
    id: number,
    verificationStatus: string,
    notes: string,
  ) => {
    try {
      await api("/tests/verify", post({ id, verificationStatus, notes }));
      await refresh();
      N("Review saved.");
    } catch (e) {
      E((e as Error).message);
    }
  };
  const saveComparison = async () => {
    if (!comparison) return;
    try {
      await api("/prompts/comparisons/" + comparison.id, {
        method: "PUT",
        body: JSON.stringify({ results: comparison.results }),
      });
      N("Evaluations saved.");
      await refresh();
    } catch (e) {
      E((e as Error).message);
    }
  };
  const comparisonReport = () =>
    `# Prompt comparison\n\n` +
    (comparison?.results || [])
      .map(
        (x: Any) =>
          `## ${x.name}\n\nStatus: ${x.status}\nDuration: ${x.duration} ms\nOutput length: ${x.response.length} characters\n\n### Prompt template\n\n${x.template}\n\n### Constructed prompt\n\n${x.prompt}\n\n### Response\n\n${x.response || x.error || "No response"}\n\n### Manual evaluation\n\n${Object.entries(
            x.scores || {},
          )
            .map(([k, v]) => `${k}: ${v}/5`)
            .join("\n")}\n\nNotes: ${x.notes || "None"}`,
      )
      .join("\n\n");
  const choose = (s: Any) => {
    D({
      ...data,
      sourceCode: s.code,
      language: s.language,
      projectName: s.name,
      purpose: s.description,
    });
    S("Documentation Generator");
    O(null);
  };
  const generate = async () => {
    E("");
    B("Submitting your code");
    try {
      const response = await fetch("/api/documentation/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/x-ndjson",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok || !response.body) {
        let message = "Could not start generation. Please try again.";
        try {
          message = (await response.json()).error || message;
        } catch {}
        throw new Error(message);
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "",
        x: Any | null = null;
      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event = JSON.parse(line);
          if (event.type === "progress") B(event.stage);
          if (event.type === "error") throw new Error(event.error);
          if (event.type === "complete") x = event.data;
        }
        if (done) break;
      }
      if (!x)
        throw new Error(
          "The connection ended before generation completed. Check History before trying again.",
        );
      O(x);
      T("overview");
      N("Documentation generated and saved.");
      await refresh();
    } catch (e) {
      E((e as Error).message);
    } finally {
      B("");
    }
  };
  const saveDocumentReview = async (status: string, notes: string) => {
    if (!output?.id) return;
    try {
      await api(`/documentation/${output.id}/review`, {
        method: "PUT",
        body: JSON.stringify({ status, notes }),
      });
      O((previous: Any | null) =>
        previous
          ? { ...previous, reviewStatus: status, reviewNotes: notes }
          : previous,
      );
      N("Document review saved.");
      await refresh();
    } catch (e) {
      E((e as Error).message);
    }
  };
  const load = async (id: number) => {
    try {
      const d = await api("/documentation/" + id);
      D({
        projectName: d.projectName,
        sourceCode: d.sourceCode,
        language: d.language,
        purpose: d.purpose,
        audience: d.audience,
        format: d.format,
      });
      O(d);
      S("Documentation Generator");
    } catch (e) {
      E((e as Error).message);
    }
  };
  const run = async (id: string) => {
    B("Running trusted sample");
    E("");
    try {
      await api("/tests/run", post({ sampleId: id }));
      await refresh();
    } catch (e) {
      E((e as Error).message);
    } finally {
      B("");
    }
  };
  const compare = async () => {
    const s = samples.find((s) => s.id === selected);
    const comparisonInput =
      selected === "custom"
        ? compareData
        : s
          ? {
              ...initial,
              projectName: s.name,
              sourceCode: s.code,
              language: s.language,
              purpose: s.description,
              audience: settings.audience || initial.audience,
              format: settings.format || initial.format,
              sampleId: s.id,
            }
          : null;
    if (
      !comparisonInput ||
      !comparisonInput.sourceCode.trim() ||
      !comparisonInput.language.trim()
    ) {
      E(
        "Enter source code and select a language before running the comparison.",
      );
      return;
    }
    B("Running three prompts");
    E("");
    try {
      const x = await api(
        "/prompts/compare",
        post({
          ...comparisonInput,
          projectName: comparisonInput.projectName.trim() || "My code",
        }),
      );
      CO(x);
      await refresh();
    } catch (e) {
      E((e as Error).message);
    } finally {
      B("");
    }
  };
  const nav = [
    ["Overview", "Overview", LayoutDashboard],
    ["Documentation Generator", "Generate", FileCode2],
    ["Prompt Comparison", "Compare", GitCompareArrows],
    ["Testing & Validation", "Testing", ShieldCheck],
    ["Documentation History", "History", History],
    ["Settings", "Settings", Settings],
  ] as const;
  return (
    <div className={"app " + (collapsed ? "collapsed" : "")}>
      <aside className={mobileMenu ? "mobile-open" : ""}>
        <div className="brand">
          <Link href="/" aria-label="Synta home">
            <Image
              className="synta-logo"
              src="/synta-logo.png"
              alt="Synta"
              width={42}
              height={42}
              priority
            />
          </Link>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(([name, label, Icon]) => (
            <button
              key={name}
              className={page === name ? "active" : ""}
              aria-label={name}
              title={name}
              aria-current={page === name ? "page" : undefined}
              onClick={() => {
                S(name);
                MM(false);
                E("");
                N("");
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="status-dot" />{" "}
          <span>
            Synta workspace<small>Documentation &amp; review</small>
          </span>
        </div>
      </aside>
      <main>
        <header>
          <button
            className="icon-btn"
            aria-label="Toggle sidebar"
            onClick={() => {
              C(!collapsed);
              MM(!mobileMenu);
            }}
          >
            <PanelLeft size={19} />
          </button>
          <span className="breadcrumb">
            Workspace <span>/</span> <b>{page}</b>
          </span>
          <div className="header-right">
            <span className={"connection " + (health ? "online" : "")}>
              {initializing
                ? "Connecting…"
                : health
                  ? "Server connected"
                  : "Server unavailable"}
            </span>
            <button className="avatar" onClick={() => S("Settings")}>
              DC
            </button>
          </div>
        </header>
        <div className="content">
          {error && (
            <div className="alert error">
              {error}
              <button onClick={() => E("")}>×</button>
            </div>
          )}
          {notice && (
            <div className="alert">
              {notice}
              <button onClick={() => N("")}>×</button>
            </div>
          )}
          {page === "Overview" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">YOUR WORKSPACE</div>
                  <h1>Overview</h1>
                  <p>Everything you need to turn code into clarity.</p>
                </div>
                <button
                  className="primary"
                  onClick={() => S("Documentation Generator")}
                >
                  <Plus size={17} /> New documentation
                </button>
              </div>
              <div className="stats">
                {[
                  ["Documentation", stats?.total, "Total generated", FileText],
                  [
                    "Code samples",
                    stats?.samples,
                    "Unique samples processed",
                    Code2,
                  ],
                  [
                    "Tests completed",
                    stats?.tests,
                    "Actual executions",
                    ShieldCheck,
                  ],
                  ["Verified", stats?.verified, "Documentation reviews", Check],
                ].map(([label, n, sub, Icon]: any) => (
                  <div className="stat card" key={label}>
                    <div className="stat-top">
                      <span>{label}</span>
                      <Icon size={18} />
                    </div>
                    <strong>{n ?? "—"}</strong>
                    <small>{sub}</small>
                  </div>
                ))}
              </div>
              <div className="overview-grid">
                <section className="card recent">
                  <div className="section-head">
                    <div>
                      <h2>Recent documentation</h2>
                      <p>Your latest work, all in one place.</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => S("Documentation History")}
                    >
                      View all <ArrowUpRight size={15} />
                    </button>
                  </div>
                  {stats?.recent?.length ? (
                    stats.recent.map((x: Any) => (
                      <button
                        className="list-row"
                        key={x.id}
                        onClick={() => load(x.id)}
                      >
                        <span className="file-icon">
                          <FileCode2 size={18} />
                        </span>
                        <span>
                          <b>{x.projectName}</b>
                          <small>
                            {x.language} · {x.createdAt}
                          </small>
                        </span>
                        <ArrowUpRight size={16} />
                      </button>
                    ))
                  ) : (
                    <div className="empty">
                      <span className="empty-icon">
                        <FileText size={23} />
                      </span>
                      <b>No documentation yet</b>
                      <p>
                        Generate your first document and it will appear here.
                      </p>
                      <button onClick={() => S("Documentation Generator")}>
                        Create documentation
                      </button>
                    </div>
                  )}
                </section>
                <section className="card quick">
                  <div className="section-head">
                    <div>
                      <h2>Start with a sample</h2>
                      <p>Explore the workflow with working code.</p>
                    </div>
                  </div>
                  {samples.slice(0, 3).map((s) => (
                    <button
                      className="sample-row"
                      key={s.id}
                      onClick={() => choose(s)}
                    >
                      <span className="sample-icon">
                        <Code2 size={17} />
                      </span>
                      <span>
                        <b>{s.name}</b>
                        <small>{s.language}</small>
                      </span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                  <button
                    className="text-button bottom-link"
                    onClick={() => S("Testing & Validation")}
                  >
                    Explore all samples <ArrowUpRight size={15} />
                  </button>
                </section>
              </div>
              <div className="tip">
                <span className="tip-icon">
                  <Code2 size={19} />
                </span>
                <div>
                  <b>From source code to useful documentation</b>
                  <p>
                    Paste your code, choose your audience, and let Synta handle
                    the rest.
                  </p>
                </div>
                <button onClick={() => S("Documentation Generator")}>
                  Open generator <ArrowUpRight size={15} />
                </button>
              </div>
            </>
          )}
          {page === "Documentation Generator" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">CREATE</div>
                  <h1>Documentation generator</h1>
                  <p>Turn source code into structured, useful documentation.</p>
                </div>
              </div>
              {health && !health.geminiConfigured && (
                <div className="alert">
                  Gemini is not configured. Add your API key to backend/.env and
                  restart the app.{" "}
                  <button onClick={() => S("Settings")}>Setup details</button>
                </div>
              )}
              <div className="workspace">
                <section className="card editor-card">
                  <div className="section-head">
                    <div>
                      <h2>Source code</h2>
                      <p>Paste code or start with a sample.</p>
                    </div>
                    <label className="button upload-button">
                      <Upload size={15} /> Upload
                      <input
                        className="file-input"
                        type="file"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          if (f.size > 100000) {
                            E("File exceeds 100 KB.");
                            return;
                          }
                          const code = await f.text();
                          const ext = f.name.split(".").pop()?.toLowerCase();
                          D((prev) => ({
                            ...prev,
                            sourceCode: code,
                            language:
                              f.name.toLowerCase() === "dockerfile"
                                ? "Dockerfile"
                                : extensionLanguages[ext || ""] ||
                                  prev.language,
                            projectName: prev.projectName || f.name,
                          }));
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <div className="editor-toolbar">
                    <LanguageSelect
                      value={data.language}
                      onChange={(value) => update("language", value)}
                    />
                    <select
                      aria-label="Load a code sample"
                      value=""
                      onChange={(e) => {
                        const s = samples.find((x) => x.id === e.target.value);
                        if (s) choose(s);
                      }}
                    >
                      <option value="">Load sample</option>
                      {samples.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                    <button onClick={() => update("sourceCode", "")}>
                      Clear
                    </button>
                  </div>
                  <div className="editor">
                    {editorFallback && !editorReady ? (
                      <div className="editor-fallback">
                        <div>
                          Code editor unavailable. You can still paste or type
                          your code below.
                        </div>
                        <textarea
                          aria-label="Source code"
                          value={data.sourceCode}
                          onChange={(e) => update("sourceCode", e.target.value)}
                          spellCheck={false}
                        />
                        <button
                          onClick={() => {
                            EF(false);
                            ER(false);
                            setTimeout(() => EF(true), 8000);
                          }}
                        >
                          Retry editor
                        </button>
                      </div>
                    ) : (
                      <Editor
                        onMount={() => {
                          ER(true);
                          EF(false);
                        }}
                        loading={
                          <div className="editor-loading">
                            Loading code editor…
                          </div>
                        }
                        height="330px"
                        language={editorLanguages[data.language] || "plaintext"}
                        value={data.sourceCode}
                        onChange={(v) => update("sourceCode", v || "")}
                        options={{
                          minimap: { enabled: false },
                          fontSize: 13,
                          scrollBeyondLastLine: false,
                          wordWrap: "on",
                          lineNumbers: "on",
                          padding: { top: 14 },
                        }}
                      />
                    )}
                  </div>
                  <div className="fields">
                    <label>
                      Project name
                      <input
                        value={data.projectName}
                        onChange={(e) => update("projectName", e.target.value)}
                        placeholder="e.g. Student records"
                      />
                    </label>
                    <label>
                      Project purpose
                      <input
                        value={data.purpose}
                        onChange={(e) => update("purpose", e.target.value)}
                        placeholder="What does this project do?"
                      />
                    </label>
                    <label>
                      Target audience
                      <select
                        value={data.audience}
                        onChange={(e) => update("audience", e.target.value)}
                      >
                        {audiences.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Documentation format
                      <select
                        value={data.format}
                        onChange={(e) => update("format", e.target.value)}
                      >
                        {formats.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <button
                    className="primary wide"
                    disabled={
                      !!busy ||
                      !data.sourceCode.trim() ||
                      !data.projectName.trim() ||
                      !data.language.trim()
                    }
                    onClick={generate}
                  >
                    {busy || "Generate documentation"}
                  </button>
                </section>
                <section className="card output-card">
                  <div className="section-head">
                    <div>
                      <h2>Generated documentation</h2>
                      <p>Your explanation will appear here.</p>
                    </div>
                    {output && (
                      <button className="button" onClick={generate}>
                        Regenerate
                      </button>
                    )}
                  </div>
                  {busy ? (
                    <div className="loading">
                      <div className="spinner" />
                      <b>{busy}</b>
                      <p>
                        The server validates, analyzes, and saves the result
                        before returning it.
                      </p>
                      <div className="skeleton" />
                      <div className="skeleton short" />
                      <div className="skeleton" />
                    </div>
                  ) : output ? (
                    <>
                      <div className="tabs">
                        {tabs.map(([k, l]) => (
                          <button
                            className={tab === k ? "selected" : ""}
                            onClick={() => T(k)}
                            key={k}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                      <div className="document">
                        {tab === "commentedCode" ? (
                          <pre>{output.output[tab]}</pre>
                        ) : (
                          <ReactMarkdown>{output.output[tab]}</ReactMarkdown>
                        )}
                      </div>
                      <div className="document-review">
                        <div>
                          <strong>Review this document</strong>
                          <p>
                            Check the explanation against the source before
                            marking it reviewed.
                          </p>
                        </div>
                        <label>
                          Review status
                          <select
                            value={output.reviewStatus || "Not reviewed"}
                            onChange={(e) =>
                              O({ ...output, reviewStatus: e.target.value })
                            }
                          >
                            <option>Not reviewed</option>
                            <option>Reviewed</option>
                            <option>Needs corrections</option>
                          </select>
                        </label>
                        <label>
                          Review notes
                          <textarea
                            value={output.reviewNotes || ""}
                            maxLength={5000}
                            onChange={(e) =>
                              O({ ...output, reviewNotes: e.target.value })
                            }
                            placeholder="Add notes about accuracy or corrections"
                          />
                        </label>
                        <button
                          className="button"
                          onClick={() =>
                            saveDocumentReview(
                              output.reviewStatus || "Not reviewed",
                              output.reviewNotes || "",
                            )
                          }
                        >
                          Save review
                        </button>
                      </div>
                      <div className="actions">
                        <button onClick={() => copy(markdown(output))}>
                          <Copy size={15} /> Copy all
                        </button>
                        <button
                          onClick={() => copy(output.output.commentedCode)}
                        >
                          Copy code
                        </button>
                        <button
                          onClick={() =>
                            download(
                              "documentation.md",
                              markdown(output),
                              "text/markdown",
                            )
                          }
                        >
                          Markdown
                        </button>
                        <button
                          onClick={() =>
                            download("documentation.txt", markdown(output))
                          }
                        >
                          TXT
                        </button>
                        <button
                          onClick={() =>
                            download(
                              "commented-code.txt",
                              output.output.commentedCode,
                            )
                          }
                        >
                          Code
                        </button>
                        <button
                          onClick={() =>
                            pdf(`Synta-${output.projectName}`, markdown(output))
                          }
                        >
                          <Download size={15} /> PDF
                        </button>
                      </div>
                      <small>
                        Automatically saved to history. Use the export buttons
                        to download a copy.
                      </small>
                    </>
                  ) : (
                    <div className="empty output-empty">
                      <span className="empty-icon">
                        <FileText size={24} />
                      </span>
                      <b>Ready when you are</b>
                      <p>
                        Add your source code and generate documentation to see
                        it here.
                      </p>
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
          {page === "Documentation History" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">LIBRARY</div>
                  <h1>Documentation history</h1>
                  <p>Search and revisit your saved work.</p>
                </div>
              </div>
              <div className="card panel">
                <div className="filters">
                  <div className="search">
                    <Search size={17} />
                    <input
                      placeholder="Search projects"
                      value={search}
                      onChange={(e) => Q(e.target.value)}
                    />
                  </div>
                  <select value={filter} onChange={(e) => F(e.target.value)}>
                    <option>All</option>
                    {[
                      ...new Set([
                        ...langs,
                        ...history.map((item) => String(item.language)),
                      ]),
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => SD(e.target.value)}
                  />
                  <select value={sort} onChange={(e) => SO(e.target.value)}>
                    <option>Newest</option>
                    <option>Oldest</option>
                  </select>
                </div>
                {history
                  .filter(
                    (x) =>
                      x.projectName
                        .toLowerCase()
                        .includes(search.toLowerCase()) &&
                      (filter === "All" || x.language === filter) &&
                      (!date || x.createdAt.startsWith(date)),
                  )
                  .sort((a, b) =>
                    sort === "Newest" ? b.id - a.id : a.id - b.id,
                  )
                  .map((x) => (
                    <div className="list-row" key={x.id}>
                      <span className="file-icon">
                        <FileCode2 size={18} />
                      </span>
                      <span>
                        <b>{x.projectName}</b>
                        <small>
                          {x.language} · {x.createdAt} ·{" "}
                          {x.reviewStatus || "Not reviewed"}
                        </small>
                      </span>
                      <button onClick={() => load(x.id)}>Open</button>
                      <button
                        aria-label="Delete"
                        onClick={async () => {
                          if (confirm("Delete this documentation record?")) {
                            try {
                              await api("/documentation/" + x.id, {
                                method: "DELETE",
                              });
                              if (output?.id === x.id) O(null);
                              await refresh();
                              N("Documentation deleted.");
                            } catch (e) {
                              E((e as Error).message);
                            }
                          }
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                {!history.filter(
                  (x) =>
                    x.projectName
                      .toLowerCase()
                      .includes(search.toLowerCase()) &&
                    (filter === "All" || x.language === filter) &&
                    (!date || x.createdAt.startsWith(date)),
                ).length && (
                  <div className="empty">
                    <b>
                      {history.length
                        ? "No matching documents"
                        : "No saved documents"}
                    </b>
                    <p>
                      {history.length
                        ? "Try a different search or filter."
                        : "Your generated documentation will appear here."}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
          {page === "Testing & Validation" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">QUALITY</div>
                  <h1>Testing & validation</h1>
                  <p>Run trusted samples and record your technical review.</p>
                  <p>
                    {health?.executionEnvironment === "hosted"
                      ? "Online: SQL runs here. Other samples must be run locally; you can record a manual review."
                      : "Local mode: samples run when their required runtimes are installed."}
                  </p>
                </div>
                <button
                  className="button"
                  onClick={() =>
                    download(
                      "validation-report.md",
                      results
                        .map(
                          (x) =>
                            `## ${x.sampleId}\nExecution: ${x.executionStatus}\nExpected: ${x.expected}\nActual: ${x.actual}\nReview: ${x.verificationStatus}\nNotes: ${x.notes}`,
                        )
                        .join("\n\n"),
                    )
                  }
                >
                  <Download size={16} /> Export report
                </button>
              </div>
              <div className="sample-grid">
                {samples.map((s) => {
                  const r = results.find((x) => x.sampleId === s.id);
                  return (
                    <div className="card sample-card" key={s.id}>
                      <div className="sample-title">
                        <span className="sample-icon">
                          <Code2 size={17} />
                        </span>
                        <span>
                          <b>{s.name}</b>
                          <small>
                            {s.language} · {s.id}
                          </small>
                        </span>
                        <span className="badge">
                          {r?.executionStatus || "Not tested"}
                        </span>
                      </div>
                      <p>{s.description}</p>
                      <div className="execution-hint">
                        {health?.executionEnvironment === "hosted"
                          ? s.id === "students"
                            ? "Available to run online"
                            : "Run locally — runtime not available online"
                          : "Runs locally if its runtime is installed"}
                      </div>
                      <div className="test-details">
                        <div>
                          <small>TEST INPUT</small>
                          <code>{s.input}</code>
                        </div>
                        <div>
                          <small>EXPECTED OUTPUT</small>
                          <code>{s.expected}</code>
                        </div>
                        {r && (
                          <div>
                            <small>ACTUAL OUTPUT</small>
                            <code>{r.actual || r.notes || "—"}</code>
                          </div>
                        )}
                      </div>
                      <details>
                        <summary>View source code</summary>
                        <pre>{s.code}</pre>
                      </details>
                      {r && (
                        <div className="review">
                          <label>
                            Documentation review
                            <select
                              value={r.verificationStatus}
                              onChange={(e) =>
                                saveReview(r.id, e.target.value, r.notes || "")
                              }
                            >
                              <option>Not tested</option>
                              <option>Verified</option>
                              <option>Requires review</option>
                            </select>
                          </label>
                          <label>
                            Verification notes
                            <input
                              defaultValue={r.notes}
                              onBlur={(e) => {
                                if (e.target.value !== r.notes)
                                  saveReview(
                                    r.id,
                                    r.verificationStatus,
                                    e.target.value,
                                  );
                              }}
                              placeholder="Record manual review"
                            />
                          </label>
                        </div>
                      )}
                      <div className="actions">
                        <button onClick={() => choose(s)}>
                          Generate documentation
                        </button>
                        <button disabled={!!busy} onClick={() => run(s.id)}>
                          <Play size={14} />{" "}
                          {health?.executionEnvironment === "hosted" &&
                          s.id !== "students"
                            ? "Record not executed"
                            : "Run test"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
          {page === "Prompt Comparison" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">PROMPT ENGINEERING</div>
                  <h1>Prompt comparison</h1>
                  <p>
                    Compare the three prompts using your own code or a built-in
                    sample.
                  </p>
                </div>
              </div>
              <div className="card panel">
                <div className="filters">
                  <select
                    aria-label="Choose code to compare"
                    value={selected}
                    onChange={(e) => SEL(e.target.value)}
                  >
                    <option value="custom">My own code</option>
                    {samples.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <button
                    className="primary"
                    disabled={
                      !!busy ||
                      (selected === "custom" &&
                        (!compareData.sourceCode.trim() ||
                          !compareData.language.trim()))
                    }
                    onClick={compare}
                  >
                    {busy || "Run comparison"}
                  </button>
                  <select
                    value=""
                    onChange={(e) => {
                      const x = comparisons.find(
                        (c) => String(c.id) === e.target.value,
                      );
                      if (x) CO(x);
                    }}
                  >
                    <option value="">
                      {comparison
                        ? `Comparison #${comparison.id}`
                        : "Previous comparisons"}
                    </option>
                    {comparisons.map((x) => (
                      <option value={x.id} key={x.id}>
                        #{x.id} · {x.createdAt}
                      </option>
                    ))}
                  </select>
                </div>
                {selected === "custom" && (
                  <div className="comparison-input">
                    <div className="section-head">
                      <div>
                        <h2>Your code</h2>
                        <p>
                          Paste any source code or use the code from the
                          generator.
                        </p>
                      </div>
                      <button
                        className="button"
                        onClick={() => {
                          CD({
                            projectName: data.projectName,
                            sourceCode: data.sourceCode,
                            language: data.language,
                            purpose: data.purpose,
                            audience: data.audience,
                            format: data.format,
                          });
                          N("Code copied from the generator.");
                        }}
                        disabled={!data.sourceCode.trim()}
                      >
                        Use generator code
                      </button>
                    </div>
                    <div className="comparison-fields">
                      <label>
                        Project name
                        <input
                          value={compareData.projectName}
                          maxLength={120}
                          onChange={(e) =>
                            CD({ ...compareData, projectName: e.target.value })
                          }
                          placeholder="My code"
                        />
                      </label>
                      <label>
                        Programming language
                        <LanguageSelect
                          label="Comparison language"
                          value={compareData.language}
                          onChange={(language) =>
                            CD({ ...compareData, language })
                          }
                        />
                      </label>
                      <label>
                        Target audience
                        <select
                          value={compareData.audience}
                          onChange={(e) =>
                            CD({ ...compareData, audience: e.target.value })
                          }
                        >
                          {audiences.map((a) => (
                            <option key={a}>{a}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Documentation format
                        <select
                          value={compareData.format}
                          onChange={(e) =>
                            CD({ ...compareData, format: e.target.value })
                          }
                        >
                          {formats.map((f) => (
                            <option key={f}>{f}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label>
                      Project purpose{" "}
                      <span className="optional-label">Optional</span>
                      <input
                        value={compareData.purpose}
                        maxLength={2000}
                        onChange={(e) =>
                          CD({ ...compareData, purpose: e.target.value })
                        }
                        placeholder="What does this code do?"
                      />
                    </label>
                    <label className="comparison-code-label">
                      Source code
                      <textarea
                        aria-label="Code to compare"
                        spellCheck={false}
                        maxLength={100000}
                        value={compareData.sourceCode}
                        onChange={(e) =>
                          CD({ ...compareData, sourceCode: e.target.value })
                        }
                        placeholder="Paste your code here..."
                      />
                    </label>
                  </div>
                )}
                {comparison ? (
                  <>
                    <p>
                      Scores are manual evaluations, not AI-generated accuracy
                      claims.
                    </p>
                    {comparison.results.map((x: Any, i: number) => (
                      <div className="comparison" key={i}>
                        <h2>
                          {x.name} <span className="badge">{x.status}</span>
                        </h2>
                        <small>
                          {x.duration} ms · {x.response.length} characters{" "}
                          {x.tokens ? `· ${JSON.stringify(x.tokens)}` : ""}
                        </small>
                        {x.error && <p>{x.error}</p>}
                        <details>
                          <summary>Prompt template</summary>
                          <pre>{x.template}</pre>
                        </details>
                        <details>
                          <summary>Constructed prompt</summary>
                          <pre>{x.prompt}</pre>
                        </details>
                        <details open>
                          <summary>Generated response</summary>
                          <div className="document">
                            <ReactMarkdown>
                              {x.response || "No response."}
                            </ReactMarkdown>
                          </div>
                        </details>
                        <div className="score-grid">
                          {[
                            "Technical accuracy",
                            "Clarity",
                            "Completeness",
                            "Relevance",
                            "Readability",
                            "Usefulness",
                          ].map((metric) => (
                            <label key={metric}>
                              {metric}
                              <select
                                value={x.scores?.[metric] || ""}
                                onChange={(e) => {
                                  const v = structuredClone(comparison);
                                  if (e.target.value)
                                    v.results[i].scores[metric] = Number(
                                      e.target.value,
                                    );
                                  else delete v.results[i].scores[metric];
                                  CO(v);
                                }}
                              >
                                <option value="">Not rated</option>
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <option key={n}>{n}</option>
                                ))}
                              </select>
                            </label>
                          ))}
                        </div>
                        <label>
                          Evaluation notes
                          <input
                            value={x.notes || ""}
                            onChange={(e) => {
                              const v = structuredClone(comparison);
                              v.results[i].notes = e.target.value;
                              CO(v);
                            }}
                          />
                        </label>
                      </div>
                    ))}
                    <div className="actions">
                      <button className="primary" onClick={saveComparison}>
                        Save evaluations
                      </button>
                      <button
                        onClick={() =>
                          download(
                            "prompt-comparison.md",
                            comparisonReport(),
                            "text/markdown",
                          )
                        }
                      >
                        Markdown
                      </button>
                      <button
                        onClick={() =>
                          pdf("prompt-comparison", comparisonReport())
                        }
                      >
                        PDF
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="empty">
                    <b>No comparison selected</b>
                    <p>
                      Paste your code or choose a sample, then run the prompts
                      to compare their outputs.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
          {page === "Settings" && (
            <>
              <div className="page-head">
                <div>
                  <div className="eyebrow">PREFERENCES</div>
                  <h1>Settings</h1>
                  <p>Manage your local workspace preferences.</p>
                </div>
              </div>
              <div className="settings-grid">
                <section className="card panel">
                  <h2>Connection</h2>
                  <p>Service status and configuration.</p>
                  <div className="setting-row">
                    <span>Application server</span>
                    <b
                      className={
                        "setting-status " + (health ? "online" : "offline")
                      }
                    >
                      {initializing
                        ? "Connecting…"
                        : health
                          ? "Connected"
                          : "Unavailable"}
                    </b>
                  </div>
                  <div className="setting-row">
                    <span>Database</span>
                    <b
                      className={
                        "setting-status " +
                        (health?.database ? "online" : "offline")
                      }
                    >
                      {initializing
                        ? "Connecting…"
                        : health?.database
                          ? "Connected"
                          : "Unavailable"}
                    </b>
                  </div>
                  <div className="setting-row">
                    <span>Gemini API key</span>
                    <b>
                      {health?.geminiConfigured
                        ? "Configured"
                        : "Not configured"}
                    </b>
                  </div>
                  <div className="setting-row">
                    <span>AI model</span>
                    <b>{health?.model || "—"}</b>
                  </div>
                  <div className="setting-row">
                    <span>Shared AI requests today</span>
                    <b>
                      {health?.aiUsage
                        ? `${health.aiUsage.used} / ${health.aiUsage.limit}`
                        : "—"}
                    </b>
                  </div>
                  <p>
                    Shared daily limit resets at midnight UTC. Each Gemini
                    attempt, including retries and each comparison prompt,
                    counts.
                  </p>
                  <div className="callout">
                    Copy <code>backend/.env.example</code> to{" "}
                    <code>backend/.env</code>, add your Gemini API key and
                    restart the app. Your key stays on the server.
                  </div>
                </section>
                <section className="card panel">
                  <h2>Defaults</h2>
                  <p>Choose your preferred documentation settings.</p>
                  <div className="stack">
                    <label>
                      Programming language
                      <LanguageSelect
                        label="Default programming language"
                        value={settings.language}
                        onChange={(language) => SE({ ...settings, language })}
                      />
                    </label>
                    <label>
                      Target audience
                      <select
                        value={settings.audience}
                        onChange={(e) =>
                          SE({ ...settings, audience: e.target.value })
                        }
                      >
                        {audiences.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Documentation format
                      <select
                        value={settings.format}
                        onChange={(e) =>
                          SE({ ...settings, format: e.target.value })
                        }
                      >
                        {formats.map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </label>
                    <button className="primary" onClick={saveSettings}>
                      Save preferences
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
