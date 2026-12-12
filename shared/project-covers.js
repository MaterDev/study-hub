/* Drawn project covers. One graphic per id. Cheap: one SVG, no canvas, no per-card script. */
window.hubProjectCover = function(id){
  if(id !== "winter-question") return "";
  return '<svg class="prj-art hub-cover" viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">'
    + '<style>'
    + '.wil-q,.wil-big{font-family:"Press Start 2P",monospace;fill:#1A1416;}'
    + '.wil-flame{transform-box:fill-box;transform-origin:50% 80%;animation:wil-flick 2.4s steps(2,end) infinite;}'
    + '@keyframes wil-flick{to{transform:translateY(-3px);}}'
    + '@media (prefers-reduced-motion:reduce){.wil-flame{animation:none;}}'
    + '</style>'
    + '<rect width="240" height="360" fill="#1A1416"/>'
    + '<rect x="28" y="128" width="26" height="24" fill="#4a6fa8" stroke="var(--outline)" stroke-width="3"/><rect x="60" y="128" width="26" height="24" fill="#4a6fa8" stroke="var(--outline)" stroke-width="3"/><rect x="28" y="158" width="26" height="24" fill="#4a6fa8" stroke="var(--outline)" stroke-width="3"/><rect x="60" y="158" width="26" height="24" fill="#4a6fa8" stroke="var(--outline)" stroke-width="3"/>'
    + '<rect x="22" y="232" width="30" height="8" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="22" y="240" width="30" height="14" fill="#4A1A24" stroke="var(--outline)" stroke-width="3"/><rect x="58" y="232" width="30" height="8" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="58" y="240" width="30" height="14" fill="#4A1A24" stroke="var(--outline)" stroke-width="3"/><rect x="94" y="232" width="30" height="8" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="94" y="240" width="30" height="14" fill="#4A1A24" stroke="var(--outline)" stroke-width="3"/><rect x="130" y="232" width="30" height="8" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="130" y="240" width="30" height="14" fill="#4A1A24" stroke="var(--outline)" stroke-width="3"/><rect x="166" y="232" width="30" height="8" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="166" y="240" width="30" height="14" fill="#4A1A24" stroke="var(--outline)" stroke-width="3"/>'
    + '<rect x="44" y="200" width="12" height="16" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="44" y="216" width="12" height="16" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect class="wil-flame" x="43" y="188" width="14" height="8" fill="#E8B86A"/><rect x="88" y="200" width="12" height="16" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect x="88" y="216" width="12" height="16" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/><rect class="wil-flame" x="87" y="188" width="14" height="8" fill="#E8B86A"/>'
    + '<rect x="148" y="148" width="76" height="76" fill="#F3E6D8" stroke="var(--outline)" stroke-width="3"/>'
    + '<rect x="156" y="156" width="12" height="12" fill="#8A3A4A"/>'
    + '<text class="wil-q" x="174" y="186" font-size="11">?</text>'
    + '<rect x="186" y="174" width="5" height="5" fill="#1A1416"/>'
    + '<rect x="196" y="174" width="5" height="5" fill="#1A1416"/>'
    + '<rect x="206" y="174" width="5" height="5" fill="#1A1416"/>'
    + '<text class="wil-big" x="156" y="210" font-size="11">ALL</text>'
    + '</svg>';
};
