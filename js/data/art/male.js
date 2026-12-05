Object.assign(ART2,{
  male:{
    t:"Male reproductive and urinary organs (labelled)",
    vb:"0 0 920 620",
    cls:"real",
    bg:`<defs>
      <linearGradient id="male-bladder" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset=".5" stop-color="#fcd34d"/><stop offset="1" stop-color="#d97706"/></linearGradient>
      <linearGradient id="male-gland" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fed7aa"/><stop offset=".5" stop-color="#fdba74"/><stop offset="1" stop-color="#c2410c"/></linearGradient>
      <linearGradient id="male-penis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c9a8"/><stop offset=".5" stop-color="#eeb18f"/><stop offset="1" stop-color="#c98b62"/></linearGradient>
      <linearGradient id="male-spong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbcfe8"/><stop offset="1" stop-color="#be185d"/></linearGradient>
      <linearGradient id="male-testis" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbcfe8"/><stop offset=".5" stop-color="#f9a8d4"/><stop offset="1" stop-color="#be185d"/></linearGradient>
    </defs>
    <path d="M118 46C214 30 370 34 452 70C520 100 552 168 530 240C512 296 486 330 500 380C516 438 566 486 540 546C518 596 380 606 256 584C160 568 104 512 100 420C96 340 108 244 118 46Z" fill="#f3d9c6" opacity=".22" stroke="#cbb3a3" stroke-width="2"/>
    <path d="M412 262C448 246 486 250 504 278C516 298 510 326 488 338C460 352 424 344 410 322" fill="#efe3c8" stroke="#a89870" stroke-width="2"/>
    <path d="M276 128C292 112 322 104 346 108M288 156C306 142 334 140 356 146" fill="none" stroke="#d9a066" stroke-width="2" opacity=".7"/>`,
    p:{
      scrotum:["Scrotum",`<path d="M158 420C140 440 142 506 168 548C188 578 240 580 262 546C284 512 278 444 258 422C232 400 184 400 158 420Z" fill="none" stroke="#c98b62" stroke-width="3" stroke-dasharray="6 5"/>`],
      bladder:["Urinary bladder",`<path d="M250 120C250 78 296 52 350 54C404 56 444 86 444 130C444 176 410 202 360 204C310 206 250 178 250 120Z" fill="url(#male-bladder)" stroke="#b45309" stroke-width="2"/>
        <path d="M278 112C296 86 332 74 364 78" fill="none" stroke="#fff8e1" stroke-width="3" opacity=".8"/>`],
      seminalvesicle:["Seminal vesicles",`<path d="M374 198C392 184 420 188 426 208C432 228 414 244 396 238C380 232 366 212 374 198Z" fill="url(#male-gland)" stroke="#c2410c" stroke-width="2"/>
        <path d="M420 204C438 192 462 200 464 220C466 238 448 250 432 244C418 238 410 216 420 204Z" fill="url(#male-gland)" stroke="#c2410c" stroke-width="2"/>`],
      prostate:["Prostate",`<path d="M350 264C376 244 422 246 444 268C462 286 458 318 434 332C408 346 370 340 352 320C338 304 338 278 350 264Z" fill="url(#male-gland)" stroke="#b45309" stroke-width="2"/>
        <path d="M366 282C388 272 414 274 428 288" fill="none" stroke="#fff7ed" stroke-width="2" opacity=".7"/>`],
      vas:["Vas deferens",`<path d="M196 440C170 390 174 330 200 286C230 238 284 220 336 236C356 242 370 254 382 270" fill="none" stroke="#a78bfa" stroke-width="6" stroke-linecap="round"/>
        <path d="M382 270C390 278 396 288 398 298" fill="none" stroke="#a78bfa" stroke-width="4" stroke-linecap="round"/>`],
      cord:["Spermatic cord",`<path d="M196 450C158 404 138 340 142 280" fill="none" stroke="#f9a8d4" stroke-width="11" opacity=".75" stroke-linecap="round"/>
        <path d="M190 442C154 396 136 338 140 288" fill="none" stroke="#be185d" stroke-width="2.5"/>`],
      testis:["Testes",`<ellipse cx="210" cy="486" rx="46" ry="58" transform="rotate(-12 210 486)" fill="url(#male-testis)" stroke="#be185d" stroke-width="2"/>
        <path d="M184 464C202 452 230 458 240 476M180 492C200 482 228 488 238 506M194 516C208 510 224 514 230 524" fill="none" stroke="#fbcfe8" stroke-width="2" opacity=".8"/>`],
      epididymis:["Epididymis",`<path d="M186 432C170 416 166 442 176 462C186 482 204 486 214 474C198 472 190 458 190 444Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>`],
      urethra:["Urethra",`<path d="M402 200C410 240 406 268 410 300C414 338 430 360 470 376C540 396 660 398 780 396L782 414C660 418 540 416 466 396C420 380 396 350 392 306C388 268 390 232 386 202Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>`],
      penis:["Penis",`<path d="M438 368C500 356 660 358 760 372C800 378 818 392 816 408C814 424 790 434 748 438C640 448 500 442 438 428C420 424 414 378 438 368Z" fill="url(#male-penis)" stroke="#c98b62" stroke-width="2"/>
        <path d="M758 370C798 372 822 386 820 406C818 424 794 436 758 438C770 414 770 392 758 370Z" fill="#e8908a" stroke="#9b3b3b" stroke-width="2"/>
        <path d="M744 364C766 364 786 374 790 388C794 402 786 414 768 420" fill="none" stroke="#c98b62" stroke-width="3"/>
        <ellipse cx="452" cy="414" rx="30" ry="22" fill="url(#male-spong)" stroke="#c98b62" stroke-width="2"/>`],
      "*mass":["Tumour",`<circle cx="212" cy="486" r="22" fill="#ef4444" fill-opacity=".7" stroke="#7f1d1d" stroke-width="2"/>`],
      "*hydrocele":["Hydrocele (fluid around the testis)",`<ellipse cx="212" cy="490" rx="62" ry="74" fill="#7dd3fc" fill-opacity=".7" stroke="#0369a1" stroke-width="2"/>`],
      "*varico":["Dilated veins (varicocele)",`<path d="M150 292C160 320 142 340 154 368S146 400 158 424" fill="none" stroke="#6366f1" stroke-width="5" stroke-linecap="round"/>`]
    },
    fg:`<style>[data-d="male"] text.male-label{font:600 15px system-ui,sans-serif!important;fill:#e8eef7!important;stroke:#0a1120!important;stroke-width:2.8px!important;paint-order:stroke!important;pointer-events:none!important}[data-d="male"] polyline.male-leader{fill:none!important;stroke:#9fb3c8!important;stroke-width:1.6px!important;pointer-events:none!important}</style>
    <polyline class="male-leader" points="350,68 360,120"/><text class="male-label" x="250" y="60">Urinary bladder</text>
    <polyline class="male-leader" points="490,138 440,218"/><text class="male-label" x="500" y="130">Seminal vesicle</text>
    <polyline class="male-leader" points="490,258 428,290"/><text class="male-label" x="500" y="250">Prostate</text>
    <polyline class="male-leader" points="150,248 145,300"/><text class="male-label" x="20" y="240">Spermatic cord</text>
    <polyline class="male-leader" points="150,348 176,350"/><text class="male-label" x="20" y="340">Vas deferens</text>
    <polyline class="male-leader" points="140,438 182,448"/><text class="male-label" x="20" y="430">Epididymis</text>
    <polyline class="male-leader" points="150,568 200,510"/><text class="male-label" x="20" y="560">Testis</text>
    <polyline class="male-leader" points="320,582 255,545"/><text class="male-label" x="290" y="590">Scrotum</text>
    <polyline class="male-leader" points="560,328 500,388"/><text class="male-label" x="560" y="320">Urethra</text>
    <polyline class="male-leader" points="530,462 452,414"/><text class="male-label" x="460" y="470">Bulb of penis</text>
    <polyline class="male-leader" points="650,490 650,400"/><text class="male-label" x="560" y="500">Corpus cavernosum</text>
    <polyline class="male-leader" points="790,338 790,390"/><text class="male-label" x="760" y="330">Glans penis</text>
    <polyline class="male-leader" points="770,462 760,420"/><text class="male-label" x="760" y="470">Penis</text>`
  }
});
