// Re-arm only outside the viewport. A small buffer prevents edge jitter.
export function observeReveals(elements) {
  if (!('IntersectionObserver' in window)) return () => {}
  const enter = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) target.classList.add('revealed')
    }
  }, { rootMargin: '12px 0px' })
  const exit = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) target.classList.remove('revealed')
    }
  }, { rootMargin: '32px 0px' })

  for (const element of elements) {
    enter.observe(element)
    exit.observe(element)
  }
  return () => {
    enter.disconnect()
    exit.disconnect()
  }
}
