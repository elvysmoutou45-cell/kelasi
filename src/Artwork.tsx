const paths: Record<string, string> = {
  book: 'M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15',
  arrow: 'M4 12h15m-6-6 6 6-6 6', login: 'M10 17l5-5-5-5m5 5H2m12-9h6a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-6',
  school: 'M3 21h18M5 21V10l7-5 7 5v11M9 21v-5h6v5m-3-16V2m0 0h5l-1 2h-4m-3 7h.01m6 0h.01',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
  pencil: 'm15 5 4 4M4 16 16 4a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1 1-5Z',
  chart: 'M3 3v18h18M7 16l5-5 4 2 5-7m-4 0h4v4',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-10 3 3 5-6',
  check: 'm5 12 4 4L19 6', calendar: 'M4 5h16v16H4zm0 5h16M8 3v4m8-4v4', bell: 'M6 9a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Zm4 12h4',
  users: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4M13.5 7A4 4 0 1 1 5.5 7a4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
  home: 'm3 10 9-7 9 7v11h-6v-7H9v7H3Z', file: 'M6 2h8l4 4v16H6zm8 0v5h4M9 12h6m-6 4h6', lock: 'M5 10h14v11H5zm3 0V6a4 4 0 0 1 8 0v4m-4 4v3',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M18 6 6 18', spark: 'M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10Z',
  play: 'm8 4 13 8-13 8Z', download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
}
export function Icon({name, size = 22}: {name: string; size?: number}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name] || paths.book}/></svg>
}

export function StudyArt() {
  return <svg viewBox="0 0 550 468" role="img" aria-label="Illustration dessinée d’une écolière qui écrit dans son cahier, entourée de livres et de fournitures" className="h-auto w-full">
    <defs>
      <pattern id="paper-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#759181" strokeOpacity=".24" strokeWidth="1"/></pattern>
      <pattern id="shirt-lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><path d="M1 0v8" stroke="#fcf1db" strokeOpacity=".21" strokeWidth="1.3"/></pattern>
      <filter id="art-grain"><feTurbulence baseFrequency=".52" numOctaves="3" seed="12"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".19"/></feComponentTransfer><feBlend in2="SourceGraphic" mode="multiply"/></filter>
      <clipPath id="art-shape"><rect x="18" y="14" width="507" height="429" rx="30"/></clipPath>
    </defs>
    <g clipPath="url(#art-shape)">
      <rect x="18" y="14" width="507" height="429" fill="#e5eadd"/>
      <rect x="18" y="14" width="507" height="429" fill="url(#paper-grid)"/>
      <path d="M104 365c-36-61-26-141 20-197 39-48 88-70 149-70 71 0 143 45 165 111 18 51 8 118-23 153Z" fill="#f1d7a2" opacity=".83"/>
      <path d="M115 356c-32-66-12-139 29-182 31-33 77-58 124-59m137 79c28 47 32 107 4 157" fill="none" stroke="#fbefcf" strokeWidth="2" strokeDasharray="4 6"/>
      <g fill="none" strokeLinecap="round" strokeWidth="2.2">
        <path d="M84 132v27m-13-14h26m343-17v25m-13-13h26M392 72v19m-9-9h18" stroke="#ad6546"/>
        <path d="M116 204c7-19 18-32 28-34 2 9 0 17-6 24m311 24c12-11 24-12 34-9m-27 19 14-1M147 75l8 10m-6-20 4 8" stroke="#64866c"/>
        <path d="M160 108c11-5 21-6 29-2m-19 7 12-2" stroke="#64866c"/>
      </g>
      <g stroke="#493328" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M178 361l13-76c3-34 27-51 63-53l53-4c46 3 67 32 75 76l8 57Z" fill="#376a51"/>
        <path d="M178 361l13-76c3-34 27-51 63-53l53-4c46 3 67 32 75 76l8 57Z" fill="url(#shirt-lines)" stroke="none"/>
        <path d="M252 220l-3 25 27 29 29-25-10-35Z" fill="#a95f41"/>
        <path d="m248 239-17 11 19 30 25-8-15-13Zm58-5 19 12-17 33-32-7 18-15Z" fill="#f8edcf"/>
        <path d="M207 159c-16-10-21-36-7-51-2-19 19-38 37-36 12-17 39-20 53-10 19-10 42-2 50 12 20 4 30 18 27 32 15 13 12 34 0 47 4 19-8 29-25 31l-114 4Z" fill="#382b25"/>
        <path d="M221 93c8-9 19-9 27-5m10-13c13-4 21-1 25 6m18-7c13-2 25 7 27 17m17 6c9 5 11 13 8 20m-140 0c-8 7-10 17-6 25" fill="none" stroke="#705041" strokeWidth="2"/>
        <path d="M222 169c-15-13-24 0-17 15 4 9 14 10 20 8m107-23c13-9 23 1 17 13-3 7-10 11-19 10" fill="#a95f41"/>
        <path d="M223 151c16-7 26-16 33-34 13 16 39 24 75 23 2 14 2 25 4 35 4 38-23 67-57 64-30-3-53-21-57-51-2-14-2-29 2-37Z" fill="#b87351"/>
        <path d="M242 170q10-7 19-1m38-3q11-6 21 0m-45 8-5 17 9 2m-12 12q13 9 27-3" fill="none"/>
        <path d="M247 179q7 7 13 0m40 0q8 6 14-2" fill="none" strokeWidth="3.1"/>
        <path d="M233 192l10 2m71-3 10-3" stroke="#d98c6c" strokeWidth="5"/>
        <path d="M216 306c-4 16-7 22-3 32 10 5 29 0 43-6l31-17 14 14c-29 26-75 46-107 38-21-6-18-31-10-63" fill="#b87351"/>
        <path d="M191 280c-7 10-10 22-13 37l37 10 14-31" fill="#376a51"/>
        <path d="M364 308c7 14 15 36 5 47-11 12-42 9-74 5l-22-9 6-13 20 2 41-6-6-19" fill="#b87351"/>
        <path d="M350 279c14 11 21 23 25 39l-38 10-14-31" fill="#376a51"/>
        <path d="M20 366c123-9 369-13 504-1v79H20z" fill="#d8936b"/>
        <path d="M23 405c44-6 98-7 141-5m194 21c63-5 126-4 180 0M40 428l52-3" fill="none" stroke="#b67252" strokeWidth="1.6"/>
        <path d="M220 365c16-7 37-8 63 4 25-12 50-12 72-5l31 33c-35-5-67 0-94 12-30-11-62-12-99-8Z" fill="#fff2d7"/>
        <path d="m283 369 9 40m-78-19c25-4 45-1 61 5m-55-14c19-3 35-1 51 4m32 10c22-7 41-8 59-7m-62-1c15-6 35-8 54-7" fill="none" stroke="#b58e77" strokeWidth="1.4"/>
        <path d="m264 355 32-44 5 4-32 45-6 4Z" fill="#eab459"/>
        <path d="M255 352c3-9 14-18 24-22 8-3 12 1 10 5 6-1 9 4 4 8-6 4-10 9-16 12-7 4-14 3-22-3Z" fill="#b87351"/>
        <path d="M56 374h105v14H56a7 7 0 0 1 0-14Z" fill="#f3dfb1"/><path d="M63 358h90v16H63a8 8 0 0 1 0-16Z" fill="#b7664c"/><path d="M53 345h93v13H53a7 7 0 0 1 0-13Z" fill="#3d6d54"/><path d="m75 352 51 0m-53 14h54" stroke="#e6ce9f" strokeWidth="1.5"/>
        <path d="m420 317 10 66h38l10-66Z" fill="#e5bc76"/><path d="m436 317-10-45 4-6 6 4 11 47m7 0 11-52 6-4 3 7-10 49" fill="#c77652"/><path d="m445 317-1-63 6-8 5 8 1 63" fill="#5b8164"/><path d="M420 317h58" strokeWidth="4"/>
      </g>
      <rect x="18" y="14" width="507" height="429" fill="#785639" filter="url(#art-grain)" opacity=".12" style={{mixBlendMode:'multiply'}}/>
    </g>
    <rect x="18" y="14" width="507" height="429" rx="30" fill="none" stroke="#d5dcce"/>
  </svg>
}
