import type { ProjectArtTheme } from '../data/portfolioData';

interface GenerativeProjectArtProps {
  theme: ProjectArtTheme;
  className?: string;
}

export function GenerativeProjectArt({ theme, className = '' }: GenerativeProjectArtProps) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#050507] ${className}`}
      aria-hidden="true"
    >
      {theme === 'portfolio-grid' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="pg-glow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#050507" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="400" fill="#050507" />
          <rect width="640" height="400" fill="url(#pg-glow)" />
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            <path d="M80 0V400M160 0V400M240 0V400M320 0V400M400 0V400M480 0V400M560 0V400" />
            <path d="M0 80H640M0 160H640M0 240H640M0 320H640" />
          </g>
          <rect x="64" y="56" width="512" height="288" rx="14" fill="#0B0E14" stroke="rgba(255,255,255,0.12)" />
          <rect x="88" y="84" width="180" height="18" rx="4" fill="#2563EB" fillOpacity="0.85" />
          <rect x="88" y="118" width="260" height="12" rx="4" fill="rgba(248,250,252,0.22)" />
          <rect x="88" y="140" width="220" height="12" rx="4" fill="rgba(148,163,184,0.2)" />
          <rect x="88" y="176" width="112" height="36" rx="8" fill="#2563EB" />
          <rect x="404" y="84" width="144" height="184" rx="12" fill="#10141D" stroke="#3B82F6" strokeOpacity="0.45" />
          <circle cx="476" cy="154" r="34" stroke="#06B6D4" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M250 250L264 256L256 260L253 268L250 250Z" fill="#06B6D4" />
          <path d="M350 218L364 224L356 228L353 236L350 218Z" fill="#3B82F6" />
        </svg>
      )}

      {theme === 'arcane-webgl' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="arcane-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#2563EB" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#050507" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="400" fill="#050507" />
          <rect width="640" height="400" fill="url(#arcane-glow)" />
          <ellipse cx="320" cy="272" rx="188" ry="44" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.5" />
          <ellipse cx="320" cy="272" rx="140" ry="30" stroke="#06B6D4" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="8 6" />
          <ellipse cx="320" cy="200" rx="120" ry="26" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="320" cy="128" rx="82" ry="18" stroke="#06B6D4" strokeOpacity="0.7" strokeWidth="1.5" />
          <polygon points="320,66 378,128 320,190 262,128" stroke="#3B82F6" strokeWidth="1.8" fill="#2563EB" fillOpacity="0.12" />
          <polygon points="320,92 356,128 320,164 284,128" stroke="#06B6D4" strokeWidth="1.2" />
          <line x1="320" y1="54" x2="320" y2="334" stroke="#06B6D4" strokeOpacity="0.3" strokeDasharray="4 4" />
          <text x="32" y="42" fill="#06B6D4" fontSize="11" fontFamily="JetBrains Mono, monospace" opacity="0.85">
            THREE.JS // ARCANE RUNE TOWER
          </text>
        </svg>
      )}

      {theme === 'privacy-shield' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="priv-glow" cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050507" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="400" fill="#050507" />
          <rect width="640" height="400" fill="url(#priv-glow)" />
          <g stroke="rgba(255,255,255,0.06)">
            <circle cx="320" cy="200" r="136" />
            <circle cx="320" cy="200" r="96" strokeDasharray="5 5" stroke="#2563EB" strokeOpacity="0.45" />
          </g>
          <path
            d="M320 96L400 128V194C400 247 366 289 320 306C274 289 240 247 240 194V128L320 96Z"
            fill="#0B0E14"
            stroke="#10B981"
            strokeWidth="2"
          />
          <path d="M294 202L312 220L348 182" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="48" y="40" width="166" height="34" rx="8" fill="#0B0E14" stroke="rgba(255,255,255,0.1)" />
          <text x="64" y="61" fill="#10B981" fontSize="11" fontFamily="JetBrains Mono, monospace">
            DNT: RESPECTED
          </text>
          <rect x="424" y="322" width="174" height="34" rx="8" fill="#0B0E14" stroke="rgba(255,255,255,0.1)" />
          <text x="440" y="343" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono, monospace">
            CLAIM: admin == true
          </text>
        </svg>
      )}

      {theme === 'cv-pipeline' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <rect width="640" height="400" fill="#050507" />
          <g stroke="rgba(255,255,255,0.05)">
            <path d="M0 100H640M0 200H640M0 300H640" />
            <path d="M160 0V400M320 0V400M480 0V400" />
          </g>
          <rect x="116" y="74" width="168" height="252" rx="10" fill="#0B0E14" stroke="#3B82F6" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="138" y="102" width="84" height="10" rx="3" fill="#3B82F6" />
          <rect x="138" y="124" width="124" height="7" rx="2" fill="rgba(248,250,252,0.25)" />
          <rect x="138" y="140" width="110" height="7" rx="2" fill="rgba(148,163,184,0.2)" />
          <rect x="138" y="172" width="124" height="48" rx="6" fill="#10141D" stroke="rgba(255,255,255,0.08)" />
          <rect x="138" y="236" width="124" height="62" rx="6" fill="#10141D" stroke="rgba(255,255,255,0.08)" />
          <path d="M294 200H346" stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="320" cy="200" r="14" fill="#0B0E14" stroke="#06B6D4" strokeWidth="1.5" />
          <path d="M316 196L324 200L316 204V196Z" fill="#06B6D4" />
          <rect x="356" y="96" width="170" height="208" rx="10" fill="#0B0E14" stroke="#06B6D4" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="380" y="138" fill="#F8FAFC" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            A4 PDF READY
          </text>
          <text x="380" y="164" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            smoke.py :: PASS
          </text>
          <rect x="380" y="192" width="120" height="8" rx="4" fill="#10B981" fillOpacity="0.7" />
          <rect x="380" y="214" width="96" height="8" rx="4" fill="#2563EB" fillOpacity="0.7" />
          <rect x="380" y="236" width="108" height="8" rx="4" fill="#06B6D4" fillOpacity="0.7" />
        </svg>
      )}

      {theme === 'dsa-graph' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <rect width="640" height="400" fill="#050507" />
          <g stroke="#2563EB" strokeOpacity="0.45" strokeWidth="2">
            <line x1="320" y1="92" x2="196" y2="188" />
            <line x1="320" y1="92" x2="444" y2="188" />
            <line x1="196" y1="188" x2="128" y2="294" />
            <line x1="196" y1="188" x2="264" y2="294" />
            <line x1="444" y1="188" x2="376" y2="294" />
            <line x1="444" y1="188" x2="512" y2="294" />
          </g>
          {[
            { cx: 320, cy: 92, label: 'O(log n)', color: '#06B6D4' },
            { cx: 196, cy: 188, label: 'Stack', color: '#3B82F6' },
            { cx: 444, cy: 188, label: 'Queue', color: '#3B82F6' },
            { cx: 128, cy: 294, label: '01', color: '#8B5CF6' },
            { cx: 264, cy: 294, label: '02', color: '#2563EB' },
            { cx: 376, cy: 294, label: '03', color: '#2563EB' },
            { cx: 512, cy: 294, label: '04', color: '#06B6D4' },
          ].map((node) => (
            <g key={`${node.cx}-${node.cy}`}>
              <circle cx={node.cx} cy={node.cy} r="28" fill="#0B0E14" stroke={node.color} strokeWidth="2" />
              <text
                x={node.cx}
                y={node.cy + 4}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
          <text x="32" y="42" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono, monospace">
            IT-301 // CẤU TRÚC DỮ LIỆU &amp; GIẢI THUẬT
          </text>
        </svg>
      )}

      {theme === 'api-matrix' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
          <rect width="640" height="400" fill="#050507" />
          <rect x="76" y="72" width="488" height="256" rx="14" fill="#0B0E14" stroke="rgba(255,255,255,0.1)" />
          <circle cx="104" cy="98" r="5" fill="#EF4444" />
          <circle cx="122" cy="98" r="5" fill="#F59E0B" />
          <circle cx="140" cy="98" r="5" fill="#10B981" />
          <line x1="76" y1="120" x2="564" y2="120" stroke="rgba(255,255,255,0.08)" />
          <text x="104" y="160" fill="#06B6D4" fontSize="13" fontFamily="JetBrains Mono, monospace">
            GET /api/v1/sessions?range=ss1..ss9
          </text>
          <text x="104" y="194" fill="#10B981" fontSize="13" fontFamily="JetBrains Mono, monospace">
            HTTP/1.1 200 OK · application/json
          </text>
          <text x="104" y="232" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono, monospace">
            {'{ "runtime": "Python", "modules": 9, "status": "verified" }'}
          </text>
          <rect x="104" y="262" width="136" height="32" rx="8" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" />
          <text x="122" y="282" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono, monospace">
            REST PAYLOAD OK
          </text>
        </svg>
      )}
    </div>
  );
}
