// Mobile Safari pans the layout viewport when focusing an input in an iframe.
// Keep the controls in the visible area without interfering with pinch zoom.
export function showOverlay(dialog) {
  const view = window.visualViewport
  const start = { y: scrollY, width: innerWidth, url: location.href }
  dialog.returnValue = ''
  dialog.showModal()
  if (!view || !matchMedia('(pointer: coarse)').matches) return
  function fit() {
    if (view.scale !== 1) return
    dialog.style.setProperty('--visible-top', view.offsetTop + 'px')
    dialog.style.setProperty('--visible-height', view.height + 'px')
  }
  fit()
  view.addEventListener('resize', fit)
  view.addEventListener('scroll', fit)
  dialog.addEventListener('close', () => {
    view.removeEventListener('resize', fit)
    view.removeEventListener('scroll', fit)
    if (dialog.open) return
    dialog.style.removeProperty('--visible-top')
    dialog.style.removeProperty('--visible-height')
    // Search can navigate to the same hash. Let the router position that result.
    if (dialog.returnValue !== 'navigate' && location.href === start.url && innerWidth === start.width) {
      window.scrollTo(0, start.y)
    }
  }, { once: true })
}
