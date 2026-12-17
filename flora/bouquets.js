// Inline artwork. Each instance has its own IDs, including the builder and cart.
const bouquet = (() => {
  let serial = 0;
  const palettes = [
    { blooms: [[4, '#AE93CC'], [2, '#E2C2DF'], [0, '#F1DBDC'], [3, '#A782BD']], paper: '#BFADC3', spread: 1.02, lift: 4 },
    { blooms: [[0, '#CB8197'], [0, '#EBACBE'], [2, '#F3D5DA'], [1, '#CE839C']], paper: '#CA94A7', spread: 0.96, lift: -3 },
    { blooms: [[1, '#AD756C'], [0, '#E1AF93'], [2, '#E5C8A6'], [0, '#CC9390']], paper: '#C8A582', spread: 1.08, lift: -4 },
    { blooms: [[0, '#E7DCC7'], [4, '#D7DABF'], [2, '#EFE9DA'], [3, '#DAD8C4']], paper: '#B9C1AD', spread: 1.02, lift: 12 },
    { blooms: [[0, '#E694A4'], [1, '#E9B1A2'], [3, '#DF837F'], [2, '#F0BAA9']], paper: '#D5A49B', spread: 0.97, lift: 7 },
    { blooms: [[0, '#BD768B'], [4, '#C1ABCD'], [1, '#E7B5B4'], [2, '#EDC6A7']], paper: '#B68E9F', spread: 1.11, lift: 15 },
  ];

  const shapes = [
    'M0 5C-8-4-26-14-26-34c0-15 24-22 40-15 19 8 19 23 2 38C9-5 5 1 0 5Z',
    'M0 4C-8-8-21-26-18-43c2-13 12-17 19-28 17 20 24 26 19 42C16-17 6-5 0 4Z',
    'M0 7C-6-4-28-19-24-36c3-12 16-10 23-19 6 6 25 6 26 18C28-19 8-4 0 7Z',
  ];

  function tint(hex, amount) {
    const number = parseInt(hex.slice(1), 16);
    const target = amount < 0 ? 14 : 255;
    return '#' + [16, 8, 0].map(shift => {
      const channel = (number >> shift) & 255;
      return Math.round(channel + (target - channel) * Math.abs(amount)).toString(16).padStart(2, '0');
    }).join('');
  }

  const stops = colors => colors.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join('');
  const rings = [
    [[10, 1, 21, 0], [9, .8, 15, 22], [8, .61, 11, 0], [6, .43, 7, 13], [5, .25, 4, 33]],
    [[12, .91, 13, 0], [11, .77, 11, 13], [10, .63, 8, 5], [8, .48, 6, 21], [6, .32, 4, 10]],
    [[11, .93, 12, 0], [11, .81, 11, 14], [10, .68, 9, 0], [9, .54, 7, 23], [7, .41, 5, 6], [6, .27, 4, 31]],
  ];

  function flowerArt(type, id, color) {
    const glow = tint(color, .72);
    const shade = tint(color, -.48);
    const deep = tint(color, -.66);
    const lip = tint(color, .32);
    const gradient = (name, colors) =>
      `<linearGradient id="${id}-${name}" x1="0%" y1="100%" x2="64%" y2="0%">${stops(colors)}</linearGradient>`;
    const gradients = [
      gradient('petal', [[0, deep], [.4, shade], [.74, color], [1, glow]]),
      gradient('lit', [[0, shade], [.43, color], [.84, lip], [1, glow]]),
    ].join('');
    let art;
    if (type <= 2) {
      art = `<path d="M-65 3C-67-29-40-60-3-63c32-1 67 21 68 56 1 43-30 65-61 66C-34 60-62 40-65 3Z" fill="${shade}"/>`;
      art += rings[type].map(([petals, scale, radius, turn], layer) => {
        return Array.from({ length: petals }, (_, index) => {
          const angle = 360 * index / petals + turn + 3.2 * Math.sin(index * 3);
          const squish = 0.87 + ((index + 2 * layer) % 4) * .075;
          const style = (index + layer) % 3 === 0 ? 'petal' : 'lit';
          return `<path d="${shapes[type]}" transform="rotate(${angle.toFixed(2)}) translate(0 -${radius}) scale(${(scale * squish).toFixed(2)} ${scale})" fill="url(#${id}-${style})" stroke="${glow}" stroke-opacity=".57" stroke-width=".8"/>`;
        }).join('');
      }).join('');
      art += `<path d="M-8 7c-5-5-2-12 5-15 7-3 15 3 12 9C7 8 1 11-2 7c4 0 7-5 5-7-2-3-8-1-8 3Z" fill="${deep}" opacity=".79"/>`;
    } else if (type === 3) {
      art = `<g stroke="${glow}" stroke-width="1.25" stroke-opacity=".68">
        <path d="M-1 66C-31 60-59 31-58-34c19 25 27 9 44-27C7-41 22-43 43-58c18 50 16 93-13 114Z" fill="url(#${id}-petal)"/>
        <path d="M2 62C-23 51-40-1-30-52c22 8 34 31 39 61 5-30 21-49 41-56C44 7 28 49 2 62Z" fill="url(#${id}-lit)"/>
        <path d="M-6 62C-33 48-49 12-54-16c20 17 33 11 49 42C5-1 29-8 51-15 42 21 19 59-6 62Z" fill="url(#${id}-petal)"/>
        <path d="M-6 56C1 25 10 5 34-10 24 11 10 45-6 56Z" fill="${glow}" stroke="none" opacity=".19"/>
      </g>`;
    } else {
      const cluster = [[-30,-35,1], [4,-43,.98], [34,-32,1], [-48,-10,.93], [50,-3,.97], [-42,22,1], [46,25,1.04], [-19,47,.98], [17,47,.9], [-18,-11,1.09], [18,-10,1.05], [0,19,1.21]];
      art = `<circle r="59" fill="${shade}"/>` + cluster.map(([x, y, scale], index) => {
        return `<g transform="translate(${x} ${y}) rotate(${index * 27}) scale(${scale})"><path d="M0 1C-11-3-21-9-16-18c4-7 12-4 16 1 5-7 13-9 17-3 4 7 0 15-12 20 13-1 21 4 18 13-4 10-17 6-22-5-1 14-13 19-20 12C-26 13-18 4 0 1Z" fill="url(#${id}-lit)" stroke="${glow}" stroke-opacity=".61" stroke-width=".66"/><circle cx="1" cy="2" r="3" fill="${shade}"/><circle cx=".4" cy="1" r="1.15" fill="${glow}"/></g>`;
      }).join('');
    }
    return gradients + `<g id="${id}">${art}</g>`;
  }

  const fixed = number => Math.round(number * 10) / 10;

  return function bouquet(type, color, count, wrap, variant = 0) {
    const id = 'lumiere-bouquet-' + (++serial);
    const recipe = palettes[variant - 1];
    const blooms = recipe?.blooms ?? [
      [type, tint(color, -.15)], [type, color], [type, tint(color, .2)],
    ];
    const sizes = [15, 25, 35, 51];
    const size = Math.max(0, sizes.indexOf(count));
    const flowerCount = sizes[size];
    const spread = (recipe?.spread ?? 1) * (0.87 + size * .074);
    const lift = (recipe?.lift ?? 0) + size * 4;
    const paper = recipe?.paper ?? tint(color, .26);
    const colors = {
      outer: [[0, tint(paper, .77)], [.25, tint(paper, .43)], [.64, paper], [1, tint(paper, -.23)]],
      inner: [[0, tint(paper, -.35)], [.45, tint(paper, .13)], [1, tint(paper, .73)]],
      ribbon: [[0, tint(paper, -.4)], [.28, tint(paper, .53)], [.54, tint(paper, -.15)], [.78, tint(paper, .53)], [1, tint(paper, -.28)]],
      foliage: [[0, '#404C37'], [.5, '#657859'], [.8, '#879475'], [1, '#ADB091']],
    };
    const gradient = (name, values) => `<linearGradient id="${id}-${name}" x2="100%" y2="62%">${stops(values)}</linearGradient>`;
    const paint = name => `url(#${id}-${name})`;
    const position = Array.from({ length: flowerCount }, (_, index) => {
      const angle = index * 2.39996323 + variant * .65;
      const radius = Math.sqrt((index + .5) / flowerCount);
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      return { x: 208 + x * 124 * spread, y: 170 + y * 82 * spread - lift, index, angle, radius };
    }).sort((left, right) => left.y - right.y);

    const stems = position.map(({ x, y, index }) => {
      const target = 195 + index % 8 * 4;
      return `<path d="M${fixed(x)} ${fixed(y)}Q${fixed((x + target) / 2)} 251 ${target} ${377 + index % 5 * 4}" fill="none" stroke="${index % 2 ? '#82906A' : '#687554'}" stroke-linecap="round" stroke-width="${2.6 + index % 4 * .54}"/>`;
    }).join('');
    const leaves = Array.from({ length: 19 }, (_, index) => {
      const angle = index * 19.7 + variant * 11;
      const radians = angle * Math.PI / 180;
      const x = 207 + Math.sin(radians) * (70 + index % 4 * 13) * spread;
      const y = 172 - Math.cos(radians) * (50 + index % 3 * 16) * spread - lift;
      return `<use href="#${id}-leaf" transform="translate(${fixed(x)} ${fixed(y)}) rotate(${fixed(angle)}) scale(${.63 + index % 4 * .12})"/>`;
    }).join('');
    const flowers = position.map(({ x, y, index, angle, radius }) => {
      const scale = (0.63 - radius * .12 + ((index * 7) % 13) * .012) * (1 - size * .08);
      const style = (index + Math.floor(index / 3)) % blooms.length;
      return `<use href="#${id}-flower-${style}" transform="translate(${fixed(x)} ${fixed(y)}) rotate(${fixed(angle * 180 / Math.PI % 90 - 45)}) scale(${scale.toFixed(3)})"/>`;
    }).join('');
    const paperBack = `<g fill="${paint('inner')}" stroke="${tint(paper, .74)}" stroke-width="1.15">
      <path d="M203 360C155 318 84 273 48 199L39 132l91 25 31-79 74 87 73-64 4 68 67-14-39 97C305 291 247 326 203 360Z"/>
      <path d="m202 331-82-87-56-112 65 25 25 70 54-66 35 25 63-62-16 106 75-62-49 99Z" opacity=".53"/>
    </g>`;
    const paperFront = `<g stroke="${tint(paper, .62)}" stroke-width="1.3">
      <path d="M196 364C138 328 91 279 66 221l-24-63c34 47 76 72 105 85l32 11 46 72Z" fill="${paint('outer')}"/>
      <path d="M197 358c46-50 86-88 117-104l59-70-20 77c-28 34-74 69-135 101Z" fill="${paint('inner')}"/>
      <path d="m199 365-88-84-30-77 61 39 42 28 37-3 108-52-28 61c-25 43-49 62-85 91Z" fill="${paint('outer')}"/>
      <path d="m202 353-37-52-45-39 37 10 35 18 22 17-24-17 28-12 66-26-46 60-23 42Z" fill="${paint('inner')}" opacity=".66"/>
      <path d="m190 339 27 1 22 52-28 13-25-10Z" fill="${paint('outer')}"/>
      <path d="m117 258 49 52 34 37m96-92-44 51-37 40m-20 9 3 40" fill="none" opacity=".65"/>
    </g>`;
    const ribbon = `<g fill="${paint('ribbon')}" stroke="${tint(paper, -.23)}" stroke-width=".57" transform="translate(207 348)">
      <path d="M-3 2c-23 9-27 34-47 41l20-2 6 9C-9 32-9 17 1 6Z"/>
      <path d="M1 1c24 6 23 38 39 52l2-13 18 4C41 27 30 9 7 4Z"/>
      <path d="M-1 6c-17 5-35 3-44-11-2-6 7-14 17-12 11 4 22 10 30 16l2 5-5 2Zm-35-16c4 8 12 10 28 11-12-7-23-14-28-11Z" fill-rule="evenodd"/>
      <path d="M3 0c16-16 30-25 39-16 10 11-9 21-38 23L3 0Zm6 1c10-1 22-6 25-11-7-2-18 3-25 11Z" fill-rule="evenodd"/>
      <path d="M-6-3Q1-8 8-2L7 6Q1 10-5 6Z"/>
    </g>`;
    const boxBack = `<ellipse cx="208" cy="283" rx="88" ry="24" fill="${tint(paper, -.41)}"/>`;
    const boxFront = `<g><path d="M117 281v81c0 28 182 30 182 0v-81c-25 23-153 25-182 0Z" fill="${paint('outer')}"/>
      <path d="M117 283c19 21 158 24 182 0v-7c-28 20-158 20-182 0Z" fill="${paint('inner')}" stroke="${tint(paper, .64)}" stroke-width="1"/>
      <path d="M117 357c20 24 157 27 182 0" fill="none" stroke="${tint(paper, -.4)}" opacity=".42"/>
      <path d="M208 316c-17-15-23 10 0 17 23-7 17-32 0-17Z" fill="none" stroke="${tint(paper, -.45)}" stroke-width="1"/>
      <text x="208" y="350" text-anchor="middle" fill="${tint(paper, -.49)}" font-family="Georgia, serif" font-size="9" letter-spacing="2.1">LUMIÈRE FLORA</text></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 416 424" aria-hidden="true" focusable="false">
      <defs>
        ${Object.entries(colors).map(([name, values]) => gradient(name, values)).join('')}
        <radialGradient id="${id}-ground"><stop stop-color="#69414F" stop-opacity=".2"/><stop offset="1" stop-color="#69414F" stop-opacity="0"/></radialGradient>
        <g id="${id}-leaf"><path d="M0 5C-4-15-25-28-17-48c6-11 0-15 3-24 13 12 33 20 34 40C19-16 7-12 0 5Z" fill="${paint('foliage')}"/>
        <path d="M0 0c7-23-6-48-13-67M4-21l-14-9M3-32l9-10m-13-5-11-8" fill="none" stroke="#D6D7BC" stroke-opacity=".48" stroke-width=".8"/></g>
        ${blooms.map(([flowerType, shade], index) => flowerArt(flowerType, `${id}-flower-${index}`, shade)).join('')}
      </defs>
      <ellipse cx="208" cy="397" rx="127" ry="22" fill="${paint('ground')}"/>
      ${wrap === 0 ? paperBack : wrap === 2 ? boxBack : ''}
      ${stems}${leaves}${flowers}
      ${wrap === 0 ? paperFront : wrap === 2 ? boxFront : ''}
      ${wrap === 2 ? '' : ribbon}
    </svg>`;
  };
})();
