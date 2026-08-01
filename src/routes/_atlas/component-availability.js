/**
 * @typedef {object} AttributeSnapshot
 * @property {string | null} ariaDisabled
 * @property {string | null} tabindex
 * @property {string | null} contenteditable
 * @property {boolean} disabledAttribute
 * @property {boolean | null} disabledProperty
 */

export const COMPONENT_AVAILABILITY_STYLE = `
/* Availability is applied to controls, never to the complete page or specimen. */
html[data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  cursor: not-allowed !important;
  animation-play-state: paused !important;
  transition-duration: 0ms !important;
  user-select: none !important;
}

html[data-atlas-availability="unavailable"] [data-atlas-state-disabled]::before,
html[data-atlas-availability="unavailable"] [data-atlas-state-disabled]::after {
  animation-play-state: paused !important;
  transition-duration: 0ms !important;
}

/* Generic controls: preserve geometry and palette while reducing affordance. */
html[data-atlas-family="button"][data-atlas-availability="unavailable"] [data-atlas-state-disabled],
html[data-atlas-family="placement"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .62 !important;
  filter: saturate(.58) contrast(.9) !important;
  box-shadow: none !important;
  transform: none !important;
  translate: 0 !important;
  scale: 1 !important;
}

/* Form fields remain readable and structurally part of the form. */
html[data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(input,select,textarea,fieldset) {
  opacity: .72 !important;
  filter: saturate(.45) contrast(.92) !important;
  box-shadow: none !important;
  caret-color: transparent !important;
}

/* Original/default disabled treatment. */
html[data-atlas-variant="original"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  border-style: dashed !important;
  border-color: color-mix(in srgb, currentColor 42%, transparent) !important;
}

/* Neo brutal: keep hard geometry, collapse the active shadow. */
html[data-atlas-variant="neo-brutal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: 1 !important;
  filter: saturate(.5) brightness(.96) !important;
  border-style: dashed !important;
  box-shadow: 2px 2px 0 #07111f !important;
}

/* Glass: disabled glass loses glow but retains translucency. */
html[data-atlas-variant="glass"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .58 !important;
  filter: saturate(.62) brightness(.92) !important;
  border-color: color-mix(in srgb, white 34%, transparent) !important;
  box-shadow: inset 0 1px color-mix(in srgb, white 24%, transparent) !important;
  backdrop-filter: blur(10px) saturate(80%) !important;
}

/* Material: tonal disabled state instead of a generic gray overlay. */
html[data-atlas-variant="material"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: 1 !important;
  filter: none !important;
  background: color-mix(in srgb, #1d1b20 12%, transparent) !important;
  color: color-mix(in srgb, #1d1b20 38%, transparent) !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

/* Minimal: quiet line and text reduction. */
html[data-atlas-variant="minimal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .46 !important;
  filter: none !important;
  background: transparent !important;
  border-color: currentColor !important;
  box-shadow: none !important;
}

/* Playful: retain shape and color, reduce tactile depth. */
html[data-atlas-variant="playful"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .68 !important;
  filter: saturate(.52) brightness(.98) !important;
  border-style: dotted !important;
  box-shadow: 2px 2px 0 currentColor !important;
  rotate: 0deg !important;
}

/* Soft UI: switch from raised to inset. */
html[data-atlas-variant="soft-ui"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .72 !important;
  filter: saturate(.45) !important;
  box-shadow: inset 4px 4px 8px #c1c8d0, inset -4px -4px 8px #fff !important;
}

/* High contrast remains explicit and readable. */
html[data-atlas-variant="high-contrast"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: 1 !important;
  filter: none !important;
  background: #000 !important;
  color: #fff !important;
  border: 4px double #fff !important;
  box-shadow: none !important;
}

/* Terminal and blueprint states become inactive instrumentation. */
html[data-atlas-variant="terminal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .58 !important;
  filter: saturate(.5) !important;
  border-style: dashed !important;
  box-shadow: none !important;
  text-shadow: none !important;
}

html[data-atlas-variant="blueprint"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .62 !important;
  filter: saturate(.55) !important;
  border-style: dashed !important;
  box-shadow: none !important;
}

/* Luxury loses shine but keeps the material language. */
html[data-atlas-variant="luxury"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .52 !important;
  filter: saturate(.48) !important;
  border-style: dotted !important;
  box-shadow: none !important;
}

/* Retro controls appear mechanically disengaged. */
html[data-atlas-variant="retro"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .72 !important;
  filter: saturate(.46) sepia(.12) !important;
  box-shadow: inset 2px 2px #8d856f, inset -2px -2px #f7f2de !important;
}

/* Neon loses emitted light while retaining its outline. */
html[data-atlas-variant="neon"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[role="tab"],input,select,textarea,summary,[aria-controls],[popovertarget]) {
  opacity: .48 !important;
  filter: saturate(.45) !important;
  border-style: dashed !important;
  box-shadow: none !important;
  text-shadow: none !important;
}

/* Interaction treatments keep their own disabled language. */
html[data-atlas-variant="outline"][data-atlas-availability="unavailable"] [data-atlas-state-disabled],
html[data-atlas-variant="pill-outline"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .48 !important;
  border-style: dashed !important;
  background: transparent !important;
  box-shadow: none !important;
}

html[data-atlas-variant="tonal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .58 !important;
  filter: saturate(.38) contrast(.9) !important;
  box-shadow: none !important;
}

html[data-atlas-variant="ghost"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .38 !important;
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

html[data-atlas-variant="liquid"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]::before {
  top: 82% !important;
  animation-play-state: paused !important;
}

html[data-atlas-variant="light-sweep"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]::after {
  display: none !important;
}

html[data-atlas-variant="depth-3d"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .58 !important;
  translate: 0 5px !important;
  box-shadow: 0 2px 0 #8f2736 !important;
}

html[data-atlas-variant="magnetic"][data-atlas-availability="unavailable"] [data-atlas-state-disabled],
html[data-atlas-variant="morphing"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .5 !important;
  transform: none !important;
  letter-spacing: normal !important;
}

/* Established systems keep their own disabled language. */
html[data-atlas-variant="flat"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .48 !important;
  filter: saturate(.45) !important;
  box-shadow: none !important;
}

html[data-atlas-variant="fluent"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .56 !important;
  filter: saturate(.35) !important;
  box-shadow: none !important;
}

html[data-atlas-variant="carbon"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .54 !important;
  filter: saturate(.28) contrast(.88) !important;
  border-style: solid !important;
  border-inline-start-style: dashed !important;
  box-shadow: none !important;
}

html[data-atlas-variant="ant"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .46 !important;
  filter: saturate(.3) !important;
  box-shadow: none !important;
}

html[data-atlas-variant="apple"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .42 !important;
  filter: saturate(.4) !important;
  box-shadow: inset 0 1px color-mix(in srgb, white 18%, transparent) !important;
}

html[data-atlas-variant="spectrum"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .48 !important;
  filter: saturate(.3) !important;
  border-style: solid !important;
  box-shadow: none !important;
}

html[data-atlas-variant="primer"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .5 !important;
  filter: saturate(.35) !important;
  box-shadow: none !important;
}

html[data-atlas-variant="swiss"][data-atlas-availability="unavailable"] [data-atlas-state-disabled],
html[data-atlas-variant="monochrome"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .46 !important;
  filter: contrast(.72) !important;
  border-style: dashed !important;
  text-decoration-style: dotted !important;
  box-shadow: none !important;
}

html[data-atlas-variant="clay"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .62 !important;
  filter: saturate(.42) !important;
  box-shadow: inset 4px 4px 9px #0002, inset -4px -4px 9px #fff3 !important;
}

/* Disclosure: only the trigger becomes unavailable; content and page remain untouched. */
html[data-atlas-family="disclosure"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(summary,[aria-expanded],[aria-controls]) {
  opacity: .6 !important;
  filter: saturate(.55) contrast(.92) !important;
  box-shadow: none !important;
  transform: none !important;
}

html[data-atlas-family="disclosure"][data-atlas-variant="neo-brutal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: 1 !important;
  border-style: dashed !important;
  box-shadow: 2px 2px 0 #07111f !important;
}

html[data-atlas-family="disclosure"][data-atlas-variant="material"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: 1 !important;
  filter: none !important;
  background: color-mix(in srgb, #1d1b20 12%, transparent) !important;
  color: color-mix(in srgb, #1d1b20 38%, transparent) !important;
}

/* Links: disable the destination, not the navigation container. */
html[data-atlas-family="link"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(a,[role="link"]) {
  opacity: .56 !important;
  filter: saturate(.52) !important;
  text-decoration-line: underline !important;
  text-decoration-style: dotted !important;
  text-decoration-thickness: .12em !important;
  text-underline-offset: .24em !important;
  box-shadow: none !important;
  transform: none !important;
}

html[data-atlas-family="link"][data-atlas-variant="neo-brutal"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .68 !important;
  border-style: dashed !important;
  box-shadow: 2px 2px 0 #07111f !important;
}

html[data-atlas-family="link"][data-atlas-variant="material"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: 1 !important;
  filter: none !important;
  background: color-mix(in srgb, #1d1b20 12%, transparent) !important;
  color: color-mix(in srgb, #1d1b20 38%, transparent) !important;
  text-decoration: none !important;
}

html[data-atlas-family="link"][data-atlas-variant="luxury"][data-atlas-availability="unavailable"] [data-atlas-state-disabled] {
  opacity: .5 !important;
  filter: saturate(.4) !important;
  border-bottom-style: dotted !important;
}

/* Popover: only the opener becomes unavailable. */
html[data-atlas-family="popover"][data-atlas-availability="unavailable"] [data-atlas-state-disabled]:is(button,[role="button"],[popovertarget]) {
  opacity: .6 !important;
  filter: saturate(.55) contrast(.92) !important;
  box-shadow: none !important;
  transform: none !important;
}

/* Embed is the rare area-level case: keep the status inside the media frame. */
html[data-atlas-family="embed"][data-atlas-availability="unavailable"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player) {
  position: relative !important;
  overflow: hidden !important;
}

html[data-atlas-family="embed"][data-atlas-availability="unavailable"] [data-atlas-preview] :is(iframe,video,audio,[data-atlas-state-disabled]) {
  opacity: .66 !important;
  filter: saturate(.5) brightness(.82) contrast(.92) !important;
}

html[data-atlas-family="embed"][data-atlas-availability="unavailable"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player)::after {
  content: "Unavailable";
  position: absolute;
  z-index: 2147483000;
  top: 10px;
  right: 10px;
  padding: 5px 8px;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: color-mix(in srgb, Canvas 88%, transparent);
  color: CanvasText;
  box-shadow: 0 2px 8px #0002;
  font: 800 10px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  letter-spacing: .06em;
  text-transform: uppercase;
  pointer-events: none;
}
`;

const INTERACTIVE_SELECTOR = [
  'button',
  'input',
  'select',
  'textarea',
  'fieldset',
  'a[href]',
  'summary',
  '[role="button"]',
  '[role="link"]',
  '[role="tab"]',
  '[role="menuitem"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[aria-controls]',
  '[popovertarget]',
  '[contenteditable]',
  'iframe',
  'video',
  'audio'
].join(',');

/**
 * @returns {{apply(document: Document, unavailable: boolean): void, reset(): void}}
 */
export function createAvailabilityController() {
  /** @type {Document | null} */
  let currentDocument = null;
  /** @type {WeakMap<HTMLElement, AttributeSnapshot>} */
  let snapshots = new WeakMap();

  function reset() {
    currentDocument = null;
    snapshots = new WeakMap();
  }

  /** @param {HTMLElement} element */
  function remember(element) {
    if (snapshots.has(element)) return;
    snapshots.set(element, {
      ariaDisabled: element.getAttribute('aria-disabled'),
      tabindex: element.getAttribute('tabindex'),
      contenteditable: element.getAttribute('contenteditable'),
      disabledAttribute: element.hasAttribute('disabled'),
      disabledProperty: 'disabled' in element && typeof element.disabled === 'boolean'
        ? element.disabled
        : null
    });
  }

  /** @param {HTMLElement} element @param {string} name @param {string | null} value */
  function restoreAttribute(element, name, value) {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }

  /** @param {Document} document @param {boolean} unavailable */
  function apply(document, unavailable) {
    if (document !== currentDocument) {
      currentDocument = document;
      snapshots = new WeakMap();
    }

    document.documentElement.dataset.atlasAvailability = unavailable ? 'unavailable' : 'available';
    const root = /** @type {HTMLElement | null} */ (document.querySelector('[data-atlas-preview]'));
    if (!root) return;

    const controls = [
      ...(root.matches(INTERACTIVE_SELECTOR) ? [root] : []),
      ...root.querySelectorAll(INTERACTIVE_SELECTOR)
    ].filter((element) => element instanceof document.defaultView.HTMLElement);

    if (unavailable) {
      for (const control of controls) {
        const element = /** @type {HTMLElement} */ (control);
        remember(element);
        element.setAttribute('data-atlas-state-disabled', '');
        element.setAttribute('aria-disabled', 'true');
        element.setAttribute('tabindex', '-1');
        if (element.hasAttribute('contenteditable')) element.setAttribute('contenteditable', 'false');
        if ('disabled' in element && typeof element.disabled === 'boolean') element.disabled = true;
      }
      return;
    }

    for (const control of controls) {
      const element = /** @type {HTMLElement} */ (control);
      const snapshot = snapshots.get(element);
      if (!snapshot) continue;

      element.removeAttribute('data-atlas-state-disabled');
      restoreAttribute(element, 'aria-disabled', snapshot.ariaDisabled);
      restoreAttribute(element, 'tabindex', snapshot.tabindex);
      restoreAttribute(element, 'contenteditable', snapshot.contenteditable);
      element.toggleAttribute('disabled', snapshot.disabledAttribute);
      if (snapshot.disabledProperty !== null && 'disabled' in element) {
        element.disabled = snapshot.disabledProperty;
      }
    }
  }

  return { apply, reset };
}
