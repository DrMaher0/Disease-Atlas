/* Public gallery of every anatomical diagram. */
function dgLocalBtn() {
  return `<button class="qac-b" onclick="go('diagrams')" aria-label="All diagrams" title="All diagrams">${I('body')}</button>`;
}

/* Standalone SVG from the same vector markup used on the page (no raster image). */
function dgStandalone(k) {
  const g = DG[k];
  if (!g) return '';
  const s = dgSvg(k, []);
  const inner = s.slice(s.indexOf('>') + 1, s.lastIndexOf('</svg>'));
  const vb = (g.vb || '0 0 100 100').split(/\s+/);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.vb || '0 0 100 100'}" width="${vb[2] || 100}" height="${vb[3] || 100}">${inner}</svg>`;
}

function dgBlob(k) {
  return new Blob([dgStandalone(k)], { type: 'image/svg+xml' });
}

function dgDownload(k) {
  if (!isEditor() || dg16(k) || !DG[k]) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(dgBlob(k));
  a.download = k.replace(/[^a-z0-9_-]+/gi, '-') + '.svg';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

function dgViewLocal(k) {
  if (!isEditor() || dg16(k) || !DG[k]) return;
  const u = URL.createObjectURL(dgBlob(k));
  const a = document.createElement('a');
  a.href = u;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
}

const DG_SHORT={heart:'Heart',heartx:'Heart — inside',lungs:'Lungs',brain:'Brain — side view',brainx:'Brain — midline',gi:'Gastrointestinal tract',eye:'Eye',skin:'Skin',ear:'Ear',neck:'Head and neck',necka:'Neck',throat:'Throat',spine:'Spine',male:'Male urinary and reproductive organs',hip:'Right hip joint',kidney2:'Kidney',breast2:'Breast',pelvis2:'Female pelvis'};
const dgTitle=(k,g)=>DG_SHORT[k]||g.t.split(/[:(]/)[0].trim();
const DG16={male:1,pelvis2:1};
const dg16=k=>!!DG16[k]&&typeof a16ok==='function'&&!a16ok();
const dgPrimary=k=>Object.keys(DGM).find(id=>DGM[id]&&DGM[id][0]===k&&get(id)&&gzv(get(id)))||'';

function dgListPage() {
  const keys = Object.keys(DG).filter(k => !dg16(k));
  const used = k => Object.keys(DGM).filter(id => DGM[id] && DGM[id][0] === k && get(id) && gzv(get(id))).length;
  return `<div class="sec"><h2>${I('body')} All anatomical diagrams</h2>
    <p class="note">${keys.length} diagram sets. Tap one to open it.</p>
    <div class="dgl">${keys.map(k => {const g=DG[k],t=dgTitle(k,g),pid=dgPrimary(k),n=used(k);return `<figure class="dglc" data-g="org/${encodeURIComponent(k)}" tabindex="0" role="button" aria-label="${t}" title="${g.t}"><div class="dgls">${dgSvg(k, [])}</div><figcaption><b>${t}</b><small>${k} · used by ${n} disease${n == 1 ? '' : 's'}</small>${pid?`<button class="dglb" onclick="event.stopPropagation();go('d/${pid}')" title="Open disease page">${I('doc')} Disease</button>`:''}${isEditor() ? `<span class="dglb"><button data-g="org/${encodeURIComponent(k)}">${I('eye')} View locally</button><button onclick="event.stopPropagation();dgDownload('${k}')" aria-label="Download ${t} as SVG">${I('doc')} SVG</button></span>` : ''}</figcaption></figure>`}).join('')}</div></div>`;
}

function dgOrganPage(k) {
  const g = DG[k];
  if (!g) return `<div class="page"><button data-g="diagrams">&larr; All diagrams</button><p>Diagram not found.</p></div>`;
  if (dg16(k)) return ageLock({n: dgTitle(k,g)});
  const l = D.filter(d => DGM[d.id] && DGM[d.id][0] === k && gzv(d)).sort((a, b) => a.n.localeCompare(b.n));
  const pid = dgPrimary(k);
  return `<div class="page"><button data-g="diagrams">&larr; All diagrams</button>
    <div class="sec"><h2>${I('body')} ${g.t}</h2><div class="dgls dgor">${dgSvg(k, [])}</div>
    ${isEditor() ? `<div class="dgbtns"><button onclick="dgViewLocal('${k}')">${I('eye')} View locally</button><button onclick="dgDownload('${k}')">${I('doc')} Download SVG</button></div>` : ''}
    <p class="note">${l.length} disease${l.length == 1 ? '' : 's'} use this diagram.${pid?` <button class="dglb" onclick="go('d/${pid}')" title="Open disease page">${I('doc')} Disease page</button>`:''}</p></div>
    ${l.length ? `<div class="sq">${sqs(l)}</div>` : ''}</div>`;
}
