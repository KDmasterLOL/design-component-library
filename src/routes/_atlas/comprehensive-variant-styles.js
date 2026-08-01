const VARIANT_TOKENS = Object.freeze({
  flat: ['#eef2f7', '#ffffff', '#172033', '#64748b', '#2563eb', '#ffffff', '#cbd5e1', '8px', '0 1px 2px #0f172a12', 'Inter,system-ui,sans-serif', '1px'],
  outline: ['#f8fafc', '#ffffff', '#172033', '#64748b', '#172033', '#ffffff', '#172033', '8px', 'none', 'Inter,system-ui,sans-serif', '2px'],
  'pill-outline': ['#f8fafc', '#ffffff', '#172033', '#64748b', '#172033', '#ffffff', '#172033', '999px', 'none', 'Inter,system-ui,sans-serif', '2px'],
  tonal: ['#f5f3ff', '#ede9fe', '#3b2a75', '#6d5a9b', '#6d55e7', '#ffffff', '#c4b5fd', '14px', '0 5px 14px #6d55e724', 'Inter,system-ui,sans-serif', '1px'],
  ghost: ['#f8fafc', 'transparent', '#172033', '#64748b', '#2563eb', '#ffffff', 'transparent', '8px', 'none', 'Inter,system-ui,sans-serif', '1px'],
  material: ['#f7f2fa', '#fffbfe', '#1d1b20', '#49454f', '#6750a4', '#ffffff', '#cac4d0', '20px', '0 3px 9px #1d1b2024', 'Roboto,Inter,system-ui,sans-serif', '1px'],
  fluent: ['#f5f5f5', '#ffffff', '#242424', '#616161', '#0f6cbd', '#ffffff', '#d1d1d1', '8px', '0 2px 5px #00000020', 'Segoe UI,Inter,system-ui,sans-serif', '1px'],
  carbon: ['#f4f4f4', '#ffffff', '#161616', '#525252', '#0f62fe', '#ffffff', '#8d8d8d', '0px', 'none', 'IBM Plex Sans,Inter,system-ui,sans-serif', '1px'],
  ant: ['#f5f5f5', '#ffffff', '#141414', '#595959', '#1677ff', '#ffffff', '#d9d9d9', '6px', '0 2px 8px #00000014', 'Inter,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif', '1px'],
  apple: ['#f2f2f7', '#ffffffd9', '#1c1c1e', '#636366', '#007aff', '#ffffff', '#ffffffaa', '16px', '0 10px 30px #00000018', '-apple-system,BlinkMacSystemFont,SF Pro Display,Inter,sans-serif', '1px'],
  spectrum: ['#f8f8f8', '#ffffff', '#292929', '#6e6e6e', '#1473e6', '#ffffff', '#b3b3b3', '8px', '0 2px 6px #0000001a', 'Adobe Clean,Inter,system-ui,sans-serif', '2px'],
  primer: ['#f6f8fa', '#ffffff', '#1f2328', '#656d76', '#1f883d', '#ffffff', '#d0d7de', '6px', '0 1px 0 #1f23280a', '-apple-system,BlinkMacSystemFont,Segoe UI,Inter,sans-serif', '1px'],
  minimal: ['#ffffff', '#ffffff', '#111111', '#666666', '#111111', '#ffffff', '#dddddd', '2px', 'none', 'Helvetica Neue,Arial,sans-serif', '1px'],
  swiss: ['#f7f7f5', '#ffffff', '#111111', '#555555', '#e1251b', '#ffffff', '#111111', '0px', 'none', 'Helvetica Neue,Arial,sans-serif', '2px'],
  editorial: ['#eee6d4', '#f8f3e7', '#1c1a16', '#6f6758', '#8a2f2a', '#ffffff', '#1c1a16', '0px', '0 12px 25px #433a2928', 'Georgia,Times New Roman,serif', '1px'],
  'neo-brutal': ['#f4efe2', '#8be9ff', '#07111f', '#334155', '#ffef5c', '#07111f', '#07111f', '2px', '7px 7px 0 #07111f', 'Arial Black,Inter,system-ui,sans-serif', '3px'],
  glass: ['linear-gradient(135deg,#312758,#0d4357)', '#ffffff1f', '#ffffff', '#dbeafe', '#ffffff38', '#ffffff', '#ffffff66', '22px', 'inset 0 1px #ffffff88,0 20px 45px #0007', 'Inter,system-ui,sans-serif', '1px'],
  'soft-ui': ['#e7edf4', '#e7edf4', '#374151', '#667085', '#6b55dc', '#ffffff', 'transparent', '24px', '12px 12px 24px #c1c8d0,-12px -12px 24px #ffffff', 'Inter,system-ui,sans-serif', '0px'],
  clay: ['#e9e4ff', '#d8d0ff', '#372f5f', '#655d82', '#7d68e8', '#ffffff', '#ffffff70', '28px', 'inset 5px 5px 10px #ffffff66,inset -8px -8px 14px #7d68e838,0 14px 24px #6252a838', 'Inter,system-ui,sans-serif', '1px'],
  'high-contrast': ['#000000', '#000000', '#ffffff', '#ffffff', '#ffff00', '#000000', '#ffffff', '0px', 'none', 'Arial,system-ui,sans-serif', '4px'],
  monochrome: ['#ededed', '#ffffff', '#111111', '#666666', '#111111', '#ffffff', '#111111', '0px', 'none', 'Arial,system-ui,sans-serif', '2px'],
  terminal: ['#020604', '#061009', '#63ff83', '#8acb97', '#63ff83', '#031006', '#2b7c3b', '0px', 'inset 0 0 28px #39ff5e14', 'ui-monospace,SFMono-Regular,Consolas,monospace', '1px'],
  blueprint: ['#0d4c89', '#155ba4', '#e4f5ff', '#b9ddf6', '#9bd5ff', '#0d4c89', '#9bd5ff', '0px', 'inset 0 0 24px #001d3d55', 'ui-monospace,SFMono-Regular,Consolas,monospace', '2px'],
  neon: ['#100516', '#16091f', '#ffffff', '#d9b6e5', '#ff4de1', '#170216', '#ff4de1', '10px', '0 0 14px #ff4de1,0 0 34px #38d9ff55', 'Inter,system-ui,sans-serif', '2px'],
  luxury: ['#d8cfbd', '#11100f', '#ead9ae', '#bcae8f', '#d9bd76', '#11100f', '#d9bd76', '0px', '0 18px 38px #0006', 'Georgia,Times New Roman,serif', '1px'],
  playful: ['#fff4c4', '#8be9ff', '#321025', '#68445d', '#ff75c8', '#321025', '#321025', '20px 8px 20px 8px', '7px 7px 0 #321025', 'Trebuchet MS,Arial Rounded MT Bold,system-ui,sans-serif', '3px'],
  retro: ['#d8cba9', '#e9e4cf', '#302f29', '#665f50', '#f4d35e', '#302f29', '#302f29', '0px', '6px 6px 0 #302f29', 'Courier New,ui-monospace,monospace', '3px'],
  gradient: ['#171533', 'linear-gradient(135deg,#211f48,#0b3147)', '#ffffff', '#d8dcff', 'linear-gradient(110deg,#27e0ff,#7957ff,#ff4f9a)', '#ffffff', '#ffffff55', '18px', '0 18px 34px #321d6455', 'Inter,system-ui,sans-serif', '1px'],
  holographic: ['#d7e3e9', 'linear-gradient(115deg,#8df5ff88,#ddadff88,#fff7a388,#9fffd788)', '#142033', '#536174', 'linear-gradient(115deg,#9fffd7,#fff7a3,#ddadff,#8df5ff)', '#142033', '#ffffff', '18px', 'inset 0 1px #ffffff,0 16px 30px #7466a940', 'Inter,system-ui,sans-serif', '1px'],
  skeuomorphic: ['linear-gradient(#d7dce0,#9da5ab)', 'linear-gradient(#f4f5f5,#b6bcc0)', '#30363b', '#5e666c', 'linear-gradient(#ffffff,#aeb4b8)', '#30363b', '#62686d', '10px', 'inset 0 2px #ffffff,0 10px 20px #0005', 'Inter,system-ui,sans-serif', '1px'],
  organic: ['#e6eadc', '#d3dfc6', '#284332', '#5a6f60', '#467a55', '#ffffff', '#57705e', '38px 26px 42px 24px', '0 14px 28px #344f3d30', 'Inter,system-ui,sans-serif', '2px'],
  cyber: ['#061015', '#0b171c', '#dffff9', '#91c9c0', '#00ffd5', '#031411', '#00ffd5', '0px', '0 0 24px #00ffd542,inset 0 0 18px #00ffd51a', 'ui-monospace,SFMono-Regular,Consolas,monospace', '1px'],
  pixel: ['#17102e', '#251852', '#f7f1ff', '#bdb5d6', '#65f56b', '#16102e', '#f7f1ff', '0px', '8px 8px 0 #0a0618', 'ui-monospace,SFMono-Regular,Consolas,monospace', '4px'],
  bauhaus: ['#eee8d9', '#f8f4e8', '#111111', '#555555', '#fbc02d', '#111111', '#111111', '0px', '10px 10px 0 #1e5aa8', 'Arial Black,system-ui,sans-serif', '4px'],
  liquid: ['#0b2c4a', '#113f69', '#ffffff', '#b8ddff', '#20c8ff', '#06233a', '#63d8ff', '16px', '0 12px 28px #06233a66', 'Inter,system-ui,sans-serif', '1px'],
  'light-sweep': ['#0d1118', '#161a22', '#ffffff', '#aeb7c6', '#ffffff', '#111827', '#343b49', '10px', '0 14px 30px #0007', 'Inter,system-ui,sans-serif', '1px'],
  magnetic: ['#0e1624', '#172235', '#eef8ff', '#a7bfd4', '#8be9ff', '#07111f', '#52657c', '14px', '0 16px 32px #0006', 'Inter,system-ui,sans-serif', '1px'],
  'depth-3d': ['#f0e7e5', '#f7f1ef', '#2f1820', '#79565f', '#d8485b', '#ffffff', '#8f2736', '12px', '0 8px 0 #8f2736,0 15px 26px #0004', 'Inter,system-ui,sans-serif', '2px'],
  morphing: ['#e9e5ff', '#f7f5ff', '#2d235c', '#665d91', '#6d54ee', '#ffffff', '#a89cf3', '16px', '0 12px 28px #6d54ee38', 'Inter,system-ui,sans-serif', '1px']
});

const tokenRules = Object.entries(VARIANT_TOKENS).map(([id, values]) => {
  const [bg, surface, text, muted, accent, accentText, border, radius, shadow, font, borderWidth] = values;
  return `html[data-atlas-variant="${id}"]{--dv-bg:${bg};--dv-surface:${surface};--dv-text:${text};--dv-muted:${muted};--dv-accent:${accent};--dv-accent-text:${accentText};--dv-border:${border};--dv-radius:${radius};--dv-shadow:${shadow};--dv-font:${font};--dv-border-width:${borderWidth}}`;
}).join('\n');

export const COMPREHENSIVE_VARIANT_STYLE = `
${tokenRules}

html[data-atlas-variant]:not([data-atlas-variant="original"]) body.atlas-preview-body{
  background:var(--dv-bg)!important;
  color:var(--dv-text)!important;
  font-family:var(--dv-font)!important;
}

html[data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview]{
  background:var(--dv-surface)!important;
  color:var(--dv-text)!important;
  border:var(--dv-border-width) solid var(--dv-border)!important;
  border-radius:var(--dv-radius)!important;
  box-shadow:var(--dv-shadow)!important;
  font-family:var(--dv-font)!important;
}

html[data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(p,small,label,legend,figcaption,.meta,.description,.subtitle,.caption){color:var(--dv-muted)!important}

/* Action-oriented families */
html[data-atlas-family="button"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(button,[role="button"],[role="tab"],input[type="button"],input[type="submit"]),
html[data-atlas-family="placement"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(button,[role="button"],[role="tab"],input[type="button"],input[type="submit"]),
html[data-atlas-family="physical"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(button,[role="button"],[role="switch"]){
  background:var(--dv-accent)!important;
  color:var(--dv-accent-text)!important;
  border:var(--dv-border-width) solid var(--dv-border)!important;
  border-radius:var(--dv-radius)!important;
  box-shadow:var(--dv-shadow)!important;
  font-family:var(--dv-font)!important;
  text-shadow:none!important;
}

/* Code and technical content */
html[data-atlas-family="code"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(pre,.code-card,.code-block,.terminal){background:var(--dv-surface)!important;color:var(--dv-text)!important;border:var(--dv-border-width) solid var(--dv-border)!important;border-radius:var(--dv-radius)!important;box-shadow:var(--dv-shadow)!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}
html[data-atlas-family="code"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] code{color:var(--dv-accent)!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}
html[data-atlas-family="inline-code"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(code,kbd,samp,var){background:var(--dv-surface)!important;color:var(--dv-accent)!important;border:var(--dv-border-width) solid var(--dv-border)!important;border-radius:calc(var(--dv-radius) / 2)!important;box-shadow:var(--dv-shadow)!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}

/* Disclosure and overlay families */
html[data-atlas-family="disclosure"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(details,.accordion,.disclosure,.panel),
html[data-atlas-family="popover"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:var(--dv-surface)!important;color:var(--dv-text)!important;border:var(--dv-border-width) solid var(--dv-border)!important;border-radius:var(--dv-radius)!important;box-shadow:var(--dv-shadow)!important}
html[data-atlas-family="disclosure"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]),
html[data-atlas-family="popover"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(button,[role="button"],[popovertarget]){background:var(--dv-accent)!important;color:var(--dv-accent-text)!important;border:var(--dv-border-width) solid var(--dv-border)!important;border-radius:var(--dv-radius)!important}

/* Content, typography and media */
html[data-atlas-family="embed"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(.embed,.embed-shell,figure,.player,iframe){background:var(--dv-surface)!important;color:var(--dv-text)!important;border:var(--dv-border-width) solid var(--dv-border)!important;border-radius:var(--dv-radius)!important;box-shadow:var(--dv-shadow)!important}
html[data-atlas-family="heading"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:var(--dv-text)!important;font-family:var(--dv-font)!important;text-shadow:none!important}
html[data-atlas-family="typography"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview]{font-family:var(--dv-font)!important}
html[data-atlas-family="typography"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(h1,h2,h3,h4,h5,h6,.type-title){color:var(--dv-text)!important;font-family:var(--dv-font)!important;text-shadow:none!important}
html[data-atlas-family="typography"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(p,li,label,.type-meta,.type-caption){color:var(--dv-muted)!important;font-family:var(--dv-font)!important}
html[data-atlas-family="typography"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(button,.type-chip,.icon-box){border-color:var(--dv-border)!important}
html[data-atlas-family="link"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] a{color:var(--dv-accent)!important;border-color:currentColor!important;font-family:var(--dv-font)!important}

/* Structural marks */
html[data-atlas-family="divider"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]){background:var(--dv-accent)!important;border-color:var(--dv-border)!important;box-shadow:var(--dv-shadow)!important}
html[data-atlas-family="line"][data-atlas-variant]:not([data-atlas-variant="original"]) [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:var(--dv-accent)!important;border-color:var(--dv-border)!important;box-shadow:var(--dv-shadow)!important}

/* Treatment variants */
html[data-atlas-variant="outline"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){background:transparent!important;color:var(--dv-text)!important;box-shadow:none!important}
html[data-atlas-variant="pill-outline"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget],code,kbd){background:transparent!important;color:var(--dv-text)!important;border-radius:999px!important;box-shadow:none!important}
html[data-atlas-variant="tonal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){background:#e9e5ff!important;color:#4e36c6!important;border-color:#c4b5fd!important;box-shadow:none!important}
html[data-atlas-variant="ghost"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){background:transparent!important;color:var(--dv-text)!important;border-color:transparent!important;box-shadow:none!important}
html[data-atlas-variant="ghost"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]):hover{background:color-mix(in srgb,var(--dv-accent) 12%,transparent)!important;border-color:color-mix(in srgb,var(--dv-accent) 28%,transparent)!important}

html[data-atlas-variant="liquid"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],summary,[aria-controls],[popovertarget]){position:relative!important;overflow:hidden!important;isolation:isolate!important;background:#1665d8!important;color:#fff!important}
html[data-atlas-variant="liquid"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],summary,[aria-controls],[popovertarget])::before{content:""!important;position:absolute!important;z-index:-1!important;left:-25%!important;top:68%!important;width:150%!important;aspect-ratio:1!important;border-radius:42%!important;background:#20c8ff!important;animation:atlas-liquid-wave 5s linear infinite!important;transition:top .45s ease!important}
html[data-atlas-variant="liquid"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],summary,[aria-controls],[popovertarget]):hover::before{top:-88%!important}

html[data-atlas-variant="light-sweep"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){position:relative!important;overflow:hidden!important;background:#161a22!important;color:#fff!important}
html[data-atlas-variant="light-sweep"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget])::after{content:""!important;position:absolute!important;inset:-80% auto -80% -35%!important;width:28%!important;rotate:15deg!important;background:linear-gradient(90deg,transparent,#ffffffb8,transparent)!important;transition:left .65s ease!important;pointer-events:none!important}
html[data-atlas-variant="light-sweep"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]):hover::after{left:118%!important}

html[data-atlas-variant="magnetic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){transition:transform .18s ease,box-shadow .18s ease!important}
html[data-atlas-variant="magnetic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]):hover{transform:translate(3px,-3px) scale(1.025)!important;box-shadow:0 18px 36px #0007!important}

html[data-atlas-variant="depth-3d"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){background:#d8485b!important;color:#fff!important;border-color:#8f2736!important;box-shadow:0 8px 0 #8f2736,0 15px 26px #0004!important;transition:translate .12s ease,box-shadow .12s ease!important}
html[data-atlas-variant="depth-3d"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]):active{translate:0 6px!important;box-shadow:0 2px 0 #8f2736,0 7px 12px #0003!important}

html[data-atlas-variant="morphing"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){transition:border-radius .28s ease,letter-spacing .28s ease,transform .28s ease,background .28s ease!important}
html[data-atlas-variant="morphing"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]):hover{border-radius:999px!important;letter-spacing:.08em!important;transform:scale(1.04)!important;background:#8be9ff!important;color:#2d235c!important}

/* Preserve defining component geometry unless the selected treatment explicitly changes it. */
html[data-atlas-shape="pill"]:not([data-atlas-variant="morphing"]) [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){border-radius:999px!important;clip-path:none!important}
html[data-atlas-shape="circle"]:not([data-atlas-variant="pill-outline"]):not([data-atlas-variant="morphing"]) [data-atlas-preview] :is(button,[role="button"],[role="tab"]){border-radius:50%!important;aspect-ratio:1!important;clip-path:none!important}
html[data-atlas-shape="square"]:not([data-atlas-variant="pill-outline"]):not([data-atlas-variant="morphing"]) [data-atlas-preview] :is(button,[role="button"],[role="tab"]){border-radius:0!important;clip-path:none!important}

@keyframes atlas-liquid-wave{to{rotate:1turn}}
`;
