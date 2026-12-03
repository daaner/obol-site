// Stylized Athenian obol: Athena's owl with an olive sprig and the letters ΑΘΕ.
// Colors come from CSS: currentColor is the relief, --coin-face the metal.
export const owlSymbol = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="owl-coin" viewBox="0 0 100 100">
      <path class="coin-face" d="M50 3.5c13 .4 22.4 4.6 30 12.6 7.4 7.8 12.8 18 12.6 31.6-.2 13.8-4.4 23.2-12.4 31.4C72.4 87.2 62 92.8 49 96.4 36 96 26.4 91.6 18.6 83.4 10.8 75.2 6 65 6.4 50.6 6.8 37 11.4 26.6 19.6 18.4 27.6 10.4 37.6 3.1 50 3.5Z" fill="var(--coin-face)" stroke="currentColor" stroke-width="3"/>
      <path d="M50 10.5c11 .3 19 3.9 25.4 10.6 6.2 6.6 10.8 15.2 10.6 26.7-.2 11.7-3.7 19.6-10.5 26.6-6.6 6.8-15.4 11.5-26.4 14.6-11-.4-19.1-4.1-25.7-11-6.6-7-10.7-15.6-10.3-27.8.3-11.5 4.2-20.3 11.1-27.3C31 16.2 39.5 10.2 50 10.5Z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="1.5 3" opacity=".55"/>
      <g fill="currentColor">
        <path d="M37.5 27.5 35 19.5l8.2 5.4c2.2-.8 4.5-1.2 6.8-1.2s4.6.4 6.8 1.2l8.2-5.4-2.5 8c3.6 3.4 5.6 8.3 5.4 13.6-.2 6-2.4 10.6-2.4 10.6 3.2 5.2 3.8 11 1.6 16.2-2.6 6.2-8.6 10-15.1 10.6l-.2 4.8h-2.6l-.2-4.8-1.6.1-.2 4.7h-2.6l-.2-4.8c-6.5-.6-12.5-4.4-15.1-10.6-2.2-5.2-1.6-11 1.6-16.2 0 0-2.2-4.6-2.4-10.6-.2-5.3 1.8-10.2 5.4-13.6Z"/>
      </g>
      <g fill="var(--coin-face)">
        <circle cx="42.6" cy="38.6" r="6.6"/>
        <circle cx="57.4" cy="38.6" r="6.6"/>
        <path d="M50 42.6 47.6 48h4.8Z"/>
        <path d="M40.5 58.5c3 2.6 6.2 3.8 9.5 3.8s6.5-1.2 9.5-3.8c-.2 1.8-.9 3.3-2 4.6-2.2 2.4-4.8 3.6-7.5 3.6s-5.3-1.2-7.5-3.6c-1.1-1.3-1.8-2.8-2-4.6Zm2 9.2c2.4 1.8 5 2.7 7.5 2.7s5.1-.9 7.5-2.7c-.6 2.4-2.6 4.6-7.5 4.6s-6.9-2.2-7.5-4.6Z"/>
      </g>
      <g fill="currentColor">
        <circle cx="43.2" cy="39" r="3"/>
        <circle cx="56.8" cy="39" r="3"/>
        <path d="M17.5 31c3-4.2 6.8-6.6 11.2-7.3-1.4 4.6-5.2 7.4-11.2 7.3Zm3.6 6.6c1.6-4.8 4.8-8 9.2-9.5-.4 4.8-3.6 8.3-9.2 9.5Zm6.2-14.2c4.4-2 8.6-2.3 12.4-.8-3.2 3.2-7.4 3.6-12.4.8Z"/>
        <text x="80" y="44" font-family="'Noto Serif Display Variable', Georgia, serif" font-size="11" font-weight="700" text-anchor="middle">Α</text>
        <text x="80" y="57" font-family="'Noto Serif Display Variable', Georgia, serif" font-size="11" font-weight="700" text-anchor="middle">Θ</text>
        <text x="80" y="70" font-family="'Noto Serif Display Variable', Georgia, serif" font-size="11" font-weight="700" text-anchor="middle">Ε</text>
      </g>
    </symbol>
  </defs>
</svg>`;

export const coin = (className = 'coin') => `<svg class="${className}" aria-hidden="true" focusable="false"><use href="#owl-coin"/></svg>`;
