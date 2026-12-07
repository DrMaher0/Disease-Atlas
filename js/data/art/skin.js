(function(){
  const surf="M60 72C120 60 180 84 240 72C300 60 360 84 420 72C480 60 540 84 600 72C660 60 700 78 700 72";
  const epibot="L700 120C640 132 580 108 520 120C460 132 400 108 340 120C280 132 220 108 160 120C120 128 90 120 60 120Z";
  const dermbot="L700 340C620 330 540 350 460 340C380 330 300 350 220 340C140 330 100 345 60 340Z";
  const basalbot="L700 126C640 138 580 114 520 126C460 138 400 114 340 126C280 138 220 114 160 126C120 134 90 126 60 126Z";
  let fat="";
  for(let y=380;y<=490;y+=36){for(let x=90;x<=660;x+=72){fat+=`<ellipse cx="${x+(y%72?18:0)}" cy="${y}" rx="30" ry="23" fill="url(#sk-fat)" stroke="#c9a640" stroke-width="1.4"/>`;}}
  let mel="";
  for(const x of [140,260,380,500,620]){mel+=`<circle cx="${x}" cy="119" r="6" fill="#5b2a28"/><path d="M${x} 119l-10-8M${x} 119l9-9M${x} 119l-8 7" stroke="#5b2a28" stroke-width="2"/>`;}
  Object.assign(ART2,{skin:{
    t:"Skin: cross-section",
    vb:"0 0 760 580",
    cls:"wide real",
    bg:`<defs>
      <linearGradient id="sk-ep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5d3be"/><stop offset="1" stop-color="#e2a888"/></linearGradient>
      <linearGradient id="sk-de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1b6ae"/><stop offset="1" stop-color="#d98a84"/></linearGradient>
      <linearGradient id="sk-hy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e8a8"/><stop offset="1" stop-color="#e8cc72"/></linearGradient>
      <linearGradient id="sk-fat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#e8cc72"/></linearGradient>
      <linearGradient id="sk-bld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#7f1d1d"/></linearGradient>
      <linearGradient id="sk-nrv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706"/></linearGradient>
    </defs><rect x="40" y="40" width="680" height="500" fill="#140d10" stroke="#5a3a38" stroke-width="2"/><rect x="40" y="320" width="680" height="220" fill="#e8cc72"/>`,
    p:{
      hypodermis:["Hypodermis (subcutaneous fat)",`<path d="${surf.replace(/C[^Z]*/,'')}${dermbot.replace('L700 340','L700 520').replace('C620 330 540 350 460 340C380 330 300 350 220 340C140 330 100 345 60 340','C620 510 540 530 460 520C380 510 300 530 220 520C140 510 100 525 60 520')}" fill="url(#sk-hy)" stroke="#b89a3a" stroke-width="2"/>${fat}`],
      dermis:["Dermis",`<path d="M60 120C120 128 180 112 240 120C300 128 360 112 420 120C480 128 540 112 600 120C660 128 700 118 700 120${dermbot}" fill="url(#sk-de)" stroke="#b96a63" stroke-width="2"/>`],
      epidermis:["Epidermis",`<path d="${surf}${epibot}" fill="url(#sk-ep)" stroke="#c9816a" stroke-width="2"/>`],
      basal:["Basal cell layer",`<path d="${surf.replace('72','112')}${basalbot}" fill="#8c4a48" stroke="#5f2a28" stroke-width="1.5"/>${mel}`],
      vessels:["Blood vessels",`<path d="M300 130C290 190 320 240 300 300C280 360 310 400 300 460" fill="none" stroke="url(#sk-bld)" stroke-width="9" stroke-linecap="round"/><path d="M330 130C340 190 310 240 330 300C350 360 320 400 330 460" fill="none" stroke="#3b82f6" stroke-width="7" stroke-linecap="round"/>`],
      nerve:["Nerve and touch receptors",`<path d="M400 130C390 200 420 260 400 330C380 400 410 440 400 480" fill="none" stroke="url(#sk-nrv)" stroke-width="6" stroke-linecap="round"/><ellipse cx="398" cy="168" rx="13" ry="9" fill="#fde68a" stroke="#b45309" stroke-width="2"/><circle cx="398" cy="382" r="14" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>`],
      sweat:["Sweat gland and duct",`<path d="M150 74C150 170 140 280 170 360" fill="none" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round"/><path d="M170 360C200 350 205 390 175 400C145 410 140 440 175 440C205 440 200 470 170 460" fill="none" stroke="#7dd3fc" stroke-width="7" stroke-linecap="round"/>`],
      follicle:["Hair follicle and arrector pili muscle",`<path d="M556 74C558 150 548 230 520 312" fill="none" stroke="#7a4a38" stroke-width="17" stroke-linecap="round"/><path d="M556 74C558 150 548 230 520 312" fill="none" stroke="#e8dcc4" stroke-width="8" stroke-linecap="round"/><ellipse cx="520" cy="318" rx="19" ry="24" fill="#8c5a48" stroke="#5b2a28" stroke-width="2"/><path d="M520 252L470 212" fill="none" stroke="#a85550" stroke-width="8" stroke-linecap="round"/>`],
      sebaceous:["Sebaceous gland",`<ellipse cx="548" cy="184" rx="18" ry="14" fill="#fde68a" stroke="#c9a640" stroke-width="2"/><ellipse cx="566" cy="196" rx="16" ry="12" fill="#fde68a" stroke="#c9a640" stroke-width="2"/><ellipse cx="542" cy="206" rx="15" ry="12" fill="#fde68a" stroke="#c9a640" stroke-width="2"/><path d="M548 196L552 184" stroke="#c9a640" stroke-width="3"/>`],
      melanocytes:["Melanocytes",`<circle cx="240" cy="118" r="7" fill="#4c1d24"/><circle cx="470" cy="118" r="7" fill="#4c1d24"/><path d="M240 118l-12-9M240 118l10-10M470 118l-11-9M470 118l9-9" stroke="#4c1d24" stroke-width="2"/>`],
      "*mel":["Melanoma",`<path d="M286 118C298 104 322 108 330 120C322 136 296 138 284 128Z" fill="#3f0f14" stroke="#7f1d1d" stroke-width="2"/>`],
      "*plaque":["Thickened scaly epidermis",`<path d="M196 74C228 66 268 66 300 74L300 104C268 96 228 96 196 104Z" fill="#f5e6c8" stroke="#b45309" stroke-width="2"/><path d="M204 82l84 0M204 90l84 0M204 98l84 0" stroke="#b45309" stroke-width="1.5"/>`],
      "*abscess":["Abscess",`<circle cx="460" cy="268" r="26" fill="#fde68a" stroke="#b45309" stroke-width="3"/><circle cx="460" cy="268" r="12" fill="#f59e0b"/>`],
      "*blister":["Intra-epidermal blister",`<ellipse cx="636" cy="94" rx="22" ry="11" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>`],
      "*blister2":["Sub-epidermal blister",`<ellipse cx="650" cy="150" rx="28" ry="13" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>`],
      "*ulcer":["Ulcer",`<path d="M100 72L142 72L136 104L108 104Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="2"/>`]
    },
    fg:`<style>[data-d="skin"] text.skin-label{font:600 15px system-ui,sans-serif!important;fill:#e8eef7!important;stroke:#0a1120!important;stroke-width:2.8px!important;paint-order:stroke!important;pointer-events:none!important}[data-d="skin"] polyline.skin-leader{fill:none!important;stroke:#9fb3c8!important;stroke-width:1.6px!important;pointer-events:none!important}</style>
      <polyline class="skin-leader" points="120,86 160,95"/><text class="skin-label" x="30" y="82">Epidermis</text>
      <polyline class="skin-leader" points="130,128 180,120"/><text class="skin-label" x="20" y="132">Basal layer</text>
      <polyline class="skin-leader" points="120,246 180,250"/><text class="skin-label" x="30" y="242">Dermis</text>
      <polyline class="skin-leader" points="130,296 300,290"/><text class="skin-label" x="20" y="300">Blood vessels</text>
      <polyline class="skin-leader" points="120,426 180,430"/><text class="skin-label" x="30" y="422">Hypodermis</text>
      <polyline class="skin-leader" points="130,476 170,420"/><text class="skin-label" x="20" y="480">Sweat gland</text>
      <polyline class="skin-leader" points="595,106 500,118"/><text class="skin-label" x="600" y="102">Melanocytes</text>
      <polyline class="skin-leader" points="595,186 550,190"/><text class="skin-label" x="600" y="182">Hair follicle</text>
      <polyline class="skin-leader" points="595,246 556,200"/><text class="skin-label" x="600" y="242">Sebaceous gland</text>
      <polyline class="skin-leader" points="595,330 402,330"/><text class="skin-label" x="600" y="326">Nerve</text>`
  }});
})();
