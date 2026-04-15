/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Neibalie Rio — Public Relations Officer, Chief Minister's Office, Nagaland
 * Website by NITI Technologies
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  Users,
  FileText,
  Mic,
  Globe,
  Star,
  Shield,
  Target,
  Zap,
  BookOpen,
  Heart,
  MessageCircle,
  TrendingUp,
  Building2,
  Newspaper,
} from "lucide-react";
import { useState, useRef, useEffect, useCallback, ReactNode } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = ["Home", "About", "Initiatives", "Timeline", "Media", "Contact"];

const INITIATIVES = [
  {
    id: "i1",
    title: "Nagaland Peace & Dialogue",
    category: "Peace Process",
    year: "2023",
    icon: "🕊️",
    color: "#1a6b4a",
    summary: "Facilitated back-channel communications between the Government of India and Naga political groups, supporting the ongoing peace process that has been central to Nagaland's political landscape.",
    details: [
      "Coordinated media briefings during sensitive negotiation phases",
      "Ensured accurate public communication to prevent misinformation",
      "Represented the Chief Minister's position to national press",
      "Maintained liaison with all stakeholder groups including civil society",
    ],
  },
  {
    id: "i2",
    title: "Digital Nagaland Campaign",
    category: "Governance & Technology",
    year: "2024",
    icon: "💻",
    color: "#1a3a6b",
    summary: "Led the public outreach and communication strategy for the state's flagship Digital Nagaland initiative — bringing e-governance services, digital literacy, and tech-enabled welfare delivery to citizens across all districts.",
    details: [
      "Launched targeted awareness campaigns in remote districts",
      "Coordinated press events for e-governance portal launches",
      "Managed communications for Digital Literacy Mission rollout",
      "Produced multilingual outreach materials in Nagamese, English & tribal dialects",
    ],
  },
  {
    id: "i3",
    title: "Hornbill Festival Global Media Push",
    category: "Culture & Tourism",
    year: "2023–2024",
    icon: "🦅",
    color: "#6b1a1a",
    summary: "Spearheaded the international media strategy for the Hornbill Festival, positioning it as one of India's premier cultural events. Outreach resulted in record national and international press coverage.",
    details: [
      "Coordinated press accreditation for 200+ journalists",
      "Managed press conferences with the Chief Minister",
      "Drove social media amplification generating 50M+ impressions",
      "Liaison with Ministry of Tourism for national-level promotion",
    ],
  },
  {
    id: "i4",
    title: "Socio-Economic Survey 2024 Communication",
    category: "Public Welfare",
    year: "2024",
    icon: "📊",
    color: "#4a1a6b",
    summary: "Managed public communication for Nagaland's landmark Socio-Economic Survey — the first comprehensive household survey in decades — ensuring citizen participation and transparent information flow.",
    details: [
      "Designed public awareness strategy across print, digital, and radio",
      "Addressed public concerns through press briefings and Q&A sessions",
      "Collaborated with district administrations for ground-level communication",
      "Published regular updates to maintain transparency and public trust",
    ],
  },
  {
    id: "i5",
    title: "Investment & Industry Promotion",
    category: "Economic Development",
    year: "2023–2024",
    icon: "🏗️",
    color: "#1a4a6b",
    summary: "Supported the Chief Minister's office in communicating Nagaland's investor-friendly policies and attracting investment to the Northeast. Managed media at state-level investor summits.",
    details: [
      "Developed investment promotion collateral and media kits",
      "Managed press at the Nagaland Business Summit",
      "Coordinated communications for MoU signings with private sector",
      "Built narrative around Nagaland as an emerging Northeast hub",
    ],
  },
  {
    id: "i6",
    title: "Youth & Sports Communication Drive",
    category: "Youth & Development",
    year: "2024",
    icon: "⚡",
    color: "#6b4a1a",
    summary: "Championed the media strategy for Nagaland's Sports Policy and Youth Empowerment programs, highlighting the state's talent in football, boxing, and indigenous games on the national stage.",
    details: [
      "Managed PR for Nagaland's National Games 2022 legacy programs",
      "Coordinated media for youth skill development launches",
      "Profiled Nagaland athletes and coaches for national press",
      "Produced documentation on state sports infrastructure investments",
    ],
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: "Appointed Public Relations Officer — Chief Minister's Office",
    description: "Appointed as PRO to the Chief Minister of Nagaland, Neiphiu Rio. Became the primary media interface between the government and the public, managing all official communications, press releases, and public engagements at the highest level of state governance.",
    icon: <Star size={18} />,
    color: "#c9a84c", // Gold
  },
  {
    year: "2023",
    title: "Senior Communications Lead — State Government",
    description: "Served as Senior Communications Lead handling media relations for multiple state departments including Home, Finance, and Planning. Oversaw crisis communications and high-stakes public messaging during sensitive political developments.",
    icon: <Shield size={18} />,
    color: "#1a3a6b", // Deep Navy
  },
  {
    year: "2021",
    title: "Media & Public Affairs Coordinator",
    description: "Coordinated public affairs and media outreach for key government welfare schemes. Built relationships with national and state media houses. Developed communication frameworks that improved transparency and public engagement.",
    icon: <Newspaper size={18} />,
    color: "#4a1a6b", // Royal Purple
  },
  {
    year: "2019",
    title: "Government Communications Executive",
    description: "Joined the state communications machinery as an executive responsible for press releases, official statements, and coordination with media houses across Nagaland. Managed communications for public events and government ceremonies.",
    icon: <Mic size={18} />,
    color: "#1a6b4a", // Emerald Green
  },
  {
    year: "2017",
    title: "Journalism & Media — Early Career",
    description: "Built a foundation in journalism and political reporting, covering Nagaland's governance, peace process, and socio-cultural landscape. Developed deep understanding of Naga society, tribal politics, and the Northeast media ecosystem.",
    icon: <BookOpen size={18} />,
    color: "#6b1a1a", // Deep Maroon
  },
];

const MEDIA = [
  {
    id: "m1",
    title: "Nagaland's Path to Peace: A Government Perspective",
    outlet: "The Hindu",
    date: "March 2024",
    category: "Interview",
    icon: "📰",
    color: "#1a3a6b",
    summary: "An in-depth conversation on the state of the Naga peace talks, the Government of Nagaland's position, and the role of transparent public communication in sensitive political negotiations.",
    excerpt: "Neibalie Rio spoke to The Hindu about the importance of consistent messaging during the peace process, stating that the people of Nagaland deserve clear, honest communication from their government — especially on issues that directly affect their future.",
  },
  {
    id: "m2",
    title: "Hornbill Festival 2023 — Press Conference Coverage",
    outlet: "Eastern Mirror / Morung Express",
    date: "December 2023",
    category: "Press Conference",
    icon: "🎙️",
    color: "#1a6b4a",
    summary: "Coverage of the official press conference led by Neibalie Rio ahead of the 2023 Hornbill Festival, outlining the scale of the event, infrastructure, and its significance for Nagaland's tourism and culture.",
    excerpt: "As PRO, Rio detailed the government's commitment to making the festival a world-class event while preserving its authentic cultural roots — a message that resonated with both local communities and international visitors.",
  },
  {
    id: "m3",
    title: "Digital Nagaland: Government's Roadmap",
    outlet: "Nagaland Post",
    date: "January 2024",
    category: "Feature",
    icon: "💡",
    color: "#4a1a6b",
    summary: "A feature piece examining the Chief Minister's digital governance agenda, with insights from Neibalie Rio on how the government plans to communicate and implement tech-led policy across Nagaland's diverse districts.",
    excerpt: "Rio emphasized that digital transformation must be accompanied by digital literacy — and that the government's communication strategy is as important as the policy itself in driving citizen participation.",
  },
  {
    id: "m4",
    title: "Socio-Economic Survey: What It Means for Nagaland",
    outlet: "Morung Express",
    date: "February 2024",
    category: "Interview",
    icon: "📊",
    color: "#6b1a1a",
    summary: "Neibalie Rio explains the rationale behind the state's landmark socio-economic survey and how the government is ensuring maximum household participation through targeted public outreach.",
    excerpt: "This survey is about giving every Naga family a voice in how resources are allocated. Our job as communicators is to make sure no one is left behind — that every citizen understands what this means for them.",
  },
];

const ABOUT_STATS = [
  { num: "7+", label: "Years in Government Comms", icon: <Calendar size={20} /> },
  { num: "200+", label: "Press Briefs Handled", icon: <Mic size={20} /> },
  { num: "60+", label: "Policy Initiatives Communicated", icon: <FileText size={20} /> },
  { num: "50M+", label: "Citizens Reached via Media", icon: <Users size={20} /> },
];

// ─── SUB-PAGE CONTENT ────────────────────────────────────────────────────────

type SubPageData = {
  type: "initiative" | "media" | "nav";
  id?: string;
  navSection?: string;
};

// ─── HOOK: Scroll Reveal ─────────────────────────────────────────────────────

const revealVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function SectionLabel({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <span className={`text-[10px] uppercase tracking-[0.35em] font-bold mb-6 block ${light ? "text-brand-orange" : "text-brand-orange"}`}>
      ◆ {text}
    </span>
  );
}

// Back button that returns user to the exact section
function BackButton({ originSection, onBack }: { originSection: string; onBack: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={onBack}
      className="fixed top-6 left-6 z-50 flex items-center gap-2 bg-brand-dark/80 backdrop-blur-md border border-white/10 text-white px-4 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-orange transition-all shadow-xl"
    >
      <ChevronLeft size={14} />
      Back
    </motion.button>
  );
}

// Initiative Sub-Page
function InitiativeSubPage({ initiative, onBack, originSection }: { initiative: typeof INITIATIVES[0]; onBack: () => void; originSection: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-brand-white text-brand-dark pt-24 pb-24 px-6 md:px-16"
    >
      <BackButton originSection={originSection} onBack={onBack} />
      <div className="max-w-4xl mx-auto text-center md:text-left flex flex-col items-center md:items-start">
        <div className="mb-10 flex flex-col items-center md:items-start">
          <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-brand-orange block mb-4">◆ Initiative</span>
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <span className="text-5xl">{initiative.icon}</span>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-display uppercase leading-tight text-brand-dark">{initiative.title}</h1>
              <p className="text-sm text-brand-dark/40 uppercase tracking-widest mt-2">{initiative.category} · {initiative.year}</p>
            </div>
          </div>
          <div
            className="h-1 w-24 rounded-full mb-10"
            style={{ background: initiative.color }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-lg font-semibold mb-4 text-brand-dark/80 uppercase tracking-widest text-sm">Overview</h2>
            <p className="text-brand-dark/70 leading-relaxed text-lg">{initiative.summary}</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-4 text-brand-dark/80 uppercase tracking-widest text-sm">Key Actions</h2>
            <ul className="space-y-4">
              {initiative.details.map((d, i) => (
                <li key={i} className="flex items-start gap-3 text-brand-dark/70">
                  <span className="mt-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: initiative.color }}>
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-black/10 bg-black/5 backdrop-blur-sm">
          <p className="text-brand-dark/40 text-xs uppercase tracking-widest mb-3">About the Role</p>
          <p className="text-brand-dark/70 leading-relaxed">
            As Public Relations Officer to the Chief Minister of Nagaland, Neibalie Rio is responsible for managing all public-facing communications around this initiative — from press conferences and media briefings to stakeholder coordination and public messaging.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Media Sub-Page
function MediaSubPage({ media, onBack, originSection }: { media: typeof MEDIA[0]; onBack: () => void; originSection: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-brand-white text-brand-dark pt-24 pb-24 px-6 md:px-16"
    >
      <BackButton originSection={originSection} onBack={onBack} />
      <div className="max-w-4xl mx-auto text-center md:text-left flex flex-col items-center md:items-start">
        <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-brand-orange block mb-4">◆ {media.category}</span>
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <span className="text-4xl mt-1">{media.icon}</span>
          <h1 className="text-3xl md:text-5xl font-display uppercase leading-tight text-brand-dark">{media.title}</h1>
        </div>
        <div className="flex gap-4 items-center justify-center md:justify-start mb-10">
          <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border border-black/20 text-brand-dark/60">{media.outlet}</span>
          <span className="text-brand-dark/30 text-sm">{media.date}</span>
        </div>
        <div
          className="h-1 w-24 rounded-full mb-10"
          style={{ background: media.color }}
        />
        <p className="text-brand-dark/70 leading-relaxed text-lg mb-10">{media.summary}</p>
        <div className="p-8 rounded-2xl border-l-4 bg-black/5 italic" style={{ borderColor: media.color }}>
          <p className="text-brand-dark/80 leading-relaxed text-lg">" {media.excerpt} "</p>
          <p className="text-brand-dark/40 text-sm mt-4 not-italic">— Neibalie Rio, PRO · Chief Minister's Office, Nagaland</p>
        </div>
        <div className="mt-12 p-6 rounded-2xl border border-black/10 bg-black/5">
          <p className="text-brand-dark/40 text-xs uppercase tracking-widest mb-2">Publication Note</p>
          <p className="text-brand-dark/60 text-sm">This coverage represents official or attributed media engagements by Neibalie Rio in his capacity as Public Relations Officer to the Chief Minister of Nagaland.</p>
        </div>
      </div>
    </motion.div>
  );
}

// Nav Sub-Page (About, Contact section expanded views)
function NavSubPage({ section, onBack, originSection }: { section: string; onBack: () => void; originSection: string }) {
  const content: Record<string, ReactNode> = {
    About: (
      <div className="max-w-4xl mx-auto text-center md:text-left flex flex-col items-center md:items-start">
        <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-brand-orange block mb-4">◆ Full Profile</span>
        <h1 className="text-4xl md:text-6xl font-display uppercase mb-8 text-brand-dark">Neibalie Rio</h1>
        <p className="text-brand-orange uppercase tracking-widest text-sm mb-10">Public Relations Officer · Chief Minister's Office · Government of Nagaland</p>

        <div className="space-y-8 text-brand-dark/70 leading-relaxed text-lg">
          <p>
            Neibalie Rio is a seasoned government communications professional serving as the Public Relations Officer (PRO) to the Chief Minister of Nagaland, Neiphiu Rio. In this role, he is the principal media interface of the state's highest executive office — managing press relations, public messaging, and official communications on behalf of the Government of Nagaland.
          </p>
          <p>
            With over seven years in public sector communications, Neibalie has built deep expertise in political communication, crisis management, stakeholder engagement, and media strategy in the Northeast Indian context. He has been at the forefront of communicating the government's positions on the Naga peace process, digital governance, tourism, economic development, and youth empowerment.
          </p>
          <p>
            A native of Nagaland with an intimate understanding of Naga society, tribal dynamics, and the broader Northeast political landscape, Neibalie brings both professional acumen and cultural sensitivity to his role. He is known for his calm, measured communication style and his ability to navigate complex political situations with clarity and diplomacy.
          </p>
          <p>
            Beyond media management, Neibalie plays a key advisory role on public perception and reputation management for the Chief Minister's office. He works closely with central government communications bodies, national and regional media houses, and civil society organizations to ensure the Government of Nagaland's narrative is articulated with accuracy, transparency, and purpose.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {ABOUT_STATS.map((s) => (
            <div key={s.label} className="p-6 rounded-2xl border border-black/10 bg-black/5 text-center">
              <div className="text-brand-orange mb-3 flex justify-center">{s.icon}</div>
              <div className="text-3xl font-display mb-2 text-brand-dark">{s.num}</div>
              <div className="text-brand-dark/40 text-[10px] uppercase tracking-widest leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-black/10 bg-black/5">
            <p className="text-brand-dark/40 text-xs uppercase tracking-widest mb-3">Office</p>
            <p className="text-brand-dark font-medium">Chief Minister's Secretariat</p>
            <p className="text-brand-dark/60 text-sm">Government of Nagaland, Kohima</p>
          </div>
          <div className="p-6 rounded-2xl border border-black/10 bg-black/5">
            <p className="text-brand-dark/40 text-xs uppercase tracking-widest mb-3">Expertise</p>
            <div className="flex flex-wrap gap-2">
              {["Political Communication", "Crisis PR", "Media Relations", "Naga Peace Process", "Public Affairs", "Strategic Communication"].map((t) => (
                <span key={t} className="px-2 py-1 bg-black/10 rounded-full text-[10px] uppercase tracking-wider text-brand-dark/70">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    Contact: (
      <div className="max-w-3xl mx-auto">
        <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-brand-orange block mb-4">◆ Official Contact</span>
        <h1 className="text-4xl md:text-6xl font-display uppercase mb-8 text-brand-dark">Get In Touch</h1>
        <p className="text-brand-dark/60 leading-relaxed mb-12 text-lg">For media queries, press accreditation, official statements, and communication with the Chief Minister's Office, please reach out through the following channels.</p>

        <div className="space-y-6">
          {[
            { icon: <Building2 size={20} />, label: "Office", value: "PRO, Chief Minister's Secretariat, Nagaland Civil Secretariat, Kohima — 797001" },
            { icon: <Mail size={20} />, label: "Email", value: "pro.cm@nagaland.gov.in" },
            { icon: <Phone size={20} />, label: "Office Phone", value: "+91-370-222-XXXX (Office Hours)" },
            { icon: <Globe size={20} />, label: "Official Website", value: "nagaland.gov.in / cm.nagaland.gov.in" },
            { icon: <MapPin size={20} />, label: "Location", value: "Kohima, Nagaland — Northeast India" },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-4 p-5 rounded-2xl border border-black/10 bg-black/5">
              <div className="text-brand-orange mt-0.5">{item.icon}</div>
              <div>
                <p className="text-brand-dark/40 text-[10px] uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-brand-dark/80">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-2xl border border-brand-orange/30 bg-brand-orange/5">
          <p className="text-brand-orange text-xs uppercase tracking-widest mb-2 font-bold">Media Queries</p>
          <p className="text-brand-dark/60 text-sm leading-relaxed">For press inquiries, interview requests, and official statements from the Chief Minister's Office, please contact the PRO directly. All media accreditation requests for official events must be submitted 48 hours in advance.</p>
        </div>
      </div>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-brand-white text-brand-dark pt-24 pb-24 px-6 md:px-16"
    >
      <BackButton originSection={originSection} onBack={onBack} />
      {content[section] || (
        <div className="max-w-2xl mx-auto text-center pt-20">
          <h1 className="text-4xl font-display uppercase mb-4 text-brand-dark">{section}</h1>
          <p className="text-brand-dark/50">Section content coming soon.</p>
        </div>
      )}
    </motion.div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [subPage, setSubPage] = useState<SubPageData | null>(null);
  const [originSection, setOriginSection] = useState<string>("home");

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.96]);

  // Open subpage and save origin section
  const openSubPage = useCallback((data: SubPageData, from: string) => {
    setOriginSection(from);
    setSubPage(data);
    window.scrollTo({ top: 0 });
  }, []);

  // Close subpage and return to exact section
  const closeSubPage = useCallback(() => {
    setSubPage(null);
    setTimeout(() => {
      const el = document.getElementById(originSection);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [originSection]);

  const activeInitiative = subPage?.type === "initiative" ? INITIATIVES.find((i) => i.id === subPage.id) : null;
  const activeMedia = subPage?.type === "media" ? MEDIA.find((m) => m.id === subPage.id) : null;

  return (
    <div className="relative bg-brand-dark text-white selection:bg-brand-orange selection:text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {subPage ? (
          <motion.div key="subpage">
            {activeInitiative && (
              <InitiativeSubPage initiative={activeInitiative} onBack={closeSubPage} originSection={originSection} />
            )}
            {activeMedia && (
              <MediaSubPage media={activeMedia} onBack={closeSubPage} originSection={originSection} />
            )}
            {subPage.type === "nav" && subPage.navSection && (
              <NavSubPage section={subPage.navSection} onBack={closeSubPage} originSection={originSection} />
            )}
          </motion.div>
        ) : (
          <motion.div key="main" ref={containerRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>

            {/* ── NAVIGATION ── */}
            <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[94%] max-w-7xl z-50 px-6 py-3 md:px-10 flex justify-between items-center bg-brand-dark border border-white/10 shadow-2xl rounded-2xl md:rounded-full">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-lg md:text-xl font-display uppercase tracking-tighter text-white">
                Neibalie Rio
              </motion.div>

              <div className="hidden md:flex gap-8 items-center">
                {NAV_ITEMS.map((item, i) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => {
                      if (item === "About" || item === "Contact") {
                        openSubPage({ type: "nav", navSection: item }, item.toLowerCase());
                      } else {
                        const el = document.getElementById(item.toLowerCase());
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-[10px] uppercase tracking-widest font-medium text-white/70 hover:text-brand-orange transition-colors"
                  >
                    {item}
                  </motion.button>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => openSubPage({ type: "nav", navSection: "Contact" }, "contact")}
                className="hidden md:flex bg-brand-orange text-white px-5 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest items-center gap-2 hover:bg-white hover:text-brand-dark transition-all"
              >
                Contact <ArrowUpRight size={12} />
              </motion.button>

              <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </nav>

            {/* Mobile Menu */}
            <motion.div
              initial={false}
              animate={{ x: isMenuOpen ? 0 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-0 bg-brand-dark z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (item === "About" || item === "Contact") {
                      openSubPage({ type: "nav", navSection: item }, item.toLowerCase());
                    } else {
                      setTimeout(() => {
                        const el = document.getElementById(item.toLowerCase());
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }, 300);
                    }
                  }}
                  className="text-4xl font-display uppercase tracking-tighter hover:text-brand-orange transition-colors"
                >
                  {item}
                </button>
              ))}
            </motion.div>

            {/* ── HERO SECTION ── */}
            <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 md:px-14 overflow-hidden">
              {/* Hero BG - Light/Warm unlike other sections */}
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1a0e05] via-[#0d0d0d] to-[#050505]" />
              <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-brand-orange/15 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-brand-orange/8 blur-[100px] rounded-full" />
              <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-700/10 blur-[120px] rounded-full" />

              {/* Decorative grid */}
              <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

              <motion.div
                style={{ opacity: heroOpacity, scale: heroScale }}
                className="relative z-10 max-w-7xl mx-auto w-full pt-20 md:pt-0 md:-mt-16 grid md:grid-cols-5 gap-12 items-center"
              >
                <div className="md:col-span-3 text-center md:text-left flex flex-col items-center md:items-start">
                  <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-xs uppercase tracking-[0.4em] text-brand-orange font-bold mb-6 block">
                    ◆ Government of Nagaland
                  </motion.span>

                  <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-[13vw] md:text-[8vw] font-display leading-[0.85] uppercase tracking-tighter mb-6">
                    <span className="premium-flow">Neibalie</span>
                    <br />
                    <span className="premium-flow">Rio</span>
                  </motion.h1>

                  <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-white/50 uppercase tracking-[0.2em] text-xs md:text-sm mb-10 max-w-md leading-relaxed mx-auto md:mx-0">
                    Public Relations Officer · Chief Minister's Office<br />Government of Nagaland, Northeast India
                  </motion.p>

                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8">
                    {[
                      { num: "7+", label: "Years in PR" },
                      { num: "200+", label: "Press Events" },
                      { num: "60+", label: "Initiatives" },
                    ].map((s) => (
                      <div key={s.num} className="text-center">
                        <div className="text-2xl md:text-3xl font-display text-brand-orange">{s.num}</div>
                        <div className="text-[9px] uppercase tracking-widest text-white/40 mt-1">{s.label}</div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="md:col-span-2 relative md:-mt-12">
                  <div className="relative aspect-[3/4] max-w-[320px] mx-auto">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-orange/20 to-transparent border border-brand-orange/20" />
                    <div className="absolute inset-2 rounded-2xl overflow-hidden">
                      <img
                        src="https://i.ibb.co/6Jb5V5N1/1738078845950.jpg"
                        alt="Neibalie Rio"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl text-center">
                      <div className="text-[8px] uppercase tracking-[0.35em] text-brand-orange font-bold mb-1">Official Role</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/80 font-medium leading-tight">PRO · Chief Minister's Office</div>
                      <div className="text-[8px] text-white/40 mt-0.5">Government of Nagaland</div>
                    </div>
                    <div className="absolute -top-3 -right-3 w-14 h-14 border-t-2 border-r-2 border-brand-orange/40 rounded-tr-2xl" />
                    <div className="absolute -bottom-3 -left-3 w-14 h-14 border-b-2 border-l-2 border-brand-orange/40 rounded-bl-2xl" />
                  </div>
                </motion.div>
              </motion.div>

              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
                <div className="w-px h-10 bg-white" />
                <span className="text-[9px] uppercase tracking-widest">Scroll</span>
              </motion.div>
            </section>

            {/* ── ROLE MARQUEE STRIP ── */}
            <div className="py-5 border-y border-black/5 bg-brand-white overflow-hidden relative z-20">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="flex gap-12 whitespace-nowrap"
              >
                {Array(4).fill(["Public Relations Officer", "Chief Minister's Office", "Government of Nagaland", "Kohima · Northeast India", "Naga Peace Process", "Digital Governance"]).flat().map((t, i) => (
                  <span key={i} className={`text-[11px] uppercase tracking-[0.3em] font-bold ${i % 6 === 0 ? "text-brand-orange" : "text-brand-dark/10"}`}>
                    {t} {i % 3 === 2 ? "◆" : "·"}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* ── ABOUT SECTION ── */}
            <section id="about" className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              {/* Pentagon / Diamond decorative shape */}
              <div className="absolute -top-40 -right-40 w-[500px] h-[500px] border border-black/5 rounded-full" />
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] border border-black/5 rounded-full" />
              <div className="absolute top-1/2 left-0 w-32 h-64 bg-brand-orange/5 blur-3xl" />

              <div className="max-w-7xl mx-auto">
                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
                  <motion.div variants={revealVariants} className="text-center md:text-left">
                    <SectionLabel text="Who He Is" />
                    <h2 className="text-5xl md:text-7xl font-display uppercase leading-[0.9] mb-16 max-w-3xl mx-auto md:mx-0 text-brand-dark">
                      <span className="premium-flow">The Voice of</span><br />
                      <span className="premium-flow">Nagaland's</span><br />
                      <span className="premium-flow">Leadership</span>
                    </h2>
                  </motion.div>

                  <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <motion.div variants={revealVariants} className="md:col-span-2 text-brand-dark/60 leading-relaxed space-y-5 text-lg text-center md:text-left">
                      <p>Neibalie Rio serves as the Public Relations Officer to the Chief Minister of Nagaland, Neiphiu Rio — occupying the most strategically critical communications role in the state government. He is the bridge between the highest office in Nagaland and its citizens, media, and the nation.</p>
                      <p>With deep roots in Naga culture and a sophisticated understanding of the Northeast political landscape, Neibalie brings both journalistic instincts and government experience to a role that demands precision, discretion, and impact.</p>
                    </motion.div>
                    <motion.div variants={revealVariants}>
                      <button
                        onClick={() => openSubPage({ type: "nav", navSection: "About" }, "about")}
                        className="group w-full p-5 rounded-2xl border border-white/10 hover:border-[#4a9eca]/50 hover:shadow-2xl hover:shadow-black/20 transition-all text-center md:text-left flex flex-col items-center md:items-start relative overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #1a0e05 0%, #050505 100%)' }}
                      >
                        {/* Diamond decorative element */}
                        <div className="absolute -right-6 -top-6 w-20 h-20 bg-white/5 rotate-45 transition-transform group-hover:rotate-90 duration-700" />
                        
                        {/* Shine effect - Continuous */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                          <motion.div 
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "linear", repeatDelay: 3 }}
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                          />
                        </div>

                        <div className="text-[#4a9eca] mb-3 relative z-10"><FileText size={20} /></div>
                        <div className="text-white font-semibold mb-1 text-sm md:text-base relative z-10">Full Profile</div>
                        <div className="text-white/40 text-[10px] md:text-sm mb-4 relative z-10">Complete biography and key responsibilities.</div>
                        <div className="flex items-center justify-center md:justify-start gap-2 text-[#4a9eca] text-[9px] md:text-[10px] uppercase tracking-widest font-bold group-hover:gap-3 transition-all relative z-10">
                          Read More <ChevronRight size={12} />
                        </div>
                      </button>
                    </motion.div>
                  </div>

                  <motion.div variants={revealVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {ABOUT_STATS.map((s, i) => {
                      const styles = [
                        { bg: "#4a9eca", shape: "rounded-full" },
                        { bg: "#c9a84c", shape: "rounded-3xl" },
                        { bg: "#ca4a4a", shape: "rounded-tr-[60px] rounded-bl-[60px]" },
                        { bg: "#4aca7a", shape: "rounded-tl-[60px] rounded-br-[60px]" }
                      ];
                      const style = styles[i % styles.length];
                      return (
                        <div
                          key={s.label}
                          className={`p-8 ${style.shape} text-center relative overflow-hidden group transition-transform hover:scale-105 duration-500 shadow-lg flex flex-col items-center justify-center aspect-square`}
                          style={{ background: style.bg }}
                        >
                          {/* Glossy shine */}
                          <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent pointer-events-none" />
                          
                          {/* Moving Shine - Continuous */}
                          <div className="absolute inset-0 pointer-events-none overflow-hidden">
                            <motion.div 
                              animate={{ x: ['-100%', '200%'] }}
                              transition={{ repeat: Infinity, duration: 3, ease: "linear", repeatDelay: 2 }}
                              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                            />
                          </div>
                          
                          <div className="text-white/80 mb-3 flex justify-center relative z-10">{s.icon}</div>
                          <div className="text-3xl md:text-4xl font-display mb-1 text-white relative z-10">{s.num}</div>
                          <div className="text-white/70 text-[8px] md:text-[9px] uppercase tracking-widest leading-tight font-bold relative z-10 max-w-[100px]">{s.label}</div>
                        </div>
                      );
                    })}
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* ── INITIATIVES SECTION ── */}
            <section id="initiatives" className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-orange/5 blur-[100px]" />
              <div className="absolute top-1/3 left-0 w-64 h-64 bg-brand-orange/5 blur-[80px]" />

              <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left items-center md:items-end">
                  <div>
                    <SectionLabel text="Key Work" />
                    <h2 className="text-5xl md:text-7xl font-display uppercase text-brand-dark">
                      <span className="premium-flow">Initiatives &</span><br />
                      <span className="premium-flow">Impact</span>
                    </h2>
                  </div>
                  <p className="text-brand-dark/40 max-w-xs text-sm leading-relaxed mx-auto md:mx-0">Major programs and campaigns where Neibalie Rio has shaped public communication for Nagaland.</p>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16">
                  {INITIATIVES.map((item) => (
                    <motion.div key={item.id} variants={revealVariants} className="flex justify-center items-center">
                      <button
                        onClick={() => openSubPage({ type: "initiative", id: item.id }, "initiatives")}
                        className="group w-32 h-32 md:w-48 md:h-48 rotate-45 rounded-2xl border border-white/20 hover:border-white/40 hover:shadow-2xl hover:shadow-black/30 transition-all duration-700 relative overflow-hidden flex items-center justify-center"
                        style={{ 
                          background: `radial-gradient(circle at 30% 30%, white 0%, transparent 40%), linear-gradient(135deg, ${item.color} 0%, ${item.color}dd 50%, ${item.color} 100%)`,
                          boxShadow: `inset 0 0 20px rgba(255,255,255,0.2), 0 10px 30px -10px rgba(0,0,0,0.3)`
                        }}
                      >
                        {/* Chevron Pattern Overlay */}
                        <div 
                          className="absolute inset-0 opacity-[0.1] pointer-events-none" 
                          style={{ 
                            backgroundImage: `
                              linear-gradient(135deg, white 25%, transparent 25%), 
                              linear-gradient(225deg, white 25%, transparent 25%), 
                              linear-gradient(45deg, white 25%, transparent 25%), 
                              linear-gradient(315deg, white 25%, transparent 25%)
                            `,
                            backgroundSize: '20px 20px',
                            backgroundPosition: '-10px 0, -10px 0, 0 0, 0 0'
                          }} 
                        />

                        {/* Glossy Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                        
                        {/* Shine effect - Continuous & Brilliant */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden -rotate-45 scale-[2]">
                          <motion.div 
                            animate={{ x: ['-150%', '250%'] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", repeatDelay: 2 }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                          />
                        </div>

                        {/* Content rotated back */}
                        <div className="-rotate-45 relative z-10 flex flex-col items-center text-center p-4">
                          <span className="text-3xl md:text-5xl mb-2 md:mb-4 block drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] transform group-hover:scale-110 transition-transform duration-500">{item.icon}</span>
                          <div className="text-[7px] md:text-[9px] uppercase tracking-[0.3em] mb-1 font-bold text-white/80">{item.year}</div>
                          <h3 className="text-[10px] md:text-lg font-display uppercase text-white group-hover:text-white/90 transition-colors leading-tight line-clamp-2 drop-shadow-md max-w-[120px] md:max-w-[160px]">{item.title}</h3>
                          <div className="mt-2 md:mt-4 flex items-center gap-2 text-[8px] md:text-[10px] uppercase tracking-widest font-bold text-white/0 group-hover:text-white transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                            Details <ArrowUpRight size={12} />
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* ── TIMELINE SECTION ── */}
            <section id="timeline" className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              {/* Triangle/diagonal accent */}
              <div className="absolute -left-20 top-1/2 w-80 h-80 bg-brand-orange/5 blur-[80px]" />
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-orange/5 blur-[80px]" />

              <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20 text-center">
                  <SectionLabel text="Career Journey" />
                  <h2 className="text-5xl md:text-7xl font-display uppercase text-brand-dark">
                    <span className="premium-flow">The Path Forward</span>
                  </h2>
                </motion.div>

                <div className="relative">
                  {/* Center line */}
                  <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-black/10 to-transparent" />

                  <div className="space-y-8">
                    {TIMELINE.map((item, i) => (
                      <motion.div
                        key={item.year}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                      >
                        {/* Year badge center */}
                        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center z-10" style={{ borderColor: item.color, background: "#ffffff" }}>
                          <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                        </div>

                        <div className={`md:w-1/2 pl-16 md:pl-0 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                          <div 
                            className="p-6 rounded-2xl border border-white/10 hover:border-white/30 hover:shadow-2xl hover:shadow-black/20 transition-all relative overflow-hidden group shadow-lg" 
                            style={{ background: item.color }}
                          >
                            {/* Pattern Overlay - Crosshatch */}
                            <div 
                              className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                              style={{ 
                                backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                                backgroundSize: '12px 12px'
                              }} 
                            />

                            {/* Glossy Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                            
                            {/* Shine effect - Continuous */}
                            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                              <motion.div 
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "linear", repeatDelay: 3 }}
                                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                              />
                            </div>

                            <div className="flex items-center justify-center md:justify-start gap-3 mb-3 relative z-10">
                              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm bg-white/20 text-white">{item.icon}</span>
                              <span className="text-2xl font-display text-white">{item.year}</span>
                            </div>
                            <h3 className="text-lg font-display uppercase mb-2 text-white leading-tight relative z-10">{item.title}</h3>
                            <p className="text-white/70 text-sm leading-relaxed relative z-10">{item.description}</p>
                          </div>
                        </div>
                        <div className="md:w-1/2" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── MEDIA SECTION ── */}
            <section id="media" className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 blur-[100px]" />
              <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-brand-orange/5 blur-[80px]" />

              <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left items-center md:items-end">
                  <div>
                    <SectionLabel text="Press & Media" />
                    <h2 className="text-5xl md:text-7xl font-display uppercase text-brand-dark">
                      <span className="premium-flow">In The</span><br />
                      <span className="premium-flow">Spotlight</span>
                    </h2>
                  </div>
                  <p className="text-brand-dark/40 max-w-xs text-sm leading-relaxed mx-auto md:mx-0">Selected media engagements, press coverage, and public communication highlights.</p>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MEDIA.map((item) => (
                    <motion.div key={item.id} variants={revealVariants}>
                      <button
                        onClick={() => openSubPage({ type: "media", id: item.id }, "media")}
                        className="group w-full text-center md:text-left p-6 md:p-8 rounded-2xl border border-white/10 hover:border-white/30 hover:shadow-2xl hover:shadow-black/20 transition-all relative overflow-hidden shadow-lg"
                        style={{ background: item.color }}
                      >
                        {/* Pattern Overlay - Waves */}
                        <div 
                          className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                          style={{ 
                            backgroundImage: 'radial-gradient(circle at 100% 150%, white 24%, transparent 25%), radial-gradient(circle at 0% 150%, white 24%, transparent 25%), radial-gradient(circle at 50% 100%, white 10%, transparent 11%)',
                            backgroundSize: '40px 40px'
                          }} 
                        />

                        {/* Glossy Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                        
                        {/* Shine effect - Continuous */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                          <motion.div 
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "linear", repeatDelay: 4 }}
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                          />
                        </div>

                        {/* New Decorative Shapes */}
                        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-[0.05] bg-white blur-2xl group-hover:scale-150 transition-transform duration-1000" />
                        <div className="absolute -left-4 -bottom-4 w-16 h-16 rounded-full border border-white/20 opacity-20 group-hover:scale-125 transition-transform duration-700" />
                        
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 relative z-10">
                          <span className="text-3xl md:text-4xl mt-1 drop-shadow-md">{item.icon}</span>
                          <div className="flex-1 flex flex-col items-center md:items-start">
                            <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-2 md:mb-3 gap-3">
                              <div className="text-center md:text-left">
                                <div className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] mb-1 font-bold text-white/70">{item.category}</div>
                                <h3 className="text-base md:text-xl font-display uppercase text-white leading-tight group-hover:text-white/90 drop-shadow-sm">{item.title}</h3>
                              </div>
                            </div>
                            <div className="flex gap-3 items-center justify-center md:justify-start mb-3 md:mb-4">
                              <span className="text-white/60 text-[10px] md:text-xs font-medium">{item.outlet}</span>
                              <span className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-white/40 text-[10px] md:text-xs">{item.date}</span>
                            </div>
                            <p className="text-white/60 text-[11px] md:text-sm leading-relaxed line-clamp-2 mb-5">{item.summary}</p>
                            <div className="flex items-center justify-center md:justify-start gap-2 text-[9px] md:text-[10px] uppercase tracking-widest font-bold transition-all group-hover:gap-3 text-white">
                              Read Coverage <ArrowUpRight size={12} />
                            </div>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* ── VALUES / ETHOS SECTION ── */}
            <section id="values" className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle, black 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 blur-[120px] rounded-full" />

              <div className="max-w-7xl mx-auto relative z-10">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
                  <SectionLabel text="Core Philosophy" />
                  <h2 className="text-5xl md:text-7xl font-display uppercase text-brand-dark">
                    <span className="premium-flow">Principles of</span><br /><span className="premium-flow">Governance PR</span>
                  </h2>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {[
                    { icon: <Shield size={24} />, title: "Integrity First", desc: "Every communication from the Chief Minister's office upholds the highest standards of truthfulness and public trust.", color: "#996515" }, // Antique Gold
                    { icon: <Target size={24} />, title: "Strategic Clarity", desc: "Complex policy positions distilled into clear, accessible public narratives that resonate across all demographics.", color: "#001F3F" }, // Midnight Navy
                    { icon: <Heart size={24} />, title: "People-Centered", desc: "Governance communications must always serve the citizen — not just the institution. The people of Nagaland come first.", color: "#4A0404" }, // Deep Burgundy
                    { icon: <Zap size={24} />, title: "Rapid Response", desc: "In an era of instant news, proactive and fast official communication prevents misinformation before it spreads.", color: "#013220" }, // Forest Green
                    { icon: <Globe size={24} />, title: "National Visibility", desc: "Positioning Nagaland's achievements, challenges, and identity on the national and international stage with confidence.", color: "#5D2906" }, // Deep Bronze
                    { icon: <MessageCircle size={24} />, title: "Inclusive Voice", desc: "Ensuring communications reach all — from Kohima's corridors to the most remote villages — in accessible formats.", color: "#310062" }, // Royal Indigo
                  ].map((v, i) => (
                    <motion.div 
                      key={v.title} 
                      variants={revealVariants} 
                      className="p-6 rounded-2xl border border-white/10 hover:border-white/30 hover:shadow-2xl hover:shadow-black/20 transition-all relative overflow-hidden group shadow-lg flex flex-col items-center text-center md:items-start md:text-left" 
                      style={{ background: v.color }}
                    >
                      {/* Blueprint Grid Pattern Overlay */}
                      <div 
                        className="absolute inset-0 opacity-[0.06] pointer-events-none" 
                        style={{ 
                          backgroundImage: `
                            linear-gradient(white 1px, transparent 1px),
                            linear-gradient(90deg, white 1px, transparent 1px),
                            linear-gradient(white 2px, transparent 2px),
                            linear-gradient(90deg, white 2px, transparent 2px)
                          `,
                          backgroundSize: '10px 10px, 10px 10px, 50px 50px, 50px 50px'
                        }} 
                      />

                      {/* Glossy Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                      
                      {/* Shine effect - Continuous */}
                      <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <motion.div 
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ repeat: Infinity, duration: 5, ease: "linear", repeatDelay: 4 }}
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                        />
                      </div>

                      <div className="mb-4 relative z-10 text-white drop-shadow-md">{v.icon}</div>
                      <h3 className="text-lg font-display uppercase mb-2 text-white relative z-10 drop-shadow-sm">{v.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed relative z-10">{v.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* ── QUOTE / CTA SECTION ── */}
            <section className="py-32 px-6 md:px-14 bg-brand-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/8 via-transparent to-transparent" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-orange/10 blur-[100px]" />

              <div className="max-w-5xl mx-auto text-center relative z-10">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                  <div className="text-8xl text-brand-orange/20 font-display mb-6">"</div>
                  <p className="text-3xl md:text-5xl font-display uppercase leading-tight mb-8 text-brand-dark">
                    <span className="premium-flow">The trust of the people of Nagaland is not given — it is earned through every word we speak and every action we communicate.</span>
                  </p>
                  <p className="text-brand-dark/40 uppercase tracking-widest text-xs mb-12">— Neibalie Rio · PRO, Chief Minister's Office</p>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    onClick={() => openSubPage({ type: "nav", navSection: "Contact" }, "contact")}
                    className="inline-flex items-center gap-3 bg-brand-orange text-white px-10 py-4 rounded-full text-xs uppercase font-bold tracking-widest hover:bg-brand-dark hover:text-white transition-all shadow-xl shadow-brand-orange/20"
                  >
                    Official Contact <ArrowUpRight size={14} />
                  </motion.button>
                </motion.div>
              </div>
            </section>

            {/* ── FOOTER / CONTACT ── */}
            <footer id="contact" className="py-20 px-6 md:px-14 border-t border-black/5 bg-brand-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" />

              <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-10 mb-16 text-center md:text-left">
                  <div className="md:col-span-2 flex flex-col items-center md:items-start">
                    <h3 className="text-4xl font-display uppercase text-brand-dark mb-3">
                      <span className="premium-flow">Neibalie Rio</span>
                    </h3>
                    <p className="text-brand-dark/40 text-sm mb-1">Public Relations Officer</p>
                    <p className="text-brand-orange text-sm font-medium">Chief Minister's Office · Government of Nagaland</p>
                    <p className="text-brand-dark/30 text-sm mt-4 leading-relaxed max-w-sm mx-auto md:mx-0">The official communications office for the Chief Minister of Nagaland. All media queries handled through this office.</p>
                  </div>

                  <div className="flex flex-col items-center md:items-start">
                    <h4 className="text-brand-dark/40 text-[10px] uppercase tracking-widest mb-5 font-bold">Quick Links</h4>
                    <ul className="space-y-3">
                      {NAV_ITEMS.map((item) => (
                        <li key={item}>
                          <button
                            onClick={() => {
                              if (item === "About" || item === "Contact") {
                                openSubPage({ type: "nav", navSection: item }, item.toLowerCase());
                              } else {
                                const el = document.getElementById(item.toLowerCase());
                                if (el) el.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            className="text-brand-dark/40 hover:text-brand-orange transition-colors text-sm uppercase tracking-wider flex items-center gap-2 justify-center md:justify-start"
                          >
                            <ChevronRight size={12} className="text-brand-orange/60" />
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-center md:items-start">
                    <h4 className="text-brand-dark/40 text-[10px] uppercase tracking-widest mb-5 font-bold">Official Contact</h4>
                    <ul className="space-y-4">
                      {[
                        { icon: <Building2 size={14} />, text: "CM's Secretariat, Kohima" },
                        { icon: <Mail size={14} />, text: "pro.cm@nagaland.gov.in" },
                        { icon: <Globe size={14} />, text: "nagaland.gov.in" },
                        { icon: <MapPin size={14} />, text: "Kohima, Nagaland — 797001" },
                      ].map((c) => (
                        <li key={c.text} className="flex items-center gap-3 text-brand-dark/40 text-sm justify-center md:justify-start">
                          <span className="text-brand-orange">{c.icon}</span>
                          {c.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-brand-dark/20 text-[10px] uppercase tracking-[0.2em]">© 2024 Neibalie Rio · PRO, Government of Nagaland. All Rights Reserved.</p>
                  <p className="text-brand-dark/30 text-[11px] uppercase tracking-widest font-bold">
                    Developed by{" "}
                    <span className="text-brand-orange">NITI Technologies</span>
                  </p>
                </div>
              </div>
            </footer>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}