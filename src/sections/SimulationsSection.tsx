import { useState } from "react";

// ✅ FIX: sahi folder — files "animation/files/" ke andar hain
const BASE = "https://2025akshat-lang.github.io/Akshat/animation/files/";

// File ka naam GitHub jaisa hi likho (spaces ke saath). URL mein %20 apne aap ban jata hai.
// thumb = aapke original JSX thumbnails | html = gallery wale extra SVG thumbnails
const SIMS = [
  { id: "watercycle", title: "Water Cycle Model", file: "Water_cycle.html", category: "Physics / Geography", thumb: <WaterCycleThumb /> },
  { id: "evaporation", title: "Evaporation vs Boiling", file: "Evaporation Vs boiling.html", category: "Chemistry", thumb: <EvaporationThumb /> },
  { id: "distillation", title: "Distillation Setup", file: "Distillation setup.html", category: "Chemistry", thumb: <DistillationThumb /> },
  { id: "crystallization", title: "Crystallization Process", file: "crystallization.html", category: "Chemistry", thumb: <CrystalThumb /> },
  { id: "vacuum", title: "Vacuum Evaporation", file: "vaccum evaporation.html", category: "Physics", thumb: <VacuumThumb /> },
  { id: "chromatography", title: "Paper Chromatography", file: "Chromatography.html", category: "Chemistry", thumb: <ChromaThumb /> },
  { id: "sublimation", title: "Sublimation", file: "Sublimation.html", category: "Chemistry", thumb: <SublimationThumb /> },
  { id: "carbon", title: "Carbon Cycle", file: "Carbon cycle.html", category: "Chemistry", html: "carbonCycle" },
  { id: "magnets", title: "Magnets Direction", file: "Magnets direction.html", category: "Physics", html: "magnets" },
  { id: "solubility", title: "Solubility", file: "Solubility.html", category: "Chemistry", html: "solubility" },
  { id: "solar", title: "Solar System", file: "solar system.html", category: "Physics", html: "solarSystem" },
  { id: "tyndall", title: "Tyndall Effect", file: "tyndall effect.html", category: "Physics", html: "tyndall" },
  { id: "rutherford", title: "Rutherford Gold Foil Experiment", file: "rutherford-goldfoil.html", category: "Physics", html: "rutherford" },
  { id: "cathode", title: "Cathode Ray Tube Lab", file: "cathode_ray_tube_lab.html", category: "Physics", html: "cathodeRay" },
  { id: "thomson", title: "Thomson Plum Pudding Model", file: "Thomson Plum Pudding Model 3D (Watermelon).html", category: "Physics", html: "thomson" },
  { id: "temperature", title: "Temperature Scale", file: "temperature-scale.html", category: "Physics", html: "tempScale" },
  { id: "bohr", title: "Bohr Atom Model (Atom Lab 3D)", file: "bohr_model_axat.html", category: "Physics", html: "bohr" },
  { id: "nuclear", title: "Nuclear Reactor", file: "neuclear-reactor.html", category: "Physics", html: "nuclear" },
];

const simUrl = (file: string) => BASE + encodeURIComponent(file);

// Extra thumbnails (gallery wale SVG)
const THUMBS: Record<string, string> = {
    // 1. Water Cycle Graphic
    waterCycle: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="url(#skyGradient)"/>
        <defs>
          <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
        </defs>
        <circle cx="250" cy="45" r="24" fill="#facc15" opacity="0.9"/>
        <path d="M70 50 C70 40 85 30 100 35 C110 25 130 25 140 35 C150 30 165 40 160 50 C170 60 155 75 140 70 L80 70 C70 70 60 60 70 50 Z" fill="#94a3b8"/>
        <line x1="85" y1="75" x2="80" y2="90" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="2 2"/>
        <line x1="100" y1="75" x2="95" y2="90" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="2 2"/>
        <line x1="115" y1="75" x2="110" y2="90" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="2 2"/>
        <path d="M 180 130 Q 185 105 175 85" stroke="#ea580c" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>
        <polygon points="175,82 170,90 180,90" fill="#ea580c"/>
        <path d="M0 140 Q 75 135 150 140 T 300 140 V 190 H 0 Z" fill="#0284c7"/>
        <text x="75" y="24" fill="#1e293b" font-size="10" font-weight="bold">Condensation</text>
        <text x="170" y="70" fill="#c2410c" font-size="10" font-weight="bold">Evaporation</text>
      </svg>
    `,

    // Evaporation vs Boiling Graphic
    evapVsBoil: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0b1329"/>
        <!-- Beaker 1: Evaporation (Surface level) -->
        <rect x="40" y="70" width="80" height="80" rx="4" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <path d="M 40 100 H 120 V 148 H 40 Z" fill="#0284c7" opacity="0.6"/>
        <path d="M 60 95 Q 65 80 60 70" stroke="#ea580c" stroke-width="2" stroke-dasharray="2 2"/>
        <path d="M 100 95 Q 105 80 100 70" stroke="#ea580c" stroke-width="2" stroke-dasharray="2 2"/>
        <text x="45" y="166" fill="#38bdf8" font-size="10" font-weight="bold">Evaporation</text>
        <text x="48" y="60" fill="#94a3b8" font-size="8">Surface Only</text>
        
        <!-- VS Text -->
        <text x="140" y="115" fill="#ef4444" font-size="16" font-weight="bold">VS</text>

        <!-- Beaker 2: Boiling (Bulk + Bubbles) -->
        <rect x="180" y="70" width="80" height="80" rx="4" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <path d="M 180 100 H 260 V 148 H 180 Z" fill="#0284c7" opacity="0.6"/>
        <circle cx="200" cy="130" r="4" fill="#bae6fd"/>
        <circle cx="220" cy="115" r="6" fill="#bae6fd"/>
        <circle cx="240" cy="125" r="5" fill="#bae6fd"/>
        <path d="M 190 155 L 200 148 L 210 155" stroke="#ef4444" stroke-width="2"/>
        <path d="M 230 155 L 240 148 L 250 155" stroke="#ef4444" stroke-width="2"/>
        <text x="200" y="166" fill="#f97316" font-size="10" font-weight="bold">Boiling</text>
        <text x="195" y="60" fill="#94a3b8" font-size="8">Bulk Process</text>
      </svg>
    `,

    // Vacuum Evaporation Graphic
    vacuumEvap: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#09131d"/>
        <path d="M 90 150 V 80 A 60 60 0 0 1 210 80 V 150 Z" stroke="#38bdf8" stroke-width="3" fill="rgba(56, 189, 248, 0.08)"/>
        <rect x="70" y="150" width="160" height="12" rx="4" fill="#334155"/>
        <text x="100" y="32" fill="#38bdf8" font-size="11" font-weight="bold">Low Pressure Chamber</text>
      </svg>
    `,

    chem: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#111827"/>
        <path d="M 120 140 L 140 70 L 140 40 L 160 40 L 160 70 L 180 140 Z" stroke="#38bdf8" stroke-width="3" fill="#1e293b"/>
        <path d="M 125 125 L 175 125 L 180 140 L 120 140 Z" fill="#10b981"/>
        <text x="95" y="30" fill="#10b981" font-size="12" font-weight="bold">Chemical Reaction</text>
      </svg>
    `,

    // Distillation setup
    distil: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#111827"/>
        
        <!-- Stand Base & Rod -->
        <rect x="50" y="165" width="40" height="6" fill="#475569"/>
        <line x1="70" y1="50" x2="70" y2="165" stroke="#64748b" stroke-width="3"/>
        
        <!-- Bunsen Burner & Flame -->
        <rect x="62" y="145" width="16" height="20" fill="#334155"/>
        <path d="M 70 145 Q 66 135 70 128 Q 74 135 70 145 Z" fill="#ef4444"/>
        <path d="M 70 145 Q 68 138 70 133 Q 72 138 70 145 Z" fill="#facc15"/>

        <!-- Round Bottom Flask -->
        <circle cx="70" cy="110" r="20" stroke="#38bdf8" stroke-width="2" fill="rgba(56, 189, 248, 0.15)"/>
        <path d="M 65 90 V 65 H 75 V 90" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <path d="M 55 115 A 18 18 0 0 0 85 115 Z" fill="#0284c7"/> <!-- Boiling Liquid -->

        <!-- Thermometer -->
        <line x1="70" y1="52" x2="70" y2="98" stroke="#ef4444" stroke-width="1.5"/>

        <!-- Slanted Condenser Outer Jacket -->
        <path d="M 75 75 L 210 130" stroke="#0284c7" stroke-width="14" opacity="0.4"/>
        <!-- Inner Vapour Tube -->
        <path d="M 75 75 L 210 130" stroke="#38bdf8" stroke-width="3"/>

        <!-- Cooling Water Tubes -->
        <path d="M 190 128 L 195 140" stroke="#0ea5e9" stroke-width="2"/>
        <path d="M 100 80 L 95 68" stroke="#0ea5e9" stroke-width="2"/>

        <!-- Receiving Flask -->
        <path d="M 210 135 L 203 165 H 227 L 220 135 Z" stroke="#38bdf8" stroke-width="2" fill="rgba(56, 189, 248, 0.2)"/>
        <circle cx="215" cy="148" r="1.5" fill="#38bdf8"/> <!-- Drops -->
        <circle cx="215" cy="155" r="1.5" fill="#38bdf8"/>

        <!-- Label Text -->
        <text x="75" y="30" fill="#f97316" font-size="11" font-weight="bold">Distillation Setup</text>
        <text x="125" y="90" fill="#38bdf8" font-size="9">Liebig Condenser</text>
      </svg>
    `,

    crystal: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#090d16"/>
        <polygon points="150,30 200,80 170,150 130,150 100,80" stroke="#818cf8" stroke-width="3" fill="#1e1b4b"/>
        <text x="90" y="175" fill="#818cf8" font-size="11" font-weight="bold">Crystal Lattice Grid</text>
      </svg>
    `,

    // Carbon Cycle Graphic
    carbonCycle: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0b1f16"/>
        <rect x="0" y="150" width="300" height="40" fill="#14532d"/>
        <rect x="30" y="110" width="10" height="40" fill="#78350f"/>
        <circle cx="35" cy="95" r="22" fill="#22c55e"/>
        <rect x="230" y="90" width="14" height="60" fill="#475569"/>
        <rect x="220" y="70" width="34" height="20" fill="#334155"/>
        <path d="M 236 70 Q 232 55 240 45" stroke="#94a3b8" stroke-width="4" stroke-dasharray="3 3" fill="none"/>
        <text x="215" y="35" fill="#94a3b8" font-size="9" font-weight="bold">CO2</text>
        <path d="M 60 90 Q 100 60 140 85" stroke="#4ade80" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
        <path d="M 140 85 L 135 78 L 130 88" stroke="#4ade80" stroke-width="2" fill="none"/>
        <text x="60" y="55" fill="#4ade80" font-size="10" font-weight="bold">Carbon Cycle</text>
      </svg>
    `,

    // Magnets Direction Graphic
    magnets: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#111827"/>
        <rect x="90" y="80" width="50" height="30" fill="#ef4444"/>
        <rect x="140" y="80" width="50" height="30" fill="#3b82f6"/>
        <text x="105" y="100" fill="#ffffff" font-size="14" font-weight="bold">N</text>
        <text x="158" y="100" fill="#ffffff" font-size="14" font-weight="bold">S</text>
        <path d="M 190 95 C 220 70 220 120 190 95" stroke="#facc15" stroke-width="1.5" fill="none"/>
        <path d="M 190 95 C 230 60 230 130 190 95" stroke="#facc15" stroke-width="1.5" fill="none"/>
        <path d="M 90 95 C 60 70 60 120 90 95" stroke="#facc15" stroke-width="1.5" fill="none"/>
        <text x="90" y="35" fill="#facc15" font-size="11" font-weight="bold">Magnetic Field Lines</text>
      </svg>
    `,

    // Solubility Graphic
    solubility: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0b1329"/>
        <rect x="110" y="55" width="80" height="100" rx="4" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <path d="M 110 90 H 190 V 151 H 110 Z" fill="#0284c7" opacity="0.5"/>
        <circle cx="130" cy="130" r="3" fill="#facc15"/>
        <circle cx="150" cy="140" r="2.5" fill="#facc15" opacity="0.6"/>
        <circle cx="165" cy="120" r="3" fill="#facc15" opacity="0.4"/>
        <circle cx="140" cy="110" r="2" fill="#facc15" opacity="0.2"/>
        <text x="95" y="40" fill="#38bdf8" font-size="11" font-weight="bold">Solubility &amp; Dissolving</text>
      </svg>
    `,

    // Sublimation Graphic
    sublimation: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0e1420"/>
        <rect x="120" y="120" width="60" height="30" fill="#e2e8f0"/>
        <path d="M 130 118 Q 128 95 135 75" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="2 3" fill="none"/>
        <path d="M 150 118 Q 148 90 155 65" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="2 3" fill="none"/>
        <path d="M 170 118 Q 168 95 175 75" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="2 3" fill="none"/>
        <text x="90" y="35" fill="#e2e8f0" font-size="11" font-weight="bold">Solid to Gas: Sublimation</text>
        <text x="115" y="165" fill="#94a3b8" font-size="9">Camphor / Dry Ice</text>
      </svg>
    `,

    // Solar System Graphic
    solarSystem: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#05070d"/>
        <circle cx="150" cy="95" r="18" fill="#facc15"/>
        <circle cx="150" cy="95" r="35" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="185" cy="95" r="5" fill="#38bdf8"/>
        <circle cx="150" cy="95" r="60" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="210" cy="95" r="7" fill="#f97316"/>
        <circle cx="150" cy="95" r="85" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="235" cy="95" r="4" fill="#94a3b8"/>
        <text x="90" y="30" fill="#facc15" font-size="11" font-weight="bold">Solar System Model</text>
      </svg>
    `,

    // Tyndall Effect Graphic
    tyndall: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0a0a12"/>
        <rect x="90" y="50" width="120" height="110" rx="4" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.08)"/>
        <polygon points="60,90 90,80 90,105" fill="#facc15" opacity="0.9"/>
        <polygon points="90,80 210,95 90,105" fill="#facc15" opacity="0.25"/>
        <circle cx="120" cy="95" r="1.5" fill="#f8fafc"/>
        <circle cx="140" cy="92" r="1.5" fill="#f8fafc"/>
        <circle cx="160" cy="97" r="1.5" fill="#f8fafc"/>
        <circle cx="180" cy="93" r="1.5" fill="#f8fafc"/>
        <text x="95" y="35" fill="#38bdf8" font-size="11" font-weight="bold">Tyndall Effect</text>
        <text x="95" y="175" fill="#94a3b8" font-size="9">Light Scattering in Colloids</text>
      </svg>
    `,

    // Rutherford Gold Foil Graphic
    rutherford: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0a0e1a"/>
        <rect x="20" y="85" width="30" height="20" rx="3" fill="#475569"/>
        <line x1="50" y1="95" x2="145" y2="95" stroke="#facc15" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="145" y="45" width="8" height="100" fill="#eab308"/>
        <circle cx="149" cy="95" r="4" fill="#ef4444"/>
        <line x1="153" y1="95" x2="260" y2="95" stroke="#facc15" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="153" y1="95" x2="230" y2="45" stroke="#facc15" stroke-width="1.5" stroke-dasharray="3 3"/>
        <line x1="145" y1="95" x2="100" y2="150" stroke="#f97316" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="60" y="30" fill="#facc15" font-size="11" font-weight="bold">Rutherford Gold Foil</text>
        <text x="100" y="175" fill="#94a3b8" font-size="9">Alpha Particle Scattering</text>
      </svg>
    `,

    // Cathode Ray Tube Graphic
    cathodeRay: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0a0a12"/>
        <rect x="40" y="70" width="220" height="50" rx="25" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.08)"/>
        <rect x="55" y="85" width="8" height="20" fill="#ef4444"/>
        <rect x="225" y="85" width="8" height="20" fill="#3b82f6"/>
        <line x1="63" y1="95" x2="225" y2="95" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="52" y="135" fill="#ef4444" font-size="9">Cathode (-)</text>
        <text x="205" y="135" fill="#3b82f6" font-size="9">Anode (+)</text>
        <text x="65" y="40" fill="#a78bfa" font-size="11" font-weight="bold">Cathode Ray Tube</text>
        <text x="85" y="170" fill="#94a3b8" font-size="9">Discovery of Electron</text>
      </svg>
    `,

    // NEW: Thomson Plum Pudding Model Graphic
    thomson: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#1a0f14"/>
        <circle cx="150" cy="100" r="62" fill="#f87171" opacity="0.35" stroke="#fb7185" stroke-width="3"/>
        <circle cx="122" cy="82" r="9" fill="#38bdf8"/>
        <circle cx="168" cy="76" r="9" fill="#38bdf8"/>
        <circle cx="140" cy="120" r="9" fill="#38bdf8"/>
        <circle cx="180" cy="116" r="9" fill="#38bdf8"/>
        <circle cx="112" cy="115" r="9" fill="#38bdf8"/>
        <text x="118" y="86" fill="#0b1329" font-size="12" font-weight="bold">-</text>
        <text x="164" y="80" fill="#0b1329" font-size="12" font-weight="bold">-</text>
        <text x="136" y="124" fill="#0b1329" font-size="12" font-weight="bold">-</text>
        <text x="176" y="120" fill="#0b1329" font-size="12" font-weight="bold">-</text>
        <text x="108" y="119" fill="#0b1329" font-size="12" font-weight="bold">-</text>
        <text x="75" y="28" fill="#fb7185" font-size="11" font-weight="bold">Thomson Plum Pudding Model</text>
        <text x="85" y="178" fill="#94a3b8" font-size="9">Electrons in a positive sphere</text>
      </svg>
    `,

    // NEW: Temperature Scale Graphic
    tempScale: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0b1329"/>
        <rect x="140" y="30" width="20" height="110" rx="10" stroke="#38bdf8" stroke-width="2.5" fill="rgba(56,189,248,0.08)"/>
        <circle cx="150" cy="148" r="16" fill="#ef4444" stroke="#38bdf8" stroke-width="2.5"/>
        <rect x="146" y="70" width="8" height="78" fill="#ef4444"/>
        <line x1="165" y1="45" x2="180" y2="45" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="165" y1="75" x2="180" y2="75" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="165" y1="105" x2="180" y2="105" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="186" y="49" fill="#f97316" font-size="10" font-weight="bold">100°C</text>
        <text x="186" y="109" fill="#38bdf8" font-size="10" font-weight="bold">0°C</text>
        <text x="40" y="49" fill="#f97316" font-size="10">373 K</text>
        <text x="40" y="109" fill="#38bdf8" font-size="10">273 K</text>
        <text x="80" y="22" fill="#38bdf8" font-size="11" font-weight="bold">Temperature Scale</text>
      </svg>
    `,
    bohr: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0a1020"/>
        <circle cx="150" cy="100" r="22" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="150" cy="100" r="42" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="150" cy="100" r="62" stroke="#334155" stroke-width="1" fill="none"/>
        <circle cx="150" cy="100" r="9" fill="#ef4444"/>
        <circle cx="146" cy="97" r="3" fill="#fca5a5"/>
        <circle cx="154" cy="103" r="3" fill="#fca5a5"/>
        <circle cx="172" cy="100" r="4" fill="#38bdf8"/>
        <circle cx="128" cy="100" r="4" fill="#38bdf8"/>
        <circle cx="150" cy="58" r="4" fill="#38bdf8"/>
        <circle cx="150" cy="142" r="4" fill="#38bdf8"/>
        <circle cx="212" cy="100" r="4" fill="#38bdf8"/>
        <circle cx="106" cy="144" r="4" fill="#38bdf8"/>
        <text x="95" y="28" fill="#38bdf8" font-size="11" font-weight="bold">Bohr Atom Model</text>
        <text x="95" y="180" fill="#94a3b8" font-size="9">Electrons in Energy Shells</text>
      </svg>
    `,
    nuclear: `
      <svg viewBox="0 0 300 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="190" fill="#0a1410"/>
        <path d="M 100 160 Q 110 110 120 70 L 180 70 Q 190 110 200 160 Z" fill="#334155" stroke="#64748b" stroke-width="2"/>
        <circle cx="150" cy="120" r="14" fill="#22c55e" opacity="0.8"/>
        <circle cx="150" cy="120" r="24" stroke="#4ade80" stroke-width="1.5" fill="none"/>
        <path d="M 130 65 Q 125 50 135 40" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 3" fill="none"/>
        <path d="M 170 65 Q 175 50 165 40" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 3" fill="none"/>
        <text x="85" y="28" fill="#4ade80" font-size="11" font-weight="bold">Nuclear Reactor</text>
        <text x="100" y="178" fill="#94a3b8" font-size="9">Fission Chain Reaction</text>
      </svg>
    `,
};

// ─── Thumbnail SVGs ────────────────────────────────────────────────────────────

function WaterCycleThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#dbeafe" />
      <ellipse cx="80" cy="55" rx="50" ry="30" fill="#94a3b8" opacity=".8" />
      <circle cx="190" cy="40" r="28" fill="#fde68a" />
      <rect x="0" y="140" width="280" height="50" fill="#3b82f6" opacity=".5" />
      {[60, 75, 90].map((x, i) => (
        <line key={i} x1={x} y1="80" x2={x - 4} y2="105" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 3" />
      ))}
      <path d="M 60 130 Q 140 80 220 130" stroke="#0ea5e9" strokeWidth="2" fill="none" strokeDasharray="6 4" />
      <text x="140" y="175" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="700">Water Cycle</text>
    </svg>
  );
}

function EvaporationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#ecfdf5" />
      <rect x="30" y="80" width="80" height="70" rx="4" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <text x="70" y="68" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Surface Only</text>
      <rect x="170" y="60" width="80" height="90" rx="4" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <text x="210" y="48" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Bulk Process</text>
      {[45, 60, 75].map((x, i) => <line key={i} x1={x} y1="78" x2={x} y2="55" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 2" />)}
      {[180, 195, 210, 225].map((x, i) => <circle key={i} cx={x} cy={90 + i * 15} r="5" fill="#60a5fa" opacity=".7" />)}
      <text x="70" y="168" textAnchor="middle" fill="#047857" fontSize="10">Evaporation</text>
      <text x="210" y="168" textAnchor="middle" fill="#dc2626" fontSize="10">Boiling</text>
      <text x="140" y="110" textAnchor="middle" fill="#374151" fontSize="14" fontWeight="800">VS</text>
    </svg>
  );
}

function DistillationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#f0f9ff" />
      <ellipse cx="70" cy="150" rx="45" ry="25" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <rect x="62" y="100" width="16" height="52" fill="#93c5fd" stroke="#3b82f6" strokeWidth="1.5" />
      <path d="M 90 110 L 180 70 L 220 90" stroke="#64748b" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="175" y="82" width="50" height="16" rx="8" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
      <ellipse cx="230" cy="150" rx="30" ry="18" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
      <text x="70" y="186" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Flask</text>
      <text x="200" y="76" textAnchor="middle" fill="#374151" fontSize="9">Liebig Condenser</text>
      <text x="140" y="185" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">Distillation Setup</text>
    </svg>
  );
}

function CrystalThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#1e1b4b" />
      <polygon points="140,30 200,80 180,150 100,150 80,80" fill="none" stroke="#818cf8" strokeWidth="3" />
      <polygon points="140,50 185,90 168,140 112,140 95,90" fill="#312e81" opacity=".8" stroke="#a5b4fc" strokeWidth="1.5" />
      <line x1="140" y1="30" x2="140" y2="50" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="200" y1="80" x2="185" y2="90" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="180" y1="150" x2="168" y2="140" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="100" y1="150" x2="112" y2="140" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="80" y1="80" x2="95" y2="90" stroke="#c7d2fe" strokeWidth="1.5" />
      <text x="140" y="174" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="700">Crystal Lattice Grid</text>
    </svg>
  );
}

function VacuumThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#0f172a" />
      <rect x="60" y="50" width="160" height="100" rx="12" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
      <path d="M 100 50 Q 100 20 140 20 Q 180 20 180 50" fill="none" stroke="#06b6d4" strokeWidth="2" />
      <text x="140" y="108" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">Low Pressure</text>
      <text x="140" y="125" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">Chamber</text>
      {[80, 110, 170, 200].map((x, i) => (
        <circle key={i} cx={x} cy={i % 2 === 0 ? 75 : 90} r="4" fill="#38bdf8" opacity=".6" />
      ))}
      <text x="140" y="175" textAnchor="middle" fill="#0ea5e9" fontSize="11" fontWeight="700">Vacuum Evaporation</text>
    </svg>
  );
}

function MixtureThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#ecfdf5" />
      <ellipse cx="90" cy="140" rx="55" ry="30" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
      <rect x="60" y="80" width="60" height="62" rx="4" fill="#86efac" stroke="#16a34a" strokeWidth="2" />
      <ellipse cx="190" cy="140" rx="55" ry="30" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      <rect x="160" y="80" width="60" height="62" rx="4" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
      <text x="90" y="65" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Salt</text>
      <text x="190" y="65" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">Sand</text>
      <path d="M 130 110 Q 140 100 150 110" stroke="#374151" strokeWidth="2" fill="none" />
      <text x="140" y="178" textAnchor="middle" fill="#374151" fontSize="11" fontWeight="700">Mixture Analysis</text>
    </svg>
  );
}

function ChromaThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#f8fafc" />
      <rect x="110" y="20" width="60" height="140" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="115" y="130" width="50" height="6" rx="2" fill="#1d4ed8" />
      <text x="200" y="136" fill="#64748b" fontSize="9">Baseline</text>
      <rect x="115" y="100" width="50" height="5" rx="2" fill="#9333ea" />
      <rect x="115" y="80" width="35" height="5" rx="2" fill="#0ea5e9" />
      <rect x="115" y="60" width="20" height="5" rx="2" fill="#f59e0b" />
      <text x="200" y="104" fill="#64748b" fontSize="9">Solvent Front</text>
      <line x1="110" y1="155" x2="170" y2="155" stroke="#374151" strokeWidth="1.5" />
      <text x="140" y="180" textAnchor="middle" fill="#374151" fontSize="11" fontWeight="700">Paper Chromatography</text>
    </svg>
  );
}

function SublimationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#faf5ff" />
      <rect x="90" y="120" width="100" height="40" rx="6" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="2" />
      <text x="140" y="146" textAnchor="middle" fill="#4c1d95" fontSize="11" fontWeight="700">Solid → Gas</text>
      {[100, 125, 140, 155, 180].map((x, i) => (
        <path key={i} d={`M ${x} 118 Q ${x + 5} 90 ${x} 60`} fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 3" opacity=".7" />
      ))}
      {[95, 130, 160, 185].map((x, i) => (
        <circle key={i} cx={x} cy={50 + i * 8} r="3" fill="#8b5cf6" opacity=".5" />
      ))}
      <text x="140" y="178" textAnchor="middle" fill="#6d28d9" fontSize="11" fontWeight="700">Sublimation Process</text>
    </svg>
  );
}

function MindmapThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#0f172a" />
      <circle cx="140" cy="95" r="28" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" />
      <text x="140" y="99" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Solution</text>
      {[
        [50, 40, "Solute"], [230, 40, "Solvent"], [50, 150, "Concentration"], [230, 150, "Types"],
      ].map(([x, y, label], i) => (
        <g key={i}>
          <line x1="140" y1="95" x2={x as number} y2={y as number} stroke="#3b82f6" strokeWidth="1.5" opacity=".6" />
          <ellipse cx={x as number} cy={y as number} rx="36" ry="18" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">{label as string}</text>
        </g>
      ))}
      <text x="140" y="182" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">Mind Map: Solutions</text>
    </svg>
  );
}

function LabThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#f0fdf4" />
      <rect x="50" y="100" width="50" height="60" rx="6" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
      <ellipse cx="75" cy="100" rx="25" ry="8" fill="#86efac" stroke="#16a34a" strokeWidth="1.5" />
      <rect x="160" y="110" width="30" height="55" rx="3" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <ellipse cx="175" cy="110" rx="15" ry="5" fill="#93c5fd" stroke="#3b82f6" strokeWidth="1.5" />
      <rect x="210" y="120" width="20" height="45" rx="3" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
      <line x1="40" y1="165" x2="240" y2="165" stroke="#374151" strokeWidth="2" />
      <text x="140" y="182" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Virtual Lab Visit</text>
    </svg>
  );
}

function ChemThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#1a0533" />
      <circle cx="140" cy="85" r="30" fill="none" stroke="#a855f7" strokeWidth="2" />
      <circle cx="140" cy="85" r="10" fill="#7c3aed" />
      <ellipse cx="140" cy="85" rx="55" ry="20" fill="none" stroke="#818cf8" strokeWidth="1.5" transform="rotate(30,140,85)" />
      <ellipse cx="140" cy="85" rx="55" ry="20" fill="none" stroke="#818cf8" strokeWidth="1.5" transform="rotate(-30,140,85)" />
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const r = 55; const rad = (deg * Math.PI) / 180;
        const x = 140 + r * Math.cos(rad); const y = 85 + 20 * Math.sin(rad);
        return <circle key={i} cx={x} cy={y} r="4" fill="#c084fc" />;
      })}
      <text x="140" y="160" textAnchor="middle" fill="#d8b4fe" fontSize="14" fontWeight="700">H₂O | NaCl | CO₂</text>
      <text x="140" y="180" textAnchor="middle" fill="#a855f7" fontSize="11">Chemistry Overview</text>
    </svg>
  );
}

// ─── Iframe Modal ─────────────────────────────────────────────────────────────
function IframeModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.92)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 18px", background: "rgba(6,182,212,0.08)", borderBottom: "1px solid rgba(6,182,212,0.2)", backdropFilter: "blur(20px)", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#06b6d4", boxShadow: "0 0 8px #06b6d4" }} />
          <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{title}</span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#475569" }}>· Interactive Simulation</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a href={url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "7px 14px", textDecoration: "none" }}>Open in new tab ↗</a>
          <button onClick={onClose} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#f87171", background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 6, padding: "7px 14px", cursor: "pointer" }}>✕ Close</button>
        </div>
      </div>
      <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" style={{ flex: 1, border: "none", width: "100%", height: "100%" }} allow="fullscreen" />
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function SimulationsSection({ onBack, isAdmin: _isAdmin = false }: { onBack: () => void; isAdmin?: boolean }) {
  const [active, setActive] = useState<{ url: string; title: string } | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(SIMS.map((s) => s.category.split(" /")[0].trim())))];
  const filtered = SIMS.filter((s) => {
    const matchCat = filter === "All" || s.category.includes(filter);
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", paddingTop: 58 }}>
      <style>{`
        @keyframes cardEntrance { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .sim-thumb svg { width: 100%; height: 100%; display: block; }
      `}</style>
      {active && <IframeModal url={active.url} title={active.title} onClose={() => setActive(null)} />}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* Back + header */}
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#475569", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, cursor: "pointer", marginBottom: 28, display: "flex", alignItems: "center", gap: 6 }}>
          ← Back to Dashboard
        </button>

        <div style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#06b6d4", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
            Section 1 · Simulations & Animations
          </div>
          <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "#f8f8ff", margin: "0 0 10px", lineHeight: 1.05 }}>
            Interactive Science Models
          </h1>
          <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 15, color: "#64748b", margin: 0 }}>
            Class 9 Science — open animated practicals. Click to run inside the page or open in a new tab.
          </p>
        </div>

        {/* Search + filter */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search simulations..."
            style={{ flex: "1 1 220px", maxWidth: 320, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "10px 14px", color: "#f9fafb", fontSize: 13, fontFamily: "'Outfit',sans-serif", outline: "none", boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", background: filter === cat ? "#06b6d4" : "rgba(255,255,255,0.05)", color: filter === cat ? "#000" : "#64748b", transition: "all 0.15s" }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery grid — dark card style matching e-portfolio */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 22 }}>
          {filtered.map((sim, idx) => (
            <div key={sim.id}
              style={{ background: "#0d1117", borderRadius: 18, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 10px 30px rgba(0,0,0,0.4)", transition: "transform 0.3s ease, box-shadow 0.3s ease", animation: `cardEntrance 0.4s ease ${idx * 0.05}s both` }}
              onMouseEnter={(e) => { const el = e.currentTarget; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 16px 40px rgba(0,229,255,0.2)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)"; }}
              onClick={() => setActive({ url: simUrl(sim.file), title: sim.title })}
            >
              {/* Thumbnail */}
              <div className="sim-thumb" style={{ width: "100%", height: 190, position: "relative", overflow: "hidden", background: "#eef7ff" }}>
                {sim.thumb ?? <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: THUMBS[sim.html as string] || "" }} />}
              </div>
              {/* Card content */}
              <div style={{ padding: 16, background: "#0d1117" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8, lineHeight: 1.3, fontFamily: "'Outfit',sans-serif" }}>
                  {sim.title}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                  <span style={{ fontSize: 13, color: "#94a3b8", fontFamily: "'Outfit',sans-serif" }}>Class 9th Science Model</span>
                  <span style={{ background: "#0284c7", color: "#fff", padding: "5px 12px", borderRadius: 8, fontWeight: 600, fontSize: 11, letterSpacing: "0.3px", fontFamily: "'Outfit',sans-serif" }}>
                    3D Simulation
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
                               }
