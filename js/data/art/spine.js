(function(){
  const cx=y=>300+16*Math.cos((y-40)/820*6.9);
  const verts=(y0,n,st,w,h,col)=>{let s='';for(let i=0;i<n;i++){const y=y0+i*st,x=cx(y),l=(x-w/2).toFixed(1);s+=`<rect x="${l}" y="${y}" width="${w}" height="${h}" rx="4" fill="${col}" stroke="#8a795d" stroke-width="1.5"/><path d="M${l} ${y+h/2}L${(x-w/2-18).toFixed(1)} ${y+h/2-3}" fill="none" stroke="#8a795d" stroke-width="3"/>`}return s};
  const discs=(y0,n,st,rx)=>{let s='';for(let i=0;i<n-1;i++){const y=y0+i*st+st/2;s+=`<ellipse cx="${cx(y).toFixed(1)}" cy="${y}" rx="${rx}" ry="5" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.5"/>`}return s};
  let cord='M';for(let y=40;y<=600;y+=10)cord+=`${(cx(y)-32).toFixed(1)} ${y}L`;cord=cord.slice(0,-1);
  let cauda='';for(let k=0;k<7;k++){const x=cx(600)-32;cauda+=`M${x.toFixed(1)} 600C${(x-22+k*7).toFixed(1)} 660 ${(x-28+k*9).toFixed(1)} 720 ${(x-30+k*10).toFixed(1)} 780`}
  let roots='';for(const y of [110,170,230,290,350,410,470,530,570]){const x=cx(y)-32;roots+=`M${x.toFixed(1)} ${y}L${(x+96).toFixed(1)} ${y+8}M${x.toFixed(1)} ${y}L${(x-26).toFixed(1)} ${y+8}`}
  Object.assign(ART2,{spine:{
    t:"Spine, lateral view (front is to the right)",
    vb:"0 0 700 900",
    cls:"real",
    bg:`<path d="M250 20C226 110 238 250 250 360C262 470 250 590 244 700C240 780 260 830 300 868L360 868C330 820 324 760 330 700C340 580 330 470 318 360C306 250 318 110 300 20Z" fill="#e8dcc4" opacity=".18" stroke="#cbb3a3" stroke-width="2"/>`,
    p:{
      cervical:["Cervical spine",verts(60,7,24,44,18,"#e8dcc4")],
      thoracic:["Thoracic spine",verts(250,12,20,50,16,"#e8dcc4")],
      lumbar:["Lumbar spine",verts(510,5,22,58,18,"#e8dcc4")],
      sacrum:["Sacrum and coccyx",`<path d="M270 630L330 630L326 690L308 724L292 724L274 690Z" fill="#e8dcc4" stroke="#8a795d" stroke-width="2"/><path d="M292 724L308 724L300 750Z" fill="#d9c9a6" stroke="#8a795d" stroke-width="1.5"/>`],
      discs:["Intervertebral discs",discs(60,7,24,20)+discs(250,12,20,22)+discs(510,5,22,26)],
      cord:["Spinal cord",`<path d="${cord}" fill="none" stroke="#fde68a" stroke-width="9" stroke-linecap="round" opacity=".95"/>`],
      cauda:["Cauda equina",`<path d="${cauda}" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>`],
      roots:["Nerve roots",`<path d="${roots}" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>`],
      "*herniation":["Disc herniation",`<ellipse cx="${cx(380).toFixed(1)}" cy="382" rx="15" ry="10" fill="#ef4444" fill-opacity=".8" stroke="#7f1d1d" stroke-width="2"/>`],
      "*stenosis":["Canal narrowing",`<path d="M${(cx(540)-12).toFixed(1)} 532L${(cx(540)+12).toFixed(1)} 532L${(cx(540)+12).toFixed(1)} 550L${(cx(540)-12).toFixed(1)} 550Z" fill="#7dd3fc" fill-opacity=".8" stroke="#0369a1" stroke-width="2"/>`],
      "*fracture":["Compressed vertebra",`<path d="M${(cx(170)-24).toFixed(1)} 166L${(cx(170)+24).toFixed(1)} 166L${(cx(170)+20).toFixed(1)} 180L${(cx(170)-20).toFixed(1)} 180Z" fill="#ef4444" fill-opacity=".75" stroke="#7f1d1d" stroke-width="2"/>`]
    },
    fg:`<style>[data-d="spine"] text.spine-label{font:600 15px system-ui,sans-serif!important;fill:#e8eef7!important;stroke:#0a1120!important;stroke-width:2.8px!important;paint-order:stroke!important;pointer-events:none!important}[data-d="spine"] polyline.spine-leader{fill:none!important;stroke:#9fb3c8!important;stroke-width:1.6px!important;pointer-events:none!important}</style>
      <polyline class="spine-leader" points="250,105 290,120"/><text class="spine-label" x="140" y="100">Cervical spine</text>
      <polyline class="spine-leader" points="250,205 272,200"/><text class="spine-label" x="140" y="200">Spinal cord</text>
      <polyline class="spine-leader" points="250,365 260,360"/><text class="spine-label" x="140" y="360">Thoracic spine</text>
      <polyline class="spine-leader" points="250,565 266,560"/><text class="spine-label" x="140" y="560">Lumbar spine</text>
      <polyline class="spine-leader" points="250,745 275,745"/><text class="spine-label" x="140" y="740">Cauda equina</text>
      <polyline class="spine-leader" points="350,285 313,295"/><text class="spine-label" x="360" y="280">Intervertebral discs</text>
      <polyline class="spine-leader" points="415,455 382,450"/><text class="spine-label" x="425" y="450">Nerve roots</text>
      <polyline class="spine-leader" points="355,705 330,690"/><text class="spine-label" x="365" y="700">Sacrum and coccyx</text>`
  }});
})();
