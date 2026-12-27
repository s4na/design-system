// Keep vertical scrolling and pinch zoom native. Only commit a horizontal
// gesture on release, while the same card is still on top.
export function initSwipeDeck(deck, onSwipe) {
  let drag
  function cancel() {
    if (!drag) return
    drag.card.style.removeProperty('--mono-drag')
    delete drag.card.dataset.swipe
    drag = null
  }
  deck.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return cancel()
    if (event.button !== 0 || !deck.classList.contains('mono-swipe-deck') ||
        event.target.closest('a, button, input, select, textarea, [contenteditable], video[controls]')) return
    const card = deck.querySelector(':scope > [aria-current="true"]')
    if (!card?.contains(event.target)) return
    deck.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, card, threshold: card.offsetWidth / 4 }
  })
  function move(event) {
    if (event.pointerId !== drag?.id) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (Math.abs(dy) > Math.max(10, Math.abs(dx))) return cancel()
    drag.card.style.setProperty('--mono-drag', dx + 'px')
    const direction = Math.abs(dx) >= drag.threshold ? (dx > 0 ? 'right' : 'left') : ''
    drag.card.dataset.swipe = direction
    return direction
  }
  deck.addEventListener('pointermove', move)
  deck.addEventListener('pointerup', event => {
    if (event.pointerId !== drag?.id) return
    const card = drag.card
    const direction = move(event)
    cancel()
    if (direction && deck.classList.contains('mono-swipe-deck') && card.matches('[aria-current="true"]')) {
      onSwipe(direction)
    }
  })
  for (const type of ['pointercancel', 'lostpointercapture']) {
    deck.addEventListener(type, event => { if (event.pointerId === drag?.id) cancel() })
  }
  return cancel
}
