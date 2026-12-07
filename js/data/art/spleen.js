(function(){
  const rnd=i=>{const x=Math.sin(i*127.1+78.233)*43758.5453;return x-Math.floor(x)};
  const outer="M 390 108 C 258 108 170 202 166 326 C 162 452 236 558 352 584 C 458 608 556 554 606 474 C 636 426 640 378 612 348 C 588 322 552 324 548 294 C 545 270 580 246 598 214 C 610 190 600 150 556 126 C 516 106 456 108 390 108 Z";
  const inner="M 390 121 C 270 121 183 209 179 328 C 175 446 246 546 353 570 C 452 592 544 542 593 468 C 621 424 625 381 600 352 C 578 328 543 328 539 298 C 536 276 568 253 586 221 C 598 201 588 163 548 140 C 511 121 452 123 390 121 Z";
  let sinus="";
  for(let i=0;i<78;i++){
    const a=rnd(i)*Math.PI*2,r=Math.sqrt(rnd(i+90))*.93;
    const x=390+Math.cos(a)*198*r,y=350+Math.sin(a)*222*r,rot=(rnd(i+180)*180).toFixed(0);
    sinus+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="2.6" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i%3?"#7c2d36":"#c86a63"}" opacity=".5"/>`;
  }
  const follicles=[[300,215],[430,185],[520,255],[250,330],[360,300],[470,355],[285,440],[405,455],[520,430],[350,520],[480,505],[555,360]];
  let white="";
  for(const [x,y] of follicles){
    white+=`<ellipse cx="${x}" cy="${y}" rx="14" ry="11" fill="#efe3c9" stroke="#a9815e" stroke-width="1.6" opacity=".96"/><circle cx="${x}" cy="${y}" r="2.6" fill="#9c3b40"/>`;
  }
  const tbs=[
    "M 205 205 C 245 230 280 258 318 298",
    "M 180 330 C 230 334 280 340 330 356",
    "M 214 468 C 262 446 300 420 346 400",
    "M 322 558 C 340 512 356 472 376 434",
    "M 470 552 C 464 500 454 460 440 424",
    "M 558 468 C 522 440 492 410 470 382",
    "M 244 172 C 282 204 312 232 350 262",
    "M 532 182 C 506 212 480 238 450 266"
  ];
  let trab="";
  for(const d of tbs){
    trab+=`<path d="${d}" fill="none" stroke="#d8c19b" stroke-width="8" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="#a88763" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`;
  }
  Object.assign(ART2,{spleen:{
    t:"Spleen, cross section (labelled)",
    vb:"0 0 800 700",
    cls:"real",
    p:{
      capsule:["Splenic capsule",`<path d="${outer}" fill="#ddc9a6" stroke="#7d5a44" stroke-width="5" stroke-linejoin="round"/><path d="${inner}" fill="none" stroke="#b08e6b" stroke-width="2.5" opacity=".7"/>`],
      pulp:["Splenic pulp",`<path d="${inner}" fill="#9c4748" stroke="#6d2f33" stroke-width="2"/><ellipse cx="370" cy="350" rx="150" ry="170" fill="#b05755" opacity=".25"/>`],
      redpulp:["Red pulp",sinus],
      whitepulp:["White pulp",white],
      hilum:["Hilum of spleen",`<path d="M 548 294 C 512 298 482 314 464 338 C 482 350 508 352 540 346 C 558 330 558 310 548 294 Z" fill="#eddcba" stroke="#a88763" stroke-width="2"/><ellipse cx="510" cy="318" rx="10" ry="5" fill="#d8bd93" opacity=".8"/><ellipse cx="532" cy="332" rx="9" ry="4" fill="#d8bd93" opacity=".8"/>`],
      artery:["Splenic artery",`<path d="M 672 252 C 628 258 592 276 556 296 C 518 318 486 332 446 352 M 520 314 C 500 288 482 258 454 234 M 480 334 C 458 366 432 394 400 414" fill="none" stroke="#9b2c2c" stroke-width="12" stroke-linecap="round"/><path d="M 672 252 C 628 258 592 276 556 296 C 518 318 486 332 446 352 M 520 314 C 500 288 482 258 454 234 M 480 334 C 458 366 432 394 400 414" fill="none" stroke="#dc4b42" stroke-width="8" stroke-linecap="round"/><path d="M 668 254 C 626 260 592 278 556 298 C 518 320 486 334 448 353" fill="none" stroke="#f2a094" stroke-width="2" stroke-linecap="round" opacity=".7"/>`],
      vein:["Splenic vein",`<path d="M 672 336 C 626 340 594 346 558 356 C 518 368 482 390 442 414 M 528 362 C 504 388 482 418 458 446 M 478 392 C 450 408 418 422 388 432" fill="none" stroke="#1d4f91" stroke-width="13" stroke-linecap="round"/><path d="M 672 336 C 626 340 594 346 558 356 C 518 368 482 390 442 414 M 528 362 C 504 388 482 418 458 446 M 478 392 C 450 408 418 422 388 432" fill="none" stroke="#3b82c4" stroke-width="9" stroke-linecap="round"/><path d="M 668 338 C 626 342 594 348 558 358 C 518 370 482 392 444 415" fill="none" stroke="#9cc9ec" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`],
      trabeculae:["Splenic trabeculae",trab],
      "*rupture":["Splenic rupture",`<ellipse cx="222" cy="300" rx="62" ry="52" fill="#b91c1c" opacity=".32"/><path d="M 168 246 L 208 262 L 198 290 L 238 306 L 222 336 L 262 352" fill="none" stroke="#7f1d1d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M 168 246 L 208 262 L 198 290 L 238 306 L 222 336 L 262 352" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-linejoin="round" opacity=".8"/><circle cx="150" cy="280" r="6" fill="#b91c1c" opacity=".7"/><circle cx="138" cy="310" r="4" fill="#b91c1c" opacity=".6"/>`],
      "*enlargement":["Splenomegaly",`<ellipse cx="390" cy="350" rx="262" ry="288" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="11 8" opacity=".85"/>`],
      "*infarct":["Splenic infarct",`<path d="M 470 432 L 578 482 L 548 532 Z" fill="#f0b445" opacity=".7" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/><path d="M 478 438 L 566 480 L 542 522 Z" fill="#fde68a" opacity=".35"/>`]
    },
    fg:`<style>[data-d="spleen"] text.spleen-label{font:600 14px system-ui,sans-serif!important;fill:#f4f1e8!important;stroke:#1a1010!important;stroke-width:3px!important;paint-order:stroke!important;pointer-events:none!important}[data-d="spleen"] polyline.spleen-leader{fill:none!important;stroke:#e8c98f!important;stroke-width:1.6px!important;stroke-linejoin:round!important;pointer-events:none!important}</style>
      <polyline class="spleen-leader" points="180,172 200,184"/><text class="spleen-label" x="58" y="168">Splenic capsule</text>
      <polyline class="spleen-leader" points="162,334 228,342"/><text class="spleen-label" x="95" y="330">Red pulp</text>
      <polyline class="spleen-leader" points="220,450 275,442"/><text class="spleen-label" x="120" y="455">White pulp</text>
      <polyline class="spleen-leader" points="296,582 335,525"/><text class="spleen-label" x="148" y="590">Splenic trabeculae</text>
      <polyline class="spleen-leader" points="538,140 508,176"/><text class="spleen-label" x="542" y="136">Splenic pulp</text>
      <polyline class="spleen-leader" points="618,304 580,298"/><text class="spleen-label" x="622" y="300">Hilum of spleen</text>
      <polyline class="spleen-leader" points="614,224 602,272"/><text class="spleen-label" x="618" y="220">Splenic artery</text>
      <polyline class="spleen-leader" points="614,374 600,348"/><text class="spleen-label" x="618" y="370">Splenic vein</text>`
  }});
})();
