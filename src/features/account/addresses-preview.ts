export function initializeAddressListPreview(): void {
  const root = document.querySelector<HTMLElement>('[data-address-list]');
  if (!root || root.hasAttribute('data-address-list-ready')) return;
  const dialog = root.querySelector<HTMLDialogElement>('[data-address-remove-dialog]');
  const removeName = root.querySelector<HTMLElement>('[data-address-remove-name]');
  const empty = root.querySelector<HTMLElement>('[data-address-empty]');
  const emptyHeading = empty?.querySelector<HTMLElement>('h2');
  const status = root.querySelector<HTMLElement>('[data-address-list-status]');
  if (!dialog || !removeName || !empty || !status) return;
  let pendingEntry: HTMLLIElement | null = null;

  const entries = (): HTMLLIElement[] => Array.from(root.querySelectorAll<HTMLLIElement>('[data-address-entry]'));
  const syncDefaultBadges = (): void => {
    for (const entry of entries()) {
      const radio = entry.querySelector<HTMLInputElement>('[data-address-default]');
      const badge = entry.querySelector<HTMLElement>('[data-address-default-badge]');
      if (badge) badge.hidden = !radio?.checked;
    }
  };

  root.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement) || !event.target.hasAttribute('data-address-default')) return;
    syncDefaultBadges();
    status.textContent = 'نشانی پیش‌فرض فقط برای همین صفحه تغییر کرد؛ تغییری ذخیره نشده است.';
  });
  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const remove = event.target.closest<HTMLButtonElement>('[data-address-remove]');
    const entry = remove?.closest<HTMLLIElement>('[data-address-entry]');
    if (!entry || dialog.open) return;
    pendingEntry = entry;
    removeName.textContent = entry.querySelector('[data-address-recipient]')?.textContent?.trim() ?? '';
    dialog.returnValue = '';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    const entry = pendingEntry;
    pendingEntry = null;
    if (!entry) return;
    if (dialog.returnValue !== 'remove') {
      entry.querySelector<HTMLButtonElement>('[data-address-remove]')?.focus();
      return;
    }
    const index = entries().indexOf(entry);
    const wasDefault = entry.querySelector<HTMLInputElement>('[data-address-default]')?.checked;
    entry.remove();
    const remaining = entries();
    if (wasDefault && remaining[0]) {
      const nextDefault = remaining[0].querySelector<HTMLInputElement>('[data-address-default]');
      if (nextDefault) nextDefault.checked = true;
    }
    syncDefaultBadges();
    empty.hidden = remaining.length > 0;
    status.textContent = !remaining.length
      ? 'همهٔ نشانی‌ها فقط از نمایش این صفحه حذف شدند؛ با بازخوانی، داده‌های نمونه برمی‌گردند.'
      : wasDefault ? 'نشانی حذف شد و نخستین نشانی باقی‌مانده در همین صفحه پیش‌فرض شد؛ تغییرات ذخیره نشده‌اند.'
        : 'نشانی فقط از پیش‌نمایش این صفحه حذف شد؛ تغییری ذخیره نشده است.';
    if (!remaining.length) emptyHeading?.focus();
    else remaining[Math.min(index, remaining.length - 1)]?.querySelector<HTMLButtonElement>('[data-address-remove]')?.focus();
  });

  root.querySelectorAll<HTMLInputElement | HTMLButtonElement>('[data-address-default], [data-address-remove]')
    .forEach((control) => { control.disabled = false; });
  root.setAttribute('data-address-list-ready', '');
  window.addEventListener('pagehide', () => {
    pendingEntry = null;
    if (dialog.open) dialog.close();
  });
}
