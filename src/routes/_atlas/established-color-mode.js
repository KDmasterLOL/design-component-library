export const ESTABLISHED_COLOR_MODE_STYLE = `
/* Dark implementations for established styles and systems. */
html[data-atlas-color-mode="dark"][data-atlas-variant="flat"] body.atlas-preview-body{background:#0f172a!important;color:#f8fafc!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="flat"] [data-atlas-preview]{background-color:#111827!important;color:#f8fafc!important;border-color:#475569!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="flat"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="flat"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#3b82f6!important;color:#fff!important;border-color:#3b82f6!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="fluent"] body.atlas-preview-body{background:#1b1a19!important;color:#fff!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="fluent"] [data-atlas-preview]{background-color:#292827!important;color:#fff!important;border-color:#484644!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="fluent"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="fluent"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#2899f5!important;color:#fff!important;border-color:#2899f5!important}
html[data-atlas-family="popover"][data-atlas-color-mode="dark"][data-atlas-variant="fluent"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#292827!important;color:#fff!important;border-color:#605e5c!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="carbon"] body.atlas-preview-body{background:#161616!important;color:#f4f4f4!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="carbon"] [data-atlas-preview]{background-color:#262626!important;color:#f4f4f4!important;border-color:#525252!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="carbon"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="carbon"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#78a9ff!important;color:#001141!important;border-color:#78a9ff!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="carbon"] [data-atlas-preview] a{color:#78a9ff!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="ant"] body.atlas-preview-body{background:#000!important;color:#ffffffd9!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="ant"] [data-atlas-preview]{background-color:#141414!important;color:#ffffffd9!important;border-color:#424242!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="ant"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="ant"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#1668dc!important;color:#fff!important;border-color:#1668dc!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="ant"] [data-atlas-preview] a{color:#1668dc!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="apple"] body.atlas-preview-body{background:linear-gradient(145deg,#080b12,#18202d)!important;color:#f5f5f7!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="apple"] [data-atlas-preview]{background-color:#ffffff12!important;color:#f5f5f7!important;border-color:#ffffff24!important;box-shadow:inset 0 1px #ffffff20,0 18px 45px #0009!important;backdrop-filter:blur(24px) saturate(140%)!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="apple"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="apple"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#0a84ff!important;color:#fff!important;border-color:transparent!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="apple"] [data-atlas-preview] a{color:#0a84ff!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="spectrum"] body.atlas-preview-body{background:#1e1e1e!important;color:#ebebeb!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="spectrum"] [data-atlas-preview]{background-color:#2c2c2c!important;color:#ebebeb!important;border-color:#5c5c5c!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="spectrum"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="spectrum"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#2680eb!important;color:#fff!important;border-color:#2680eb!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="spectrum"] [data-atlas-preview] a{color:#2680eb!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="primer"] body.atlas-preview-body{background:#0d1117!important;color:#f0f6fc!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="primer"] [data-atlas-preview]{background-color:#161b22!important;color:#f0f6fc!important;border-color:#30363d!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="primer"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#238636!important;color:#fff!important;border-color:#2ea043!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="primer"] [data-atlas-preview] a{color:#2f81f7!important}
html[data-atlas-family="code"][data-atlas-color-mode="dark"][data-atlas-variant="primer"] [data-atlas-preview] :is(pre,.code-card,.code-block),html[data-atlas-family="inline-code"][data-atlas-color-mode="dark"][data-atlas-variant="primer"] [data-atlas-preview] :is(code,kbd,samp,var){background:#161b22!important;color:#f0f6fc!important;border-color:#30363d!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="swiss"] body.atlas-preview-body{background:#0b0b0b!important;color:#fff!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="swiss"] [data-atlas-preview]{background-color:#111!important;color:#fff!important;border-color:#e1251b!important}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"][data-atlas-variant="swiss"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#fff!important}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="swiss"] [data-atlas-preview] a{color:#fff!important;border-color:#ff453a!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="monochrome"] body.atlas-preview-body{background:#000!important;color:#fff!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="monochrome"] [data-atlas-preview]{background-color:#0a0a0a!important;color:#fff!important;border-color:#fff!important}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"][data-atlas-variant="monochrome"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#fff!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="clay"] body.atlas-preview-body{background:#20243a!important;color:#f4efff!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="clay"] [data-atlas-preview]{background:#343a5a!important;color:#f4efff!important;box-shadow:inset 8px 8px 16px #5d638a66,inset -8px -8px 18px #11152d66,0 18px 35px #0007!important}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="clay"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="clay"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#c77dba!important;color:#fff!important;box-shadow:inset 5px 5px 9px #ffffff35,inset -6px -6px 10px #5d285160,0 9px 17px #0006!important}

html[data-atlas-color-mode="dark"][data-atlas-variant="outline"],html[data-atlas-color-mode="dark"][data-atlas-variant="pill-outline"],html[data-atlas-color-mode="dark"][data-atlas-variant="ghost"]{--dv-bg:#0b1220;--dv-surface:#111827;--dv-text:#f8fafc;--dv-muted:#94a3b8;--dv-accent:#8be9ff;--dv-accent-text:#07111f;--dv-border:#94a3b8}
html[data-atlas-color-mode="dark"][data-atlas-variant="tonal"]{--dv-bg:#16132b;--dv-surface:#211d3d;--dv-text:#eee9ff;--dv-muted:#bcb1df;--dv-accent:#c4b5fd;--dv-accent-text:#2e205f;--dv-border:#7565aa}
html[data-atlas-color-mode="dark"][data-atlas-variant="tonal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"],a,summary,[aria-controls],[popovertarget]){background:#332b60!important;color:#ddd6fe!important;border-color:#7565aa!important}
html[data-atlas-color-mode="dark"][data-atlas-variant="liquid"]{--dv-bg:#04182a;--dv-surface:#092b49;--dv-text:#fff;--dv-muted:#b8ddff;--dv-accent:#20c8ff;--dv-accent-text:#06233a;--dv-border:#4dcfff}
html[data-atlas-color-mode="dark"][data-atlas-variant="light-sweep"]{--dv-bg:#05070b;--dv-surface:#11151d;--dv-text:#fff;--dv-muted:#aeb7c6;--dv-accent:#e5edf8;--dv-accent-text:#111827;--dv-border:#3f4a5b}
html[data-atlas-color-mode="dark"][data-atlas-variant="magnetic"]{--dv-bg:#07101d;--dv-surface:#101d30;--dv-text:#eef8ff;--dv-muted:#a7bfd4;--dv-accent:#8be9ff;--dv-accent-text:#07111f;--dv-border:#52657c}
html[data-atlas-color-mode="dark"][data-atlas-variant="depth-3d"]{--dv-bg:#1e1015;--dv-surface:#2b171d;--dv-text:#fff3f5;--dv-muted:#d3aab3;--dv-accent:#ff6578;--dv-accent-text:#2b0b12;--dv-border:#a92e40}
html[data-atlas-color-mode="dark"][data-atlas-variant="morphing"]{--dv-bg:#12102a;--dv-surface:#211d46;--dv-text:#f1efff;--dv-muted:#b8b0dd;--dv-accent:#9d8cff;--dv-accent-text:#1c1447;--dv-border:#7568ba}
`;
