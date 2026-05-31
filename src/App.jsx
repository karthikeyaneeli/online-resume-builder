import { useState, useRef } from "react";

const TEMPLATES = [
  { id: "classic", name: "Classic", accent: "#1e40af" },
  { id: "modern", name: "Modern", accent: "#0f766e" },
  { id: "minimal", name: "Minimal", accent: "#374151" },
  { id: "bold", name: "Bold", accent: "#7c3aed" },
];

const EMPTY = {
  name: "", email: "", phone: "", location: "", linkedin: "", website: "",
  summary: "",
  experience: [{ company: "", role: "", duration: "", points: [""] }],
  education: [{ school: "", degree: "", year: "", gpa: "" }],
  skills: [""],
  projects: [{ name: "", tech: "", desc: "" }],
  certifications: [""],
};

const ATS_KEYWORDS = ["achieved","improved","reduced","increased","developed","managed","led","designed","implemented","built","created","launched","optimized","analyzed","collaborated","delivered","maintained","responsible","experience","proficient","team","result","impact"];

function atsScore(resume) {
  const text = JSON.stringify(resume).toLowerCase();
  let score = 0;
  const found = [];
  const missing = [];
  ATS_KEYWORDS.forEach(k => { if (text.includes(k)) { score += 4; found.push(k); } else missing.push(k); });
  if (resume.summary.length > 80) score += 8;
  if (resume.experience.some(e => e.points.some(p => p.length > 30))) score += 8;
  if (resume.skills.filter(s => s.trim()).length >= 5) score += 8;
  if (resume.email && resume.phone) score += 6;
  if (resume.linkedin) score += 4;
  score = Math.min(score, 100);
  return { score, found, missing: missing.slice(0, 8) };
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 500, fontSize: 13, color: "var(--color-text-secondary)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10, borderBottom: "0.5px solid var(--color-border-tertiary)", paddingBottom: 6 }}>{title}</div>
      {children}
    </div>
  );
}

function Input({ label, value, onChange, placeholder, multiline, rows = 3 }) {
  const style = { width: "100%", fontSize: 13, padding: "7px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", resize: multiline ? "vertical" : "none", fontFamily: "inherit", boxSizing: "border-box" };
  return (
    <div style={{ marginBottom: 10 }}>
      {label && <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4 }}>{label}</div>}
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={style} />
        : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={style} />}
    </div>
  );
}

function ResumePreview({ data, template }) {
  const t = TEMPLATES.find(t => t.id === template) || TEMPLATES[0];
  const accent = t.accent;
  const isModern = template === "modern";
  const isBold = template === "bold";
  const isMinimal = template === "minimal";

  return (
    <div id="resume-preview" style={{ background: "#fff", color: "#111", padding: isBold ? 0 : 32, fontFamily: "Georgia, serif", fontSize: 12, lineHeight: 1.6, minHeight: 600, border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8 }}>
      {isBold && (
        <div style={{ background: accent, color: "#fff", padding: "24px 32px 20px", marginBottom: 0 }}>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>{data.name || "Your Name"}</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{[data.email, data.phone, data.location].filter(Boolean).join(" · ")}</div>
          {(data.linkedin || data.website) && <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>{[data.linkedin, data.website].filter(Boolean).join(" · ")}</div>}
        </div>
      )}
      {!isBold && (
        <div style={{ borderBottom: `2px solid ${accent}`, paddingBottom: 12, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={{ fontSize: isMinimal ? 22 : 26, fontWeight: 700, color: accent, letterSpacing: isMinimal ? 0 : 0.5 }}>{data.name || "Your Name"}</div>
          </div>
          <div style={{ fontSize: 11, color: "#555", textAlign: "right" }}>
            {data.email && <div>{data.email}</div>}
            {data.phone && <div>{data.phone}</div>}
            {data.location && <div>{data.location}</div>}
            {data.linkedin && <div style={{ color: accent }}>{data.linkedin}</div>}
          </div>
        </div>
      )}

      <div style={isBold ? { padding: "16px 32px" } : {}}>
        {data.summary && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Professional Summary</div>
            <div style={{ fontSize: 11, color: "#333" }}>{data.summary}</div>
          </div>
        )}

        {data.experience.some(e => e.company || e.role) && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Experience</div>
            {data.experience.map((e, i) => (e.company || e.role) && (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: "#111" }}>{e.role || "Role"}</div>
                  <div style={{ fontSize: 10, color: "#666" }}>{e.duration}</div>
                </div>
                <div style={{ fontSize: 11, color: accent, marginBottom: 3 }}>{e.company}</div>
                <ul style={{ margin: "4px 0 0 14px", padding: 0 }}>
                  {e.points.filter(p => p.trim()).map((p, j) => <li key={j} style={{ fontSize: 11, color: "#333", marginBottom: 2 }}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {data.education.some(e => e.school) && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Education</div>
            {data.education.map((e, i) => e.school && (
              <div key={i} style={{ marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 700, fontSize: 12 }}>{e.school}</div>
                  <div style={{ fontSize: 10, color: "#666" }}>{e.year}</div>
                </div>
                <div style={{ fontSize: 11, color: "#555" }}>{e.degree}{e.gpa && ` · GPA: ${e.gpa}`}</div>
              </div>
            ))}
          </div>
        )}

        {data.skills.filter(s => s.trim()).length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {data.skills.filter(s => s.trim()).map((s, i) => (
                <span key={i} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 3, border: `1px solid ${accent}`, color: accent }}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {data.projects.some(p => p.name) && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Projects</div>
            {data.projects.map((p, i) => p.name && (
              <div key={i} style={{ marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 12 }}>{p.name}</span>
                {p.tech && <span style={{ fontSize: 10, color: "#888", marginLeft: 6 }}>· {p.tech}</span>}
                {p.desc && <div style={{ fontSize: 11, color: "#333" }}>{p.desc}</div>}
              </div>
            ))}
          </div>
        )}

        {data.certifications.filter(c => c.trim()).length > 0 && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, borderLeft: isModern ? `3px solid ${accent}` : "none", paddingLeft: isModern ? 8 : 0 }}>Certifications</div>
            {data.certifications.filter(c => c.trim()).map((c, i) => <div key={i} style={{ fontSize: 11, color: "#333" }}>· {c}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

function ATSPanel({ data }) {
  const { score, found, missing } = atsScore(data);
  const color = score >= 75 ? "#15803d" : score >= 50 ? "#b45309" : "#b91c1c";
  const bg = score >= 75 ? "#f0fdf4" : score >= 50 ? "#fffbeb" : "#fef2f2";
  return (
    <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontWeight: 500, fontSize: 14 }}>ATS Score</div>
        <div style={{ fontSize: 26, fontWeight: 700, color }}>{score}</div>
      </div>
      <div style={{ height: 6, background: "#e5e7eb", borderRadius: 4, marginBottom: 14, overflow: "hidden" }}>
        <div style={{ height: "100%", background: color, width: `${score}%`, transition: "width 0.5s", borderRadius: 4 }} />
      </div>
      <div style={{ fontSize: 11, background: bg, padding: "8px 10px", borderRadius: 6, color, marginBottom: 12 }}>
        {score >= 75 ? "Great! Your resume is ATS-friendly." : score >= 50 ? "Decent score. Add more keywords." : "Low score. Improve content & keywords."}
      </div>
      {found.length > 0 && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 5 }}>Keywords found</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {found.slice(0, 10).map(k => <span key={k} style={{ fontSize: 10, padding: "2px 7px", background: "#f0fdf4", color: "#15803d", border: "1px solid #bbf7d0", borderRadius: 3 }}>{k}</span>)}
          </div>
        </div>
      )}
      {missing.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 5 }}>Add these keywords</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {missing.map(k => <span key={k} style={{ fontSize: 10, padding: "2px 7px", background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 3 }}>{k}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResumeBuilder() {
  const [tab, setTab] = useState("editor");
  const [template, setTemplate] = useState("classic");
  const [data, setData] = useState(EMPTY);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");

  const set = (field, val) => setData(d => ({ ...d, [field]: val }));

  const updateExp = (i, field, val) => {
    const exp = [...data.experience];
    exp[i] = { ...exp[i], [field]: val };
    set("experience", exp);
  };
  const updateExpPoint = (i, j, val) => {
    const exp = [...data.experience];
    exp[i].points[j] = val;
    set("experience", exp);
  };
  const addExpPoint = (i) => {
    const exp = [...data.experience];
    exp[i].points.push("");
    set("experience", exp);
  };
  const updateEdu = (i, field, val) => {
    const edu = [...data.education];
    edu[i] = { ...edu[i], [field]: val };
    set("education", edu);
  };
  const updateProj = (i, field, val) => {
    const proj = [...data.projects];
    proj[i] = { ...proj[i], [field]: val };
    set("projects", proj);
  };

  const getAiSuggestion = async () => {
    setAiLoading(true);
    setAiSuggestion("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a professional resume coach. Review this resume and give 5 specific, actionable bullet-point suggestions to improve it for ATS and recruiters. Be concise and direct. Resume data: ${JSON.stringify(data)}`
          }]
        })
      });
      const json = await res.json();
      setAiSuggestion(json.content?.[0]?.text || "Could not get suggestions.");
    } catch {
      setAiSuggestion("Error fetching suggestions. Try again.");
    }
    setAiLoading(false);
  };

  const printResume = () => {
    const el = document.getElementById("resume-preview");
    if (!el) return;
    const w = window.open("", "_blank");
    w.document.write(`<html><head><title>Resume</title><style>body{margin:0;padding:0;font-family:Georgia,serif;}@media print{body{margin:0}}</style></head><body>${el.outerHTML}</body></html>`);
    w.document.close();
    w.print();
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-background-tertiary)", padding: "0 0 40px" }}>
      <h2 className="sr-only">AI Resume Builder with ATS Checker</h2>

      {/* Header */}
      <div style={{ background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontWeight: 500, fontSize: 16 }}>Resume Builder</div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>ATS-optimized · AI-powered · Multiple templates</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["editor", "preview", "ats", "ai"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 6, border: tab === t ? "1.5px solid #1e40af" : "0.5px solid var(--color-border-tertiary)", background: tab === t ? "#eff6ff" : "var(--color-background-primary)", color: tab === t ? "#1e40af" : "var(--color-text-secondary)", fontSize: 12, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize" }}>
              {t === "ats" ? "ATS Check" : t === "ai" ? "AI Tips" : t}
            </button>
          ))}
          <button onClick={printResume} style={{ padding: "6px 14px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", color: "var(--color-text-secondary)", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
            Print / PDF
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>

        {/* Template picker — always visible */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => setTemplate(t.id)} style={{ padding: "6px 14px", borderRadius: 6, border: template === t.id ? `2px solid ${t.accent}` : "0.5px solid var(--color-border-tertiary)", background: template === t.id ? t.accent + "10" : "var(--color-background-primary)", color: template === t.id ? t.accent : "var(--color-text-secondary)", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: template === t.id ? 500 : 400 }}>
              {t.name}
            </button>
          ))}
          <span style={{ fontSize: 11, color: "var(--color-text-secondary)", alignSelf: "center", marginLeft: 4 }}>Template</span>
        </div>

        {/* EDITOR */}
        {tab === "editor" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <Section title="Personal Info">
                <Input label="Full name" value={data.name} onChange={v => set("name", v)} placeholder="Karthikeya Neeli" />
                <Input label="Email" value={data.email} onChange={v => set("email", v)} placeholder="you@email.com" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Input label="Phone" value={data.phone} onChange={v => set("phone", v)} placeholder="+91 9999..." />
                  <Input label="Location" value={data.location} onChange={v => set("location", v)} placeholder="Chennai, India" />
                </div>
                <Input label="LinkedIn" value={data.linkedin} onChange={v => set("linkedin", v)} placeholder="linkedin.com/in/..." />
                <Input label="Website / GitHub" value={data.website} onChange={v => set("website", v)} placeholder="github.com/..." />
              </Section>

              <Section title="Summary">
                <Input value={data.summary} onChange={v => set("summary", v)} placeholder="Motivated AI/ML student with hands-on experience in full-stack development..." multiline rows={4} />
              </Section>

              <Section title="Skills">
                {data.skills.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                    <input value={s} onChange={e => { const sk = [...data.skills]; sk[i] = e.target.value; set("skills", sk); }} placeholder="e.g. Python, React, ML" style={{ flex: 1, fontSize: 13, padding: "6px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "inherit" }} />
                    {data.skills.length > 1 && <button onClick={() => set("skills", data.skills.filter((_, j) => j !== i))} style={{ fontSize: 12, color: "#b91c1c", background: "none", border: "none", cursor: "pointer" }}>✕</button>}
                  </div>
                ))}
                <button onClick={() => set("skills", [...data.skills, ""])} style={{ fontSize: 12, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add skill</button>
              </Section>

              <Section title="Certifications">
                {data.certifications.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                    <input value={c} onChange={e => { const ce = [...data.certifications]; ce[i] = e.target.value; set("certifications", ce); }} placeholder="AWS Cloud Practitioner 2024" style={{ flex: 1, fontSize: 13, padding: "6px 10px", borderRadius: 6, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "inherit" }} />
                    {data.certifications.length > 1 && <button onClick={() => set("certifications", data.certifications.filter((_, j) => j !== i))} style={{ fontSize: 12, color: "#b91c1c", background: "none", border: "none", cursor: "pointer" }}>✕</button>}
                  </div>
                ))}
                <button onClick={() => set("certifications", [...data.certifications, ""])} style={{ fontSize: 12, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add</button>
              </Section>
            </div>

            <div>
              <Section title="Experience">
                {data.experience.map((e, i) => (
                  <div key={i} style={{ marginBottom: 14, padding: 12, border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, background: "var(--color-background-primary)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <Input label="Company" value={e.company} onChange={v => updateExp(i, "company", v)} placeholder="Google" />
                      <Input label="Role" value={e.role} onChange={v => updateExp(i, "role", v)} placeholder="SWE Intern" />
                    </div>
                    <Input label="Duration" value={e.duration} onChange={v => updateExp(i, "duration", v)} placeholder="Jun 2024 – Aug 2024" />
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 4 }}>Bullet points</div>
                    {e.points.map((p, j) => (
                      <div key={j} style={{ display: "flex", gap: 6, marginBottom: 5 }}>
                        <input value={p} onChange={ev => updateExpPoint(i, j, ev.target.value)} placeholder="Developed feature X, improving Y by Z%" style={{ flex: 1, fontSize: 12, padding: "5px 8px", borderRadius: 5, border: "0.5px solid var(--color-border-tertiary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontFamily: "inherit" }} />
                        {e.points.length > 1 && <button onClick={() => { const exp = [...data.experience]; exp[i].points = exp[i].points.filter((_, k) => k !== j); set("experience", exp); }} style={{ fontSize: 11, color: "#b91c1c", background: "none", border: "none", cursor: "pointer" }}>✕</button>}
                      </div>
                    ))}
                    <button onClick={() => addExpPoint(i)} style={{ fontSize: 11, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add point</button>
                    {data.experience.length > 1 && <button onClick={() => set("experience", data.experience.filter((_, j) => j !== i))} style={{ fontSize: 11, color: "#b91c1c", background: "none", border: "none", cursor: "pointer", marginLeft: 12 }}>Remove</button>}
                  </div>
                ))}
                <button onClick={() => set("experience", [...data.experience, { company: "", role: "", duration: "", points: [""] }])} style={{ fontSize: 12, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add experience</button>
              </Section>

              <Section title="Education">
                {data.education.map((e, i) => (
                  <div key={i} style={{ marginBottom: 12, padding: 12, border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, background: "var(--color-background-primary)" }}>
                    <Input label="School / University" value={e.school} onChange={v => updateEdu(i, "school", v)} placeholder="SRM Institute of Science and Technology" />
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 8 }}>
                      <Input label="Degree" value={e.degree} onChange={v => updateEdu(i, "degree", v)} placeholder="B.Tech AI & ML" />
                      <Input label="Year" value={e.year} onChange={v => updateEdu(i, "year", v)} placeholder="2026" />
                      <Input label="GPA" value={e.gpa} onChange={v => updateEdu(i, "gpa", v)} placeholder="8.5" />
                    </div>
                  </div>
                ))}
                <button onClick={() => set("education", [...data.education, { school: "", degree: "", year: "", gpa: "" }])} style={{ fontSize: 12, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add education</button>
              </Section>

              <Section title="Projects">
                {data.projects.map((p, i) => (
                  <div key={i} style={{ marginBottom: 12, padding: 12, border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, background: "var(--color-background-primary)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      <Input label="Project name" value={p.name} onChange={v => updateProj(i, "name", v)} placeholder="Student Expense Tracker" />
                      <Input label="Tech stack" value={p.tech} onChange={v => updateProj(i, "tech", v)} placeholder="React, Supabase, Tailwind" />
                    </div>
                    <Input label="Description" value={p.desc} onChange={v => updateProj(i, "desc", v)} placeholder="Built and deployed a full-stack expense tracker..." multiline rows={2} />
                    {data.projects.length > 1 && <button onClick={() => set("projects", data.projects.filter((_, j) => j !== i))} style={{ fontSize: 11, color: "#b91c1c", background: "none", border: "none", cursor: "pointer" }}>Remove</button>}
                  </div>
                ))}
                <button onClick={() => set("projects", [...data.projects, { name: "", tech: "", desc: "" }])} style={{ fontSize: 12, color: "#1e40af", background: "none", border: "none", cursor: "pointer", padding: 0 }}>+ Add project</button>
              </Section>
            </div>
          </div>
        )}

        {/* PREVIEW */}
        {tab === "preview" && <ResumePreview data={data} template={template} />}

        {/* ATS */}
        {tab === "ats" && (
          <div style={{ maxWidth: 520 }}>
            <ATSPanel data={data} />
            <div style={{ marginTop: 16, padding: 14, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8 }}>
              <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 8 }}>How ATS works</div>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
                ATS (Applicant Tracking Systems) scan resumes for keywords, structure, and formatting before a human sees them. Use action verbs, quantify results, and match keywords from the job description.
              </div>
            </div>
          </div>
        )}

        {/* AI TIPS */}
        {tab === "ai" && (
          <div style={{ maxWidth: 600 }}>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: 20 }}>
              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 6 }}>AI Resume Suggestions</div>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 16 }}>Get personalized tips based on your current resume content.</div>
              <button onClick={getAiSuggestion} disabled={aiLoading} style={{ padding: "8px 18px", borderRadius: 6, background: "#1e40af", color: "#fff", border: "none", fontSize: 13, cursor: aiLoading ? "not-allowed" : "pointer", fontFamily: "inherit", opacity: aiLoading ? 0.7 : 1 }}>
                {aiLoading ? "Analyzing..." : "Get AI Suggestions"}
              </button>
              {aiSuggestion && (
                <div style={{ marginTop: 18, fontSize: 13, color: "var(--color-text-primary)", lineHeight: 1.8, whiteSpace: "pre-wrap", borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: 14 }}>
                  {aiSuggestion}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}