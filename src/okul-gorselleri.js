// Original street and character sprites shared by the game and its cover.
export const schoolArt = String.raw`<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#73cdf9"/><stop offset=".63" stop-color="#adeaff"/><stop offset="1" stop-color="#fffacc"/></linearGradient>
  <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#a9c6fb"/><stop offset=".62" stop-color="#ffdbb1"/><stop offset="1" stop-color="#ffecaa"/></linearGradient>
  <linearGradient id="walk" x2="0" y2="1"><stop stop-color="#ecceb0"/><stop offset=".17" stop-color="#ffe6c4"/><stop offset="1" stop-color="#f4d9ba"/></linearGradient>
  <linearGradient id="asphalt" x2="0" y2="1"><stop stop-color="#526384"/><stop offset=".18" stop-color="#617294"/><stop offset=".8" stop-color="#667796"/><stop offset="1" stop-color="#556783"/></linearGradient>
  <linearGradient id="redTile" x2=".1" y2="1"><stop stop-color="#ff9860"/><stop offset=".48" stop-color="#f66747"/><stop offset="1" stop-color="#de4f43"/></linearGradient>
  <linearGradient id="glass" x2=".3" y2="1"><stop stop-color="#4485bc"/><stop offset="1" stop-color="#9fe5f4"/></linearGradient>
  <linearGradient id="leaf" x2=".4" y2="1"><stop stop-color="#b6e95e"/><stop offset=".6" stop-color="#76ca4e"/><stop offset="1" stop-color="#42a94d"/></linearGradient>
  <linearGradient id="leaf2" x2="0" y2="1"><stop stop-color="#56db94"/><stop offset="1" stop-color="#149676"/></linearGradient>
  <pattern id="paving" width="96" height="48" patternUnits="userSpaceOnUse">
    <path d="M0 0H96M0 24H96M0 0V24M48 24V48" stroke="#ae8c76" stroke-width="1.5" opacity=".31"/>
    <path d="M1 1H96M1 25H96" stroke="#fff6d9" stroke-width="1.5" opacity=".65"/>
    <path d="M35 11h6m17 26h10m-44-6h2" stroke="#d0a37d" stroke-width="2" stroke-linecap="round" opacity=".34"/>
  </pattern>
  <pattern id="kerb" width="48" height="8" patternUnits="userSpaceOnUse"><rect width="48" height="8" fill="#fffcdf"/><path d="M0 0v8" stroke="#c2b496" stroke-width="3"/></pattern>
  <pattern id="slates" width="17" height="10" patternUnits="userSpaceOnUse"><path d="M0 8q8 3 17 0" fill="none" stroke="#a63835" stroke-opacity=".45" stroke-width="1.6"/></pattern>
  <pattern id="picket" width="14" height="30" patternUnits="userSpaceOnUse"><path d="M1 30V7L7 1l6 6v23" fill="#fff5da" stroke="#b09d7c"/><path d="M2 8v19" stroke="white" stroke-width="2"/></pattern>
  <pattern id="ridges" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#d19027"/></pattern>
  <g id="sun"><g stroke="#fff3ad" stroke-linecap="round" stroke-width="5">
    <path d="M0-32v-8M32 0h8M0 32v8M-32 0h-8M23 23l6 6M-23-23l-6-6M-23 23l-6 6M23-23l6-6"/></g>
    <circle r="25" fill="#ffdd50" stroke="#fff6bd" stroke-width="4"/><path d="M-16-6q3-10 14-11" stroke="#fffaac" stroke-width="5" stroke-linecap="round" fill="none"/>
  </g>
  <g id="cloud"><path d="M2 30Q-4 17 14 13Q19-2 36 4Q56-13 72 10Q88 8 94 23Q108 22 109 31Q58 36 2 30" fill="#dbf5ff"/><path d="M1 26Q-1 14 15 12Q21-4 35 2Q55-19 72 7Q89 6 95 20Q109 21 109 27Z" fill="#fffdf6"/></g>
  <g id="swallow" fill="none" stroke="#397298" stroke-linecap="round" stroke-width="2.5"><path d="M0 0q7-1 11 6q3-7 10-6"/></g>
  <g id="flower" stroke-width="4.5" stroke-linecap="round"><path stroke="#fffadb" d="M-4-1l8 2M-1 4l2-8M-3-3l6 6m-6 0 6-6"/><circle r="2.6" fill="#ffb32c"/></g>
  <g id="bush">
    <path d="M0 0q-4-22 21-20q11-24 34-8Q71-36 80-16Q100-19 101 0Z" fill="#218565"/>
    <path d="M0-3q-2-20 19-18Q31-48 56-30q19-7 24 12Q96-18 98-6q-11 4-17-3q-11 10-27-1q-9 6-20 0Q17-2 14-9Z" fill="url(#leaf)"/>
    <path d="M27-24q7-11 19-6m14 4q6-1 9 2M7-14l5-2" stroke="#cff278" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
  <g id="tree">
    <ellipse cy="-1" rx="35" ry="7" fill="#246a62" opacity=".2"/>
    <path d="M-10 0q6-10 5-44L-22-62l6-3 14 13v-21h10l-1 29 16-16 4 6L7-32Q6-9 14 0Z" fill="#995841" stroke="#6b4842" stroke-width="2"/>
    <path d="M0-33v25" stroke="#d79458" stroke-width="3" stroke-linecap="round"/>
    <path d="M-30-51Q-57-55-45-84Q-49-106-29-112Q-17-137 9-128Q38-130 39-105Q55-91 45-77Q50-49 24-49Q10-30-13-45Q-22-42-30-51Z" stroke="#238060" stroke-width="3" fill="#219966"/>
    <path d="M-37-66Q-58-81-41-99Q-39-114-24-117Q-15-138 9-129Q33-129 33-107Q52-97 40-76Q34-56 16-64Q-3-46-20-63Q-30-59-37-66" fill="url(#leaf)"/>
    <path d="M-33-102q2-10 15-11q6-13 20-9m-12 32q8-10 15-9m-40 22 5 4" fill="none" stroke="#def980" stroke-width="5" stroke-linecap="round"/>
    <path d="M-12-56q8 3 17-3m20-11 8-5" stroke="#4eb043" stroke-width="4" stroke-linecap="round" fill="none"/>
  </g>
  <g id="pine">
    <path d="M0-49V0" stroke="#83504a" stroke-width="10"/><path d="M-26-25L0-116 26-25Q0-2-26-25" fill="#197b6c"/>
    <path d="M-24-39 0-119 24-39Q0-17-24-39" fill="url(#leaf2)"/><path d="M-17-62Q-3-52 15-62" fill="none" stroke="#208e61" stroke-width="5"/>
  </g>
  <g id="window">
    <rect width="29" height="35" rx="4" fill="url(#glass)" stroke="#85503d" stroke-width="3"/>
    <path d="M2 14L14 2h10L2 24zm12 19 13-14v6l-8 8z" fill="#ecfeff" opacity=".46"/>
    <path d="M14.5 2v31M2 15h25" stroke="#fff6d9" stroke-width="3"/>
    <rect x="-4" y="33" width="37" height="6" rx="2" fill="#fff8db" stroke="#bd825d" stroke-width="1.6"/>
  </g>
  <g id="planter">
    <path d="M-21-16h42L17 0h-34Z" fill="#e56c4d" stroke="#983f37" stroke-width="2"/>
    <path d="M-21-13q-8-10 4-12q7-9 16-2q15-10 21 1q8 3 2 13" fill="#399353"/>
    <use href="#flower" x="-13" y="-23"/><circle cx="-1" cy="-27" r="5" fill="#ff6e8b"/><circle cx="12" cy="-23" r="5" fill="#ffd943"/>
    <rect x="-23" y="-16" width="46" height="5" rx="2" fill="#ffaa6f"/>
  </g>
  <g id="house" stroke-linejoin="round">
    <rect x="-67" y="-86" width="134" height="86" rx="3" fill="#ffcf78" stroke="#9b6446" stroke-width="3"/>
    <path d="M-67-81H67V-69H-67" fill="#a95036" opacity=".3"/>
    <rect x="33" y="-128" width="19" height="42" fill="#d96447" stroke="#984437" stroke-width="3"/>
    <rect x="30" y="-132" width="25" height="8" rx="2" fill="#ffb274" stroke="#984437" stroke-width="3"/>
    <path d="M-79-80L-49-119H48L78-80Z" fill="url(#redTile)" stroke="#913e3e" stroke-width="3"/>
    <path d="M-79-80L-49-119H48L78-80Z" fill="url(#slates)"/>
    <path d="M-76-79H76" stroke="#983e3e" stroke-width="8" stroke-linecap="round"/>
    <path d="M-45-3v-79L0-121 45-82v79" fill="#ffefba" stroke="#cd895e" stroke-width="3"/>
    <path d="M-51-79 0-127 51-79" stroke="#a14241" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M-51-82 0-130 51-82" stroke="#fc7950" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cy="-86" r="13" fill="url(#glass)" stroke="#ad6343" stroke-width="3"/>
    <path d="M0-98v24m-12-12h24" stroke="#fff4cf" stroke-width="3"/>
    <path d="M-17-1v-47a17 17 0 0 1 34 0v47" fill="#3485a9" stroke="#555473" stroke-width="4"/>
    <rect x="-9" y="-50" width="18" height="17" rx="6" fill="#a6ecff"/><circle cx="10" cy="-22" r="3" fill="#ffe262"/>
    <use href="#window" x="-57" y="-58"/><use href="#window" x="28" y="-58"/>
    <use href="#planter" transform="translate(-44 -6) scale(.78)"/><use href="#planter" transform="translate(44 -6) scale(.78)"/>
    <rect x="-25" y="-6" width="50" height="8" rx="2" fill="#efb578" stroke="#945b45" stroke-width="2"/>
    <path d="M-26 1H26L38 21H-38Z" fill="#ffe2b1"/>
  </g>
  <g id="school" stroke-linejoin="round">
    <rect x="-102" y="-99" width="204" height="99" rx="4" fill="#ffd583" stroke="#975548" stroke-width="3"/>
    <path d="M-103-96h206v9h-206zm1 85h204V0h-204z" fill="#d58650"/>
    <path d="M-108-97l13-22H95l14 22Z" stroke="#a3403d" stroke-width="3" fill="url(#redTile)"/>
    <path d="M-108-97l13-22H95l14 22Z" fill="url(#slates)"/>
    <path d="M-101-47H101" stroke="#ffefae" stroke-width="6"/>
    <g transform="translate(-91 -83) scale(.74)"><use href="#window"/><use href="#window" x="36"/><use href="#window" x="181"/><use href="#window" x="217"/>
      <use href="#window" y="59"/><use href="#window" x="36" y="59"/><use href="#window" x="181" y="59"/><use href="#window" x="217" y="59"/></g>
    <path d="M-38 0v-116L0-145l38 29V0" fill="#ffefa9" stroke="#a75d48" stroke-width="3"/>
    <path d="M-45-111L0-147l45 36" fill="none" stroke="#a8423e" stroke-width="12" stroke-linecap="round"/>
    <path d="M-45-114L0-150l45 36" fill="none" stroke="#ff7253" stroke-width="7" stroke-linecap="round"/>
    <circle cy="-106" r="17" fill="#fffef5" stroke="#394869" stroke-width="4"/>
    <path d="M0-118v12l9 5" stroke="#37476a" fill="none" stroke-width="3" stroke-linecap="round"/>
    <rect x="-34" y="-82" width="68" height="26" rx="6" fill="#245a9b" stroke="#fff8dd" stroke-width="2"/>
    <text x="0" y="-62" font-size="18" font-weight="900" fill="#fff" font-family="system-ui,sans-serif" text-anchor="middle">OKUL</text>
    <rect x="-22" y="-48" width="44" height="46" rx="3" fill="#37749a" stroke="#374462" stroke-width="3"/>
    <path d="M-18-43h15v26h-15zm21 0h15v26H3z" fill="url(#glass)"/><path d="M0-46v43" stroke="#fff8dc" stroke-width="2"/>
    <path d="M-31-7h62v7h-62Z" fill="#ddd2bf" stroke="#a88669" stroke-width="2"/>
    <path d="M-32 1H32L44 22H-44Z" fill="#ffe4b5"/>
    <path d="M59-119v-54" stroke="#596886" stroke-width="3"/><circle cx="59" cy="-173" r="3" fill="#ffb245"/>
    <path d="M60-169q11-7 23-2t20 1v27q-9 4-20-1t-23 2z" fill="#e83d46"/>
    <path d="M80-166a9 9 0 1 0 0 16a7.2 7.2 0 1 1 0-16" fill="white"/><path d="m78-158 9-3-5 8v-10l5 8Z" fill="white"/>
  </g>
  <g id="bench" stroke="#764739" stroke-linecap="round" stroke-width="3" stroke-linejoin="round">
    <ellipse cy="1" rx="42" ry="6" fill="#945d35" opacity=".2" stroke="none"/>
    <path d="M-30-36V0m60-36V0" stroke="#354863" stroke-width="6"/>
    <rect x="-38" y="-39" width="76" height="10" rx="3" fill="#d98c4a"/><rect x="-38" y="-26" width="76" height="9" rx="3" fill="#efab58"/><path d="M-40-9l4-7H36l4 7v3H-40Z" fill="#f9c96c"/>
  </g>
  <g id="lamp">
    <path d="M0 0V-88q0-17 14-17h9" fill="none" stroke="#394869" stroke-width="5"/>
    <path d="M-6 0l3-19H3L6 0" fill="#465774"/>
    <path d="M12-97l3 14h13l3-14Z" stroke="#3c4867" fill="#fff0a5" stroke-width="3"/>
    <path d="M7-97q14-20 29 0Z" fill="#29527a"/><circle cx="21" cy="-109" r="3" fill="#3c4867"/>
  </g>
  <g id="signal">
    <ellipse cy="1" rx="14" ry="4" fill="#805d54" opacity=".22"/>
    <path d="M0 1v-34" stroke="#374863" stroke-width="6"/><path d="M-7 0l3-9h8l3 9" fill="#3b4c67"/>
    <rect x="-15" y="-83" width="30" height="56" rx="8" fill="#283751" stroke="#203049" stroke-width="2.8"/>
    <path d="M-11-76q2-4 7-4h11" fill="none" stroke="#637997" stroke-width="2.5" stroke-linecap="round"/>
    <circle cy="-66" r="10.5" fill="var(--stop,#ff554d)"/><circle cy="-42" r="10.5" fill="var(--go,#49617a)"/>
    <path d="M-5-66H5" stroke="var(--stopMark,white)" stroke-width="3.5" stroke-linecap="round"/>
    <g fill="var(--goMark,#70809b)" stroke="var(--goMark,#70809b)"><circle cx="1" cy="-48" r="1.8"/><path d="M0-45l-1 4-4 5m2-7 3-2 4 4m-5 0 4 5" stroke-linecap="round" fill="none" stroke-width="2.2"/></g>
  </g>
  <g id="crossSign">
    <path d="M0 0v-51" stroke="#465575" stroke-width="5"/><rect x="-17" y="-61" width="34" height="34" rx="4" fill="#286bc5" stroke="white" stroke-width="2"/>
    <path d="M-14-33 0-57 14-33Z" fill="#fff"/><path d="M-6-35H5m-8-3 5-8 3 4m-3-3-6 3m5 1 3 4" fill="none" stroke="#26364d" stroke-width="2"/><circle cx="2" cy="-49" r="2" fill="#26364d"/>
  </g>
  <g id="satchel" stroke="#24385c" stroke-width="3" stroke-linejoin="round">
    <path d="M-9-15v-7q10-8 18 0v7" stroke-width="5" fill="none"/>
    <rect x="-20" y="-17" width="40" height="42" rx="12" fill="#2361b9"/>
    <rect x="-17" y="-17" width="34" height="35" rx="10" fill="#378af2"/>
    <path d="M-15-7q1-7 9-7H6" fill="none" stroke="#7bcbff" stroke-linecap="round"/>
    <path d="M-19 4h-5v12q0 4 5 4h2m36-16h5v12q0 4-5 4h-2" fill="#fbad35"/>
    <rect x="-13" y="4" width="26" height="16" rx="5" fill="#ff7555"/>
    <path d="M-11 10h22" stroke-width="2.5"/><path d="M4 10v4" stroke="white" stroke-linecap="round" stroke-width="2.5"/>
    <path d="M0-12l2 4 5 .6-3.5 3.5 1 4.5L0-2-4.5.6l1-4.5L-7-7.4-2-8Z" fill="#fff8ac" stroke="none"/>
  </g>
  <g id="jacket" stroke="#5c3a36" stroke-width="2.8" stroke-linejoin="round">
    <path d="M-14-13q-2-13 14-13t14 13l-4 9h-20Z" fill="#ffb531"/>
    <ellipse cy="-16" rx="9" ry="6" fill="#ce6328"/><path d="M-11-17l-9 4-7 25 9 4 4-10v18h28V6l4 10 9-4-7-25-9-4L0-9Z" fill="#ffbf30"/>
    <path d="M-14 17h28v6h-28Zm-13-5 9 4 1-5-8-4zm54 0-9 4-1-5 8-4z" fill="#f28724" stroke-width="1.6"/>
    <path d="M-13-6h26m-26 8h26M-13 11h26" fill="none" stroke="#e88924" stroke-width="2"/>
    <path d="M0-9v32m-11-12 6-4m16 4-6-4" stroke-width="2"/><path d="M-17-9l-3 9m27-9h4" stroke="#fff092" stroke-linecap="round"/>
  </g>
  <g id="shoe" stroke="#273255" stroke-width="2.7">
    <path d="M-5-21H5L4-5h-8Z" fill="#2f68b3"/><path d="M-5-9H4Q11-8 10-2L8 0H-5Q-7-3-5-9" fill="#ef5753"/>
    <path d="M-4-3H8" stroke="white" stroke-width="2.4"/>
  </g>
  <g id="ali" stroke="#3c3041" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <g class="legL"><use href="#shoe" x="-7"/></g><g class="legR"><use href="#shoe" x="6"/></g>
    <g class="body">
      <g class="wearBag"><use href="#satchel" transform="translate(-14 -28) rotate(-9) scale(.59)"/></g>
      <path d="M-11-36Q-16-35-17-23l6 1v7h23v-9l6 1q0-12-8-15Z" fill="#30b6aa"/>
      <path d="M-9-24H9" stroke="#e6fff0" stroke-width="4"/>
      <path d="M-17-25q-4 7 1 9t6-8m23-1q-2 7 4 7t1-9" fill="#ffbd83"/>
      <g class="wearCoat">
        <path d="M-12-36Q-25-39-14-45H9q10 3 4 9l2 4 5 10-8 3v4q-10 4-25 0l1-5-8-3q0-9 8-13Z" fill="#ffbd2f"/>
        <path d="M-12-18Q0-15 11-18" stroke="#df7429" stroke-width="3"/>
        <path d="M-11-30l-1 9m22-9 2 10M4-35v19" stroke-width="2"/>
        <path d="M-18-29l3-3M8-31v3" stroke="#fff7ac" stroke-width="3.5"/>
        <path d="M-13-39q10 7 25 1l-1 5q-12 6-24-1Z" fill="#f15c4e" stroke-width="2"/>
      </g>
      <g class="wearBag"><path d="M-9-36q-5 12 0 18" fill="none" stroke="#213963" stroke-width="6"/><path d="M-9-34q-4 10 0 15" stroke="#4997ff" fill="none" stroke-width="3"/></g>
      <g class="head">
        <path d="M-18-57q2-19 22-19 21 0 20 24Q23-34 3-35q-21-1-21-22" fill="#ffbd82"/>
        <path d="M-13-49q2-16 21-17t14 18q-3 11-16 10Q-6-38-13-49" fill="#ffda9f" stroke="none"/>
        <path d="M-14-48q-11-4-10-17q-5-4 0-10l4 3q-4-9 6-12l3 5q6-12 19-7l-3 5q14-5 20 8l-5 1q11 5 5 13l-5 3q-4-2-5-8Q8-57 1-61l2-5q-5 8-13 8l1 10Z" fill="#633a32"/>
        <path d="M-19-68q3-7 9-7m4 0q9-7 18-1" stroke="#a3653b" stroke-width="4" fill="none"/>
        <path d="M-11-54q-8-6-10 2t11 8" fill="#ffbb88"/>
        <path d="M-15-51l2 1" stroke="#e48363" stroke-width="2"/>
        <ellipse cx="-3" cy="-46" rx="4.5" ry="2.2" fill="#fa9478" stroke="none"/><ellipse cx="19" cy="-46" rx="3" ry="2" fill="#fa9478" stroke="none"/>
        <path class="eyes" d="M2-54v3m14-3v3" stroke="#372938" stroke-width="4.4"/>
        <path d="M6-45q4 4 8-1" fill="none" stroke-width="2.2"/>
      </g>
    </g>
  </g>
  <g id="dog" stroke="#563740" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <g class="tail"><path d="M-17-18q-18 1-13-15q3-5 6 2l7 6" fill="#e88732"/><path d="M-29-28q-1-6 2-3" stroke="#fff6dc" stroke-width="4"/></g>
    <path d="M-19-13v7q-1 7 9 5l2-8 14 2 1 5q6 3 10-1l-2-13" fill="#f9c17b"/>
    <path d="M-23-14q-1-15 17-12l18-3 2 19q-14 6-29 2Q-22-8-23-14" fill="#df7934"/>
    <path d="M0-14q-3 12 7 13l3-3 1-11" fill="#fff6df"/>
    <path d="M1-28 14-18" stroke="#2756a0" stroke-width="7"/>
    <path d="M-1-26q-8-9-4-21q2-4 13 6 6-2 10 0 10-11 11-5l-1 14q9 16-7 20Q5-9-1-26" fill="#f6a546"/>
    <path d="M3-25q7 2 11-12q3 11 14 10 6 14-11 14Q4-14 3-25" fill="#fff6df" stroke="none"/>
    <path d="M-2-42v9l6-5m22-4-6 5 5 3" stroke="none" fill="#ed745d"/>
    <path d="M8-31v2m16-2v2" stroke-width="4.2"/>
    <path d="M13-25q4-3 8-1l-4 4Z" fill="#42313c"/>
    <path d="M14-20q3 4 7 0" fill="none" stroke-width="1.9"/>
    <path d="M16-18q2 8 4-1" stroke="#dc5262" stroke-width="3"/>
    <circle cy="-16" cx="3" r="3.2" fill="#ffde4c" stroke-width="1.3"/>
  </g>
  <g id="paw" fill="currentColor"><circle cx="4" cy="9" r="2.6"/><circle cx="9" cy="5" r="2.6"/><circle cx="15" cy="5" r="2.6"/><circle cx="20" cy="9" r="2.6"/><path d="M5 17q7-14 14 0 2 7-7 4-9 3-7-4"/></g>
  <g id="car" stroke="#293857" stroke-width="3" stroke-linejoin="round">
    <ellipse cy="-1" rx="60" ry="7" fill="#263650" opacity=".32" stroke="none"/>
    <path d="M-57-13v-14q0-7 9-9l11-15q4-6 14-6H8q9 0 27 22L51-31q8 2 7 18l-4 5H-52Z" fill="currentColor"/>
    <path d="M-40-34l9-14q2-3 8-3h13v17zm36 0v-17H7q6 0 20 17Z" fill="url(#glass)" stroke-width="2.5"/>
    <path d="M-34-36l10-13h7l-9 13zm33 0 7-13h4l-5 13z" fill="#d7fbff" stroke="none" opacity=".65"/>
    <rect x="-55" y="-16" width="110" height="7" rx="3" fill="#354966" stroke-width="1.5"/>
    <path d="M-49-29h89" stroke="#fff" stroke-opacity=".44" stroke-width="3" stroke-linecap="round"/>
    <path d="M-7-31v15m4-8h7" stroke-width="2"/>
    <path d="M45-26h10v7H45z" fill="#fff9bc" stroke-width="1.5"/>
    <path d="M-56-28h7v9h-7z" fill="#ff5a51" stroke-width="1.5"/>
    <g fill="#273758"><circle cx="-34" cy="-11" r="12"/><circle cx="34" cy="-11" r="12"/></g>
    <g fill="#c9e6ef" stroke="#647291" stroke-width="3"><circle cx="-34" cy="-11" r="6"/><circle cx="34" cy="-11" r="6"/></g>
  </g>
  <g id="bus" stroke="#364158" stroke-width="3" stroke-linejoin="round">
    <ellipse cy="0" rx="72" ry="7" fill="#263650" opacity=".32" stroke="none"/>
    <path d="M-68-9v-49q0-12 10-12H36q9 0 12 8l6 27 11 3q5 2 5 10v13Z" fill="#ffbe32"/>
    <path d="M-66-23H48M-62-64h99" stroke="#fff0a2" stroke-width="4"/>
    <rect x="-61" y="-58" width="76" height="26" rx="3" fill="url(#glass)"/><path d="M-42-58v26m19-26v26M-4-58v26" stroke-width="4"/>
    <path d="M21-58h19l7 26H21Z" fill="url(#glass)"/>
    <path d="M-67-18H65" stroke-width="4"/><path d="M60-25h8" stroke="#ffffd0" stroke-width="5"/>
    <g fill="#273758"><circle cx="-43" cy="-10" r="12"/><circle cx="44" cy="-10" r="12"/></g>
    <path d="M-43-10h.1m87 0h.1" stroke="#d8e6e6" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g id="cone" stroke="#934739" stroke-width="2">
    <path d="M-11-5l8-29h6l8 29Z" fill="#ff7b3f"/>
    <path d="M-6-23H6l2 9H-8Z" fill="#fff9df" stroke="none"/>
    <rect x="-15" y="-6" width="30" height="6" rx="2" fill="#eb5428"/>
  </g>
  <g id="barrier" stroke-linejoin="round" stroke-linecap="round">
    <ellipse rx="43" ry="7" fill="#906248" opacity=".23"/>
    <path d="M-23 0v-44m46 44v-44" stroke="#504455" stroke-width="7"/>
    <rect x="-36" y="-38" width="72" height="20" rx="3" fill="#fff8dc" stroke="#844641" stroke-width="2"/>
    <path d="M-34-20l13-16h12l-13 16Zm23 0 13-16h12L1-20Zm23 0 13-16h9v4L24-20Z" fill="#ed5547"/>
    <g fill="#ffcb36" stroke="#bf5527" stroke-width="2"><circle cx="-23" cy="-45" r="5.5"/><circle cx="23" cy="-45" r="5.5"/></g>
  </g>
  <g id="puddle">
    <path d="M-42-1q-5-11 15-10Q-7-24 13-12Q45-14 39-4Q55 11 20 9Q-7 19-23 9Q-47 9-42-1" fill="#6cc4e4" stroke="#3284af" stroke-width="2.5"/>
    <path d="M-26-3q7-4 16-3m14 10q7 2 15-1m6-9h4" fill="none" stroke="#e9fdff" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g id="bike" stroke-linejoin="round" fill="none" stroke-linecap="round">
    <ellipse rx="44" ry="6" fill="#865740" opacity=".23"/>
    <g stroke="#384964" stroke-width="4"><circle cx="22" cy="-14" r="14"/><circle cx="-22" cy="-14" r="14"/>
      <path d="M-14-38h13m10-7h10v5" /></g>
    <path d="M-8-36 0-14h-22l13-16h24L0-14m22 0L12-43" stroke="#b53640" stroke-width="5"/>
    <path d="M-8-36 0-14h-22l13-16h24L0-14m22 0L12-43" stroke="#fc674e" stroke-width="2.5"/>
  </g>
  <g id="ball">
    <ellipse rx="15" ry="4" fill="#78543a" opacity=".23"/>
    <circle cy="-14" r="14" stroke="#253955" stroke-width="2" fill="#fff"/>
    <path fill="#254670" d="m-6-16 6-5 6 5-2 7h-8Zm-8 0 4 3-2 6m26-9-4 3 2 6M-3-28h6l-3 4M-8-5l5 4-5-1M8-5 3-1l5-1"/>
  </g>
  <g id="crate">
    <ellipse rx="27" ry="5" fill="#936239" opacity=".27"/>
    <path d="M-24-32l7-8H19l5 8v30h-48Z" fill="#cf8248" stroke="#794339" stroke-width="2"/>
    <path d="M-23-30h45m-45 11h45m-45 11h45" stroke="#ffbc68" stroke-width="4"/>
    <path d="M-18-33v31m36-31v31" stroke="#874434" stroke-width="5"/>
    <g stroke="#9a4937" stroke-width="1.5"><circle cx="-12" cy="-37" r="8" fill="#ff6255"/><circle cy="-40" r="8" fill="#f7c84d"/><circle cx="12" cy="-37" r="8" fill="#f95246"/></g>
    <path d="M-1-45q1-9 11-7 1 7-11 7" fill="#428558"/>
  </g>
  <g id="gateArrow">
    <path d="M-15-7L0 2 15-7" stroke="#168175" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-15-8L0 1 15-8" stroke="#ecff96" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</defs>`;

// Level three, walking along the lower pavement towards the second crossing.
export const schoolPreviewSvg = String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="536" viewBox="0 0 1120 536">
<title>Ömer Ali Okul Yolunda · Bahçedeki dost</title>
${schoolArt}
<rect x="0" y="0" width="1120" height="220" rx="0" fill="url(#sky)"/><use href="#sun" transform="translate(690 50) scale(0.87)" /><use href="#cloud" transform="translate(-30 18) scale(0.8)" /><use href="#cloud" transform="translate(206 33) scale(0.93)" /><use href="#cloud" transform="translate(478 16) scale(0.62)" /><use href="#cloud" transform="translate(757 48) scale(0.87)" /><use href="#cloud" transform="translate(1040 21) scale(0.7)" /><use href="#swallow" transform="translate(384 45) scale(0.8)" /><use href="#swallow" transform="translate(408 35) scale(0.63)" /><use href="#swallow" transform="translate(890 41) scale(0.72)" /><ellipse cx="0" cy="198" rx="188" ry="97" fill="#83d8c5"/><ellipse cx="180" cy="198" rx="188" ry="113" fill="#83d8c5"/><ellipse cx="360" cy="198" rx="188" ry="97" fill="#83d8c5"/><ellipse cx="540" cy="198" rx="188" ry="113" fill="#83d8c5"/><ellipse cx="720" cy="198" rx="188" ry="97" fill="#83d8c5"/><ellipse cx="900" cy="198" rx="188" ry="113" fill="#83d8c5"/><ellipse cx="1080" cy="198" rx="188" ry="97" fill="#83d8c5"/><ellipse cx="1260" cy="198" rx="188" ry="113" fill="#83d8c5"/><rect x="0" y="132" width="43" height="50" rx="3" fill="#eff9db"/><rect x="31" y="135" width="12" height="50" rx="0" fill="#a2dbce"/><rect x="5" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="5" y="157" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="14" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="14" y="157" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="23" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="23" y="157" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="47" y="123" width="43" height="59" rx="3" fill="#eff9db"/><rect x="78" y="126" width="12" height="59" rx="0" fill="#a2dbce"/><rect x="52" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="52" y="148" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="61" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="61" y="148" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="70" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="70" y="148" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="94" y="114" width="43" height="68" rx="3" fill="#eff9db"/><rect x="125" y="117" width="12" height="68" rx="0" fill="#a2dbce"/><rect x="99" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="99" y="139" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="108" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="108" y="139" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="117" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="117" y="139" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="141" y="105" width="43" height="77" rx="3" fill="#eff9db"/><rect x="172" y="108" width="12" height="77" rx="0" fill="#a2dbce"/><rect x="146" y="113" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="146" y="130" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="155" y="113" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="155" y="130" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="164" y="113" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="164" y="130" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="188" y="96" width="43" height="86" rx="3" fill="#eff9db"/><rect x="219" y="99" width="12" height="86" rx="0" fill="#a2dbce"/><rect x="193" y="104" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="193" y="121" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="202" y="104" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="202" y="121" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="211" y="104" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="211" y="121" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="235" y="130" width="43" height="52" rx="3" fill="#eff9db"/><rect x="266" y="133" width="12" height="52" rx="0" fill="#a2dbce"/><rect x="240" y="138" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="240" y="155" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="249" y="138" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="249" y="155" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="258" y="138" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="258" y="155" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="282" y="121" width="43" height="61" rx="3" fill="#eff9db"/><rect x="313" y="124" width="12" height="61" rx="0" fill="#a2dbce"/><rect x="287" y="129" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="287" y="146" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="296" y="129" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="296" y="146" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="305" y="129" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="305" y="146" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="329" y="112" width="43" height="70" rx="3" fill="#eff9db"/><rect x="360" y="115" width="12" height="70" rx="0" fill="#a2dbce"/><rect x="334" y="120" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="334" y="137" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="343" y="120" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="343" y="137" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="352" y="120" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="352" y="137" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="376" y="103" width="43" height="79" rx="3" fill="#eff9db"/><rect x="407" y="106" width="12" height="79" rx="0" fill="#a2dbce"/><rect x="381" y="111" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="381" y="128" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="390" y="111" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="390" y="128" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="399" y="111" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="399" y="128" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="423" y="94" width="43" height="88" rx="3" fill="#eff9db"/><rect x="454" y="97" width="12" height="88" rx="0" fill="#a2dbce"/><rect x="428" y="102" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="428" y="119" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="437" y="102" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="437" y="119" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="446" y="102" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="446" y="119" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="470" y="128" width="43" height="54" rx="3" fill="#eff9db"/><rect x="501" y="131" width="12" height="54" rx="0" fill="#a2dbce"/><rect x="475" y="136" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="475" y="153" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="484" y="136" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="484" y="153" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="493" y="136" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="493" y="153" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="517" y="119" width="43" height="63" rx="3" fill="#eff9db"/><rect x="548" y="122" width="12" height="63" rx="0" fill="#a2dbce"/><rect x="522" y="127" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="522" y="144" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="531" y="127" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="531" y="144" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="540" y="127" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="540" y="144" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="564" y="110" width="43" height="72" rx="3" fill="#eff9db"/><rect x="595" y="113" width="12" height="72" rx="0" fill="#a2dbce"/><rect x="569" y="118" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="569" y="135" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="578" y="118" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="578" y="135" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="587" y="118" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="587" y="135" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="611" y="101" width="43" height="81" rx="3" fill="#eff9db"/><rect x="642" y="104" width="12" height="81" rx="0" fill="#a2dbce"/><rect x="616" y="109" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="616" y="126" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="625" y="109" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="625" y="126" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="634" y="109" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="634" y="126" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="658" y="92" width="43" height="90" rx="3" fill="#eff9db"/><rect x="689" y="95" width="12" height="90" rx="0" fill="#a2dbce"/><rect x="663" y="100" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="663" y="117" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="672" y="100" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="672" y="117" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="681" y="100" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="681" y="117" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="705" y="126" width="43" height="56" rx="3" fill="#eff9db"/><rect x="736" y="129" width="12" height="56" rx="0" fill="#a2dbce"/><rect x="710" y="134" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="710" y="151" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="719" y="134" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="719" y="151" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="728" y="134" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="728" y="151" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="752" y="117" width="43" height="65" rx="3" fill="#eff9db"/><rect x="783" y="120" width="12" height="65" rx="0" fill="#a2dbce"/><rect x="757" y="125" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="757" y="142" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="766" y="125" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="766" y="142" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="775" y="125" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="775" y="142" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="799" y="108" width="43" height="74" rx="3" fill="#eff9db"/><rect x="830" y="111" width="12" height="74" rx="0" fill="#a2dbce"/><rect x="804" y="116" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="804" y="133" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="813" y="116" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="813" y="133" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="822" y="116" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="822" y="133" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="846" y="99" width="43" height="83" rx="3" fill="#eff9db"/><rect x="877" y="102" width="12" height="83" rx="0" fill="#a2dbce"/><rect x="851" y="107" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="851" y="124" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="860" y="107" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="860" y="124" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="869" y="107" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="869" y="124" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="893" y="90" width="43" height="92" rx="3" fill="#eff9db"/><rect x="924" y="93" width="12" height="92" rx="0" fill="#a2dbce"/><rect x="898" y="98" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="898" y="115" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="907" y="98" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="907" y="115" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="916" y="98" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="916" y="115" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="940" y="124" width="43" height="58" rx="3" fill="#eff9db"/><rect x="971" y="127" width="12" height="58" rx="0" fill="#a2dbce"/><rect x="945" y="132" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="945" y="149" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="954" y="132" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="954" y="149" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="963" y="132" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="963" y="149" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="987" y="115" width="43" height="67" rx="3" fill="#eff9db"/><rect x="1018" y="118" width="12" height="67" rx="0" fill="#a2dbce"/><rect x="992" y="123" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="992" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1001" y="123" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1001" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1010" y="123" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1010" y="140" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1034" y="106" width="43" height="76" rx="3" fill="#eff9db"/><rect x="1065" y="109" width="12" height="76" rx="0" fill="#a2dbce"/><rect x="1039" y="114" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1039" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1048" y="114" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1048" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1057" y="114" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1057" y="131" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1081" y="97" width="43" height="85" rx="3" fill="#eff9db"/><rect x="1112" y="100" width="12" height="85" rx="0" fill="#a2dbce"/><rect x="1086" y="105" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1086" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1095" y="105" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1095" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1104" y="105" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="1104" y="122" width="5" height="9" rx="1" fill="#a2d1d1"/><rect x="0" y="158" width="1120" height="46" rx="0" fill="#78be62"/><use href="#bush" transform="translate(-40 168) scale(1.2)" /><use href="#bush" transform="translate(46 168) scale(1.2)" /><use href="#bush" transform="translate(132 168) scale(1.2)" /><use href="#bush" transform="translate(218 168) scale(1.2)" /><use href="#bush" transform="translate(304 168) scale(1.2)" /><use href="#bush" transform="translate(390 168) scale(1.2)" /><use href="#bush" transform="translate(476 168) scale(1.2)" /><use href="#bush" transform="translate(562 168) scale(1.2)" /><use href="#bush" transform="translate(648 168) scale(1.2)" /><use href="#bush" transform="translate(734 168) scale(1.2)" /><use href="#bush" transform="translate(820 168) scale(1.2)" /><use href="#bush" transform="translate(906 168) scale(1.2)" /><use href="#bush" transform="translate(992 168) scale(1.2)" /><use href="#bush" transform="translate(1078 168) scale(1.2)" /><rect x="0" y="170" width="1120" height="27" rx="0" fill="#aeda64"/><rect x="0" y="167" width="1120" height="5" rx="0" fill="#fff5d8"/><rect x="0" y="181" width="1120" height="4" rx="0" fill="#fff5d8"/><rect x="0" y="160" width="1120" height="30" rx="0" fill="url(#picket)"/><use href="#pine" transform="translate(0 184) scale(0.53)" /><use href="#tree" transform="translate(99 184) scale(0.758)" /><use href="#pine" transform="translate(198 184) scale(0.7010000000000001)" /><use href="#tree" transform="translate(297 184) scale(0.644)" /><use href="#pine" transform="translate(396 184) scale(0.5870000000000001)" /><use href="#tree" transform="translate(495 184) scale(0.53)" /><use href="#pine" transform="translate(594 184) scale(0.758)" /><use href="#tree" transform="translate(693 184) scale(0.7010000000000001)" /><use href="#pine" transform="translate(792 184) scale(0.644)" /><use href="#tree" transform="translate(891 184) scale(0.5870000000000001)" /><use href="#pine" transform="translate(990 184) scale(0.53)" /><use href="#tree" transform="translate(1089 184) scale(0.758)" /><use href="#tree" transform="translate(9 188) scale(1.04)" /><use href="#tree" transform="translate(209 187) scale(0.78)" /><use href="#tree" transform="translate(888 186) scale(1.06)" /><use href="#tree" transform="translate(1113 188) scale(0.87)" /><use href="#tree" transform="translate(443 187) scale(0.82)" /><use href="#pine" transform="translate(672 183) scale(0.86)" /><use href="#bench" transform="translate(560 186) scale(1.1)" /><use href="#lamp" transform="translate(628 190) scale(0.88)" /><use href="#bush" transform="translate(397 194) scale(0.95)" /><use href="#bush" transform="translate(661 194) scale(0.86)" /><use href="#flower" transform="translate(421 176) scale(0.76)" /><use href="#flower" transform="translate(682 180) scale(0.72)" /><use href="#house" transform="translate(110 177) scale(1)" /><use href="#school" transform="translate(1010 177) scale(1)" /><use href="#lamp" transform="translate(248 190) scale(0.88)" /><use href="#bush" transform="translate(-23 195) scale(0.95)" /><use href="#bush" transform="translate(157 195) scale(0.93)" /><use href="#bush" transform="translate(873 195) scale(0.88)" /><use href="#bush" transform="translate(1056 196) scale(0.92)" /><use href="#flower" transform="translate(15 178) scale(0.73)" /><use href="#flower" transform="translate(43 178) scale(0.73)" /><use href="#flower" transform="translate(179 178) scale(0.73)" /><use href="#flower" transform="translate(221 178) scale(0.73)" /><use href="#flower" transform="translate(899 178) scale(0.73)" /><use href="#flower" transform="translate(1078 178) scale(0.73)" /><rect x="0" y="197" width="1120" height="5" rx="0" fill="#c9ae8d"/><rect x="0" y="201" width="1120" height="92" rx="0" fill="url(#walk)"/><rect x="0" y="201" width="1120" height="92" rx="0" fill="url(#paving)"/><rect x="0" y="292" width="1120" height="124" rx="0" fill="url(#asphalt)"/><rect x="0" y="291" width="1120" height="7" rx="0" fill="url(#kerb)"/><rect x="0" y="298" width="1120" height="6" rx="0" fill="#384863"/><rect x="0" y="409" width="1120" height="8" rx="0" fill="url(#kerb)"/><rect x="0" y="417" width="1120" height="102" rx="0" fill="url(#walk)"/><rect x="0" y="417" width="1120" height="102" rx="0" fill="url(#paving)"/><rect x="0" y="514" width="1120" height="22" rx="0" fill="#8ed455"/><use href="#bush" transform="translate(-20 550) scale(0.87)" /><use href="#flower" transform="translate(7 529) scale(0.75)" /><use href="#bush" transform="translate(58 550) scale(0.975)" /><use href="#flower" transform="translate(85 529) scale(0.75)" /><use href="#bush" transform="translate(136 550) scale(0.905)" /><use href="#flower" transform="translate(163 529) scale(0.75)" /><use href="#bush" transform="translate(214 550) scale(1.01)" /><use href="#flower" transform="translate(241 529) scale(0.75)" /><use href="#bush" transform="translate(292 550) scale(0.94)" /><use href="#flower" transform="translate(319 529) scale(0.75)" /><use href="#bush" transform="translate(370 550) scale(0.87)" /><use href="#flower" transform="translate(397 529) scale(0.75)" /><use href="#bush" transform="translate(448 550) scale(0.975)" /><use href="#flower" transform="translate(475 529) scale(0.75)" /><use href="#bush" transform="translate(526 550) scale(0.905)" /><use href="#flower" transform="translate(553 529) scale(0.75)" /><use href="#bush" transform="translate(604 550) scale(1.01)" /><use href="#flower" transform="translate(631 529) scale(0.75)" /><use href="#bush" transform="translate(682 550) scale(0.94)" /><use href="#flower" transform="translate(709 529) scale(0.75)" /><use href="#bush" transform="translate(760 550) scale(0.87)" /><use href="#flower" transform="translate(787 529) scale(0.75)" /><use href="#bush" transform="translate(838 550) scale(0.975)" /><use href="#flower" transform="translate(865 529) scale(0.75)" /><use href="#bush" transform="translate(916 550) scale(0.905)" /><use href="#flower" transform="translate(943 529) scale(0.75)" /><use href="#bush" transform="translate(994 550) scale(1.01)" /><use href="#flower" transform="translate(1021 529) scale(0.75)" /><use href="#bush" transform="translate(1072 550) scale(0.94)" /><use href="#flower" transform="translate(1099 529) scale(0.75)" /><rect x="12" y="421" width="200" height="84" rx="14" fill="#b19676"/><rect x="12" y="417" width="200" height="83" rx="14" fill="#fff7cf"/><rect x="16" y="421" width="192" height="74" rx="12" fill="#9ad458"/><use href="#flower" transform="translate(26 432) scale(0.65)" /><use href="#flower" transform="translate(51 432) scale(0.65)" /><use href="#flower" transform="translate(76 432) scale(0.65)" /><use href="#flower" transform="translate(101 432) scale(0.65)" /><use href="#flower" transform="translate(126 432) scale(0.65)" /><use href="#flower" transform="translate(151 432) scale(0.65)" /><use href="#flower" transform="translate(176 432) scale(0.65)" /><use href="#bush" transform="translate(27 490) scale(0.79)" /><use href="#bush" transform="translate(100 490) scale(0.79)" /><use href="#flower" transform="translate(38 479) scale(0.73)" /><use href="#flower" transform="translate(76 479) scale(0.73)" /><use href="#flower" transform="translate(114 479) scale(0.73)" /><use href="#flower" transform="translate(152 479) scale(0.73)" /><use href="#flower" transform="translate(190 479) scale(0.73)" /><use href="#tree" transform="translate(64 477) scale(0.66)" /><use href="#tree" transform="translate(168 477) scale(0.59)" /><rect x="380" y="205" width="360" height="84" rx="14" fill="#b19676"/><rect x="380" y="201" width="360" height="83" rx="14" fill="#fff7cf"/><rect x="384" y="205" width="352" height="74" rx="12" fill="#9ad458"/><use href="#flower" transform="translate(394 216) scale(0.65)" /><use href="#flower" transform="translate(419 216) scale(0.65)" /><use href="#flower" transform="translate(444 216) scale(0.65)" /><use href="#flower" transform="translate(469 216) scale(0.65)" /><use href="#flower" transform="translate(494 216) scale(0.65)" /><use href="#flower" transform="translate(519 216) scale(0.65)" /><use href="#flower" transform="translate(544 216) scale(0.65)" /><use href="#flower" transform="translate(569 216) scale(0.65)" /><use href="#flower" transform="translate(594 216) scale(0.65)" /><use href="#flower" transform="translate(619 216) scale(0.65)" /><use href="#flower" transform="translate(644 216) scale(0.65)" /><use href="#flower" transform="translate(669 216) scale(0.65)" /><use href="#flower" transform="translate(694 216) scale(0.65)" /><use href="#flower" transform="translate(719 216) scale(0.65)" /><use href="#bush" transform="translate(395 274) scale(0.79)" /><use href="#bush" transform="translate(468 274) scale(0.79)" /><use href="#bush" transform="translate(541 274) scale(0.79)" /><use href="#bush" transform="translate(614 274) scale(0.79)" /><use href="#bush" transform="translate(687 274) scale(0.48)" /><use href="#flower" transform="translate(406 263) scale(0.73)" /><use href="#flower" transform="translate(444 263) scale(0.73)" /><use href="#flower" transform="translate(482 263) scale(0.73)" /><use href="#flower" transform="translate(520 263) scale(0.73)" /><use href="#flower" transform="translate(558 263) scale(0.73)" /><use href="#flower" transform="translate(596 263) scale(0.73)" /><use href="#flower" transform="translate(634 263) scale(0.73)" /><use href="#flower" transform="translate(672 263) scale(0.73)" /><use href="#flower" transform="translate(710 263) scale(0.73)" /><use href="#tree" transform="translate(473.6 261) scale(0.66)" /><use href="#tree" transform="translate(660.8 261) scale(0.59)" /><use href="#bench" transform="translate(560 252) scale(0.86)" /><rect x="908" y="421" width="200" height="84" rx="14" fill="#b19676"/><rect x="908" y="417" width="200" height="83" rx="14" fill="#fff7cf"/><rect x="912" y="421" width="192" height="74" rx="12" fill="#9ad458"/><use href="#flower" transform="translate(922 432) scale(0.65)" /><use href="#flower" transform="translate(947 432) scale(0.65)" /><use href="#flower" transform="translate(972 432) scale(0.65)" /><use href="#flower" transform="translate(997 432) scale(0.65)" /><use href="#flower" transform="translate(1022 432) scale(0.65)" /><use href="#flower" transform="translate(1047 432) scale(0.65)" /><use href="#flower" transform="translate(1072 432) scale(0.65)" /><use href="#bush" transform="translate(923 490) scale(0.79)" /><use href="#bush" transform="translate(996 490) scale(0.79)" /><use href="#flower" transform="translate(934 479) scale(0.73)" /><use href="#flower" transform="translate(972 479) scale(0.73)" /><use href="#flower" transform="translate(1010 479) scale(0.73)" /><use href="#flower" transform="translate(1048 479) scale(0.73)" /><use href="#flower" transform="translate(1086 479) scale(0.73)" /><use href="#tree" transform="translate(960 477) scale(0.66)" /><use href="#tree" transform="translate(1064 477) scale(0.59)" /><rect x="12" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="68" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="124" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="180" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="404" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="460" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="516" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="572" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="628" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="684" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="908" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="964" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="1020" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="1076" y="354" width="28" height="4" rx="2" fill="#e1ecf3"/><rect x="231" y="292" width="130" height="12" rx="0" fill="#f7d9aa"/><rect x="231" y="409" width="130" height="10" rx="0" fill="#f7d9aa"/><rect x="240" y="280" width="112" height="11" rx="2" fill="#ffcf4b"/><rect x="240" y="280" width="112" height="11" rx="0" fill="url(#ridges)"/><rect x="240" y="416" width="112" height="11" rx="2" fill="#ffcf4b"/><rect x="240" y="416" width="112" height="11" rx="0" fill="url(#ridges)"/><rect x="246" y="305" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="316.85" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="328.7" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="340.55" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="352.4" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="364.25" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="376.1" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="387.95" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="246" y="399.8" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="220" y="361" width="5" height="42" rx="1" fill="#edefdf"/><rect x="367" y="307" width="5" height="43" rx="1" fill="#edefdf"/><use href="#signal" transform="translate(229 285) scale(0.92)" class="light"/><use href="#signal" transform="translate(363 435) scale(0.88)" class="light"/><rect x="759" y="292" width="130" height="12" rx="0" fill="#f7d9aa"/><rect x="759" y="409" width="130" height="10" rx="0" fill="#f7d9aa"/><rect x="768" y="280" width="112" height="11" rx="2" fill="#ffcf4b"/><rect x="768" y="280" width="112" height="11" rx="0" fill="url(#ridges)"/><rect x="768" y="416" width="112" height="11" rx="2" fill="#ffcf4b"/><rect x="768" y="416" width="112" height="11" rx="0" fill="url(#ridges)"/><rect x="774" y="305" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="316.85" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="328.7" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="340.55" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="352.4" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="364.25" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="376.1" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="387.95" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="774" y="399.8" width="100" height="7.8" rx="1.7" fill="#f7f4df"/><rect x="748" y="361" width="5" height="42" rx="1" fill="#edefdf"/><rect x="895" y="307" width="5" height="43" rx="1" fill="#edefdf"/><use href="#signal" transform="translate(757 285) scale(0.92)" class="light"/><use href="#signal" transform="translate(891 435) scale(0.88)" class="light"/>
<g transform="translate(-90.0 347)" color="#2e93ed"><g transform="scale(-0.8 .8)"><use href="#car"/></g></g><g transform="translate(438.0 347)" color="#fb8756"><g transform="scale(-0.8 .8)"><use href="#bus"/></g></g><g transform="translate(966.0 347)" color="#14b9b0"><g transform="scale(-0.8 .8)"><use href="#car"/></g></g><g transform="translate(1494.0 347)" color="#f15b49"><g transform="scale(-0.8 .8)"><use href="#car"/></g></g><g transform="translate(1738.0 403)" color="#f15b49"><g transform="scale(0.8 .8)"><use href="#car"/></g></g><g transform="translate(154.0 403)" color="#2e93ed"><g transform="scale(0.8 .8)"><use href="#car"/></g></g><g transform="translate(682.0 403)" color="#fb8756"><g transform="scale(0.8 .8)"><use href="#car"/></g></g><g transform="translate(1210.0 403)" color="#14b9b0"><g transform="scale(0.8 .8)"><use href="#car"/></g></g>
<g transform="translate(824 441) scale(1 -1)"><ellipse rx="41" ry="13" fill="#00956e" opacity=".18"/><g class="floaty"><use href="#gateArrow" transform="translate(0 -1) scale(1)"/><use href="#gateArrow" transform="translate(0 -16) scale(0.82)"/></g></g><g transform="translate(374 473) rotate(-90)"><use href="#gateArrow" transform="translate(0 0) scale(0.66)"/></g><g transform="translate(444 473) rotate(-90)"><use href="#gateArrow" transform="translate(0 0) scale(0.66)"/></g><g transform="translate(654 473) rotate(-90)"><use href="#gateArrow" transform="translate(0 0) scale(0.66)"/></g><g transform="translate(724 473) rotate(-90)"><use href="#gateArrow" transform="translate(0 0) scale(0.66)"/></g>
<g transform="translate(560.0 446.0)"><ellipse class="halo" rx="40" ry="40" fill="#ffb32e" fill-opacity=".27" stroke="#bd541b" stroke-width="2.8" stroke-dasharray="6 5"/><ellipse rx="25" ry="5.5" fill="#845540" opacity=".25"/><g transform="scale(-1 1)"><use href="#dog" transform="translate(0 0) scale(1)"/></g></g>
<g transform="translate(442 492)"><ellipse cy="1" rx="24" ry="6.5" fill="#6b4851" opacity=".24"/><g id="face"><use href="#ali"/></g>
            <g id="pin"><path d="M-11-104h22L0-92Z" stroke="#153252" fill="#ffdb39" stroke-width="3.6" stroke-linejoin="round"/></g>
          </g>
</svg>`;
