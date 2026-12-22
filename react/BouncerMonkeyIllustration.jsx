import React from 'react';

export default function BouncerMonkeyIllustration() {
  return (
    <div className="bouncer-monkey-stage" aria-hidden="true">
      <svg className="bouncer-monkey-svg" viewBox="0 0 240 206" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bouncerDoorGlowDark" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#475569" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#334155" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="bouncerDoorGlowLight" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#e2e8f0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.92" />
          </radialGradient>
          <linearGradient id="bouncerGoldPost" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ca8a04" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="75%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#a16207" />
          </linearGradient>
        </defs>

        {/* Halo de escenario y puerta de entrada detrás del portero */}
        <circle cx="120" cy="98" r="88" className="bouncer-monkey-halo" />

        {/* Arco de entrada VIP detrás de la cuerda roja y del mono */}
        <g className="bouncer-entrance">
          <path
            d="M72 184 L72 68 A48 48 0 0 1 168 68 L168 184 Z"
            className="bouncer-door-frame"
          />
          <path
            d="M79 184 L79 70 A41 41 0 0 1 161 70 L161 184 Z"
            className="bouncer-door-inner"
          />
          <ellipse cx="120" cy="40" rx="18" ry="4.5" className="bouncer-door-lamp" />
          <line x1="66" y1="184" x2="174" y2="184" className="bouncer-door-threshold" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Sombra de piso */}
        <ellipse cx="120" cy="187" rx="64" ry="8" className="bouncer-floor-shadow" />

        {/* Dos postes dorados y cordón rojo de entrada VIP detrás del mono */}
        <g className="bouncer-vip-rope">
          <path d="M29 124 Q120 158 211 124" stroke="#7f1d1d" strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <path d="M29 123 Q120 157 211 123" stroke="#dc2626" strokeWidth="5.8" strokeLinecap="round" fill="none" />
          <path d="M33 122 Q120 154 207 122" stroke="#fca5a5" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" fill="none" />

          {/* Poste izquierdo */}
          <ellipse cx="26" cy="184" rx="12" ry="4" fill="#a16207" />
          <path d="M16 184 Q26 177 36 184 Z" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1" />
          <rect x="23.2" y="114" width="5.6" height="68" rx="2.8" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1.1" />
          <rect x="21.5" y="120" width="9" height="4" rx="1.8" fill="#eab308" stroke="#a16207" strokeWidth="1" />
          <circle cx="26" cy="111" r="6.2" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1.1" />
          <circle cx="24.2" cy="109" r="1.8" fill="#fef9c3" opacity="0.85" />
          <circle cx="30" cy="123" r="2.6" fill="#facc15" stroke="#a16207" strokeWidth="1" />

          {/* Poste derecho */}
          <ellipse cx="214" cy="184" rx="12" ry="4" fill="#a16207" />
          <path d="M204 184 Q214 177 224 184 Z" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1" />
          <rect x="211.2" y="114" width="5.6" height="68" rx="2.8" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1.1" />
          <rect x="209.5" y="120" width="9" height="4" rx="1.8" fill="#eab308" stroke="#a16207" strokeWidth="1" />
          <circle cx="214" cy="111" r="6.2" fill="url(#bouncerGoldPost)" stroke="#a16207" strokeWidth="1.1" />
          <circle cx="212.2" cy="109" r="1.8" fill="#fef9c3" opacity="0.85" />
          <circle cx="210" cy="123" r="2.6" fill="#facc15" stroke="#a16207" strokeWidth="1" />
        </g>

        {/* Cola moviéndose suavemente */}
        <path
          className="bouncer-tail"
          d="M154 136 C178 130 187 106 172 97 C164 92 157 99 163 106"
          stroke="#854d27"
          strokeWidth="7.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Piernas y zapatos de vestir */}
        <g className="bouncer-legs">
          <path d="M97 134 L92 177 L108 177 L114 136 Z" fill="#182132" stroke="#475569" strokeWidth="1.2" />
          <path d="M84 177 Q84 186 99 186 L110 186 Q112 179 107 176 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.1" />
          <path d="M89 180 Q96 178 103 180" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />

          <path d="M126 136 L131 176 L147 176 L143 134 Z" fill="#182132" stroke="#475569" strokeWidth="1.2" />
          <g className="bouncer-tapping-foot">
            <path d="M130 176 L148 176 Q158 179 158 185 L130 186 Q127 182 130 176 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.1" />
            <path d="M142 179 Q149 178 154 181" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g className="bouncer-tap-lines">
            <path d="M161 172 Q166 176 164 181" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M166 169 Q172 175 169 183" stroke="#f87171" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          </g>
        </g>

        {/* Torso musculoso en esmoquin */}
        <g className="bouncer-torso">
          <ellipse cx="72" cy="97" rx="15" ry="13.5" fill="#182132" stroke="#475569" strokeWidth="1.3" />
          <ellipse cx="168" cy="97" rx="15" ry="13.5" fill="#182132" stroke="#475569" strokeWidth="1.3" />
          <path
            d="M67 86 Q120 75 173 86 L162 137 Q120 144 78 137 Z"
            fill="#182132"
            stroke="#475569"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M103 82 L120 125 L137 82 Z" fill="#f8fafc" />
          <line x1="120" y1="91" x2="120" y2="124" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="120" cy="104" r="1.7" fill="#1e293b" />
          <circle cx="120" cy="114" r="1.7" fill="#1e293b" />
          <path d="M103 82 L88 94 L100 103 L94 108 L120 127 L110 96 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M137 82 L152 94 L140 103 L146 108 L120 127 L130 96 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M139 104 L151 100 L148 107 L138 108 Z" fill="#ef4444" />
          <path d="M120 87 L107 80.5 L107 93.5 Z" fill="#090d16" stroke="#64748b" strokeWidth="1" strokeLinejoin="round" />
          <path d="M120 87 L133 80.5 L133 93.5 Z" fill="#090d16" stroke="#64748b" strokeWidth="1" strokeLinejoin="round" />
          <rect x="117" y="83.5" width="6" height="7" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="0.9" />
        </g>

        {/* Brazo izquierdo sosteniendo la libretita por el borde izquierdo */}
        <g className="bouncer-notepad-arm">
          <path d="M66 97 C50 107 47 123 56 130" stroke="#182132" strokeWidth="17" strokeLinecap="round" fill="none" />
          <path d="M56 130 C61 128 65 120 68 111" stroke="#182132" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M63 113 L73 116" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />

          <g transform="translate(70, 86) rotate(-8)">
            <rect x="0" y="5" width="30" height="37" rx="3.5" fill="#334155" stroke="#0f172a" strokeWidth="1.3" />
            <rect x="9.5" y="1" width="11" height="6" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
            <rect x="4" y="9" width="22" height="29" rx="1.5" fill="#f8fafc" />
            <line x1="8" y1="15" x2="22" y2="15" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="20.5" x2="20" y2="20.5" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="26" x2="18" y2="26" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <path d="M18.5 29.5 L23.5 34.5 M23.5 29.5 L18.5 34.5" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

            <ellipse cx="-2" cy="25" rx="5.2" ry="8.5" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.2" />
            <rect x="-4" y="12.5" width="4.4" height="9" rx="2.2" transform="rotate(14 -4 12.5)" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
            <rect x="-1" y="18.2" width="7.4" height="3.8" rx="1.9" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
            <rect x="-0.8" y="22.1" width="7.8" height="3.8" rx="1.9" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
            <rect x="-1" y="26" width="7.3" height="3.7" rx="1.85" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
            <rect x="-1.2" y="29.8" width="6.4" height="3.4" rx="1.7" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
          </g>
        </g>

        {/* Brazo derecho haciendo gesto de "no, no, no" con el dedo índice */}
        <g className="bouncer-nope-arm">
          <path d="M174 97 C191 105 197 120 189 127" stroke="#182132" strokeWidth="17" strokeLinecap="round" fill="none" />
          <g className="bouncer-nope-forearm">
            <path d="M189 126 C192 112 195 97 194 84" stroke="#182132" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M189 86 L199 86" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
            <g className="bouncer-nope-hand">
              <rect x="185.5" y="56" width="5.2" height="20" rx="2.6" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.2" />
              <ellipse cx="194" cy="81" rx="8.5" ry="6" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.2" />
              <rect x="191" y="72.5" width="4.4" height="8" rx="2.2" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
              <rect x="195.4" y="73" width="4.2" height="7.5" rx="2.1" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
              <rect x="199.4" y="74.2" width="3.8" height="6.5" rx="1.9" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
              <rect x="184.5" y="77.5" width="10.5" height="4.6" rx="2.3" transform="rotate(-12 184.5 77.5)" fill="#f5d0a9" stroke="#854d27" strokeWidth="1.1" />
            </g>
          </g>
        </g>

        {/* Cabeza con movimiento sutil natural, auricular de seguridad y lentes oscuros */}
        <g className="bouncer-head">
          <circle cx="84" cy="54" r="13.5" fill="#9a5b32" />
          <circle cx="84" cy="54" r="8" fill="#f5d0a9" />
          <circle cx="156" cy="54" r="13.5" fill="#9a5b32" />
          <circle cx="156" cy="54" r="8" fill="#f5d0a9" />

          <circle cx="153" cy="56" r="3" fill="#0f172a" stroke="#64748b" strokeWidth="0.8" />
          <path d="M154 59 C160 65 152 70 157 76 C160 80 152 84 150 88" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" fill="none" />

          <ellipse cx="120" cy="54" rx="34" ry="30" fill="#9a5b32" />
          <path
            d="M111 25 C113 15 124 15 123 25 C129 18 137 22 130 28"
            stroke="#854d27"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <ellipse cx="107" cy="50" rx="15" ry="13" fill="#f5d0a9" />
          <ellipse cx="133" cy="50" rx="15" ry="13" fill="#f5d0a9" />
          <ellipse cx="120" cy="66" rx="22" ry="14" fill="#f5d0a9" />

          <path d="M94 38.5 Q104 37 113 39.5" stroke="#5c3419" strokeWidth="3" strokeLinecap="round" />
          <path d="M127 38.5 Q136 32.5 146 36.5" stroke="#5c3419" strokeWidth="3" strokeLinecap="round" />

          <path d="M87 47 L93 47 M117 48 Q120 46 123 48 M147 47 L153 47" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <rect x="92" y="42" width="25" height="15" rx="5.5" fill="#090d16" stroke="#475569" strokeWidth="1.6" />
          <rect x="123" y="42" width="25" height="15" rx="5.5" fill="#090d16" stroke="#475569" strokeWidth="1.6" />
          <path d="M97 45 L102 54 M102 45 L105 50" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M128 45 L133 54 M133 45 L136 50" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />

          <ellipse cx="117" cy="61" rx="2" ry="1.4" fill="#6b3e21" />
          <ellipse cx="123" cy="61" rx="2" ry="1.4" fill="#6b3e21" />
          <path d="M110 71 Q120 67 131 72" stroke="#5c3419" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </div>
  );
}
