export const COMPONENT_VARIANT_STYLE = `
/* Local component variants. Original source styles remain untouched. */
html[data-atlas-variant]:not([data-atlas-variant="original"]) body.atlas-preview-body {
  transition: background 160ms ease, color 160ms ease;
}

/* BUTTONS ---------------------------------------------------------------- */
html[data-atlas-family="button"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="button"][data-atlas-variant="neo-brutal"] [data-atlas-preview]{background:#8be9ff!important;border:3px solid #07111f!important;box-shadow:8px 8px 0 #07111f!important;padding:26px!important}
html[data-atlas-family="button"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#ffef5c!important;color:#07111f!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:5px 5px 0 #07111f!important;font-family:Arial Black,Inter,system-ui,sans-serif!important;text-shadow:none!important;transform:none!important}
html[data-atlas-family="button"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):nth-of-type(2n){background:#ff8db3!important}
html[data-atlas-family="button"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):active{translate:4px 4px!important;box-shadow:1px 1px 0 #07111f!important}

html[data-atlas-family="button"][data-atlas-variant="glass"] body.atlas-preview-body{background:radial-gradient(circle at 20% 10%,#6757d8,#162849 55%,#082b39)!important}
html[data-atlas-family="button"][data-atlas-variant="glass"] [data-atlas-preview]{background:linear-gradient(135deg,#ffffff1f,#ffffff08)!important;border:1px solid #ffffff55!important;border-radius:26px!important;box-shadow:inset 0 1px #ffffff88,0 20px 45px #0007!important;backdrop-filter:blur(20px) saturate(150%)!important;padding:28px!important}
html[data-atlas-family="button"][data-atlas-variant="glass"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:linear-gradient(135deg,#ffffff38,#ffffff12)!important;color:#fff!important;border:1px solid #ffffff75!important;border-radius:16px!important;box-shadow:inset 0 1px #ffffff9c,0 10px 24px #0005!important;backdrop-filter:blur(15px)!important;text-shadow:0 1px 2px #0005!important}
html[data-atlas-family="button"][data-atlas-variant="glass"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):hover{background:linear-gradient(135deg,#ffffff52,#ffffff1b)!important;transform:translateY(-2px)!important}

html[data-atlas-family="button"][data-atlas-variant="material"] body.atlas-preview-body{background:#f7f2fa!important}
html[data-atlas-family="button"][data-atlas-variant="material"] [data-atlas-preview]{background:#fffbfe!important;border:1px solid #e7e0e8!important;border-radius:24px!important;box-shadow:0 2px 8px #1d1b201f!important;padding:28px!important}
html[data-atlas-family="button"][data-atlas-variant="material"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#6750a4!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 2px 4px #1d1b2036!important;font-family:Roboto,Inter,system-ui,sans-serif!important;letter-spacing:.01em!important;text-shadow:none!important}
html[data-atlas-family="button"][data-atlas-variant="material"] [data-atlas-preview] :is(button,[role="button"],[role="tab"])[aria-pressed="true"]{background:#eaddff!important;color:#21005d!important;box-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="button"][data-atlas-variant="minimal"] [data-atlas-preview]{background:#fff!important;border:1px solid #e5e7eb!important;border-radius:0!important;box-shadow:none!important;padding:30px!important}
html[data-atlas-family="button"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:transparent!important;color:#111!important;border:1px solid #111!important;border-radius:2px!important;box-shadow:none!important;font-family:Helvetica Neue,Arial,sans-serif!important;text-shadow:none!important}
html[data-atlas-family="button"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):first-of-type{background:#111!important;color:#fff!important}

html[data-atlas-family="button"][data-atlas-variant="playful"] body.atlas-preview-body{background:#fff4c4!important}
html[data-atlas-family="button"][data-atlas-variant="playful"] [data-atlas-preview]{background:#8be9ff!important;border:3px solid #321025!important;border-radius:28px 10px 28px 10px!important;box-shadow:8px 8px 0 #321025!important;padding:28px!important}
html[data-atlas-family="button"][data-atlas-variant="playful"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#ff75c8!important;color:#321025!important;border:3px solid #321025!important;border-radius:20px 8px 20px 8px!important;box-shadow:5px 5px 0 #321025!important;font-family:Trebuchet MS,Arial Rounded MT Bold,system-ui,sans-serif!important;text-shadow:none!important;rotate:-1deg!important}
html[data-atlas-family="button"][data-atlas-variant="playful"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):nth-of-type(2n){background:#ffef5c!important;rotate:1deg!important}

html[data-atlas-family="button"][data-atlas-variant="soft-ui"] body.atlas-preview-body{background:#e7edf4!important}
html[data-atlas-family="button"][data-atlas-variant="soft-ui"] [data-atlas-preview]{background:#e7edf4!important;border:0!important;border-radius:30px!important;box-shadow:13px 13px 26px #c1c8d0,-13px -13px 26px #fff!important;padding:30px!important}
html[data-atlas-family="button"][data-atlas-variant="soft-ui"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#e7edf4!important;color:#5c4bd0!important;border:0!important;border-radius:18px!important;box-shadow:8px 8px 16px #c1c8d0,-8px -8px 16px #fff!important;text-shadow:none!important}
html[data-atlas-family="button"][data-atlas-variant="soft-ui"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):active{box-shadow:inset 5px 5px 10px #c1c8d0,inset -5px -5px 10px #fff!important}

html[data-atlas-family="button"][data-atlas-variant="high-contrast"] body.atlas-preview-body{background:#000!important}
html[data-atlas-family="button"][data-atlas-variant="high-contrast"] [data-atlas-preview]{background:#000!important;color:#fff!important;border:4px solid #fff!important;border-radius:0!important;box-shadow:0 0 0 4px #000,0 0 0 8px #fff!important;padding:28px!important}
html[data-atlas-family="button"][data-atlas-variant="high-contrast"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#ff0!important;color:#000!important;border:4px solid #fff!important;border-radius:0!important;box-shadow:none!important;font-weight:900!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="terminal"] body.atlas-preview-body{background:#030805!important}
html[data-atlas-family="button"][data-atlas-variant="terminal"] [data-atlas-preview]{background:#061009!important;border:1px solid #2a7d3b!important;box-shadow:inset 0 0 28px #39ff5e18!important}
html[data-atlas-family="button"][data-atlas-variant="terminal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#07170b!important;color:#63ff83!important;border:1px solid #3ba84e!important;border-radius:0!important;box-shadow:inset 0 0 12px #42ff6422!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;text-transform:uppercase!important}

html[data-atlas-family="button"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="button"][data-atlas-variant="blueprint"] [data-atlas-preview]{background:#155ba4!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:inset 0 0 24px #001d3d55!important}
html[data-atlas-family="button"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:transparent!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:none!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}

html[data-atlas-family="button"][data-atlas-variant="luxury"] body.atlas-preview-body{background:#d8cfbd!important}
html[data-atlas-family="button"][data-atlas-variant="luxury"] [data-atlas-preview]{background:#11100f!important;color:#ead9ae!important;border:1px solid #d9bd76!important;border-radius:0!important;box-shadow:0 20px 38px #0006!important}
html[data-atlas-family="button"][data-atlas-variant="luxury"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#11100f!important;color:#d9bd76!important;border:1px solid #d9bd76!important;border-radius:0!important;box-shadow:none!important;font-family:Georgia,Times New Roman,serif!important;letter-spacing:.12em!important;text-transform:uppercase!important}

html[data-atlas-family="button"][data-atlas-variant="retro"] body.atlas-preview-body{background:#d8cba9!important}
html[data-atlas-family="button"][data-atlas-variant="retro"] [data-atlas-preview]{background:#e9e4cf!important;border:3px solid #302f29!important;border-radius:0!important;box-shadow:6px 6px 0 #302f29!important}
html[data-atlas-family="button"][data-atlas-variant="retro"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:linear-gradient(#f7f2de,#b9af95)!important;color:#302f29!important;border:3px solid #302f29!important;border-radius:0!important;box-shadow:inset 3px 3px #fff9,inset -4px -4px #8d856f,4px 4px 0 #302f29!important;font-family:Courier New,ui-monospace,monospace!important;text-transform:uppercase!important}

html[data-atlas-family="button"][data-atlas-variant="neon"] body.atlas-preview-body{background:radial-gradient(circle at 50% 0,#32103f,#100516 62%)!important}
html[data-atlas-family="button"][data-atlas-variant="neon"] [data-atlas-preview]{background:#16091f!important;border:2px solid #ff4de1!important;box-shadow:0 0 14px #ff4de1,0 0 34px #ff4de166,inset 0 0 18px #ff4de128!important}
html[data-atlas-family="button"][data-atlas-variant="neon"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:transparent!important;color:#ff67e7!important;border:2px solid #ff4de1!important;border-radius:10px!important;box-shadow:0 0 10px #ff4de1,inset 0 0 10px #ff4de1!important;text-shadow:0 0 7px #ff4de1!important}

/* PLACEMENT / COMPOSITION ----------------------------------------------- */
html[data-atlas-family="placement"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f3eee2!important}
html[data-atlas-family="placement"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#8be9ff!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:8px 8px 0 #07111f!important}
html[data-atlas-family="placement"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(button,[role="button"]){background:#ffef5c!important;color:#07111f!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:4px 4px 0 #07111f!important;text-shadow:none!important}
html[data-atlas-family="placement"][data-atlas-variant="material"] body.atlas-preview-body{background:#f7f2fa!important}
html[data-atlas-family="placement"][data-atlas-variant="material"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#fffbfe!important;border:1px solid #e4dfe7!important;border-radius:24px!important;box-shadow:0 4px 14px #1d1b2028!important}
html[data-atlas-family="placement"][data-atlas-variant="material"] [data-atlas-preview] :is(button,[role="button"]){background:#6750a4!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 2px 5px #1d1b2034!important}
html[data-atlas-family="placement"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#312758,#0d4357)!important}
html[data-atlas-family="placement"][data-atlas-variant="glass"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#ffffff1c!important;border:1px solid #ffffff5c!important;border-radius:24px!important;box-shadow:inset 0 1px #ffffff88,0 18px 38px #0005!important;backdrop-filter:blur(18px)!important;color:#fff!important}
html[data-atlas-family="placement"][data-atlas-variant="glass"] [data-atlas-preview] :is(button,[role="button"]){background:#ffffff2d!important;color:#fff!important;border:1px solid #ffffff78!important;border-radius:15px!important;box-shadow:inset 0 1px #ffffff88,0 8px 18px #0004!important}
html[data-atlas-family="placement"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="placement"][data-atlas-variant="minimal"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#fff!important;border:1px solid #ddd!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="placement"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"]){background:#111!important;color:#fff!important;border:1px solid #111!important;border-radius:2px!important;box-shadow:none!important}
html[data-atlas-family="placement"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important}
html[data-atlas-family="placement"][data-atlas-variant="editorial"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#f8f3e7!important;color:#1c1a16!important;border:1px solid #1c1a16!important;border-radius:0!important;box-shadow:0 12px 25px #433a2928!important;font-family:Georgia,Times New Roman,serif!important}
html[data-atlas-family="placement"][data-atlas-variant="editorial"] [data-atlas-preview] :is(button,[role="button"]){background:#1c1a16!important;color:#f8f3e7!important;border:1px solid #1c1a16!important;border-radius:0!important;box-shadow:none!important;font-family:Georgia,Times New Roman,serif!important;font-style:italic!important}
html[data-atlas-family="placement"][data-atlas-variant="luxury"] body.atlas-preview-body{background:#d8cfbd!important}
html[data-atlas-family="placement"][data-atlas-variant="luxury"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#11100f!important;color:#ead9ae!important;border:1px solid #d9bd76!important;border-radius:0!important;box-shadow:0 18px 38px #0006!important}
html[data-atlas-family="placement"][data-atlas-variant="luxury"] [data-atlas-preview] :is(button,[role="button"]){background:transparent!important;color:#d9bd76!important;border:1px solid #d9bd76!important;border-radius:0!important;box-shadow:none!important;font-family:Georgia,Times New Roman,serif!important;letter-spacing:.1em!important;text-transform:uppercase!important}
html[data-atlas-family="placement"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff13 1px,transparent 1px),linear-gradient(90deg,#ffffff13 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="placement"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#155ba4!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:inset 0 0 20px #001d3d55!important}
html[data-atlas-family="placement"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(button,[role="button"]){background:transparent!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:none!important;font-family:ui-monospace,monospace!important}
html[data-atlas-family="placement"][data-atlas-variant="neon"] body.atlas-preview-body{background:#100516!important}
html[data-atlas-family="placement"][data-atlas-variant="neon"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#16091f!important;color:#fff!important;border:2px solid #38d9ff!important;box-shadow:0 0 24px #38d9ff66!important}
html[data-atlas-family="placement"][data-atlas-variant="neon"] [data-atlas-preview] :is(button,[role="button"]){background:transparent!important;color:#ff67e7!important;border:2px solid #ff4de1!important;box-shadow:0 0 12px #ff4de1!important;text-shadow:0 0 7px #ff4de1!important}
html[data-atlas-family="placement"][data-atlas-variant="retro"] body.atlas-preview-body{background:#d8cba9!important}
html[data-atlas-family="placement"][data-atlas-variant="retro"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#e9e4cf!important;border:3px solid #302f29!important;border-radius:0!important;box-shadow:6px 6px 0 #302f29!important}
html[data-atlas-family="placement"][data-atlas-variant="retro"] [data-atlas-preview] :is(button,[role="button"]){background:linear-gradient(#f8f3e0,#b8ae94)!important;color:#302f29!important;border:3px solid #302f29!important;border-radius:0!important;box-shadow:inset 3px 3px #fff9,inset -4px -4px #8d856f!important;font-family:Courier New,monospace!important}
html[data-atlas-family="placement"][data-atlas-variant="playful"] body.atlas-preview-body{background:#fff4c4!important}
html[data-atlas-family="placement"][data-atlas-variant="playful"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#8be9ff!important;border:3px solid #321025!important;border-radius:26px 9px 26px 9px!important;box-shadow:8px 8px 0 #321025!important}
html[data-atlas-family="placement"][data-atlas-variant="playful"] [data-atlas-preview] :is(button,[role="button"]){background:#ff75c8!important;color:#321025!important;border:3px solid #321025!important;border-radius:18px 7px 18px 7px!important;box-shadow:4px 4px 0 #321025!important}
html[data-atlas-family="placement"][data-atlas-variant="high-contrast"] body.atlas-preview-body{background:#000!important}
html[data-atlas-family="placement"][data-atlas-variant="high-contrast"] [data-atlas-preview] :is(.surface,.phone,.window,.dialog,.panel,.bar,.card,.mock){background:#000!important;color:#fff!important;border:4px solid #fff!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="placement"][data-atlas-variant="high-contrast"] [data-atlas-preview] :is(button,[role="button"]){background:#ff0!important;color:#000!important;border:4px solid #fff!important;border-radius:0!important;box-shadow:none!important}

/* CODE BLOCKS ------------------------------------------------------------ */
html[data-atlas-family="code"][data-atlas-variant="terminal"] body.atlas-preview-body{background:#020604!important}
html[data-atlas-family="code"][data-atlas-variant="terminal"] [data-atlas-preview] :is(pre,.code-card,.code-block,.terminal){background:#061009!important;color:#63ff83!important;border:1px solid #2b7c3b!important;border-radius:0!important;box-shadow:inset 0 0 28px #39ff5e14!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}
html[data-atlas-family="code"][data-atlas-variant="terminal"] [data-atlas-preview] :is(code,.token,.line-number){color:#63ff83!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;text-shadow:0 0 5px #37ff5966!important}
html[data-atlas-family="code"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="code"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#155ba4!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:inset 0 0 24px #001d3d55!important}
html[data-atlas-family="code"][data-atlas-variant="blueprint"] [data-atlas-preview] code{color:#e4f5ff!important}
html[data-atlas-family="code"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="code"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#07111f!important;color:#8be9ff!important;border:3px solid #07111f!important;border-radius:0!important;box-shadow:8px 8px 0 #ff8db3!important}
html[data-atlas-family="code"][data-atlas-variant="neo-brutal"] [data-atlas-preview] code{color:#ffef5c!important}
html[data-atlas-family="code"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="code"][data-atlas-variant="minimal"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#fafafa!important;color:#111!important;border:1px solid #ddd!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="code"][data-atlas-variant="minimal"] [data-atlas-preview] code{color:#222!important}
html[data-atlas-family="code"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#28234e,#0a4058)!important}
html[data-atlas-family="code"][data-atlas-variant="glass"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#08131fbf!important;color:#dff8ff!important;border:1px solid #ffffff55!important;border-radius:18px!important;box-shadow:inset 0 1px #ffffff55,0 18px 38px #0006!important;backdrop-filter:blur(18px)!important}
html[data-atlas-family="code"][data-atlas-variant="glass"] [data-atlas-preview] code{color:#bdeeff!important}

/* DISCLOSURES ------------------------------------------------------------ */
html[data-atlas-family="disclosure"][data-atlas-variant="material"] body.atlas-preview-body{background:#f7f2fa!important}
html[data-atlas-family="disclosure"][data-atlas-variant="material"] [data-atlas-preview] :is(details,.accordion,.disclosure,.panel){background:#fffbfe!important;color:#1d1b20!important;border:1px solid #cac4d0!important;border-radius:18px!important;box-shadow:0 3px 9px #1d1b2024!important;overflow:hidden!important}
html[data-atlas-family="disclosure"][data-atlas-variant="material"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]){background:#eaddff!important;color:#21005d!important;border:0!important;border-radius:16px!important;box-shadow:none!important}
html[data-atlas-family="disclosure"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="disclosure"][data-atlas-variant="minimal"] [data-atlas-preview] :is(details,.accordion,.disclosure,.panel){background:#fff!important;border:0!important;border-block:1px solid #ddd!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="disclosure"][data-atlas-variant="minimal"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]){background:transparent!important;color:#111!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-align:left!important}
html[data-atlas-family="disclosure"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="disclosure"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(details,.accordion,.disclosure,.panel){background:#8be9ff!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:7px 7px 0 #07111f!important}
html[data-atlas-family="disclosure"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]){background:#ffef5c!important;color:#07111f!important;border:3px solid #07111f!important;border-radius:0!important;box-shadow:4px 4px 0 #07111f!important;font-weight:900!important}
html[data-atlas-family="disclosure"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#2c2856,#0b3d53)!important}
html[data-atlas-family="disclosure"][data-atlas-variant="glass"] [data-atlas-preview] :is(details,.accordion,.disclosure,.panel){background:#ffffff1d!important;color:#fff!important;border:1px solid #ffffff66!important;border-radius:20px!important;box-shadow:inset 0 1px #ffffff88,0 16px 34px #0005!important;backdrop-filter:blur(18px)!important}
html[data-atlas-family="disclosure"][data-atlas-variant="glass"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]){background:#ffffff24!important;color:#fff!important;border:1px solid #ffffff55!important;border-radius:14px!important;box-shadow:none!important}

/* EMBEDS ----------------------------------------------------------------- */
html[data-atlas-family="embed"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="embed"][data-atlas-variant="minimal"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player,iframe){background:#fafafa!important;border:1px solid #ddd!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="embed"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#2d2857,#0c4258)!important}
html[data-atlas-family="embed"][data-atlas-variant="glass"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player){background:#ffffff1b!important;color:#fff!important;border:1px solid #ffffff66!important;border-radius:24px!important;box-shadow:inset 0 1px #ffffff88,0 20px 42px #0006!important;backdrop-filter:blur(18px)!important;overflow:hidden!important}
html[data-atlas-family="embed"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important}
html[data-atlas-family="embed"][data-atlas-variant="editorial"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player){background:#f8f3e7!important;color:#1c1a16!important;border:1px solid #1c1a16!important;border-radius:0!important;box-shadow:0 14px 26px #433a292c!important;padding:10px!important}
html[data-atlas-family="embed"][data-atlas-variant="editorial"] [data-atlas-preview] :is(figcaption,.caption,.meta){font-family:Georgia,Times New Roman,serif!important;font-style:italic!important;border-top:1px solid #1c1a16!important}
html[data-atlas-family="embed"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="embed"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player){background:#155ba4!important;color:#e4f5ff!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:inset 0 0 24px #001d3d55!important}

/* HEADINGS --------------------------------------------------------------- */
html[data-atlas-family="heading"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important}
html[data-atlas-family="heading"][data-atlas-variant="editorial"] [data-atlas-preview]{background:#f8f3e7!important;border:1px solid #1c1a16!important;border-radius:0!important;box-shadow:0 12px 24px #433a2926!important;padding:34px!important}
html[data-atlas-family="heading"][data-atlas-variant="editorial"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#1c1a16!important;font-family:Georgia,Times New Roman,serif!important;font-weight:500!important;letter-spacing:-.03em!important;border-bottom:1px solid #1c1a16!important;padding-bottom:.3em!important}
html[data-atlas-family="heading"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="heading"][data-atlas-variant="neo-brutal"] [data-atlas-preview]{background:#8be9ff!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:8px 8px 0 #07111f!important;padding:30px!important}
html[data-atlas-family="heading"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){display:inline!important;background:#ffef5c!important;color:#07111f!important;box-decoration-break:clone!important;-webkit-box-decoration-break:clone!important;padding:.08em .2em!important;font-family:Arial Black,Inter,system-ui,sans-serif!important;font-weight:900!important;text-transform:uppercase!important;line-height:1.15!important}
html[data-atlas-family="heading"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="heading"][data-atlas-variant="minimal"] [data-atlas-preview]{background:#fff!important;border:0!important;border-left:1px solid #111!important;border-radius:0!important;box-shadow:none!important;padding:28px!important}
html[data-atlas-family="heading"][data-atlas-variant="minimal"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#111!important;font-family:Helvetica Neue,Arial,sans-serif!important;font-weight:500!important;letter-spacing:-.035em!important}
html[data-atlas-family="heading"][data-atlas-variant="luxury"] body.atlas-preview-body{background:#d8cfbd!important}
html[data-atlas-family="heading"][data-atlas-variant="luxury"] [data-atlas-preview]{background:#11100f!important;border:1px solid #d9bd76!important;border-radius:0!important;box-shadow:0 18px 36px #0006!important;padding:36px!important}
html[data-atlas-family="heading"][data-atlas-variant="luxury"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#d9bd76!important;font-family:Georgia,Times New Roman,serif!important;font-weight:400!important;letter-spacing:.08em!important;text-transform:uppercase!important}
html[data-atlas-family="heading"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="heading"][data-atlas-variant="blueprint"] [data-atlas-preview]{background:#155ba4!important;border:2px solid #9bd5ff!important;border-radius:0!important;box-shadow:inset 0 0 20px #001d3d55!important;padding:30px!important}
html[data-atlas-family="heading"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#e4f5ff!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;font-weight:700!important;letter-spacing:.02em!important;text-transform:uppercase!important}
html[data-atlas-family="heading"][data-atlas-variant="playful"] body.atlas-preview-body{background:#fff4c4!important}
html[data-atlas-family="heading"][data-atlas-variant="playful"] [data-atlas-preview]{background:#8be9ff!important;border:3px solid #321025!important;border-radius:26px 8px 26px 8px!important;box-shadow:8px 8px 0 #321025!important;padding:30px!important}
html[data-atlas-family="heading"][data-atlas-variant="playful"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#321025!important;font-family:Trebuchet MS,Arial Rounded MT Bold,system-ui,sans-serif!important;font-weight:900!important;text-shadow:3px 3px 0 #ffef5c!important;rotate:-1deg!important}
html[data-atlas-family="heading"][data-atlas-variant="terminal"] body.atlas-preview-body{background:#030805!important}
html[data-atlas-family="heading"][data-atlas-variant="terminal"] [data-atlas-preview]{background:#061009!important;border:1px solid #2a7d3b!important;box-shadow:inset 0 0 26px #39ff5e15!important;padding:28px!important}
html[data-atlas-family="heading"][data-atlas-variant="terminal"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading){color:#63ff83!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important;font-weight:700!important;text-transform:uppercase!important}

/* DIVIDERS AND LINES ----------------------------------------------------- */
html[data-atlas-family="divider"][data-atlas-variant="minimal"] body.atlas-preview-body,html[data-atlas-family="line"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="divider"][data-atlas-variant="minimal"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),html[data-atlas-family="line"][data-atlas-variant="minimal"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:#111!important;border-color:#111!important;box-shadow:none!important;filter:none!important}
html[data-atlas-family="divider"][data-atlas-variant="editorial"] body.atlas-preview-body,html[data-atlas-family="line"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important}
html[data-atlas-family="divider"][data-atlas-variant="editorial"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),html[data-atlas-family="line"][data-atlas-variant="editorial"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:#1c1a16!important;border:0!important;box-shadow:0 4px 0 #8a2f2a!important;filter:none!important}
html[data-atlas-family="divider"][data-atlas-variant="neo-brutal"] body.atlas-preview-body,html[data-atlas-family="line"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="divider"][data-atlas-variant="neo-brutal"] [data-atlas-preview],html[data-atlas-family="line"][data-atlas-variant="neo-brutal"] [data-atlas-preview]{background:#8be9ff!important;border:3px solid #07111f!important;box-shadow:7px 7px 0 #07111f!important}
html[data-atlas-family="divider"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),html[data-atlas-family="line"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:#07111f!important;border:0!important;box-shadow:4px 4px 0 #ff8db3!important;filter:none!important}
html[data-atlas-family="divider"][data-atlas-variant="blueprint"] body.atlas-preview-body,html[data-atlas-family="line"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="divider"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),html[data-atlas-family="line"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:transparent!important;border:0!important;border-top:2px dashed #9bd5ff!important;box-shadow:none!important;filter:none!important}
html[data-atlas-family="line"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){border-top:0!important;border-left:2px dashed #9bd5ff!important}
html[data-atlas-family="divider"][data-atlas-variant="neon"] body.atlas-preview-body,html[data-atlas-family="line"][data-atlas-variant="neon"] body.atlas-preview-body{background:#100516!important}
html[data-atlas-family="divider"][data-atlas-variant="neon"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),html[data-atlas-family="line"][data-atlas-variant="neon"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:#ff4de1!important;border-color:#ff4de1!important;box-shadow:0 0 8px #ff4de1,0 0 22px #ff4de1!important;filter:none!important}

/* INLINE CODE ------------------------------------------------------------ */
html[data-atlas-family="inline-code"][data-atlas-variant="terminal"] body.atlas-preview-body{background:#061009!important;color:#d8ffe0!important}
html[data-atlas-family="inline-code"][data-atlas-variant="terminal"] [data-atlas-preview] :is(code,kbd,samp,var){background:#07170b!important;color:#63ff83!important;border:1px solid #2f8841!important;border-radius:0!important;box-shadow:inset 0 0 9px #42ff6422!important;font-family:ui-monospace,SFMono-Regular,Consolas,monospace!important}
html[data-atlas-family="inline-code"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important;color:#111!important}
html[data-atlas-family="inline-code"][data-atlas-variant="minimal"] [data-atlas-preview] :is(code,kbd,samp,var){background:#f5f5f5!important;color:#111!important;border:1px solid #ddd!important;border-radius:2px!important;box-shadow:none!important}
html[data-atlas-family="inline-code"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important;color:#1c1a16!important}
html[data-atlas-family="inline-code"][data-atlas-variant="editorial"] [data-atlas-preview] :is(code,kbd,samp,var){background:#f8f3e7!important;color:#8a2f2a!important;border:0!important;border-bottom:1px solid #8a2f2a!important;border-radius:0!important;font-family:Georgia,Times New Roman,serif!important;font-style:italic!important}
html[data-atlas-family="inline-code"][data-atlas-variant="blueprint"] body.atlas-preview-body{background:#0d4c89!important;color:#e4f5ff!important;background-image:linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)!important;background-size:16px 16px!important}
html[data-atlas-family="inline-code"][data-atlas-variant="blueprint"] [data-atlas-preview] :is(code,kbd,samp,var){background:#155ba4!important;color:#e4f5ff!important;border:1px solid #9bd5ff!important;border-radius:0!important;box-shadow:none!important}
html[data-atlas-family="inline-code"][data-atlas-variant="high-contrast"] body.atlas-preview-body{background:#000!important;color:#fff!important}
html[data-atlas-family="inline-code"][data-atlas-variant="high-contrast"] [data-atlas-preview] :is(code,kbd,samp,var){background:#ff0!important;color:#000!important;border:3px solid #fff!important;border-radius:0!important;box-shadow:none!important;font-weight:900!important}

/* LINKS ------------------------------------------------------------------ */
html[data-atlas-family="link"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important;color:#111!important}
html[data-atlas-family="link"][data-atlas-variant="minimal"] [data-atlas-preview] a{background:transparent!important;color:#111!important;border:0!important;border-bottom:1px solid currentColor!important;border-radius:0!important;box-shadow:none!important;text-decoration:none!important}
html[data-atlas-family="link"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important;color:#1c1a16!important}
html[data-atlas-family="link"][data-atlas-variant="editorial"] [data-atlas-preview] a{background:transparent!important;color:#8a2f2a!important;border:0!important;border-bottom:1px dotted #8a2f2a!important;border-radius:0!important;box-shadow:none!important;font-family:Georgia,Times New Roman,serif!important;font-style:italic!important;text-decoration:none!important}
html[data-atlas-family="link"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="link"][data-atlas-variant="neo-brutal"] [data-atlas-preview] a{display:inline-flex!important;background:#ffef5c!important;color:#07111f!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:4px 4px 0 #07111f!important;padding:.25em .45em!important;text-decoration:none!important;font-weight:900!important}
html[data-atlas-family="link"][data-atlas-variant="luxury"] body.atlas-preview-body{background:#11100f!important;color:#ead9ae!important}
html[data-atlas-family="link"][data-atlas-variant="luxury"] [data-atlas-preview] a{background:transparent!important;color:#d9bd76!important;border:0!important;border-bottom:1px solid #d9bd76!important;border-radius:0!important;box-shadow:none!important;font-family:Georgia,Times New Roman,serif!important;letter-spacing:.08em!important;text-decoration:none!important}
html[data-atlas-family="link"][data-atlas-variant="material"] body.atlas-preview-body{background:#f7f2fa!important}
html[data-atlas-family="link"][data-atlas-variant="material"] [data-atlas-preview] a{display:inline-flex!important;background:#eaddff!important;color:#21005d!important;border:0!important;border-radius:999px!important;box-shadow:none!important;padding:.35em .7em!important;text-decoration:none!important;font-family:Roboto,Inter,system-ui,sans-serif!important}

/* POPOVERS --------------------------------------------------------------- */
html[data-atlas-family="popover"][data-atlas-variant="material"] body.atlas-preview-body{background:#f7f2fa!important}
html[data-atlas-family="popover"][data-atlas-variant="material"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#fffbfe!important;color:#1d1b20!important;border:1px solid #cac4d0!important;border-radius:18px!important;box-shadow:0 8px 24px #1d1b2038!important;padding:16px!important}
html[data-atlas-family="popover"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#2d2857,#0c4258)!important}
html[data-atlas-family="popover"][data-atlas-variant="glass"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#ffffff21!important;color:#fff!important;border:1px solid #ffffff70!important;border-radius:20px!important;box-shadow:inset 0 1px #ffffff88,0 18px 38px #0006!important;backdrop-filter:blur(20px)!important;padding:16px!important}
html[data-atlas-family="popover"][data-atlas-variant="neo-brutal"] body.atlas-preview-body{background:#f4efe2!important}
html[data-atlas-family="popover"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#ffef5c!important;color:#07111f!important;border:3px solid #07111f!important;border-radius:2px!important;box-shadow:7px 7px 0 #07111f!important;padding:16px!important}
html[data-atlas-family="popover"][data-atlas-variant="minimal"] body.atlas-preview-body{background:#fff!important}
html[data-atlas-family="popover"][data-atlas-variant="minimal"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#fff!important;color:#111!important;border:1px solid #ddd!important;border-radius:2px!important;box-shadow:0 8px 20px #00000018!important;padding:14px!important}
html[data-atlas-family="popover"][data-atlas-variant="high-contrast"] body.atlas-preview-body{background:#000!important}
html[data-atlas-family="popover"][data-atlas-variant="high-contrast"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#000!important;color:#fff!important;border:4px solid #fff!important;border-radius:0!important;box-shadow:none!important;padding:16px!important}

/* PROMOTED STYLE SHOWCASES ---------------------------------------------- */
html[data-atlas-family="button"][data-atlas-variant="gradient"] body.atlas-preview-body{background:#171533!important}
html[data-atlas-family="button"][data-atlas-variant="gradient"] [data-atlas-preview]{background:linear-gradient(135deg,#211f48,#0b3147)!important;border:1px solid #ffffff38!important;border-radius:22px!important;box-shadow:0 18px 38px #321d6455!important}
html[data-atlas-family="button"][data-atlas-variant="gradient"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:linear-gradient(110deg,#27e0ff,#7957ff,#ff4f9a)!important;color:#fff!important;border:1px solid #ffffff80!important;border-radius:999px!important;box-shadow:0 9px 22px #5f38b855!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="holographic"] body.atlas-preview-body{background:#d7e3e9!important}
html[data-atlas-family="button"][data-atlas-variant="holographic"] [data-atlas-preview]{background:linear-gradient(115deg,#8df5ff88,#ddadff88,#fff7a388,#9fffd788)!important;border:1px solid #fff!important;border-radius:20px!important;box-shadow:inset 0 1px #fff,0 16px 30px #7466a940!important}
html[data-atlas-family="button"][data-atlas-variant="holographic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:linear-gradient(115deg,#9fffd7,#fff7a3,#ddadff,#8df5ff)!important;color:#142033!important;border:1px solid #fff!important;border-radius:16px!important;box-shadow:inset 0 1px #fff,0 8px 18px #7864c844!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="skeuomorphic"] body.atlas-preview-body{background:linear-gradient(#d7dce0,#9da5ab)!important}
html[data-atlas-family="button"][data-atlas-variant="skeuomorphic"] [data-atlas-preview]{background:linear-gradient(#f4f5f5,#b6bcc0)!important;border:1px solid #687077!important;border-radius:12px!important;box-shadow:inset 0 2px #fff,0 10px 20px #0005!important}
html[data-atlas-family="button"][data-atlas-variant="skeuomorphic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:linear-gradient(#fff,#aeb4b8)!important;color:#30363b!important;border:1px solid #62686d!important;border-radius:9px!important;box-shadow:inset 0 2px #fff,inset 0 -3px #81878b,0 4px 7px #0005!important;text-shadow:0 1px #fff!important}

html[data-atlas-family="button"][data-atlas-variant="organic"] body.atlas-preview-body{background:#e6eadc!important}
html[data-atlas-family="button"][data-atlas-variant="organic"] [data-atlas-preview]{background:#d3dfc6!important;border:2px solid #57705e!important;border-radius:38px 26px 42px 24px!important;box-shadow:0 14px 28px #344f3d30!important}
html[data-atlas-family="button"][data-atlas-variant="organic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#467a55!important;color:#fff!important;border:2px solid #315a3d!important;border-radius:44% 56% 50% 50%/55% 45% 55% 45%!important;box-shadow:0 7px 14px #315a3d44!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="cyber"] body.atlas-preview-body{background:#061015!important}
html[data-atlas-family="button"][data-atlas-variant="cyber"] [data-atlas-preview]{background:#0b171c!important;border:1px solid #00ffd5!important;box-shadow:0 0 24px #00ffd542,inset 0 0 18px #00ffd51a!important;clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)!important}
html[data-atlas-family="button"][data-atlas-variant="cyber"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#00ffd5!important;color:#031411!important;border:1px solid #82ffeb!important;border-radius:0!important;box-shadow:0 0 18px #00ffd577!important;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)!important;font-family:ui-monospace,monospace!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="pixel"] body.atlas-preview-body{background:#17102e!important}
html[data-atlas-family="button"][data-atlas-variant="pixel"] [data-atlas-preview]{background:#251852!important;border:4px solid #f7f1ff!important;border-radius:0!important;box-shadow:8px 8px 0 #0a0618!important;image-rendering:pixelated!important}
html[data-atlas-family="button"][data-atlas-variant="pixel"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#65f56b!important;color:#16102e!important;border:4px solid #f7f1ff!important;border-radius:0!important;box-shadow:0 6px 0 #228a35!important;font-family:ui-monospace,monospace!important;text-transform:uppercase!important;text-shadow:none!important}

html[data-atlas-family="button"][data-atlas-variant="bauhaus"] body.atlas-preview-body{background:#eee8d9!important}
html[data-atlas-family="button"][data-atlas-variant="bauhaus"] [data-atlas-preview]{background:#f8f4e8!important;border:4px solid #111!important;border-radius:0!important;box-shadow:10px 10px 0 #1e5aa8!important}
html[data-atlas-family="button"][data-atlas-variant="bauhaus"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]){background:#fbc02d!important;color:#111!important;border:3px solid #111!important;border-radius:999px!important;box-shadow:none!important;font-family:Arial Black,system-ui,sans-serif!important;text-transform:uppercase!important;text-shadow:none!important}
html[data-atlas-family="button"][data-atlas-variant="bauhaus"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):nth-of-type(2n){background:#e53935!important;color:#fff!important;border-radius:0!important}

html[data-atlas-family="code"][data-atlas-variant="editorial"] body.atlas-preview-body{background:#eee6d4!important}
html[data-atlas-family="code"][data-atlas-variant="editorial"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#f8f3e7!important;color:#1c1a16!important;border:1px solid #1c1a16!important;border-radius:0!important;box-shadow:0 12px 26px #433a2928!important;font-family:Georgia,serif!important}
html[data-atlas-family="code"][data-atlas-variant="editorial"] [data-atlas-preview] code{color:#8a2f2a!important}
html[data-atlas-family="code"][data-atlas-variant="neon"] body.atlas-preview-body{background:#100516!important}
html[data-atlas-family="code"][data-atlas-variant="neon"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:#16091f!important;color:#72efff!important;border:2px solid #ff4de1!important;border-radius:10px!important;box-shadow:0 0 14px #ff4de1,0 0 34px #38d9ff55!important}
html[data-atlas-family="code"][data-atlas-variant="neon"] [data-atlas-preview] code{color:#72efff!important;text-shadow:0 0 6px #38d9ff!important}
html[data-atlas-family="code"][data-atlas-variant="gradient"] body.atlas-preview-body{background:#171533!important}
html[data-atlas-family="code"][data-atlas-variant="gradient"] [data-atlas-preview] :is(pre,.code-card,.code-block){background:linear-gradient(135deg,#211f48,#0b3147)!important;color:#fff!important;border:1px solid #ffffff55!important;border-radius:18px!important;box-shadow:0 18px 34px #321d6455!important}
html[data-atlas-family="code"][data-atlas-variant="gradient"] [data-atlas-preview] code{color:#dff8ff!important}

html[data-atlas-family="divider"][data-atlas-variant="holographic"] body.atlas-preview-body{background:#d7e3e9!important}
html[data-atlas-family="divider"][data-atlas-variant="holographic"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]){background:linear-gradient(90deg,#8df5ff,#ddadff,#fff7a3,#9fffd7)!important;border:0!important;box-shadow:0 3px 12px #7864c866!important}
html[data-atlas-family="divider"][data-atlas-variant="pixel"] body.atlas-preview-body{background:#17102e!important}
html[data-atlas-family="divider"][data-atlas-variant="pixel"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]){background:repeating-linear-gradient(90deg,#65f56b 0 12px,#251852 12px 18px)!important;border:3px solid #f7f1ff!important;box-shadow:4px 4px 0 #0a0618!important;image-rendering:pixelated!important}

html[data-atlas-family="inline-code"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#2d2857,#0c4258)!important;color:#eefaff!important}
html[data-atlas-family="inline-code"][data-atlas-variant="glass"] [data-atlas-preview] :is(code,kbd,samp,var){background:#ffffff24!important;color:#fff!important;border:1px solid #ffffff70!important;border-radius:8px!important;box-shadow:inset 0 1px #ffffff88,0 4px 12px #0004!important;backdrop-filter:blur(12px)!important}

html[data-atlas-family="popover"][data-atlas-variant="pixel"] body.atlas-preview-body{background:#17102e!important}
html[data-atlas-family="popover"][data-atlas-variant="pixel"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog){background:#251852!important;color:#f7f1ff!important;border:4px solid #f7f1ff!important;border-radius:0!important;box-shadow:8px 8px 0 #0a0618!important;font-family:ui-monospace,monospace!important;image-rendering:pixelated!important}

html[data-atlas-family="line"][data-atlas-variant="glass"] body.atlas-preview-body{background:linear-gradient(135deg,#2d2857,#0c4258)!important}
html[data-atlas-family="line"][data-atlas-variant="glass"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:linear-gradient(#ffffffd8,#8be9ff99,#ffffffd8)!important;border:0!important;box-shadow:0 0 12px #8be9ff88!important;backdrop-filter:blur(8px)!important}
html[data-atlas-family="line"][data-atlas-variant="retro"] body.atlas-preview-body{background:#d8cba9!important}
html[data-atlas-family="line"][data-atlas-variant="retro"] [data-atlas-preview] :is(.line,.vline,[class*="line"]){background:linear-gradient(90deg,#fff9,#766043,#fff9)!important;border:2px solid #302f29!important;box-shadow:3px 3px 0 #302f29!important}
`;
