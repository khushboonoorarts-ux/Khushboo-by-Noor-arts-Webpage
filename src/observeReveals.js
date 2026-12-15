// A wide reset boundary keeps small scroll reversals from replaying the entrance.
const prepared = new WeakSet()

export function observeReveals(elements) {
  if (!('IntersectionObserver' in window)) return () => {}
  const targets = Array.from(elements)
  const prepare = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      prepare.unobserve(target)
      for (const image of target.querySelectorAll('img[loading="lazy"]')) {
        if (prepared.has(image)) continue
        prepared.add(image)
        image.loading = 'eager'
        // Never block a reveal on the network or on an unavailable asset.
        image.decode?.().catch(() => {})
      }
    }
  }, { rootMargin: '480px 0px' })
  const enter = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) target.classList.add('revealed')
    }
  }, { rootMargin: '48px 0px' })
  const exit = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) target.classList.remove('revealed')
    }
  }, { rootMargin: '240px 0px' })

  for (const element of targets) {
    element.classList.add('reveal-ready')
    if (!element.classList.contains('footer-edge')) prepare.observe(element)
    enter.observe(element)
    exit.observe(element)
  }
  return () => {
    prepare.disconnect()
    for (const target of targets) target.classList.remove('reveal-ready')
    enter.disconnect()
    exit.disconnect()
  }
}
