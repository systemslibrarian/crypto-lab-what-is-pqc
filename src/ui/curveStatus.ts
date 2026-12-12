// Dismiss only for this page view. A reload shows the dated notice again.
const notice = document.getElementById('curve-status-2026-12')
const dismiss = document.getElementById('curve-status-dismiss')

dismiss?.addEventListener('click', () => {
  if (!notice) return
  notice.hidden = true
  document.getElementById('start-here')?.focus()
})
