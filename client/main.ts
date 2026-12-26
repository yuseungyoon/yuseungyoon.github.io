document.addEventListener('click', async ({ target }) => {
  const button = (target as Element).closest('button')
  if (!button) return

  if (button.matches('[data-zoom]')) (button.nextElementSibling as HTMLDialogElement).showModal()
  if (button.matches('dialog button')) button.closest('dialog')?.close()

  if (button.matches('[data-copy]')) {
    const code = button.closest('[data-code]')?.querySelector('pre')?.textContent ?? ''
    await navigator.clipboard.writeText(code)
    button.dataset.copied = ''
    setTimeout(() => delete button.dataset.copied, 1000)
  }
})
