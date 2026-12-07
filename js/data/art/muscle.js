(function(){
  const belly="M180 325 C232 244 322 212 450 212 C578 212 668 244 720 325 C668 406 578 438 450 438 C322 438 232 406 180 325 Z";
  const epi="M170 325 C224 235 318 202 450 202 C582 202 676 235 730 325 C676 415 582 448 450 448 C318 448 224 415 170 325 Z";
  let fibres="",striae="",endo="";
  const layers=[[264,278],[310,324,338],[370,384]];
  layers.forEach(ys=>{
    ys.forEach(y=>{
      const d=`M282 ${y} Q450 ${y-4} 618 ${y}`;
      fibres+=`<path d="${d}" fill="none" stroke="#6f251b" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#muscle-fibre)" stroke-width="9" stroke-linecap="round"/>`;
      for(let x=290;x<=612;x+=13)striae+=`<path d="M${x} ${y-4}L${x} ${y+4}" fill="none" stroke="#5d1c15" stroke-width="1" opacity=".55"/>`;
    });
    for(let i=0;i<ys.length-1;i++){const ym=(ys[i]+ys[i+1])/2;endo+=`<path d="M282 ${ym} Q450 ${ym-4} 618 ${ym}" fill="none" stroke="#f3dcc0" stroke-width="1.4" opacity=".9"/>`}
  });
  const septa=[294,354].map(y=>`<path d="M276 ${y} Q450 ${y-6} 624 ${y}" fill="none" stroke="#e7d3b1" stroke-width="5" opacity=".95"/><path d="M276 ${y+3} Q450 ${y-3} 624 ${y+3}" fill="none" stroke="#9d8462" stroke-width="1.2" opacity=".7"/>`).join("");
  let insetFibres="";
  [514,542,570].forEach(y=>{
    const d=`M96 ${y} Q150 ${y-5} 204 ${y}`;
    insetFibres+=`<path d="${d}" fill="none" stroke="#6f251b" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#muscle-fibre)" stroke-width="16" stroke-linecap="round"/>`;
    for(let x=104;x<=198;x+=9)insetFibres+=`<path d="M${x} ${y-7}L${x} ${y+7}" fill="none" stroke="#5d1c15" stroke-width="1.2" opacity=".55"/>`;
  });
  Object.assign(ART2,{muscle:{
    t:"Skeletal muscle, longitudinal section (labelled)",
    vb:"0 0 900 650",
    cls:"real",
    bg:`<defs>
      <linearGradient id="muscle-belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c85c46"/><stop offset=".5" stop-color="#a83f30"/><stop offset="1" stop-color="#8a2f24"/></linearGradient>
      <linearGradient id="muscle-epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe0c4"/><stop offset="1" stop-color="#cbb699"/></linearGradient>
      <linearGradient id="muscle-tendon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4ead6"/><stop offset="1" stop-color="#d6c3a2"/></linearGradient>
      <linearGradient id="muscle-fibre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eb8b72"/><stop offset=".5" stop-color="#cf5b45"/><stop offset="1" stop-color="#a93e2f"/></linearGradient>
      <pattern id="muscle-stria" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0V9" stroke="#511910" stroke-opacity=".18" stroke-width="1.5"/></pattern>
      <clipPath id="muscle-inset"><circle cx="150" cy="545" r="66"/></clipPath>
    </defs>
    <path d="${epi}" fill="url(#muscle-epi)"/>
    <path d="M55 320 C100 316 145 319 181 324 L181 334 C145 338 100 341 55 338 Z" fill="url(#muscle-tendon)" stroke="#9d8462" stroke-width="1.8"/>
    <path d="M719 324 C755 319 800 316 845 320 L845 338 C800 341 755 338 719 334 Z" fill="url(#muscle-tendon)" stroke="#9d8462" stroke-width="1.8"/>`,
    p:{
      belly:["Muscle belly",`<path d="${belly}" fill="url(#muscle-belly)" stroke="#6f251b" stroke-width="2"/><path d="${belly}" fill="url(#muscle-stria)" opacity=".55"/>`],
      tendon:["Tendon",`<path d="M55 320 C100 316 145 319 181 324 L181 334 C145 338 100 341 55 338 Z" fill="url(#muscle-tendon)" stroke="#9d8462" stroke-width="1.8"/><path d="M719 324 C755 319 800 316 845 320 L845 338 C800 341 755 338 719 334 Z" fill="url(#muscle-tendon)" stroke="#9d8462" stroke-width="1.8"/><path d="M60 325 L176 328 M60 332 L176 330 M726 328 L840 325 M726 332 L840 333" fill="none" stroke="#a89778" stroke-width="1.1" opacity=".8"/>`],
      epimysium:["Epimysium",`<path d="${epi}" fill="none" stroke="#e9d9b8" stroke-width="8" opacity=".9"/><path d="${epi}" fill="none" stroke="#8a795d" stroke-width="1.6"/><path d="${belly}" fill="none" stroke="#d9c9a6" stroke-width="2" opacity=".8"/>`],
      perimysium:["Perimysium",septa+`<path d="M280 258 Q450 246 620 258 L620 290 Q450 282 280 290 Z M280 358 Q450 350 620 358 L620 394 Q450 402 280 394 Z" fill="none" stroke="#dcc8a6" stroke-width="2" opacity=".85"/>`],
      endomysium:["Endomysium",endo],
      fascicle:["Muscle fascicle",`<path d="M280 300 Q450 292 620 300 L620 350 Q450 358 280 350 Z" fill="#fca5a5" fill-opacity=".12" stroke="#fcd34d" stroke-width="2.5" stroke-dasharray="8 5"/><circle cx="150" cy="545" r="70" fill="#f7eddb" stroke="#8a795d" stroke-width="2"/><g clip-path="url(#muscle-inset)"><circle cx="150" cy="545" r="62" fill="#e6d2b0"/><path d="M96 528 Q150 522 204 528 M96 556 Q150 550 204 556" fill="none" stroke="#f7ecd6" stroke-width="3" opacity=".9"/></g><circle cx="150" cy="545" r="70" fill="none" stroke="#8a795d" stroke-width="2"/>`],
      fiber:["Muscle fibre",fibres+striae+`<g clip-path="url(#muscle-inset)">${insetFibres}</g>`],
      junction:["Neuromuscular junction",`<path d="M842 604 C790 600 752 566 730 524 C708 482 686 432 652 398 C634 380 620 372 608 366" fill="none" stroke="#4d3a12" stroke-width="9" stroke-linecap="round"/><path d="M842 604 C790 600 752 566 730 524 C708 482 686 432 652 398 C634 380 620 372 608 366" fill="none" stroke="#fde68a" stroke-width="6" stroke-linecap="round"/><path d="M730 524 C714 496 690 470 662 452" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><ellipse cx="608" cy="366" rx="18" ry="11" fill="#fde68a" fill-opacity=".8" stroke="#b45309" stroke-width="1.5"/><circle cx="603" cy="367" r="3" fill="#f59e0b"/><circle cx="611" cy="362" r="3" fill="#f59e0b"/><circle cx="616" cy="370" r="3" fill="#f59e0b"/>`],
      vessels:["Blood vessels",`<path d="M184 352 C250 344 320 348 392 342 C470 336 540 344 612 340 C660 337 690 340 716 344" fill="none" stroke="#7f1d1d" stroke-width="8" stroke-linecap="round"/><path d="M184 352 C250 344 320 348 392 342 C470 336 540 344 612 340 C660 337 690 340 716 344" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><path d="M392 342 C404 322 420 308 438 300 M540 344 C552 362 566 376 582 384 M612 340 C624 322 638 312 650 306" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/><path d="M392 342 C404 322 420 308 438 300 M540 344 C552 362 566 376 582 384 M612 340 C624 322 638 312 650 306" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>`],
      "*tear":["Muscle tear",`<path d="M508 256 L522 270 L512 282 L530 292 L520 306 L546 300 L536 284 L552 272 L538 260 Z" fill="#4c100c" fill-opacity=".9" stroke="#ef4444" stroke-width="2" stroke-linejoin="round"/><circle cx="516" cy="276" r="2.5" fill="#dc2626"/><circle cx="534" cy="288" r="2" fill="#dc2626"/><circle cx="540" cy="264" r="2" fill="#dc2626"/>`],
      "*atrophy":["Muscle atrophy",`<ellipse cx="286" cy="360" rx="46" ry="28" fill="#d7d3cb" fill-opacity=".65" stroke="#9ca3af" stroke-width="2" stroke-dasharray="6 4"/><path d="M250 350 L322 350 M248 360 L324 360 M252 370 L320 370" fill="none" stroke="#9ca3af" stroke-width="2" opacity=".8"/>`],
      "*spasm":["Muscle spasm",`<ellipse cx="430" cy="326" rx="38" ry="32" fill="#ef4444" fill-opacity=".28" stroke="#b91c1c" stroke-width="2.5"/><path d="M430 288 L430 300 M430 352 L430 364 M386 326 L398 326 M462 326 L474 326 M400 296 L408 304 M452 348 L460 356 M460 296 L452 304 M408 348 L400 356" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-linecap="round"/>`]
    },
    fg:`<style>[data-d="muscle"] text.muscle-label{font:600 14px system-ui,sans-serif!important;fill:#f7f3ec!important;stroke:#1a100c!important;stroke-width:3px!important;paint-order:stroke!important;pointer-events:none!important}[data-d="muscle"] polyline.muscle-leader{fill:none!important;stroke:#cbb3a3!important;stroke-width:1.6px!important;stroke-linejoin:round!important;pointer-events:none!important}</style>
      <polyline class="muscle-leader" points="300,220 262,156"/><text class="muscle-label" x="170" y="150">Epimysium</text>
      <polyline class="muscle-leader" points="430,214 430,166"/><text class="muscle-label" x="372" y="150">Muscle belly</text>
      <polyline class="muscle-leader" points="588,294 622,252"/><text class="muscle-label" x="628" y="236">Perimysium</text>
      <polyline class="muscle-leader" points="790,322 790,252"/><text class="muscle-label" x="760" y="236">Tendon</text>
      <polyline class="muscle-leader" points="704,346 736,386"/><text class="muscle-label" x="742" y="396">Blood vessels</text>
      <polyline class="muscle-leader" points="612,376 630,432"/><text class="muscle-label" x="620" y="444">Neuromuscular junction</text>
      <polyline class="muscle-leader" points="340,377 336,460"/><text class="muscle-label" x="250" y="470">Endomysium</text>
      <polyline class="muscle-leader" points="150,480 150,462"/><text class="muscle-label" x="86" y="450">Muscle fascicle</text>
      <polyline class="muscle-leader" points="196,542 232,546"/><text class="muscle-label" x="240" y="549">Muscle fibre</text>`
  }});
})();
