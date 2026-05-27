import React, { useState, useRef, useEffect } from 'react';

// =========================
// INLINE SVG ICON COMPONENTS (replaces lucide-react)
// =========================
const Icon = ({ d, size = 14, color = 'currentColor', strokeWidth = 2, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);
const IconMulti = ({ children, size = 14, color = 'currentColor', strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Send = (p) => <IconMulti {...p}><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></IconMulti>;
const Mic = (p) => <IconMulti {...p}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="22" /></IconMulti>;
const Paperclip = (p) => <Icon {...p} d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />;
const Sparkles = (p) => <IconMulti {...p}><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" /></IconMulti>;
const ChevronRight = (p) => <Icon {...p} d="M9 18l6-6-6-6" />;
const Globe = (p) => <IconMulti {...p}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></IconMulti>;
const X = (p) => <IconMulti {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></IconMulti>;
const Check = (p) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const Cpu = (p) => <IconMulti {...p}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="2" x2="9" y2="4"/><line x1="15" y1="2" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="22"/><line x1="15" y1="20" x2="15" y2="22"/><line x1="20" y1="9" x2="22" y2="9"/><line x1="20" y1="14" x2="22" y2="14"/><line x1="2" y1="9" x2="4" y2="9"/><line x1="2" y1="14" x2="4" y2="14"/></IconMulti>;
const Shield = (p) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const Lock = (p) => <IconMulti {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></IconMulti>;
const Activity = (p) => <Icon {...p} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const Zap = (p) => <Icon {...p} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill={p.fill || 'none'} />;
const Bot = (p) => <IconMulti {...p}><rect x="3" y="8" width="18" height="12" rx="2" /><circle cx="9" cy="14" r="1" fill={p.color || 'currentColor'} /><circle cx="15" cy="14" r="1" fill={p.color || 'currentColor'} /><path d="M12 4v4" /><circle cx="12" cy="3" r="1" fill={p.color || 'currentColor'} /></IconMulti>;

// Agent icons
const UserCircle2 = (p) => <IconMulti {...p}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.6A8 8 0 0 1 12 18a8 8 0 0 1 5 2.6" /></IconMulti>;
const Wallet = (p) => <IconMulti {...p}><path d="M20 12V8H5a2 2 0 0 1 0-4h14v4" /><path d="M3 6v12a2 2 0 0 0 2 2h15v-4" /><circle cx="17" cy="14" r="1" fill={p.color || 'currentColor'} /></IconMulti>;
const Hospital = (p) => <IconMulti {...p}><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21v-6h6v6" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="10" y1="11" x2="14" y2="11" /></IconMulti>;
const Stethoscope = (p) => <IconMulti {...p}><path d="M4 3v8a5 5 0 0 0 10 0V3" /><circle cx="18" cy="15" r="3" /><path d="M9 18v-3" /></IconMulti>;
const Building2 = (p) => <IconMulti {...p}><rect x="4" y="3" width="16" height="18" rx="1" /><line x1="9" y1="8" x2="9" y2="8.01" /><line x1="15" y1="8" x2="15" y2="8.01" /><line x1="9" y1="13" x2="9" y2="13.01" /><line x1="15" y1="13" x2="15" y2="13.01" /><line x1="10" y1="21" x2="14" y2="21" /></IconMulti>;
const Heart = (p) => <Icon {...p} d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />;
const MapPin = (p) => <IconMulti {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></IconMulti>;
const GraduationCap = (p) => <IconMulti {...p}><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></IconMulti>;
const FileText = (p) => <IconMulti {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" /></IconMulti>;
const Play = (p) => <IconMulti {...p}><polygon points="6 3 20 12 6 21 6 3" fill={p.color || 'currentColor'} /></IconMulti>;
const Pause = (p) => <IconMulti {...p}><rect x="6" y="4" width="4" height="16" fill={p.color || 'currentColor'} /><rect x="14" y="4" width="4" height="16" fill={p.color || 'currentColor'} /></IconMulti>;
const SkipForward = (p) => <IconMulti {...p}><polygon points="5 4 15 12 5 20 5 4" fill={p.color || 'currentColor'} /><line x1="19" y1="5" x2="19" y2="19" /></IconMulti>;
const StopCircle = (p) => <IconMulti {...p}><circle cx="12" cy="12" r="10" /><rect x="9" y="9" width="6" height="6" fill={p.color || 'currentColor'} /></IconMulti>;
const User = (p) => <IconMulti {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></IconMulti>;

// =========================
// AGENT REGISTRY
// =========================
const agents = {
  bis: { name: 'BIS Agent', full: 'Beneficiary Information System', icon: UserCircle2, color: '#C8553D', umbrella: 'PMJAY' },
  tms: { name: 'TMS Agent', full: 'Transaction Management System', icon: Wallet, color: '#2C5F7C', umbrella: 'PMJAY' },
  hem: { name: 'HEM Agent', full: 'Hospital Empanelment Module', icon: Hospital, color: '#8B6F47', umbrella: 'PMJAY' },
  hpr: { name: 'HPR Agent', full: 'Healthcare Professionals Registry', icon: Stethoscope, color: '#5D4E8C', umbrella: 'ABDM' },
  hfr: { name: 'HFR Agent', full: 'Health Facility Registry', icon: Building2, color: '#3D7A6A', umbrella: 'ABDM' },
  abha: { name: 'ABHA Agent', full: 'Ayushman Bharat Health Account', icon: Heart, color: '#C97B3A', umbrella: 'ABDM' },
  uhi: { name: 'UHI Agent', full: 'Unified Health Interface', icon: MapPin, color: '#4A8BC2', umbrella: 'ABDM' },
  lms: { name: 'LMS Agent', full: 'Learning Management System', icon: GraduationCap, color: '#6B8E4E', umbrella: 'Platform' },
  ump: { name: 'UMP Agent', full: 'User Management Portal', icon: Lock, color: '#4A4A6A', umbrella: 'Platform' },
  rag: { name: 'Policy Agent', full: 'RAG / Policy Q&A', icon: FileText, color: '#7C6F5C', umbrella: 'Platform' },
};

// =========================
// SCENARIOS
// =========================
const scenarios = {
  wallet: {
    label: 'Check my PMJAY wallet balance',
    persona: 'citizen',
    steps: [
      { type: 'user', text: 'What is my PMJAY wallet balance?' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: wallet balance query · domain = PMJAY · requires authenticated lookup' },
      { type: 'orchestrator', text: 'Routing to BIS → TMS pipeline', agents: ['bis', 'tms'], reason: 'First validate card existence (BIS), then fetch consumption (TMS)' },
      { type: 'agent', agent: 'bis', text: 'I need to verify you first. Please share your registered mobile number.' },
      { type: 'user', text: '98XXXXXX21' },
      { type: 'agent', agent: 'bis', text: 'OTP sent to **21. Please enter it.', tool: 'OTP via UMP' },
      { type: 'user', text: '4 8 2 9 1 7' },
      { type: 'agent', agent: 'bis', text: '✓ Verified. Card found: AB-IN-3344-XXXX-7821 (Sharma Family).', tool: 'BIS.lookup_card via MCP' },
      { type: 'agent', agent: 'tms', text: 'Sharma Family — PMJAY Wallet\n\nAnnual cover: ₹5,00,000\nUtilised: ₹1,42,500\nAvailable: ₹3,57,500\n\nRecent claim: ₹78,000 · Cardiology · Apr 2026\n\nWant a per-member breakdown?', tool: 'TMS.get_wallet via MCP', card: 'wallet' },
    ]
  },
  abha: {
    label: 'Create my ABHA ID',
    persona: 'citizen',
    steps: [
      { type: 'user', text: 'I want to create my ABHA ID' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: ABHA creation task · domain = ABDM · agentic flow' },
      { type: 'orchestrator', text: 'Routing to ABHA Agent', agents: ['abha'] },
      { type: 'agent', agent: 'abha', text: 'I can create your ABHA via Aadhaar eKYC or DigiLocker. Which would you prefer?' },
      { type: 'user', text: 'Aadhaar' },
      { type: 'agent', agent: 'abha', text: 'Please share your 12-digit Aadhaar. OTP will be sent to the linked mobile.' },
      { type: 'user', text: 'XXXX XXXX 4421' },
      { type: 'agent', agent: 'abha', text: 'OTP sent. Awaiting input.', tool: 'UIDAI.send_otp' },
      { type: 'user', text: '7 1 9 4 0 6' },
      { type: 'agent', agent: 'abha', text: '✓ ABHA created.\n\nABHA Number: 91-7842-3019-4421\nABHA Address: sharma.r@abdm\n\nYour card is ready — sending to WhatsApp now.', tool: 'ABHA.create + WhatsApp.send', card: 'abha' },
    ]
  },
  empanel: {
    label: 'Empanel my hospital under PMJAY',
    persona: 'hospital',
    steps: [
      { type: 'user', text: 'I want to get my hospital empanelled under PMJAY' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: empanelment task · operator persona · domain = HEM' },
      { type: 'orchestrator', text: 'Operator detected — invoking UMP first', agents: ['ump', 'hem'] },
      { type: 'agent', agent: 'ump', text: "You'll need to authenticate via your operator credentials before we proceed.", tool: 'UMP.auth (AWS Cognito)' },
      { type: 'user', text: '[Logged in via UMP]' },
      { type: 'agent', agent: 'hem', text: "Welcome. To empanel your hospital, I'll need:\n\n1. Facility name & address\n2. Registration certificate\n3. Bed strength & specialities\n4. Bank details (for claim disbursal)\n\nLet's start — what's your facility name?" },
      { type: 'user', text: 'Krishna Multispeciality, Indore' },
      { type: 'agent', agent: 'hem', text: 'Got it. Now upload your registration certificate.' },
      { type: 'user', text: '[uploaded reg_cert.pdf]' },
      { type: 'agent', agent: 'hem', text: '✓ Documents received. Submitting empanelment request.\n\nReference: HEM-2026-IN-44219\nSLA: 21 working days\n\nShall I also help register staff roles?', tool: 'HEM.submit_empanelment', card: 'empanel' },
    ]
  },
  hpr: {
    label: 'Register on HPR as a doctor',
    persona: 'doctor',
    steps: [
      { type: 'user', text: 'I want to register on HPR' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: professional registration · domain = ABDM/HPR' },
      { type: 'orchestrator', text: 'Routing to HPR Agent', agents: ['hpr'] },
      { type: 'agent', agent: 'hpr', text: 'Before we begin — do you have an active State Medical Council registration?' },
      { type: 'user', text: 'Yes, MCI-DL-2014-44782' },
      { type: 'agent', agent: 'hpr', text: 'Verifying with Delhi Medical Council…', tool: 'MCC.verify' },
      { type: 'agent', agent: 'hpr', text: "✓ Verified. Now I'll need Aadhaar authentication to issue your HPR ID." },
      { type: 'user', text: 'XXXX XXXX 9034' },
      { type: 'agent', agent: 'hpr', text: 'OTP sent to linked mobile.', tool: 'UIDAI.send_otp' },
      { type: 'user', text: '2 9 4 1 8 0' },
      { type: 'agent', agent: 'hpr', text: '✓ HPR ID created.\n\nHPR Number: 71-9342-0114-8821\nName: Dr. Anjali Mehta\nSpeciality: General Medicine\n\nPDF certificate has been pushed to your registered email.', tool: 'HPR.create_professional', card: 'hpr' },
    ]
  },
  hospital_find: {
    label: 'Find a PMJAY hospital nearby',
    persona: 'citizen',
    steps: [
      { type: 'user', text: 'Find a PMJAY hospital near me for cardiology' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: hospital search · domain = HEM/UHI · public data (no LLM needed for retrieval)' },
      { type: 'orchestrator', text: 'Direct lookup — bypassing LLM', agents: ['hem'], reason: 'Cost optimisation: structured query, no inference required' },
      { type: 'agent', agent: 'hem', text: 'May I use your current location, or would you like to enter a pincode?' },
      { type: 'user', text: 'Use my location' },
      { type: 'agent', agent: 'hem', text: '3 nearest empanelled hospitals (Cardiology):\n\n1. AIIMS Delhi — 4.2 km · 011-2658XXXX\n2. RML Hospital — 1.8 km · 011-2336XXXX\n3. GB Pant Hospital — 3.1 km · 011-2323XXXX\n\nWant directions, packages, or to call?', tool: 'UHI.provider_directory', card: 'hospitals' },
    ]
  },
  policy: {
    label: 'What does PMJAY cover for cardiac surgery?',
    persona: 'citizen',
    steps: [
      { type: 'user', text: 'What does PMJAY cover for cardiac surgery?' },
      { type: 'orchestrator', text: 'Classifying intent…', agents: ['rag'], reason: 'Detected: policy / scheme coverage query · pure RAG' },
      { type: 'orchestrator', text: 'Routing to Policy Agent', agents: ['rag'] },
      { type: 'agent', agent: 'rag', text: 'PMJAY — Cardiac Surgery Coverage\n\n• CABG (coronary bypass): ₹90,000 – ₹1,20,000 per procedure\n• PTCA / Angioplasty: ₹40,000 – ₹65,000\n• Valve replacement: ₹1,30,000 – ₹1,80,000\n• Pacemaker implantation: ₹85,000\n\nCoverage applies at empanelled hospitals only. Pre- and post-hospitalisation expenses (3 + 15 days) are included.\n\nSource: PMJAY HBP 2022 v3.0 §4.2', tool: 'PolicyDB.retrieve + cite', card: 'policy' },
    ]
  },
};

function AgentBadge({ agentKey, active }) {
  const a = agents[agentKey];
  if (!a) return null;
  const IconC = a.icon;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      backgroundColor: active ? a.color : `${a.color}18`,
      color: active ? '#fff' : a.color,
      fontSize: 11, fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
      transition: 'all 0.2s',
      border: `1px solid ${active ? a.color : `${a.color}30`}`,
    }}>
      <IconC size={11} strokeWidth={2.2} />
      {a.name}
    </span>
  );
}

function RichCard({ type }) {
  const styles = {
    wrap: { marginTop: 12, padding: 14, backgroundColor: '#FAF8F3', border: '1px solid #E5E1D8', borderRadius: 8, fontFamily: '"Inter", sans-serif' },
    title: { fontFamily: '"Fraunces", serif', fontSize: 13, fontWeight: 600, marginBottom: 10, color: '#0E1B2C' },
    row: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #E5E1D8', fontSize: 12 },
  };

  if (type === 'wallet') {
    return (
      <div style={styles.wrap}>
        <div style={styles.title}>Wallet Snapshot</div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <div style={{ flex: 1, padding: 10, backgroundColor: '#fff', borderRadius: 6, border: '1px solid #E5E1D8' }}>
            <div style={{ fontSize: 10, color: '#5A6470', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Available</div>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 20, fontWeight: 600, color: '#3D7A6A' }}>₹3,57,500</div>
          </div>
          <div style={{ flex: 1, padding: 10, backgroundColor: '#fff', borderRadius: 6, border: '1px solid #E5E1D8' }}>
            <div style={{ fontSize: 10, color: '#5A6470', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Utilised</div>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 20, fontWeight: 600, color: '#C8553D' }}>₹1,42,500</div>
          </div>
        </div>
        <div style={{ height: 6, backgroundColor: '#E5E1D8', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '28.5%', backgroundColor: '#C8553D' }} />
        </div>
        <div style={{ fontSize: 10, color: '#5A6470', marginTop: 6 }}>28.5% of ₹5,00,000 annual cover used</div>
      </div>
    );
  }
  if (type === 'abha') {
    return (
      <div style={{ ...styles.wrap, background: 'linear-gradient(135deg, #0E1B2C 0%, #1F3349 100%)', borderColor: '#1F3349', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 9, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em' }}>ABHA Card</div>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 16, marginTop: 4 }}>Rishabh Sharma</div>
          </div>
          <Heart size={20} color="#C8553D" />
        </div>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, letterSpacing: '0.1em', padding: '8px 0', borderTop: '1px solid #1F3349', borderBottom: '1px solid #1F3349' }}>
          91 — 7842 — 3019 — 4421
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 10, opacity: 0.7 }}>
          <span>sharma.r@abdm</span>
          <span>Issued 18 May 2026</span>
        </div>
      </div>
    );
  }
  if (type === 'empanel') {
    return (
      <div style={styles.wrap}>
        <div style={styles.title}>Empanelment Submitted</div>
        <div style={styles.row}><span style={{ color: '#5A6470' }}>Reference</span><span style={{ fontFamily: '"JetBrains Mono", monospace' }}>HEM-2026-IN-44219</span></div>
        <div style={styles.row}><span style={{ color: '#5A6470' }}>Stage</span><span style={{ color: '#8B6F47', fontWeight: 600 }}>Verification Pending</span></div>
        <div style={styles.row}><span style={{ color: '#5A6470' }}>SLA</span><span>21 working days</span></div>
        <div style={{ ...styles.row, borderBottom: 'none' }}><span style={{ color: '#5A6470' }}>Notifications</span><span>SMS + Email</span></div>
      </div>
    );
  }
  if (type === 'hpr') {
    return (
      <div style={{ ...styles.wrap, background: 'linear-gradient(135deg, #5D4E8C 0%, #3D2F6A 100%)', borderColor: '#3D2F6A', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 9, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em' }}>HPR — Healthcare Professional</div>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 16, marginTop: 4 }}>Dr. Anjali Mehta</div>
            <div style={{ fontSize: 10, opacity: 0.8, marginTop: 2 }}>General Medicine</div>
          </div>
          <Stethoscope size={20} color="#fff" />
        </div>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 14, letterSpacing: '0.1em', padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          71 — 9342 — 0114 — 8821
        </div>
      </div>
    );
  }
  if (type === 'hospitals') {
    const list = [
      { name: 'AIIMS Delhi', dist: '4.2 km', phone: '011-2658XXXX' },
      { name: 'RML Hospital', dist: '1.8 km', phone: '011-2336XXXX' },
      { name: 'GB Pant Hospital', dist: '3.1 km', phone: '011-2323XXXX' },
    ];
    return (
      <div style={styles.wrap}>
        <div style={styles.title}>Cardiology · 3 results</div>
        {list.map((h, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 2 ? '1px dashed #E5E1D8' : 'none' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#0E1B2C' }}>{h.name}</div>
              <div style={{ fontSize: 10, color: '#5A6470', marginTop: 2 }}>{h.phone}</div>
            </div>
            <div style={{ fontSize: 11, color: '#C8553D', fontWeight: 600 }}>{h.dist}</div>
          </div>
        ))}
      </div>
    );
  }
  if (type === 'policy') {
    return (
      <div style={styles.wrap}>
        <div style={styles.title}>Coverage Citations</div>
        <div style={{ fontSize: 11, color: '#5A6470', lineHeight: 1.6 }}>
          Source: <strong style={{ color: '#0E1B2C' }}>PMJAY Health Benefit Package (HBP) 2022 v3.0</strong>
          <br/>Section 4.2 · Cardiac Sciences · pp. 47–53
        </div>
      </div>
    );
  }
  return null;
}

// =========================
// PENDING STEP CARD — Human-in-the-loop loading state
// =========================
function PendingStepCard({ step, progress, isPaused, onSkip, onPause, onResume, onStop }) {
  // Figure out what's about to happen
  let label = 'Preparing next step';
  let actor = null;
  let color = '#C8553D';
  let IconC = Sparkles;
  let detailText = '';

  if (step.type === 'orchestrator') {
    label = 'Orchestrator routing';
    detailText = step.text || 'Classifying intent and selecting agents…';
    color = '#C8553D';
    IconC = Sparkles;
  } else if (step.type === 'agent') {
    const a = agents[step.agent];
    actor = a;
    label = `${a.name} preparing response`;
    detailText = step.tool ? `Will invoke: ${step.tool}` : 'Composing reply…';
    color = a.color;
    IconC = a.icon;
  } else if (step.type === 'user') {
    label = 'Awaiting user input';
    detailText = step.text;
    color = '#0E1B2C';
    IconC = User;
  }

  return (
    <div style={{
      border: `1px solid ${color}40`,
      backgroundColor: '#fff',
      borderRadius: 12,
      overflow: 'hidden',
      maxWidth: 520,
      boxShadow: `0 4px 16px ${color}15`,
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px' }}>
        {/* Animated agent icon */}
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          backgroundColor: `${color}15`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', flexShrink: 0,
        }}>
          <IconC size={16} color={color} strokeWidth={2.2} />
          {!isPaused && (
            <div style={{
              position: 'absolute', inset: -2,
              borderRadius: 10,
              border: `2px solid ${color}`,
              borderTopColor: 'transparent',
              borderRightColor: 'transparent',
              animation: 'spin 1.2s linear infinite',
            }} />
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {isPaused ? 'Paused' : 'Loading'}
            </span>
            {!isPaused && (
              <span style={{ display: 'flex', gap: 3 }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: color, animation: 'pulse 1s infinite', animationDelay: `${i * 0.18}s` }} />
                ))}
              </span>
            )}
          </div>
          <div style={{ fontSize: 13, color: '#0E1B2C', marginTop: 2, fontWeight: 500 }}>{label}</div>
          {detailText && (
            <div style={{ fontSize: 11, color: '#5A6470', marginTop: 3, fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {detailText}
            </div>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, backgroundColor: '#F0EDE6', position: 'relative' }}>
        <div style={{
          height: '100%',
          width: `${progress * 100}%`,
          backgroundColor: color,
          transition: 'width 0.1s linear',
          opacity: isPaused ? 0.4 : 1,
        }} />
      </div>

      {/* Controls — human in the loop */}
      <div style={{ display: 'flex', gap: 0, borderTop: '1px solid #F0EDE6' }}>
        {isPaused ? (
          <button onClick={onResume} style={ctrlBtnStyle(true)}>
            <Play size={11} color="#fff" /> Resume
          </button>
        ) : (
          <button onClick={onPause} style={ctrlBtnStyle(false)}>
            <Pause size={11} color="#0E1B2C" /> Pause
          </button>
        )}
        <button onClick={onSkip} style={{ ...ctrlBtnStyle(false), borderLeft: '1px solid #F0EDE6' }}>
          <SkipForward size={11} color="#0E1B2C" /> Next step
        </button>
        <button onClick={onStop} style={{ ...ctrlBtnStyle(false), borderLeft: '1px solid #F0EDE6', color: '#C8553D' }}>
          <StopCircle size={11} color="#C8553D" /> Stop
        </button>
      </div>
    </div>
  );
}

function ctrlBtnStyle(primary) {
  return {
    flex: 1,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    padding: '10px 12px',
    border: 'none',
    background: primary ? '#0E1B2C' : '#FAF8F3',
    color: primary ? '#fff' : '#0E1B2C',
    fontSize: 11,
    fontWeight: 600,
    fontFamily: 'inherit',
    cursor: 'pointer',
    transition: 'background 0.15s',
  };
}

export default function App() {
  const [messages, setMessages] = useState([
    { id: 0, type: 'system', text: "Namaste 🙏 I'm the NHA Assistant. I can help you with ABDM, PMJAY, hospital empanelment, training, or any policy question — all in one place. What would you like to do today?" }
  ]);
  const [activeAgents, setActiveAgents] = useState([]);
  const [input, setInput] = useState('');
  const [showInspector, setShowInspector] = useState(true);
  const [persona, setPersona] = useState('citizen');
  const [lang, setLang] = useState('EN');
  const [executedTools, setExecutedTools] = useState([]);
  const [intentTrace, setIntentTrace] = useState(null);
  // Runner state machine: idle | playing | paused | awaiting (waiting on user click)
  const [runnerState, setRunnerState] = useState('idle');
  const [pendingStep, setPendingStep] = useState(null); // the next step to play
  const [progress, setProgress] = useState(0); // 0..1 for the warmup bar
  const messagesEndRef = useRef(null);
  // Use refs so the async loop can react to state changes mid-flight
  const stateRef = useRef('idle');
  const resumeResolverRef = useRef(null);
  useEffect(() => { stateRef.current = runnerState; }, [runnerState]);
  const running = runnerState !== 'idle';
  const isPaused = runnerState === 'paused';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const runScenario = async (key) => {
    if (runnerState !== 'idle') return;
    setRunnerState('playing');
    stateRef.current = 'playing';
    setMessages([{ id: 0, type: 'system', text: "Namaste 🙏 I'm the NHA Assistant. Let me walk you through this request." }]);
    setExecutedTools([]);
    setIntentTrace(null);
    setProgress(0);

    const sc = scenarios[key];
    setPersona(sc.persona);

    // Helper: wait for `ms` while honoring pause/skip
    const waitWithControl = async (ms) => {
      const tick = 100;
      let elapsed = 0;
      while (elapsed < ms) {
        // If paused, wait for resume
        if (stateRef.current === 'paused') {
          await new Promise(resolve => { resumeResolverRef.current = resolve; });
          // Re-check after resume in case user skipped
        }
        // If skip was requested, break the wait
        if (stateRef.current === 'skipping') {
          stateRef.current = 'playing';
          setRunnerState('playing');
          break;
        }
        if (stateRef.current === 'idle') return; // cancelled
        await new Promise(r => setTimeout(r, tick));
        elapsed += tick;
        setProgress(Math.min(1, elapsed / ms));
      }
      setProgress(0);
    };

    for (let i = 0; i < sc.steps.length; i++) {
      if (stateRef.current === 'idle') break;
      const step = sc.steps[i];
      const delay = i === 0 ? 400 : 10000;

      if (delay >= 1000) {
        setPendingStep(step);
        await waitWithControl(delay);
        setPendingStep(null);
      } else {
        await new Promise(r => setTimeout(r, delay));
      }

      if (stateRef.current === 'idle') break;

      if (step.type === 'orchestrator') {
        setIntentTrace({ text: step.text, reason: step.reason, agents: step.agents });
        setActiveAgents(step.agents || []);
        setMessages(m => [...m, { id: Date.now() + i, ...step }]);
      } else if (step.type === 'agent') {
        setActiveAgents([step.agent]);
        if (step.tool) {
          setExecutedTools(t => [...t, { agent: step.agent, tool: step.tool, t: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }]);
        }
        setMessages(m => [...m, { id: Date.now() + i, ...step }]);
      } else {
        setMessages(m => [...m, { id: Date.now() + i, ...step }]);
      }
    }
    setRunnerState('idle');
    stateRef.current = 'idle';
    setActiveAgents([]);
    setPendingStep(null);
    setProgress(0);
  };

  const handlePause = () => {
    setRunnerState('paused');
    stateRef.current = 'paused';
  };
  const handleResume = () => {
    setRunnerState('playing');
    stateRef.current = 'playing';
    if (resumeResolverRef.current) {
      resumeResolverRef.current();
      resumeResolverRef.current = null;
    }
  };
  const handleSkip = () => {
    // works whether paused or playing
    stateRef.current = 'skipping';
    setRunnerState('playing');
    if (resumeResolverRef.current) {
      resumeResolverRef.current();
      resumeResolverRef.current = null;
    }
  };
  const handleStop = () => {
    stateRef.current = 'idle';
    setRunnerState('idle');
    if (resumeResolverRef.current) {
      resumeResolverRef.current();
      resumeResolverRef.current = null;
    }
    setPendingStep(null);
    setActiveAgents([]);
    setProgress(0);
  };

  const handleSubmit = () => {
    if (!input.trim() || running) return;
    const t = input.toLowerCase();
    if (t.includes('wallet') || t.includes('balance')) runScenario('wallet');
    else if (t.includes('abha')) runScenario('abha');
    else if (t.includes('empanel')) runScenario('empanel');
    else if (t.includes('hpr') || t.includes('doctor reg')) runScenario('hpr');
    else if (t.includes('find') && t.includes('hospital')) runScenario('hospital_find');
    else if (t.includes('cover') || t.includes('policy')) runScenario('policy');
    else {
      setMessages(m => [...m, { id: Date.now(), type: 'user', text: input }]);
      setTimeout(() => {
        setMessages(m => [...m, { id: Date.now() + 1, type: 'agent', agent: 'rag', text: 'I can help with: PMJAY card, wallet balance, ABHA ID, empanelment, HPR/HFR registration, hospital/ambulance search, training, or policy questions. Try the suggestions below.' }]);
      }, 600);
    }
    setInput('');
  };

  return (
    <div style={{ height: '100vh', display: 'flex', backgroundColor: '#FAF8F3', fontFamily: '"Inter", -apple-system, sans-serif', color: '#0E1B2C', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D4CFC2; border-radius: 3px; }
        .msg-anim { animation: slideUp 0.3s ease-out; }
      `}</style>

      {/* LEFT SIDEBAR */}
      <aside style={{ width: 280, backgroundColor: '#0E1B2C', color: '#FAF8F3', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #1F3349' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, backgroundColor: '#C8553D', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6 }}>
              <Bot size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: '"Fraunces", serif', fontSize: 15, fontWeight: 600 }}>NHA Assistant</div>
              <div style={{ fontSize: 9, opacity: 0.6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Master Orchestrator</div>
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 20px 8px', fontSize: 9, opacity: 0.5, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>Try a scenario</div>
        <div style={{ padding: '0 12px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {Object.entries(scenarios).map(([k, sc]) => (
            <button key={k} onClick={() => runScenario(k)} disabled={running}
              style={{ textAlign: 'left', padding: '10px 12px', background: 'transparent', color: '#FAF8F3', border: '1px solid transparent', borderRadius: 6, fontFamily: 'inherit', fontSize: 12, cursor: running ? 'not-allowed' : 'pointer', opacity: running ? 0.4 : 1, transition: 'all 0.15s', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
              onMouseEnter={(e) => !running && (e.currentTarget.style.backgroundColor = '#1F3349')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}>
              <span>{sc.label}</span>
              <ChevronRight size={12} />
            </button>
          ))}
        </div>

        <div style={{ padding: '12px 20px 8px', fontSize: 9, opacity: 0.5, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600, borderTop: '1px solid #1F3349' }}>Agent Registry</div>
        <div style={{ padding: '0 12px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {Object.entries(agents).map(([k, a]) => {
            const IconC = a.icon;
            const isActive = activeAgents.includes(k);
            return (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 6, backgroundColor: isActive ? '#1F3349' : 'transparent', border: isActive ? `1px solid ${a.color}` : '1px solid transparent', transition: 'all 0.2s' }}>
                <div style={{ width: 26, height: 26, borderRadius: 6, backgroundColor: `${a.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...(isActive ? { animation: 'pulse 1.5s infinite' } : {}) }}>
                  <IconC size={13} color={a.color} strokeWidth={2.2} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{a.name}</div>
                  <div style={{ fontSize: 9, opacity: 0.55 }}>{a.full}</div>
                </div>
                {isActive && <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: a.color, animation: 'pulse 1s infinite' }} />}
              </div>
            );
          })}
        </div>

        <div style={{ padding: '12px 20px', borderTop: '1px solid #1F3349', fontSize: 9, opacity: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>v1.0 · MCP-routed · Demo</div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ padding: '14px 24px', borderBottom: '1px solid #E5E1D8', backgroundColor: '#FAF8F3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 18, fontWeight: 600, lineHeight: 1 }}>One assistant. Every NHA service.</div>
            <div style={{ fontSize: 11, color: '#5A6470', marginTop: 4 }}>
              Persona: <strong style={{ color: '#0E1B2C' }}>{persona === 'citizen' ? 'Citizen' : persona === 'doctor' ? 'Doctor' : 'Hospital Operator'}</strong>
              <span style={{ margin: '0 8px', opacity: 0.4 }}>·</span>
              Channel: <strong style={{ color: '#0E1B2C' }}>Aarogya Setu 2.0</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setLang(lang === 'EN' ? 'हिं' : lang === 'हिं' ? 'த' : 'EN')}
              style={{ padding: '6px 12px', backgroundColor: '#fff', border: '1px solid #E5E1D8', fontSize: 11, cursor: 'pointer', borderRadius: 4, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Globe size={11} /> {lang}
            </button>
            <button onClick={() => setShowInspector(!showInspector)}
              style={{ padding: '6px 12px', backgroundColor: showInspector ? '#0E1B2C' : '#fff', color: showInspector ? '#fff' : '#0E1B2C', border: '1px solid #0E1B2C', fontSize: 11, cursor: 'pointer', borderRadius: 4, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Cpu size={11} /> Inspector
            </button>
          </div>
        </header>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 0' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
            {messages.map((msg) => {
              if (msg.type === 'system') {
                return <div key={msg.id} className="msg-anim" style={{ textAlign: 'center', margin: '20px 0', fontFamily: '"Fraunces", serif', fontStyle: 'italic', color: '#5A6470', fontSize: 14, lineHeight: 1.5 }}>{msg.text}</div>;
              }
              if (msg.type === 'orchestrator') {
                return (
                  <div key={msg.id} className="msg-anim" style={{ margin: '12px 0', padding: '12px 16px', background: 'linear-gradient(90deg, rgba(200,85,61,0.08) 0%, rgba(200,85,61,0) 100%)', borderLeft: '2px solid #C8553D', fontSize: 11 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#C8553D', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                      <Sparkles size={11} /> Orchestrator
                    </div>
                    <div style={{ color: '#0E1B2C', fontSize: 12, marginBottom: 6 }}>{msg.text}</div>
                    {msg.reason && <div style={{ color: '#5A6470', fontSize: 11, fontStyle: 'italic', marginBottom: 8 }}>{msg.reason}</div>}
                    {msg.agents && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{msg.agents.map(a => <AgentBadge key={a} agentKey={a} active />)}</div>}
                  </div>
                );
              }
              if (msg.type === 'user') {
                return (
                  <div key={msg.id} className="msg-anim" style={{ display: 'flex', justifyContent: 'flex-end', margin: '10px 0' }}>
                    <div style={{ maxWidth: '75%', padding: '10px 14px', backgroundColor: '#0E1B2C', color: '#FAF8F3', borderRadius: '14px 14px 2px 14px', fontSize: 13, lineHeight: 1.5 }}>{msg.text}</div>
                  </div>
                );
              }
              const a = agents[msg.agent];
              const IconC = a.icon;
              return (
                <div key={msg.id} className="msg-anim" style={{ display: 'flex', gap: 10, margin: '12px 0', alignItems: 'flex-start' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, backgroundColor: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <IconC size={15} color="#fff" strokeWidth={2.2} />
                  </div>
                  <div style={{ flex: 1, maxWidth: 'calc(100% - 40px)' }}>
                    <div style={{ fontSize: 10, color: '#5A6470', fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
                      {a.name} <span style={{ opacity: 0.6 }}>· {a.umbrella}</span>
                    </div>
                    <div style={{ padding: '10px 14px', backgroundColor: '#fff', border: '1px solid #E5E1D8', borderRadius: '2px 14px 14px 14px', fontSize: 13, lineHeight: 1.55, whiteSpace: 'pre-wrap', color: '#0E1B2C' }}>
                      {msg.text}
                      {msg.tool && (
                        <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px dashed #E5E1D8', fontSize: 10, color: '#5A6470', fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Zap size={10} color={a.color} /> {msg.tool}
                        </div>
                      )}
                    </div>
                    {msg.card && <RichCard type={msg.card} />}
                  </div>
                </div>
              );
            })}
            {pendingStep && (
              <div className="msg-anim" style={{ margin: '14px 0 14px 40px' }}>
                <PendingStepCard step={pendingStep} progress={progress} isPaused={isPaused}
                  onSkip={handleSkip} onPause={handlePause} onResume={handleResume} onStop={handleStop} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div style={{ borderTop: '1px solid #E5E1D8', padding: '14px 24px', backgroundColor: '#fff', flexShrink: 0 }}>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 6px 6px 16px', backgroundColor: '#FAF8F3', border: '1px solid #E5E1D8', borderRadius: 10 }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSubmit()} placeholder="Ask anything — try 'check my wallet' or 'create ABHA'" disabled={running}
                style={{ flex: 1, border: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: 13, padding: '10px 0', outline: 'none', color: '#0E1B2C' }} />
              <button style={{ padding: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: '#5A6470' }}><Paperclip size={15} /></button>
              <button style={{ padding: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: '#5A6470' }}><Mic size={15} /></button>
              <button onClick={handleSubmit} disabled={running || !input.trim()}
                style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: running || !input.trim() ? '#D4CFC2' : '#C8553D', border: 'none', cursor: running || !input.trim() ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Send size={14} color="#fff" />
              </button>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              {['Check wallet balance', 'Create ABHA', 'Find PMJAY hospital', 'PMJAY cardiac coverage', 'Empanel my hospital'].map(s => (
                <button key={s} onClick={() => { setInput(s); setTimeout(() => handleSubmit(), 50); }} disabled={running}
                  style={{ padding: '6px 12px', backgroundColor: '#fff', border: '1px solid #E5E1D8', borderRadius: 999, fontSize: 11, fontFamily: 'inherit', color: '#5A6470', cursor: running ? 'not-allowed' : 'pointer', opacity: running ? 0.5 : 1 }}>
                  {s}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 12, fontSize: 10, color: '#5A6470' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Shield size={10} /> UMP-authenticated</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Lock size={10} /> PII on private GPU</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Activity size={10} /> All actions audited</span>
            </div>
          </div>
        </div>
      </main>

      {/* INSPECTOR */}
      {showInspector && (
        <aside style={{ width: 320, backgroundColor: '#fff', borderLeft: '1px solid #E5E1D8', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid #E5E1D8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: '"Fraunces", serif', fontSize: 15, fontWeight: 600 }}>Orchestration Inspector</div>
              <button onClick={() => setShowInspector(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5A6470' }}><X size={14} /></button>
            </div>
            <div style={{ fontSize: 10, color: '#5A6470', marginTop: 4 }}>Live view of routing & tool calls</div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A6470', marginBottom: 8 }}>Last Intent Classification</div>
              {intentTrace ? (
                <div style={{ padding: 12, backgroundColor: '#FAF8F3', borderRadius: 6, border: '1px solid #E5E1D8' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#0E1B2C', marginBottom: 6 }}>{intentTrace.text}</div>
                  <div style={{ fontSize: 11, color: '#5A6470', fontStyle: 'italic', lineHeight: 1.5 }}>{intentTrace.reason || '—'}</div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 10, flexWrap: 'wrap' }}>
                    {(intentTrace.agents || []).map(a => <AgentBadge key={a} agentKey={a} />)}
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: 11, color: '#9BA3AD', fontStyle: 'italic', padding: 12, textAlign: 'center', border: '1px dashed #E5E1D8', borderRadius: 6 }}>Run a scenario to see routing</div>
              )}
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A6470', marginBottom: 8 }}>Tool Calls via MCP</div>
              {executedTools.length === 0 ? (
                <div style={{ fontSize: 11, color: '#9BA3AD', fontStyle: 'italic', padding: 12, textAlign: 'center', border: '1px dashed #E5E1D8', borderRadius: 6 }}>No tools called yet</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {executedTools.map((t, i) => {
                    const a = agents[t.agent];
                    return (
                      <div key={i} style={{ padding: 10, backgroundColor: '#FAF8F3', borderRadius: 6, border: '1px solid #E5E1D8', borderLeft: `3px solid ${a.color}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <span style={{ fontSize: 10, fontWeight: 600, color: a.color }}>{a.name}</span>
                          <span style={{ fontSize: 9, color: '#9BA3AD', fontFamily: '"JetBrains Mono", monospace' }}>{t.t}</span>
                        </div>
                        <div style={{ fontSize: 11, color: '#0E1B2C', fontFamily: '"JetBrains Mono", monospace' }}>{t.tool}</div>
                        <div style={{ marginTop: 4, fontSize: 9, color: '#3D7A6A', display: 'flex', alignItems: 'center', gap: 3 }}>
                          <Check size={9} /> 200 OK
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A6470', marginBottom: 8 }}>LLM Routing (MeitY-aligned)</div>
              <div style={{ fontSize: 11, lineHeight: 1.6 }}>
                <div style={{ padding: 10, backgroundColor: '#FAF8F3', borderRadius: 6, marginBottom: 6, border: '1px solid #E5E1D8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: '#0E1B2C' }}>Sensitive (PII)</span>
                    <span style={{ color: '#C8553D', fontSize: 10 }}>● Private GPU</span>
                  </div>
                  <div style={{ color: '#5A6470', fontSize: 10 }}>Wallet, treatment, ABHA — on-prem NHA</div>
                </div>
                <div style={{ padding: 10, backgroundColor: '#FAF8F3', borderRadius: 6, marginBottom: 6, border: '1px solid #E5E1D8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: '#0E1B2C' }}>Non-sensitive</span>
                    <span style={{ color: '#3D7A6A', fontSize: 10 }}>● Managed LLM</span>
                  </div>
                  <div style={{ color: '#5A6470', fontSize: 10 }}>Hospital lookup, policy Q&A</div>
                </div>
                <div style={{ padding: 10, backgroundColor: '#FAF8F3', borderRadius: 6, border: '1px solid #E5E1D8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: '#0E1B2C' }}>Direct lookup</span>
                    <span style={{ color: '#2C5F7C', fontSize: 10 }}>● No LLM</span>
                  </div>
                  <div style={{ color: '#5A6470', fontSize: 10 }}>Structured filters — cost-optimised</div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
