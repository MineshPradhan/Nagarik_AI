import { useState, useEffect } from "react";

const SAFFRON = "#FF6B2B";
const DEEP = "#0A0F1E";
const CARD = "#111827";
const BORDER = "#1F2937";
const MUTED = "#6B7280";
const TEXT = "#F9FAFB";
const ACCENT = "#F59E0B";
const GREEN = "#10B981";
const BLUE = "#3B82F6";
const RED = "#EF4444";

function useBreakpoint() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    width,
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isLaptop: width >= 1024 && width < 1440,
    isDesktop: width >= 1440
  };
}

const BENEFICIARIES = [
  { id: 1, name: "Savitri Bai Yadav", age: 58, village: "Raipur Rural", scheme: "Mukhyamantri Pension Yojana", confidence: 94, reason: "Husband deceased (2023), Ration card active, Aadhaar verified", status: "Not Enrolled", district: "Raipur" },
  { id: 2, name: "Champa Devi Sahu", age: 62, village: "Durg Block 4", scheme: "Mukhyamantri Pension Yojana", confidence: 88, reason: "Civil death record matched, Below poverty line confirmed", status: "Not Enrolled", district: "Durg" },
  { id: 3, name: "Ram Prasad Netam", age: 71, village: "Kondagaon", scheme: "Vridha Pension Yojana", confidence: 97, reason: "Age > 60, No existing pension enrollment found", status: "Not Enrolled", district: "Kondagaon" },
  { id: 4, name: "Sukalo Bai Korram", age: 55, village: "Bastar Tehsil", scheme: "Mukhyamantri Pension Yojana", confidence: 79, reason: "Husband death record partially matched — name variant detected", status: "Review Needed", district: "Bastar" },
  { id: 5, name: "Phulo Bai Mandavi", age: 67, village: "Narayanpur", scheme: "Vridha Pension Yojana", confidence: 91, reason: "BPL household, No scheme enrollment in any database", status: "Not Enrolled", district: "Narayanpur" },
  { id: 6, name: "Durga Prasad Dhruv", age: 44, village: "Bilaspur Urban", scheme: "PM Kisan Samman Nidhi", confidence: 85, reason: "Registered farmer, Land records verified, No PM Kisan record", status: "Not Enrolled", district: "Bilaspur" },
];

const GRIEVANCES = [
  { id: "GR-2024-00341", text: "मेरी फसल बीमा की राशि 3 महीने से नहीं मिली है। मैंने सभी दस्तावेज जमा किए थे।", dept: "Agriculture", timeline: "12 days", status: "Routed", priority: "High", submittedBy: "Mohan Lal Sinha", days: 18 },
  { id: "GR-2024-00289", text: "Mera ration card update nahi ho raha, naya address add karna hai par portal mein error aa raha hai.", dept: "Food & Supplies", timeline: "7 days", status: "Escalated", priority: "Medium", submittedBy: "Geeta Bai Patel", days: 31 },
  { id: "GR-2024-00412", text: "जाति प्रमाण पत्र के लिए आवेदन किया था, 45 दिन हो गए हैं अभी तक नहीं मिला।", dept: "Revenue", timeline: "5 days", status: "Overdue", priority: "Critical", submittedBy: "Raju Thakur", days: 45 },
  { id: "GR-2024-00378", text: "School scholarship amount not credited for last 2 semesters. Children suffering.", dept: "Education", timeline: "10 days", status: "Routed", priority: "High", submittedBy: "Sunita Devi Verma", days: 9 },
  { id: "GR-2024-00295", text: "मनरेगा में काम किया लेकिन 60 दिन से मजदूरी नहीं मिली।", dept: "Rural Dev.", timeline: "8 days", status: "Escalated", priority: "Critical", submittedBy: "Budha Ram Netam", days: 60 },
];

const CSC_APPS = [
  { field: "Aadhaar Name", docValue: "Ramesh Kumar Sahu", formValue: "Ramesh Sahu", match: false, severity: "high", fix: "Enter full name as on Aadhaar card: 'Ramesh Kumar Sahu'" },
  { field: "Date of Birth", docValue: "15/08/1985", formValue: "15/08/1985", match: true, severity: "ok" },
  { field: "Address", docValue: "Ward No. 12, Raipur", formValue: "Ward 12, Raipur CG", match: false, severity: "medium", fix: "Use exact Aadhaar address format. Remove 'CG' suffix." },
  { field: "Father's Name", docValue: "Shiv Kumar Sahu", formValue: "Shiv Sahu", match: false, severity: "high", fix: "Father name must match ration card. Enter: 'Shiv Kumar Sahu'" },
  { field: "Mobile Number", docValue: "9876543210", formValue: "9876543210", match: true, severity: "ok" },
  { field: "Caste Certificate No.", docValue: "CG/2019/04521", formValue: "CG/2019/04521", match: true, severity: "ok" },
  { field: "Income (Annual)", docValue: "₹72,000", formValue: "₹1,20,000", match: false, severity: "critical", fix: "Income mismatch with income certificate. Verify source document." },
];

const deptColors = { Agriculture: GREEN, "Food & Supplies": BLUE, Revenue: ACCENT, Education: "#8B5CF6", "Rural Dev.": RED };
const sevColor = { critical: RED, high: ACCENT, medium: BLUE, ok: GREEN };

// ── Shared ──────────────────────────────────────────────────
const Pulse = ({ color = GREEN }) => (
  <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 0 3px ${color}33`, animation: "pulse 2s infinite", flexShrink: 0 }} />
);

const ConfidenceBar = ({ val }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ flex: 1, height: 4, background: "#1F2937", borderRadius: 2 }}>
      <div style={{ width: `${val}%`, height: "100%", background: val > 85 ? GREEN : val > 70 ? ACCENT : RED, borderRadius: 2 }} />
    </div>
    <span style={{ color: val > 85 ? GREEN : val > 70 ? ACCENT : RED, fontSize: 11, fontWeight: 700, minWidth: 30 }}>{val}%</span>
  </div>
);

const Counter = ({ end }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let v = 0;
    const step = Math.ceil(end / 40);
    const t = setInterval(() => { v = Math.min(v + step, end); setVal(v); if (v >= end) clearInterval(t); }, 30);
    return () => clearInterval(t);
  }, [end]);
  return <>{val.toLocaleString()}</>;
};

const PriorityBadge = ({ p }) => {
  const c = { Critical: RED, High: ACCENT, Medium: BLUE, Low: GREEN }[p] || MUTED;
  return <span style={{ background: c + "22", color: c, border: `1px solid ${c}44`, borderRadius: 4, padding: "2px 6px", fontSize: 10, fontWeight: 700 }}>{p}</span>;
};

const StatusBadge = ({ s }) => {
  const [color] = { "Not Enrolled": [RED], "Review Needed": [ACCENT], Routed: [BLUE], Escalated: [ACCENT], Overdue: [RED], Resolved: [GREEN] }[s] || [MUTED];
  return <span style={{ color, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>● {s}</span>;
};

function StatCard({ label, val, color, isMobile }) {
  return (
    <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 10, padding: isMobile ? "10px 12px" : "13px 15px" }}>
      <div style={{ fontSize: isMobile ? 20 : 24, fontWeight: 800, color, fontFamily: "'Playfair Display', serif" }}><Counter end={val} /></div>
      <div style={{ fontSize: isMobile ? 9 : 10, color: MUTED, marginTop: 2, lineHeight: 1.2 }}>{label}</div>
    </div>
  );
}

// ── MODULE 1 ────────────────────────────────────────────────
function BeneficiaryModule({ isMobile }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const districts = ["All", ...new Set(BENEFICIARIES.map(b => b.district))];
  const filtered = filter === "All" ? BENEFICIARIES : BENEFICIARIES.filter(b => b.district === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, height: "100%", minHeight: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 8, flexShrink: 0 }}>
        <StatCard label="Eligible Unreached" val={1284} color={SAFFRON} isMobile={isMobile} />
        <StatCard label="High Confidence" val={891} color={GREEN} isMobile={isMobile} />
        <StatCard label="Districts" val={28} color={BLUE} isMobile={isMobile} />
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", flexShrink: 0 }}>
        {districts.map(d => (
          <button key={d} onClick={() => setFilter(d)}
            style={{ padding: "3px 10px", borderRadius: 20, border: `1px solid ${filter === d ? SAFFRON : BORDER}`, background: filter === d ? SAFFRON + "22" : "transparent", color: filter === d ? SAFFRON : MUTED, fontSize: 10, cursor: "pointer" }}>
            {d}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 12, overflow: "hidden" }}>
        {/* List */}
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(b => (
            <div key={b.id} onClick={() => setSelected(selected?.id === b.id ? null : b)}
              style={{ background: selected?.id === b.id ? SAFFRON + "11" : CARD, border: `1px solid ${selected?.id === b.id ? SAFFRON + "66" : BORDER}`, borderRadius: 10, padding: "12px 14px", cursor: "pointer", flexShrink: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: TEXT, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.name}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{b.age}y · {b.village}</div>
                  <div style={{ fontSize: 11, color: SAFFRON, marginTop: 3, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.scheme}</div>
                </div>
                <StatusBadge s={b.status} />
              </div>
              <div style={{ marginTop: 10 }}>
                <ConfidenceBar val={b.confidence} />
              </div>

              {/* Inline detail on mobile */}
              {selected?.id === b.id && isMobile && (
                <div style={{ marginTop: 12, borderTop: `1px solid ${BORDER}`, paddingTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ background: DEEP, borderRadius: 8, padding: 10 }}>
                    <div style={{ fontSize: 10, color: MUTED, marginBottom: 4 }}>WHY ELIGIBLE</div>
                    <div style={{ fontSize: 12, color: TEXT, lineHeight: 1.6 }}>{b.reason}</div>
                  </div>
                  <button style={{ background: SAFFRON, color: "#fff", border: "none", borderRadius: 8, padding: "9px 0", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>→ Initiate Enrollment</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop side panel */}
        {!isMobile && (
          <div style={{ width: 260, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 16, flexShrink: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
            {selected ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 11, color: SAFFRON, fontWeight: 700, letterSpacing: 0.6 }}>BENEFICIARY PROFILE</div>
                  <Pulse color={selected.confidence > 85 ? GREEN : ACCENT} />
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: TEXT, fontFamily: "'Playfair Display', serif" }}>{selected.name}</div>
                  <div style={{ fontSize: 11, color: MUTED, marginTop: 3 }}>{selected.village}, {selected.district}</div>
                </div>
                <div style={{ background: DEEP, borderRadius: 8, padding: 10 }}>
                  <div style={{ fontSize: 10, color: MUTED, marginBottom: 4 }}>ELIGIBLE SCHEME</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: ACCENT }}>{selected.scheme}</div>
                </div>
                <div style={{ background: DEEP, borderRadius: 8, padding: 10 }}>
                  <div style={{ fontSize: 10, color: MUTED, marginBottom: 4 }}>WHY ELIGIBLE</div>
                  <div style={{ fontSize: 12, color: TEXT, lineHeight: 1.6 }}>{selected.reason}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: MUTED, marginBottom: 5 }}>AI CONFIDENCE</div>
                  <ConfidenceBar val={selected.confidence} />
                </div>
                <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                  <button style={{ background: SAFFRON, color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>→ Initiate Enrollment</button>
                  <button style={{ background: "transparent", color: MUTED, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "8px 0", fontSize: 12, cursor: "pointer" }}>Flag for Field Verification</button>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, color: MUTED, textAlign: "center" }}>
                <div style={{ fontSize: 36 }}>👆</div>
                <div style={{ fontSize: 12 }}>Select a citizen to view eligibility profile</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── MODULE 2 ────────────────────────────────────────────────
function GrievanceModule({ isMobile }) {
  const [selected, setSelected] = useState(null);
  const [inputText, setInputText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [showClassifier, setShowClassifier] = useState(false);

  const classify = () => {
    if (!inputText.trim()) return;
    setAnalyzing(true); setResult(null);
    setTimeout(() => {
      const dept = inputText.toLowerCase().includes("fasal") || inputText.toLowerCase().includes("bima") ? "Agriculture"
        : inputText.toLowerCase().includes("ration") ? "Food & Supplies"
        : inputText.toLowerCase().includes("school") ? "Education" : "Revenue";
      setResult({ dept, confidence: Math.floor(Math.random() * 10 + 88), timeline: `${Math.floor(Math.random() * 8 + 5)} days`, duplicates: Math.floor(Math.random() * 4) });
      setAnalyzing(false);
    }, 1800);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, height: "100%", minHeight: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 8, flexShrink: 0 }}>
        <StatCard label="Active" val={2847} color={TEXT} isMobile={isMobile} />
        <StatCard label="Routed" val={143} color={GREEN} isMobile={isMobile} />
        <StatCard label="Escalated" val={38} color={ACCENT} isMobile={isMobile} />
        <StatCard label="Overdue" val={12} color={RED} isMobile={isMobile} />
      </div>

      {isMobile && (
        <button onClick={() => setShowClassifier(v => !v)}
          style={{ padding: "8px 0", background: BLUE + "22", color: BLUE, border: `1px solid ${BLUE}44`, borderRadius: 8, fontWeight: 700, fontSize: 12, cursor: "pointer", flexShrink: 0 }}>
          ⚡ {showClassifier ? "Hide" : "Try"} Live Classifier
        </button>
      )}

      {isMobile && showClassifier && (
        <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14, flexShrink: 0 }}>
          <ClassifierPanel inputText={inputText} setInputText={setInputText} analyzing={analyzing} classify={classify} result={result} />
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 12, overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {GRIEVANCES.map(g => (
            <div key={g.id} onClick={() => setSelected(selected?.id === g.id ? null : g)}
              style={{ background: selected?.id === g.id ? "#1a2540" : CARD, border: `1px solid ${selected?.id === g.id ? BLUE + "77" : BORDER}`, borderRadius: 10, padding: "12px 14px", cursor: "pointer", flexShrink: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flex: 1, minWidth: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: deptColors[g.dept] || MUTED, display: "inline-block", flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: deptColors[g.dept] || MUTED, fontWeight: 600, whiteSpace: "nowrap" }}>{g.dept}</span>
                </div>
                <PriorityBadge p={g.priority} />
              </div>
              <div style={{ fontSize: 12, color: TEXT, lineHeight: 1.5, marginBottom: 7 }}>{g.text}</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: MUTED }}>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{g.submittedBy}</span>
                <span style={{ color: g.days > 30 ? RED : g.days > 15 ? ACCENT : MUTED, flexShrink: 0, marginLeft: 8 }}>{g.days}d pending</span>
              </div>

              {selected?.id === g.id && isMobile && (
                <div style={{ marginTop: 12, borderTop: `1px solid ${BORDER}`, paddingTop: 12 }}>
                  <GrievanceDetail g={g} />
                </div>
              )}
            </div>
          ))}
        </div>

        {!isMobile && (
          <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 12, flexShrink: 0 }}>
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14 }}>
              <ClassifierPanel inputText={inputText} setInputText={setInputText} analyzing={analyzing} classify={classify} result={result} />
            </div>
            <div style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14, overflowY: "auto" }}>
              {selected ? <GrievanceDetail g={selected} /> : (
                <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, color: MUTED, textAlign: "center" }}>
                  <div style={{ fontSize: 28 }}>🔍</div>
                  <div style={{ fontSize: 12 }}>Click a grievance to inspect</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ClassifierPanel({ inputText, setInputText, analyzing, classify, result }) {
  return (
    <>
      <div style={{ fontSize: 11, color: SAFFRON, fontWeight: 700, marginBottom: 10, letterSpacing: 0.6 }}>⚡ LIVE CLASSIFIER</div>
      <textarea value={inputText} onChange={e => setInputText(e.target.value)}
        placeholder={"Type grievance in Hindi or English…\n\ne.g. मेरी फसल बीमा नहीं मिली"}
        style={{ width: "100%", background: DEEP, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 10, color: TEXT, fontSize: 12, resize: "none", height: 80, fontFamily: "inherit", lineHeight: 1.5, boxSizing: "border-box" }} />
      <button onClick={classify} disabled={analyzing}
        style={{ width: "100%", marginTop: 8, padding: "9px 0", background: analyzing ? BORDER : BLUE, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
        {analyzing ? "Analyzing…" : "Classify & Route →"}
      </button>
      {result && (
        <div style={{ marginTop: 10, background: DEEP, borderRadius: 8, padding: 10 }}>
          {[["Department", result.dept, deptColors[result.dept] || TEXT], ["Confidence", `${result.confidence}%`, GREEN], ["Est. Resolution", result.timeline, ACCENT], ["Similar Cases", `${result.duplicates} found`, TEXT]].map(([l, v, c]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: MUTED }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function GrievanceDetail({ g }) {
  return (
    <>
      <div style={{ fontSize: 11, color: BLUE, fontWeight: 700, marginBottom: 10, letterSpacing: 0.6 }}>GRIEVANCE DETAIL</div>
      <div style={{ fontSize: 10, color: MUTED, fontFamily: "monospace", marginBottom: 8 }}>{g.id}</div>
      <div style={{ background: DEEP, borderRadius: 8, padding: 10, marginBottom: 10 }}>
        {[["Routed To", g.dept, deptColors[g.dept] || TEXT], ["Expected SLA", g.timeline, ACCENT], ["Days Pending", `${g.days} days`, g.days > 30 ? RED : ACCENT]].map(([l, v, c]) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: MUTED }}>{l}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</span>
          </div>
        ))}
      </div>
      {g.status === "Overdue" && (
        <div style={{ background: RED + "15", border: `1px solid ${RED}44`, borderRadius: 8, padding: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: RED, fontWeight: 700 }}>⚠ Auto-Escalation Triggered</div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Escalated to District Collector. Senior officer notified.</div>
        </div>
      )}
      <button style={{ width: "100%", padding: "8px 0", background: "transparent", color: ACCENT, border: `1px solid ${ACCENT}44`, borderRadius: 8, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>↑ Manual Escalate</button>
    </>
  );
}

// ── MODULE 3 ────────────────────────────────────────────────
function CSCModule({ isMobile }) {
  const [showSummary, setShowSummary] = useState(false);
  const issues = CSC_APPS.filter(f => !f.match);
  const ok = CSC_APPS.filter(f => f.match);
  const criticals = issues.filter(f => f.severity === "critical").length;
  const highs = issues.filter(f => f.severity === "high").length;
  const riskScore = Math.min(95, criticals * 35 + highs * 20 + issues.length * 5);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, height: "100%", minHeight: 0 }}>
      <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, color: TEXT, fontSize: isMobile ? 12 : 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Application: OBC Caste Certificate</div>
          <div style={{ fontSize: 10, color: MUTED, marginTop: 2 }}>Ramesh Kumar Sahu · CSC: Raipur Sector-7</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 10, color: MUTED }}>Rejection Risk</div>
          <div style={{ fontSize: isMobile ? 22 : 28, fontWeight: 900, color: riskScore > 60 ? RED : riskScore > 30 ? ACCENT : GREEN, fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}>{riskScore}%</div>
        </div>
      </div>

      <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 10, padding: "10px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 }}>
          <span style={{ fontSize: 11, color: MUTED }}>Pre-submission Risk</span>
          <span style={{ fontSize: 11, color: RED, fontWeight: 600 }}>{criticals} Critical · {highs} High</span>
        </div>
        <div style={{ height: 7, background: "#1F2937", borderRadius: 4 }}>
          <div style={{ width: `${riskScore}%`, height: "100%", background: `linear-gradient(90deg, ${ACCENT}, ${RED})`, borderRadius: 4 }} />
        </div>
      </div>

      {isMobile && (
        <button onClick={() => setShowSummary(v => !v)}
          style={{ padding: "8px 0", background: SAFFRON + "22", color: SAFFRON, border: `1px solid ${SAFFRON}44`, borderRadius: 8, fontWeight: 700, fontSize: 12, cursor: "pointer", flexShrink: 0 }}>
          {showSummary ? "Hide" : "View"} Summary & Actions
        </button>
      )}

      {isMobile && showSummary && (
        <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          <CSCSummary ok={ok} issues={issues} criticals={criticals} riskScore={riskScore} />
          <VoicePanel />
          <ActionButtons issues={issues} />
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: isTablet ? "column" : "row", gap: 14,overflow: "hidden" }}>
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {CSC_APPS.map((f, i) => (
            <div key={i} style={{ background: CARD, border: `1px solid ${f.match ? BORDER : sevColor[f.severity] + "55"}`, borderRadius: 10, padding: "11px 14px", borderLeft: `3px solid ${sevColor[f.severity]}`, flexShrink: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: f.match ? 0 : 8 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 12, color: TEXT, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.field}</span>
                  {!f.match && <span style={{ fontSize: 9, background: sevColor[f.severity] + "22", color: sevColor[f.severity], padding: "2px 5px", borderRadius: 4, fontWeight: 700, flexShrink: 0 }}>{f.severity.toUpperCase()}</span>}
                </div>
                <span style={{ fontSize: 14, flexShrink: 0 }}>{f.match ? "✅" : "❌"}</span>
              </div>
              {!f.match && (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 8, marginBottom: 8 }}>
                    <div style={{ background: DEEP, borderRadius: 6, padding: 8 }}>
                      <div style={{ fontSize: 9, color: MUTED, marginBottom: 2 }}>Document Says</div>
                      <div style={{ fontSize: 11, color: GREEN, wordBreak: "break-word" }}>{f.docValue}</div>
                    </div>
                    <div style={{ background: DEEP, borderRadius: 6, padding: 8 }}>
                      <div style={{ fontSize: 9, color: MUTED, marginBottom: 2 }}>Form Has</div>
                      <div style={{ fontSize: 11, color: RED, wordBreak: "break-word" }}>{f.formValue}</div>
                    </div>
                  </div>
                  <div style={{ background: sevColor[f.severity] + "11", border: `1px solid ${sevColor[f.severity]}33`, borderRadius: 6, padding: 8 }}>
                    <div style={{ fontSize: 11, color: sevColor[f.severity], fontWeight: 600 }}>💡 {f.fix}</div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {!isMobile && (
          <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 12, flexShrink: 0 }}>
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14 }}>
              <CSCSummary ok={ok} issues={issues} criticals={criticals} riskScore={riskScore} />
            </div>
            <VoicePanel />
            <ActionButtons issues={issues} />
            <div style={{ background: ACCENT + "11", border: `1px solid ${ACCENT}33`, borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 11, color: ACCENT, fontWeight: 700, marginBottom: 4 }}>ℹ SCHEME RULE</div>
              <div style={{ fontSize: 11, color: MUTED, lineHeight: 1.5 }}>OBC certificate requires income below ₹8 lakh/year (CG norms). Income must match income certificate exactly.</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CSCSummary({ ok, issues, criticals, riskScore }) {
  return (
    <>
      <div style={{ fontSize: 11, color: SAFFRON, fontWeight: 700, marginBottom: 10, letterSpacing: 0.6 }}>SUBMISSION READINESS</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {[["Fields Verified", `${ok.length}/${ok.length + issues.length}`, GREEN], ["Mismatches", issues.length, RED], ["Critical Issues", criticals, RED], ["Approval Prob.", `${100 - riskScore}%`, riskScore > 60 ? RED : GREEN]].map(([l, v, c]) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", background: DEEP, borderRadius: 6 }}>
            <span style={{ fontSize: 11, color: MUTED }}>{l}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function VoicePanel() {
  return (
    <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 14 }}>
      <div style={{ fontSize: 11, color: BLUE, fontWeight: 700, marginBottom: 10, letterSpacing: 0.6 }}>🔊 VOICE GUIDANCE (Hindi)</div>
      <div style={{ background: DEEP, borderRadius: 8, padding: 10, fontSize: 12, color: TEXT, lineHeight: 1.6 }}>
        "आवेदन में <span style={{ color: RED, fontWeight: 700 }}>4 गलतियाँ</span> मिली हैं। <span style={{ color: ACCENT, fontWeight: 600 }}>पूरा नाम</span> डालें।"
      </div>
      <button style={{ width: "100%", marginTop: 8, padding: "8px 0", background: BLUE + "22", color: BLUE, border: `1px solid ${BLUE}44`, borderRadius: 8, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>▶ Play Audio Guidance</button>
    </div>
  );
}

function ActionButtons({ issues }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <button style={{ padding: "10px 0", background: GREEN, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer", opacity: issues.length > 0 ? 0.4 : 1 }}>✓ Submit Application</button>
      <button style={{ padding: "10px 0", background: SAFFRON, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>✎ Fix & Re-validate</button>
      <button style={{ padding: "8px 0", background: "transparent", color: MUTED, border: `1px solid ${BORDER}`, borderRadius: 8, fontSize: 12, cursor: "pointer" }}>Save Draft</button>
    </div>
  );
}

// ── ROOT ────────────────────────────────────────────────────
const MODULES = [
  { id: "beneficiary", label: "Beneficiary", fullLabel: "Beneficiary Discovery", icon: "🎯", sub: "Proactive eligibility detection" },
  { id: "grievance", label: "Grievances", fullLabel: "Grievance Intelligence", icon: "⚡", sub: "Semantic routing & SLA tracking" },
  { id: "csc", label: "CSC Assist", fullLabel: "CSC Operator Assistant", icon: "🛡", sub: "Pre-submission validation" },
];

export default function NagarikAI() {
  const [active, setActive] = useState("beneficiary");
  const [time, setTime] = useState(new Date());
  const { isMobile, isTablet } = useBreakpoint();

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const mod = MODULES.find(m => m.id === active);

  return (
    <div style={{ height: "100dvh", width: "100%", background: DEEP, color: TEXT, fontFamily: "'DM Sans','Segoe UI',sans-serif", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#2D3748;border-radius:4px}
        @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.4)}50%{box-shadow:0 0 0 6px rgba(16,185,129,0)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        textarea{outline:none}
        textarea:focus{border-color:#3B82F6!important}
        button{transition:filter .15s}
        button:hover{filter:brightness(1.1)}
      `}</style>

      {/* TOP BAR */}
      <div style={{ background: "#0D1220", borderBottom: `1px solid ${BORDER}`, padding: isMobile ? "0 14px" : "0 22px", height: isMobile ? 50 : 56, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: isMobile ? 28 : 34, height: isMobile ? 28 : 34, background: `linear-gradient(135deg,${SAFFRON},#FF8C42)`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: isMobile ? 14 : 17, flexShrink: 0 }}>🇮🇳</div>
          <div>
            <div style={{ fontSize: isMobile ? 15 : 18, fontWeight: 800, fontFamily: "'Playfair Display',serif", lineHeight: 1 }}>
              <span style={{ color: SAFFRON }}>Nagarik</span><span style={{ color: TEXT }}>AI</span>
            </div>
            {!isMobile && <div style={{ fontSize: 9, color: MUTED, letterSpacing: 1 }}>CG E-DISTRICT INTELLIGENCE</div>}
          </div>
        </div>

        {/* Desktop tabs */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 6 }}>
            {MODULES.map(m => (
              <button key={m.id} onClick={() => setActive(m.id)}
                style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${active === m.id ? SAFFRON + "88" : BORDER}`, background: active === m.id ? SAFFRON + "18" : "transparent", color: active === m.id ? SAFFRON : MUTED, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                {m.icon} {isTablet ? m.label : m.fullLabel}
              </button>
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {!isMobile && <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: MUTED }}>Live</div>
            <div style={{ fontSize: 11, color: GREEN, fontWeight: 600, fontFamily: "monospace" }}>{time.toLocaleTimeString("en-IN")}</div>
          </div>}
          <Pulse />
        </div>
      </div>

      {/* SUBHEADER (tablet+desktop) */}
      {!isMobile && (
        <div style={{ background: "#0E1525", borderBottom: `1px solid ${BORDER}`, padding: "7px 22px", display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          <span style={{ fontSize: 16 }}>{mod.icon}</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{mod.fullLabel}</div>
            <div style={{ fontSize: 10, color: MUTED }}>{mod.sub}</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 16, fontSize: 10, color: MUTED }}>
            {active === "beneficiary" && <><span>Sources: <span style={{ color: TEXT }}>Civil Deaths · Ration DB · Aadhaar</span></span><span>Entity Resolution: <span style={{ color: GREEN }}>Active</span></span></>}
            {active === "grievance" && <><span>Model: <span style={{ color: TEXT }}>mBERT Hindi-CG</span></span><span>Avg F1: <span style={{ color: GREEN }}>0.94</span></span></>}
            {active === "csc" && <><span>Scheme: <span style={{ color: TEXT }}>OBC Certificate</span></span><span>AUC: <span style={{ color: ACCENT }}>0.89</span></span></>}
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div key={active} style={{ flex: 1, minHeight: 0, padding: isMobile ? "12px 14px" : "16px 22px", overflow: "hidden", display: "flex", flexDirection: "column", animation: "fadeIn .3s ease" }}>
        {active === "beneficiary" && <BeneficiaryModule isMobile={isMobile} />}
        {active === "grievance" && <GrievanceModule isMobile={isMobile} />}
        {active === "csc" && <CSCModule isMobile={isMobile} />}
      </div>

      {/* BOTTOM NAV (mobile) */}
      {isMobile && (
        <div style={{ background: "#0D1220", borderTop: `1px solid ${BORDER}`, display: "flex", flexShrink: 0 }}>
          {MODULES.map(m => (
            <button key={m.id} onClick={() => setActive(m.id)}
              style={{ flex: 1, padding: "9px 0 10px", background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, borderTop: `2px solid ${active === m.id ? SAFFRON : "transparent"}` }}>
              <span style={{ fontSize: 17 }}>{m.icon}</span>
              <span style={{ fontSize: 9, color: active === m.id ? SAFFRON : MUTED, fontWeight: active === m.id ? 700 : 400 }}>{m.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* FOOTER (desktop) */}
      {!isMobile && (
        <div style={{ background: "#0D1220", borderTop: `1px solid ${BORDER}`, padding: "6px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <div style={{ fontSize: 10, color: MUTED }}>NagarikAI · Chhattisgarh e-District · <span style={{ color: SAFFRON }}>Hackathon 2024</span></div>
          <div style={{ display: "flex", gap: 14, fontSize: 10, color: MUTED }}>
            <span>🌐 Hindi · Chhattisgarhi · English</span>
            <span>📡 Low-bandwidth ready</span>
            <span>🔒 Privacy-first</span>
          </div>
        </div>
      )}
    </div>
  );
}