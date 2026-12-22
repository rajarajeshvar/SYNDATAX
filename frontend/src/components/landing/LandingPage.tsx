import React, { useEffect, useRef, useState } from 'react';
import {
  Dna,
  ArrowRight,
  CircleDot,
  AlignLeft,
  Scissors,
  FlaskConical,
  GitMerge,
  Upload,
  Sparkles,
  CheckCircle2,
  Database,
  Layers,
  ShieldCheck,
  Zap,
  FileCode2,
  ChevronRight,
} from 'lucide-react';
import { ActiveView } from '../../types/dna';

export type StudioLaunchTarget = {
  view?: ActiveView;
  tab?: 'features' | 'stats' | 'translation' | 'restriction' | 'primers' | 'cloning';
};

interface LandingPageProps {
  onLaunchStudio: (target?: StudioLaunchTarget) => void;
  plasmidCount: number;
}

/** Lightweight IntersectionObserver reveal hook for silky 60fps scroll choreography */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

const RevealSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`sd-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

/** Interactive animated plasmid showcase for the Hero */
const HeroPlasmidVisual: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  const infoMap: Record<string, { label: string; detail: string; accent: string }> = {
    ampr: {
      label: 'AmpR (bla)',
      detail: 'CDS · 861 bp · β-lactamase resistance',
      accent: 'text-red-700 bg-red-50 border-red-200',
    },
    ori: {
      label: 'ori (pMB1)',
      detail: 'Origin · 589 bp · High-copy replication',
      accent: 'text-blue-800 bg-blue-50 border-blue-200',
    },
    lacz: {
      label: 'lacZα peptide',
      detail: 'CDS · 324 bp · Blue-white screening',
      accent: 'text-blue-700 bg-blue-50 border-blue-200',
    },
    mcs: {
      label: 'MCS Cluster',
      detail: 'EcoRI · BamHI · PstI · HindIII · SmaI',
      accent: 'text-red-700 bg-red-50 border-red-200',
    },
  };

  const activeInfo = hovered ? infoMap[hovered] : null;

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center">
      {/* Soft ambient halo */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-100/70 via-white to-red-100/60 blur-2xl sd-pulse-ring"
        aria-hidden="true"
      />

      {/* Main interactive circular SVG */}
      <button
        type="button"
        onClick={onClick}
        aria-label="Open interactive pUC19 plasmid map in DNA Studio"
        className="group relative flex w-full items-center justify-center rounded-full p-2 transition-transform duration-500 ease-out hover:scale-[1.02] focus:outline-none"
      >
        <svg viewBox="0 0 420 420" className="w-full max-w-[420px] overflow-visible drop-shadow-sm">
          {/* Outer delicate guide ring */}
          <g className="sd-spin-reverse-slow">
            <circle
              cx="210"
              cy="210"
              r="186"
              fill="none"
              stroke="#bfdbfe"
              strokeWidth="1.2"
              strokeDasharray="4 8"
            />
            <circle cx="210" cy="24" r="3.5" fill="#dc2626" />
            <circle cx="396" cy="210" r="3" fill="#2563eb" />
            <circle cx="210" cy="396" r="3.5" fill="#1d4ed8" />
            <circle cx="24" cy="210" r="3" fill="#dc2626" />
          </g>

          {/* Subtle white disc backdrop */}
          <circle cx="210" cy="210" r="158" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

          {/* Slowly rotating plasmid backbone & annotated arcs */}
          <g className="sd-spin-slow">
            {/* Backbone */}
            <circle cx="210" cy="210" r="134" fill="none" stroke="#cbd5e1" strokeWidth="3.5" />

            {/* Tick marks */}
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i / 24) * Math.PI * 2;
              const x1 = 210 + Math.cos(angle) * 127;
              const y1 = 210 + Math.sin(angle) * 127;
              const x2 = 210 + Math.cos(angle) * 134;
              const y2 = 210 + Math.sin(angle) * 134;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 6 === 0 ? '#1e3a8a' : '#94a3b8'}
                  strokeWidth={i % 6 === 0 ? 1.8 : 1}
                />
              );
            })}

            {/* AmpR (bla) arc — Red */}
            <path
              d="M 244 80 A 134 134 0 0 1 322 284"
              fill="none"
              stroke="#dc2626"
              strokeWidth={hovered === 'ampr' ? 24 : 20}
              strokeLinecap="round"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHovered('ampr')}
              onMouseLeave={() => setHovered(null)}
            />

            {/* ori (pMB1) arc — Deep Blue */}
            <path
              d="M 244 340 A 134 134 0 0 1 102 288"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth={hovered === 'ori' ? 24 : 20}
              strokeLinecap="round"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHovered('ori')}
              onMouseLeave={() => setHovered(null)}
            />

            {/* lacZ alpha arc — Bright Blue */}
            <path
              d="M 92 146 A 134 134 0 0 1 168 83"
              fill="none"
              stroke="#2563eb"
              strokeWidth={hovered === 'lacz' ? 24 : 20}
              strokeLinecap="round"
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHovered('lacz')}
              onMouseLeave={() => setHovered(null)}
            />

            {/* MCS cluster markers — Crisp Red ticks */}
            {[-2.42, -2.32, -2.22, -2.12].map((ang, idx) => {
              const x1 = 210 + Math.cos(ang) * 116;
              const y1 = 210 + Math.sin(ang) * 116;
              const x2 = 210 + Math.cos(ang) * 156;
              const y2 = 210 + Math.sin(ang) * 156;
              return (
                <g
                  key={idx}
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered('mcs')}
                  onMouseLeave={() => setHovered(null)}
                >
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b91c1c" strokeWidth="2.4" />
                  <circle cx={x2} cy={y2} r="3.4" fill="#dc2626" />
                </g>
              );
            })}

            {/* Promoter dot marker */}
            <circle cx="210" cy="76" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
            {/* Primer arc accent */}
            <path
              d="M 284 102 A 148 148 0 0 1 312 126"
              fill="none"
              stroke="#ef4444"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>

          {/* Center stationary plaque */}
          <g>
            <circle cx="210" cy="210" r="92" fill="#f8fbff" stroke="#dbeafe" strokeWidth="1.2" />
            <text
              x="210"
              y="196"
              textAnchor="middle"
              className="fill-slate-900 text-[24px] font-extrabold tracking-tight"
            >
              pUC19
            </text>
            <text
              x="210"
              y="218"
              textAnchor="middle"
              className="fill-slate-600 text-[13px] font-semibold dna-mono"
            >
              2,686 bp
            </text>
            <rect x="163" y="229" width="94" height="20" rx="10" fill="#fef2f2" stroke="#fecaca" />
            <text
              x="210"
              y="243"
              textAnchor="middle"
              className="fill-red-700 text-[9.5px] font-bold tracking-widest"
            >
              CIRCULAR DNA
            </text>
          </g>
        </svg>
      </button>

      {/* Floating top-left badge */}
      <div className="sd-float pointer-events-none absolute -top-1 left-2 rounded-xl border border-blue-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-blue-900/5 backdrop-blur">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          REBASE Live Catalog
        </div>
        <div className="mt-0.5 text-[11px] font-medium text-slate-500">
          1,088 real restriction enzymes
        </div>
      </div>

      {/* Floating bottom-right badge */}
      <div className="sd-float-delayed pointer-events-none absolute bottom-3 right-0 rounded-xl border border-red-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-red-900/5 backdrop-blur">
        <div className="flex items-center gap-2 text-xs font-bold text-red-700">
          <span className="h-2 w-2 rounded-full bg-red-600" />
          Primer3-py &amp; pydna
        </div>
        <div className="mt-0.5 text-[11px] font-medium text-slate-500">
          Real PCR &amp; Gibson Assembly
        </div>
      </div>

      {/* Interactive hover readout pill */}
      {activeInfo && (
        <div
          className={`pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-3.5 py-1 text-xs font-semibold shadow-md transition-all duration-200 ${activeInfo.accent}`}
        >
          {activeInfo.label} · <span className="font-normal opacity-90">{activeInfo.detail}</span>
        </div>
      )}
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunchStudio, plasmidCount }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const modules: Array<{
    title: string;
    subtitle: string;
    badge: string;
    accent: 'blue' | 'red';
    icon: React.ReactNode;
    points: string[];
    launch: StudioLaunchTarget;
  }> = [
    {
      title: 'Circular & Linear Maps',
      subtitle: 'Publication-clear vector rendering with curved gene labels and non-overlapping enzyme callouts.',
      badge: 'VISUALIZATION',
      accent: 'blue',
      icon: <CircleDot className="h-5 w-5" />,
      points: ['Zoom, pan & smooth rotation', 'Feature visibility tracks', 'Primer & cut-site overlays'],
      launch: { view: 'circular' },
    },
    {
      title: 'DNA Sequence Editor',
      subtitle: 'Base-level nucleotide editing with synchronized coordinates, virtual scrolling, and AA translation.',
      badge: 'EDITING',
      accent: 'red',
      icon: <AlignLeft className="h-5 w-5" />,
      points: ['Insert, delete & find/replace', 'Reverse complement & 3′–5′ strand', 'Auto-shifted annotations'],
      launch: { view: 'sequence' },
    },
    {
      title: 'Restriction & Virtual Gel',
      subtitle: 'Single, double, and multi-enzyme digests across REBASE with origin-spanning fragment math.',
      badge: 'BIOPYTHON',
      accent: 'red',
      icon: <Scissors className="h-5 w-5" />,
      points: ['Popular, Commercial & All REBASE', 'Sticky / blunt overhang detection', 'Interactive UV agarose gel'],
      launch: { view: 'circular', tab: 'restriction' },
    },
    {
      title: 'Primer Design & PCR',
      subtitle: 'Thermodynamic Primer3-py pair design, hairpin/dimer checks, and live amplicon validation.',
      badge: 'PRIMER3-PY',
      accent: 'blue',
      icon: <FlaskConical className="h-5 w-5" />,
      points: ['Standard, Taq, Phusion & Q5 buffers', '5′ cloning tails & circular binding', 'Amplicon gel & sequence export'],
      launch: { view: 'circular', tab: 'primers' },
    },
    {
      title: 'Virtual Cloning & Assembly',
      subtitle: 'Actual sequence-level recombination powered by pydna.assembly2 with full provenance history.',
      badge: 'PYDNA',
      accent: 'blue',
      icon: <GitMerge className="h-5 w-5" />,
      points: ['Restriction cloning & ligation', 'Gibson Assembly & Golden Gate', 'Preserved CompoundLocation features'],
      launch: { view: 'circular', tab: 'cloning' },
    },
    {
      title: 'GenBank, FASTA & NCBI',
      subtitle: 'Seamless import/export preserving biological annotations plus instant accession retrieval.',
      badge: 'INTEROPERABLE',
      accent: 'red',
      icon: <FileCode2 className="h-5 w-5" />,
      points: ['5,000+ plasmid library ready', 'Debounced server-side search', 'Versioned SQL/PostgreSQL storage'],
      launch: { view: 'split' },
    },
  ];

  const workflow = [
    {
      step: '01',
      title: 'Import or Search',
      desc: 'Open any of 5,000+ plasmids, upload .gb / .fasta files, or pull live NCBI records.',
      icon: <Upload className="h-4 w-4" />,
    },
    {
      step: '02',
      title: 'Inspect & Edit',
      desc: 'Navigate circular/linear maps and base-level sequences in sync with live GC & Tm stats.',
      icon: <Layers className="h-4 w-4" />,
    },
    {
      step: '03',
      title: 'Digest & Design',
      desc: 'Run REBASE digests on a UV gel and design validated Primer3-py primer pairs.',
      icon: <Scissors className="h-4 w-4" />,
    },
    {
      step: '04',
      title: 'Assemble & Export',
      desc: 'Simulate Gibson, Golden Gate, or ligation and export annotated GenBank/FASTA.',
      icon: <CheckCircle2 className="h-4 w-4" />,
    },
  ];

  const stats = [
    {
      value: plasmidCount > 1 ? plasmidCount.toLocaleString() : '5,000+',
      label: plasmidCount > 1 ? 'Stored Plasmids' : 'Plasmid Library',
      tone: 'text-blue-700',
    },
    { value: '1,088', label: 'REBASE Enzymes', tone: 'text-red-600' },
    { value: 'Primer3', label: 'Live Thermodynamics', tone: 'text-blue-700' },
    { value: 'pydna', label: 'Assembly2 Engine', tone: 'text-red-600' },
  ];

  return (
    <div className="h-screen w-screen overflow-y-auto overflow-x-hidden scroll-smooth bg-white text-slate-900">
      {/* Sticky glassmorphic top navigation */}
      <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-red-600 text-white shadow-sm">
              <Dna className="h-5 w-5" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold tracking-tight text-blue-950">
                Syn<span className="text-red-600">Datax</span>
              </span>
              <span className="hidden rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-red-700 sm:inline-block">
                DNA STUDIO
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <button onClick={() => scrollTo('modules')} className="transition-colors hover:text-blue-700">
              Modules
            </button>
            <button onClick={() => scrollTo('workflow')} className="transition-colors hover:text-blue-700">
              Workflow
            </button>
            <button onClick={() => scrollTo('engine')} className="transition-colors hover:text-blue-700">
              Science Engine
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onLaunchStudio({ view: 'sequence' })}
              className="hidden rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-all hover:border-blue-300 hover:bg-blue-100 sm:inline-flex"
            >
              Sequence Editor
            </button>
            <button
              type="button"
              onClick={() => onLaunchStudio({ view: 'circular' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-800 hover:to-red-600 hover:shadow-md"
            >
              <span>Open Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-slate-100 bg-white"
      >
        <div className="sd-hero-grid pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-red-100/50 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-[-8%] h-[400px] w-[400px] rounded-full bg-blue-100/60 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-22">
          <div className="sd-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50/80 px-3.5 py-1 text-[11px] font-bold tracking-wider text-red-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>SNAPGENE-INSPIRED · REAL BIOINFORMATICS</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]">
              Engineer DNA with{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-red-600 bg-clip-text text-transparent">
                clarity &amp; precision.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              A fast, browser-native molecular biology workspace powered by Biopython, Primer3-py,
              and pydna. Visualize plasmids, edit nucleotides, simulate digests on a virtual gel,
              design primers, and assemble constructs—zero static mockups.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onLaunchStudio({ view: 'circular' })}
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl hover:shadow-blue-700/25"
              >
                <span>Launch DNA Studio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('modules')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50/40 hover:text-red-700"
              >
                <span>Explore Modules</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Live metrics strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label}>
                  <div className={`text-xl font-extrabold tracking-tight ${item.tone}`}>
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sd-fade-up lg:col-span-6" style={{ animationDelay: '120ms' }}>
            <HeroPlasmidVisual onClick={() => onLaunchStudio({ view: 'circular' })} />
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section id="modules" className="mx-auto max-w-7xl px-6 py-20">
        <RevealSection className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-wider text-blue-700">
            FIVE CORE MODULES + FORMAT I/O
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything serious cloning workflows demand.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Click any module below to jump straight into that live tool inside the studio.
          </p>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, idx) => {
            const isBlue = mod.accent === 'blue';
            return (
              <RevealSection key={mod.title} delayMs={idx * 60}>
                <button
                  type="button"
                  onClick={() => onLaunchStudio(mod.launch)}
                  className={`group flex h-full w-full flex-col rounded-2xl border bg-white p-6 text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
                    isBlue
                      ? 'border-blue-100 hover:border-blue-300 hover:shadow-blue-900/5'
                      : 'border-red-100 hover:border-red-300 hover:shadow-red-900/5'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                        isBlue ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {mod.icon}
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider ${
                        isBlue
                          ? 'bg-blue-50 text-blue-700 border border-blue-200/80'
                          : 'bg-red-50 text-red-700 border border-red-200/80'
                      }`}
                    >
                      {mod.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.subtitle}</p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                    {mod.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isBlue ? 'bg-blue-600' : 'bg-red-500'
                          }`}
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-auto flex items-center gap-1.5 pt-5 text-xs font-bold transition-transform duration-200 group-hover:translate-x-0.5 ${
                      isBlue ? 'text-blue-700' : 'text-red-600'
                    }`}
                  >
                    <span>Launch module</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </button>
              </RevealSection>
            );
          })}
        </div>
      </section>

      {/* Workflow Strip */}
      <section id="workflow" className="border-y border-blue-100/80 bg-[#f8fbff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <RevealSection className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold tracking-wider text-red-700">
              END-TO-END WORKFLOW
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
              From raw sequence to assembled construct in four steps.
            </h2>
          </RevealSection>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((w, idx) => (
              <RevealSection key={w.step} delayMs={idx * 70}>
                <div className="relative h-full rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="dna-mono text-xs font-extrabold text-red-600">
                      STEP {w.step}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      {w.icon}
                    </div>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Science Engine Trust Band */}
      <section id="engine" className="mx-auto max-w-7xl px-6 py-20">
        <RevealSection>
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-blue-100 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-wider text-blue-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                REAL ALGORITHMS · ZERO MOCKUPS
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                Single source of truth for every nucleotide and coordinate.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Every circular map, restriction cut site, primer binding arrow, and assembled
                plasmid computes directly against the stored DNA sequence using validated Python
                bioinformatics engines—with full version history and circular origin handling.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {['React 19', 'TypeScript', 'D3.js / SVG', 'FastAPI', 'Biopython 1.88', 'Primer3-py', 'pydna', 'PostgreSQL / SQLite'].map((tech, i) => (
                  <span
                    key={tech}
                    className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                      i % 2 === 0
                        ? 'border-blue-200 bg-blue-50/70 text-blue-800'
                        : 'border-red-200 bg-red-50/70 text-red-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  icon: <Zap className="h-5 w-5 text-red-600" />,
                  title: 'Cached & Instant',
                  desc: 'Lazy-loaded 5,000+ plasmid catalog and virtual-scrolled sequence editor stay responsive.',
                },
                {
                  icon: <Database className="h-5 w-5 text-blue-700" />,
                  title: 'Versioned History',
                  desc: 'Every edit and virtual cloning step persists in sequence_versions with provenance.',
                },
                {
                  icon: <CircleDot className="h-5 w-5 text-blue-700" />,
                  title: 'Circular-Aware Math',
                  desc: 'Origin-spanning digests, primers, PCR amplicons, and CompoundLocation features.',
                },
                {
                  icon: <ShieldCheck className="h-5 w-5 text-red-600" />,
                  title: 'Open Scientific Stack',
                  desc: 'Built on Biopython, Primer3-py, pydna.assembly2, and NCBI GenBank/FASTA standards.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/30"
                >
                  <div className="mb-3">{card.icon}</div>
                  <div className="text-sm font-bold text-slate-900">{card.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Final CTA */}
        <RevealSection className="mt-14">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 via-blue-700 to-red-600 px-8 py-14 text-center text-white shadow-xl shadow-blue-900/15">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-14 -left-10 h-52 w-52 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to open the DNA Studio?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Your workspace is preloaded and ready—explore pUC19, pBR322, and 5,000+ constructs with
              live restriction, PCR, and cloning engines.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onLaunchStudio({ view: 'circular' })}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-800 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <span>Open DNA Studio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onLaunchStudio({ view: 'circular', tab: 'restriction' })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <span>Try Virtual Gel</span>
              </button>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-blue-700 to-red-600 text-white">
              <Dna className="h-3.5 w-3.5" />
            </span>
            <span>
              Syn<span className="text-red-600">Datax</span> DNA Engineering Suite
            </span>
          </div>
          <div>Biopython · Primer3-py · pydna · React + FastAPI</div>
        </div>
      </footer>
    </div>
  );
};
