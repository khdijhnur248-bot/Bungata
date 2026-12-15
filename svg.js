/* ============================================================
   BUNGATA — Botanical SVG Illustrations
   Hand-drawn "coloring page" line art for each flower.
   Exposed on window.BungataSVG
   ============================================================ */
(function (global) {
  'use strict';

  function svgWrapper(inner, viewBox) {
    viewBox = viewBox || '0 0 300 300';
    return '<svg viewBox="' + viewBox + '" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<g stroke="#1F5132" stroke-width="1.8" stroke-linejoin="round">' + inner + '</g></svg>';
  }

  var SVG = {
    // Lotus (Teratai)
    lotus: svgWrapper(
      '<ellipse cx="150" cy="240" rx="120" ry="16" fill="#3FB6A8" fill-opacity=".25"/>' +
      '<ellipse cx="110" cy="245" rx="38" ry="9" fill="#9CCB6E" fill-opacity=".4"/>' +
      '<ellipse cx="190" cy="245" rx="38" ry="9" fill="#9CCB6E" fill-opacity=".4"/>' +
      '<g transform="translate(150 150)">' +
        '<g fill="#F8B6CE" fill-opacity=".85">' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(45)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(90)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(135)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(180)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(225)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(270)"/>' +
          '<path d="M0 -90 C -18 -60, -18 -20, 0 0 C 18 -20, 18 -60, 0 -90z" transform="rotate(315)"/>' +
        '</g>' +
        '<g fill="#E63E7A" fill-opacity=".7">' +
          '<path d="M0 -65 C -12 -45, -12 -16, 0 0 C 12 -16, 12 -45, 0 -65z" transform="rotate(22)"/>' +
          '<path d="M0 -65 C -12 -45, -12 -16, 0 0 C 12 -16, 12 -45, 0 -65z" transform="rotate(112)"/>' +
          '<path d="M0 -65 C -12 -45, -12 -16, 0 0 C 12 -16, 12 -45, 0 -65z" transform="rotate(202)"/>' +
          '<path d="M0 -65 C -12 -45, -12 -16, 0 0 C 12 -16, 12 -45, 0 -65z" transform="rotate(292)"/>' +
        '</g>' +
        '<circle cx="0" cy="0" r="16" fill="#F7C325"/>' +
      '</g>'
    ),

    // Jasmine (Melati)
    jasmine: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 80 C -8 60, -8 40, 0 20 C 8 40, 8 60, 0 80z" fill="#9CCB6E" fill-opacity=".5"/>' +
        '<path d="M0 80 L 0 -60" stroke-width="2"/>' +
        '<path d="M0 40 C -20 35, -28 45, -30 60 C -10 60, 0 50, 0 40z" fill="#3E8E5E" fill-opacity=".5"/>' +
        '<path d="M0 0 C 20 -5, 28 5, 30 20 C 10 20, 0 10, 0 0z" fill="#3E8E5E" fill-opacity=".5"/>' +
        '<g transform="translate(0 -60)">' +
          '<g fill="#FFFCF4">' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14"/>' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14" transform="rotate(60)"/>' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14" transform="rotate(120)"/>' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14" transform="rotate(180)"/>' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14" transform="rotate(240)"/>' +
            '<ellipse cx="0" cy="-10" rx="7" ry="14" transform="rotate(300)"/>' +
          '</g>' +
          '<circle cx="0" cy="0" r="4" fill="#F7C325"/>' +
        '</g>' +
        '<g transform="translate(20 -30)">' +
          '<g fill="#FFFCF4" fill-opacity=".9">' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(72)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(144)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(216)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(288)"/>' +
          '</g>' +
          '<circle cx="0" cy="0" r="3" fill="#F7C325"/>' +
        '</g>' +
        '<g transform="translate(-22 -20)">' +
          '<g fill="#FFFCF4" fill-opacity=".9">' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(72)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(144)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(216)"/>' +
            '<ellipse cx="0" cy="-7" rx="5" ry="10" transform="rotate(288)"/>' +
          '</g>' +
          '<circle cx="0" cy="0" r="3" fill="#F7C325"/>' +
        '</g>' +
      '</g>'
    ),

    // Hibiscus (Kembang Sepatu)
    hibiscus: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 100 C 0 70, 0 40, 0 10" stroke-width="2"/>' +
        '<path d="M0 60 C -25 55, -35 65, -38 85 C -15 85, 0 75, 0 60z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<path d="M0 30 C 25 25, 35 35, 38 55 C 15 55, 0 45, 0 30z" fill="#9CCB6E" fill-opacity=".55"/>' +
        '<g fill="#E63E7A" fill-opacity=".9">' +
          '<path d="M0 0 C -25 -25, -45 -20, -50 0 C -45 20, -25 25, 0 0z"/>' +
          '<path d="M0 0 C -25 -25, -45 -20, -50 0 C -45 20, -25 25, 0 0z" transform="rotate(72)"/>' +
          '<path d="M0 0 C -25 -25, -45 -20, -50 0 C -45 20, -25 25, 0 0z" transform="rotate(144)"/>' +
          '<path d="M0 0 C -25 -25, -45 -20, -50 0 C -45 20, -25 25, 0 0z" transform="rotate(216)"/>' +
          '<path d="M0 0 C -25 -25, -45 -20, -50 0 C -45 20, -25 25, 0 0z" transform="rotate(288)"/>' +
        '</g>' +
        '<circle cx="0" cy="0" r="12" fill="#F2731C"/>' +
        '<g stroke="#F2731C" stroke-width="2" fill="none">' +
          '<path d="M0 -12 L0 -28"/><path d="M7 -10 L18 -22"/><path d="M11 -3 L26 -8"/>' +
          '<path d="M11 3 L26 8"/><path d="M7 10 L18 22"/><path d="M0 12 L0 28"/>' +
          '<path d="M-7 10 L-18 22"/><path d="M-11 3 L-26 8"/><path d="M-11 -3 L-26 -8"/>' +
          '<path d="M-7 -10 L-18 -22"/>' +
        '</g>' +
      '</g>'
    ),

    // Orchid (Anggrek Bulan)
    orchid: svgWrapper(
      '<g transform="translate(150 160)">' +
        '<path d="M0 80 C 0 50, 0 20, 0 -20" stroke-width="2"/>' +
        '<path d="M0 40 C -22 35, -32 45, -35 62 C -12 62, 0 52, 0 40z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<path d="M0 10 C 22 5, 32 15, 35 32 C 12 32, 0 22, 0 10z" fill="#9CCB6E" fill-opacity=".55"/>' +
        '<g fill="#B8A4D9" fill-opacity=".85">' +
          '<ellipse cx="0" cy="-50" rx="20" ry="35"/>' +
          '<ellipse cx="-35" cy="-30" rx="20" ry="14" transform="rotate(-30 -35 -30)"/>' +
          '<ellipse cx="35" cy="-30" rx="20" ry="14" transform="rotate(30 35 -30)"/>' +
          '<ellipse cx="-28" cy="-60" rx="18" ry="12" transform="rotate(-40 -28 -60)"/>' +
          '<ellipse cx="28" cy="-60" rx="18" ry="12" transform="rotate(40 28 -60)"/>' +
        '</g>' +
        '<ellipse cx="0" cy="-45" rx="14" ry="20" fill="#E63E7A" fill-opacity=".7"/>' +
        '<circle cx="0" cy="-50" r="6" fill="#F7C325"/>' +
        '<path d="M0 -44 L0 -30" stroke="#1B2A4E" stroke-width="2"/>' +
      '</g>'
    ),

    // Frangipani (Kamboja)
    frangipani: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<g fill="#FFFCF4" stroke-width="1.8">' +
          '<path d="M0 0 C -15 -25, -10 -55, 0 -65 C 10 -55, 15 -25, 0 0z"/>' +
          '<path d="M0 0 C -15 -25, -10 -55, 0 -65 C 10 -55, 15 -25, 0 0z" transform="rotate(72)"/>' +
          '<path d="M0 0 C -15 -25, -10 -55, 0 -65 C 10 -55, 15 -25, 0 0z" transform="rotate(144)"/>' +
          '<path d="M0 0 C -15 -25, -10 -55, 0 -65 C 10 -55, 15 -25, 0 0z" transform="rotate(216)"/>' +
          '<path d="M0 0 C -15 -25, -10 -55, 0 -65 C 10 -55, 15 -25, 0 0z" transform="rotate(288)"/>' +
        '</g>' +
        '<circle cx="0" cy="0" r="10" fill="#F7C325"/>' +
        '<circle cx="0" cy="0" r="6" fill="#F2731C"/>' +
      '</g>'
    ),

    // Bougainvillea (Bugenvil)
    bougainvillea: svgWrapper(
      '<g transform="translate(150 160)">' +
        '<path d="M0 80 C 0 50, -10 20, -5 -10" stroke-width="2"/>' +
        '<path d="M0 80 C 5 50, 15 20, 10 -10" stroke-width="2"/>' +
        '<path d="M-5 30 C -25 25, -35 35, -38 50 C -18 50, -8 40, -5 30z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#E63E7A" fill-opacity=".85">' +
          '<path d="M-5 -10 C -20 -20, -30 -10, -28 8 C -12 4, -8 -2, -5 -10z"/>' +
          '<path d="M-5 -10 C -25 -30, -15 -45, 0 -42 C 5 -25, 0 -15, -5 -10z"/>' +
          '<path d="M10 -10 C 25 -20, 35 -10, 33 8 C 17 4, 13 -2, 10 -10z"/>' +
          '<path d="M10 -10 C 30 -30, 20 -45, 5 -42 C 0 -25, 5 -15, 10 -10z"/>' +
          '<path d="M0 -25 C -10 -45, 0 -55, 12 -50 C 15 -35, 8 -28, 0 -25z"/>' +
        '</g>' +
        '<g fill="#F7C325"><circle cx="-5" cy="-10" r="3"/><circle cx="10" cy="-10" r="3"/><circle cx="0" cy="-25" r="3"/></g>' +
      '</g>'
    ),

    // Rose (Mawar)
    rose: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 100 C 0 70, 0 30, 0 0" stroke-width="2"/>' +
        '<path d="M0 60 C -25 55, -35 65, -38 85 C -15 85, 0 75, 0 60z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<path d="M0 30 C 25 25, 35 35, 38 55 C 15 55, 0 45, 0 30z" fill="#9CCB6E" fill-opacity=".55"/>' +
        '<g fill="#E63E7A" fill-opacity=".88">' +
          '<path d="M0 0 C -30 -20, -35 -50, 0 -70 C 35 -50, 30 -20, 0 0z"/>' +
        '</g>' +
        '<g fill="#F8B6CE" fill-opacity=".9">' +
          '<path d="M0 -10 C -18 -22, -20 -42, 0 -55 C 20 -42, 18 -22, 0 -10z"/>' +
        '</g>' +
        '<path d="M0 -25 C -10 -32, -10 -45, 0 -50" fill="none" stroke="#1F5132" stroke-width="1.4"/>' +
        '<path d="M0 -25 C 10 -32, 10 -45, 0 -50" fill="none" stroke="#1F5132" stroke-width="1.4"/>' +
        '<circle cx="0" cy="-35" r="6" fill="#F2731C"/>' +
      '</g>'
    ),

    // Sunflower (Bunga Matahari)
    sunflower: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 110 C 0 80, 0 50, 0 20" stroke-width="2"/>' +
        '<path d="M0 70 C -28 65, -40 75, -44 95 C -16 95, 0 85, 0 70z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<path d="M0 40 C 28 35, 40 45, 44 65 C 16 65, 0 55, 0 40z" fill="#9CCB6E" fill-opacity=".55"/>' +
        '<g fill="#F7C325" fill-opacity=".95">' +
          Array.from({length:12},function(_,i){
            return '<path d="M0 0 C -10 -20, -8 -40, 0 -50 C 8 -40, 10 -20, 0 0z" transform="rotate('+(i*30)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="0" r="22" fill="#1B2A4E"/>' +
        '<g fill="#F2731C"><circle cx="-8" cy="-6" r="2"/><circle cx="6" cy="-8" r="2"/><circle cx="8" cy="6" r="2"/><circle cx="-6" cy="8" r="2"/><circle cx="0" cy="0" r="2"/></g>' +
      '</g>'
    ),

    // Ylang-ylang (Kenanga)
    ylang: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 100 C 0 70, 0 30, 0 0" stroke-width="2"/>' +
        '<path d="M0 60 C -25 55, -35 65, -38 85 C -15 85, 0 75, 0 60z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#9CCB6E" fill-opacity=".55">' +
          '<path d="M0 30 C 25 25, 35 35, 38 55 C 15 55, 0 45, 0 30z"/>' +
        '</g>' +
        '<g fill="#F7C325" fill-opacity=".85">' +
          Array.from({length:8},function(_,i){
            return '<path d="M0 0 C -8 -18, -6 -36, 0 -42 C 6 -36, 8 -18, 0 0z" transform="rotate('+(i*45)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="-8" r="8" fill="#F2731C"/>' +
      '</g>'
    ),

    // Roselle (Rosella)
    roselle: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 110 C 0 80, 0 50, 0 20" stroke-width="2"/>' +
        '<path d="M0 70 C -28 65, -40 75, -44 95 C -16 95, 0 85, 0 70z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#E63E7A" fill-opacity=".85">' +
          Array.from({length:6},function(_,i){
            return '<path d="M0 0 C -15 -15, -22 -10, -28 0 C -22 10, -15 15, 0 0z" transform="rotate('+(i*60)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="0" r="12" fill="#F2731C"/>' +
        '<g fill="#F7C325"><circle cx="-6" cy="-6" r="2"/><circle cx="6" cy="-6" r="2"/><circle cx="0" cy="6" r="2"/></g>' +
      '</g>'
    ),

    // Butterfly pea (Telang)
    telang: svgWrapper(
      '<g transform="translate(150 160)">' +
        '<path d="M0 90 C 0 60, 0 30, 0 0" stroke-width="2"/>' +
        '<path d="M0 50 C -22 45, -32 55, -35 72 C -12 72, 0 62, 0 50z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#7FB5DB" fill-opacity=".9">' +
          '<ellipse cx="0" cy="-30" rx="14" ry="22"/>' +
          '<ellipse cx="-22" cy="-12" rx="18" ry="14" transform="rotate(-20 -22 -12)"/>' +
          '<ellipse cx="22" cy="-12" rx="18" ry="14" transform="rotate(20 22 -12)"/>' +
          '<ellipse cx="-14" cy="-42" rx="12" ry="10"/>' +
          '<ellipse cx="14" cy="-42" rx="12" ry="10"/>' +
        '</g>' +
        '<ellipse cx="0" cy="-30" rx="6" ry="14" fill="#1B2A4E"/>' +
        '<circle cx="0" cy="-30" r="4" fill="#F7C325"/>' +
      '</g>'
    ),

    // Torch ginger (Kecombrang)
    torch: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 110 C 0 80, 0 50, 0 20" stroke-width="2"/>' +
        '<path d="M0 70 C -28 65, -40 75, -44 95 C -16 95, 0 85, 0 70z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<path d="M0 30 C 28 25, 40 35, 44 55 C 16 55, 0 45, 0 30z" fill="#9CCB6E" fill-opacity=".55"/>' +
        '<g fill="#E63E7A" fill-opacity=".7">' +
          Array.from({length:12},function(_,i){
            return '<path d="M0 0 C -6 -30, -4 -55, 0 -70 C 4 -55, 6 -30, 0 0z" transform="rotate('+(i*30)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="0" r="10" fill="#F7C325"/>' +
      '</g>'
    ),

    // Cempaka
    cempaka: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 100 C 0 70, 0 30, 0 0" stroke-width="2"/>' +
        '<path d="M0 60 C -25 55, -35 65, -38 85 C -15 85, 0 75, 0 60z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#F7C325" fill-opacity=".85">' +
          Array.from({length:5},function(_,i){
            return '<path d="M0 0 C -12 -22, -10 -50, 0 -60 C 10 -50, 12 -22, 0 0z" transform="rotate('+(i*72)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="-20" r="8" fill="#F2731C"/>' +
      '</g>'
    ),

    // Zinnia
    zinnia: svgWrapper(
      '<g transform="translate(150 150)">' +
        '<path d="M0 110 C 0 80, 0 50, 0 20" stroke-width="2"/>' +
        '<path d="M0 70 C -28 65, -40 75, -44 95 C -16 95, 0 85, 0 70z" fill="#3E8E5E" fill-opacity=".55"/>' +
        '<g fill="#F2731C" fill-opacity=".9">' +
          Array.from({length:15},function(_,i){
            return '<path d="M0 0 C -8 -18, -6 -38, 0 -45 C 6 -38, 8 -18, 0 0z" transform="rotate('+(i*24)+')"/>';
          }).join('') +
        '</g>' +
        '<circle cx="0" cy="0" r="14" fill="#F7C325"/>' +
        '<circle cx="0" cy="0" r="8" fill="#1B2A4E"/>' +
      '</g>'
    )
  };

  global.BungataSVG = SVG;
})(window);
