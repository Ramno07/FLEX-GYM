// Coordinates refer to the two figures in the 1254 × 1254 anatomy illustration.
// The left-hand paths are mirrored around the centre of each figure.
const front = {
  shoulders: [181, 245, "M166 326 Q132 275 177 230 Q202 200 251 216 Q215 230 209 288 Q181 297 166 326Z"],
  chest: [381, 273, "M325 244 C325 203 239 200 209 286 C220 345 314 341 325 292Z"],
  arms: [179, 361, "M209 288 Q233 354 187 414 Q172 493 125 566 L80 566 Q101 462 133 395 Q132 347 154 309 L166 326 Q178 297 209 288Z"],
  core: [364, 414, "M326 312 Q274 347 222 321 L210 363 Q246 428 222 504 Q251 528 326 528Z"],
  legs: [259, 706, "M207 591 Q167 664 212 797 L211 884 Q171 946 219 1117 L260 1117 Q302 953 281 875 Q298 831 303 786 Q328 698 326 630 Q250 581 207 591Z"],
};

const rear = {
  shoulders: [782, 248, "M744 305 C732 239 781 183 854 239 L794 278 Q767 282 744 305Z"],
  back: [976, 321, "M927 130 L885 139 Q880 178 811 209 Q870 210 883 304 Q859 294 798 277 L803 372 Q855 442 819 511 Q861 496 927 505Z"],
  arms: [785, 349, "M795 278 Q822 340 779 406 Q769 465 703 574 L671 563 Q687 445 723 400 Q726 310 751 302 L795 278Z"],
  legs: [856, 706, "M807 592 Q772 671 795 774 L811 867 Q755 927 808 1024 L815 1125 L859 1125 Q888 982 875 893 L902 781 Q926 705 927 632 Q847 626 807 592Z"],
};

export function drawMap(stage, view, selected, label) {
  const isBack = view === "back";
  const center = isBack ? 927 : 326;
  const offset = center - 300;
  let shapes = "";
  let buttons = "";
  for (const [group, [x, y, d]] of Object.entries(isBack ? rear : front)) {
    const pressed = group === selected;
    const side = x < center ? "left" : "right";
    const distance = Math.abs(x - center) / 1254;
    shapes += `<g data-group="${group}" class="region ${pressed ? 'active' : ''}">
      <path d="${d}"/><path transform="translate(${2 * center} 0) scale(-1 1)" d="${d}"/>
    </g>`;
    buttons += `<div class="pin ${side}" style="top:${y / 12.54}%;--offset:${distance}">
      <button data-group="${group}" aria-pressed="${pressed}" dir="auto">${label(group)}</button>
    </div>`;
  }
  stage.innerHTML = `
    <svg class="body-map" viewBox="${offset} 0 600 1254" aria-hidden="true">
      <defs>
        <filter id="tint" color-interpolation-filters="sRGB">
          <feColorMatrix values="1.3 0 0 0 .19  0 .78 0 0 -.15  0 0 .36 0 -.12  0 0 0 1 0"/>
        </filter>
        <pattern id="highlight" patternUnits="userSpaceOnUse" width="1254" height="1254">
          <image href="images/anatomy.webp" width="1254" height="1254" filter="url(#tint)"/>
        </pattern>
        <mask id="figure" mask-type="alpha">
          <image href="images/anatomy.webp" width="1254" height="1254"/>
        </mask>
      </defs>
      <image href="images/anatomy.webp" width="1254" height="1254"/>
      <g mask="url(#figure)">${shapes}</g>
    </svg>${buttons}`;
}
