// Blue Hour stand-in scenes: a drawn landscape for any trip without a photo yet.
// tripScene(trip) returns an <svg> string sized for a 2.39:1 frame.
(function(){
  let n = 0;
  const stars = '<g fill="#fff"><circle cx="40" cy="28" r="1.2"/><circle cx="120" cy="16" r="1"/><circle cx="210" cy="40" r="1.4"/><circle cx="300" cy="20" r="1"/><circle cx="390" cy="36" r="1.2"/><circle cx="450" cy="14" r="1"/></g>';
  const sky = (id, a, b, c) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="478" height="200" fill="url(#${id})"/>`;
  const S = {
    mountain: id => sky(id,'#1B2A4A','#4C6E8C','#A9BFC4') + stars +
      '<path d="M0 150 L90 70 L150 120 L230 50 L310 120 L380 80 L478 140 V200 H0Z" fill="#DCE5EA"/>' +
      '<path d="M230 50 L300 114 L270 104 L250 118 L232 100 L214 112 L190 92Z" fill="#B7C6D0"/>' +
      '<path d="M0 172 L120 134 L240 166 L360 136 L478 170 V200 H0Z" fill="#2A4656"/>' +
      '<path d="M60 186 L72 146 L84 186Z M96 190 L110 140 L124 190Z M400 186 L412 150 L424 186Z" fill="#14262E"/>',
    lake: id => sky(id,'#2A3E62','#6F8DA6','#E8CFB0') + stars +
      '<path d="M0 120 L80 64 L130 100 L200 48 L270 108 L330 76 L400 112 L478 86 V200 H0Z" fill="#5E7486"/>' +
      '<rect y="132" width="478" height="68" fill="#3F6C77"/>' +
      '<g fill="#F7E3C8" opacity=".45"><rect x="150" y="144" width="180" height="2"/><rect x="190" y="158" width="100" height="2"/></g>' +
      '<path d="M70 162 L84 112 L98 162Z M110 164 L126 102 L142 164Z M380 160 L394 114 L408 160Z" fill="#14262E"/>',
    coast: id => sky(id,'#F2B98F','#F5DDB6','#F5DDB6') +
      '<rect y="120" width="478" height="80" fill="#3F8E96"/><rect y="160" width="478" height="40" fill="#16424C" opacity=".55"/>' +
      '<circle cx="330" cy="104" r="20" fill="#FFF1D6"/>' +
      '<path d="M0 200 V140 C80 130 160 150 260 180 L300 200Z" fill="#E9DCC4"/>' +
      '<rect x="90" y="70" width="8" height="70" fill="#F7F3EA"/><rect x="86" y="62" width="16" height="10" fill="#D9603F"/>',
    tropic: id => sky(id,'#8EC0C8','#BFD9DD','#F2E3CC') +
      '<circle cx="360" cy="60" r="22" fill="#F7E3B5"/>' +
      '<path d="M0 132 C60 112 120 140 180 124 C240 108 300 128 478 118 V200 H0Z" fill="#2E8A8C"/>' +
      '<path d="M0 176 C120 166 260 186 478 170 V200 H0Z" fill="#F2E8D8"/>' +
      '<path d="M76 172 C74 140 70 112 64 90" stroke="#14262E" stroke-width="6" fill="none"/>' +
      '<path d="M64 90 C48 82 34 86 24 96 M64 90 C80 78 96 80 106 90 M64 90 C58 74 48 66 36 66 M64 90 C72 72 86 66 98 68" stroke="#1F3B2D" stroke-width="7" fill="none" stroke-linecap="round"/>',
    city: id => sky(id,'#1B1430','#6E3C5A','#F0A35C') + stars +
      '<path d="M0 160 H40 V120 H52 V90 H64 V120 H90 V70 H110 V120 H140 V100 H170 V140 H210 V60 L226 50 L242 60 V140 H280 V110 H310 V150 H350 V95 H372 V150 H420 V125 H478 V200 H0Z" fill="#0B0A12"/>' +
      '<g fill="#FFD27A"><rect x="96" y="80" width="4" height="5"/><rect x="216" y="74" width="4" height="5"/><rect x="230" y="96" width="4" height="5"/><rect x="356" y="106" width="4" height="5"/><rect x="150" y="110" width="4" height="5"/><rect x="290" y="120" width="4" height="5"/></g>',
    home: id => sky(id,'#2A3E62','#C98A6B','#F0CFAE') + stars.replace(/r="1\.4"/g,'r="1"') +
      '<path d="M0 140 C100 110 200 150 300 126 C380 108 430 124 478 118 V200 H0Z" fill="#5E7A5A"/>' +
      '<path d="M0 168 C120 150 260 176 478 156 V200 H0Z" fill="#2F4A3A"/>' +
      '<path d="M300 118 h40 v26 h-40Z" fill="#14262E"/><path d="M296 120 L320 100 L344 120Z" fill="#14262E"/><rect x="314" y="128" width="8" height="8" fill="#FFD27A"/>'
  };
  function kind(t){
    const s = ((t.title||'')+' '+(t.place||'')).toLowerCase();
    if(/puerto rico|hawaii|keys|caribbean/.test(s)) return 'tropic';
    if(/beach|cape|coast|bay|island|shore/.test(s)) return 'coast';
    if(/lake/.test(s)) return 'lake';
    if(/ski|valley|tahoe|mountain|vail|aspen|park city|cabin/.test(s)) return 'mountain';
    if(/home|thanksgiving|christmas|fourth/.test(s)) return 'home';
    return 'city';
  }
  window.tripScene = function(t){
    const id = 'scn' + (++n);
    return `<svg viewBox="0 0 478 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${S[kind(t)](id)}</svg>`;
  };
})();
