import { formatPersianNumber } from '../../components/common/format.ts';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(width >= 64rem)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function activeIndex(gallery: HTMLElement): number {
  return Number(gallery.dataset.galleryIndex);
}

function revealThumbnail(rail: HTMLElement, thumbnail: HTMLButtonElement, index: number): void {
  const expand = index >= 3 && rail.hasAttribute('data-collapsed');
  if (expand) rail.removeAttribute('data-collapsed');

  // Scroll just the rail. On mobile its starting edge is on the right.
  const bounds = rail.getBoundingClientRect();
  const target = thumbnail.getBoundingClientRect();
  if (target.width === 0) return;
  const behavior = reducedMotion.matches ? 'instant' : 'smooth';
  if (desktop.matches) {
    const top = Math.min(0, target.top - bounds.top) || Math.max(0, target.bottom - bounds.bottom);
    if (Math.abs(top) > 0.5) rail.scrollBy({ top, behavior });
  } else {
    const left = expand ? target.right - bounds.right
      : Math.max(0, target.right - bounds.right) || Math.min(0, target.left - bounds.left);
    if (Math.abs(left) > 0.5) rail.scrollBy({ left, behavior });
  }
}

export function selectGalleryImage(gallery: HTMLElement, index: number): void {
  const main = gallery.querySelector<HTMLImageElement>('[data-gallery-image]');
  const rail = gallery.querySelector<HTMLElement>('[data-gallery-rail]');
  const status = gallery.querySelector<HTMLElement>('[data-gallery-status]');
  if (!main || !rail || !status) return;
  const thumbnails = Array.from(rail.querySelectorAll<HTMLButtonElement>('[data-gallery-thumbnail]'));
  const selected = thumbnails[index];
  const image = selected?.querySelector('img');
  if (!selected || !image) return;

  const changed = activeIndex(gallery) !== index;
  gallery.dataset.galleryIndex = String(index);
  thumbnails.forEach((button) => button.setAttribute('aria-pressed', String(button === selected)));
  revealThumbnail(rail, selected, index);

  const show = () => {
    if (activeIndex(gallery) !== index) return;
    if (main.src !== image.src) {
      main.src = image.src;
      main.width = image.naturalWidth;
      main.height = image.naturalHeight;
    }
    main.alt = selected.dataset.imageAlt ?? '';
    status.textContent = `تصویر ${formatPersianNumber(index + 1)} از ${formatPersianNumber(thumbnails.length)}، ${main.alt}`;
    if (changed && !reducedMotion.matches) main.animate([{ opacity: 0.84 }, { opacity: 1 }], 160);
  };

  // Equal sources still represent distinct positions in the preview gallery.
  if (main.src === image.src) {
    show();
    return;
  }
  image.loading = 'eager';
  void image.decode().then(show, () => {
    if (activeIndex(gallery) !== index) return;
    const displayed = thumbnails.findIndex((button) => button.querySelector('img')?.src === main.src);
    if (displayed >= 0) selectGalleryImage(gallery, displayed);
    status.textContent = 'بارگذاری تصویر انجام نشد.';
  });
}

function initializeZoom(photo: HTMLElement): void {
  const image = photo.querySelector('img');
  if (!image) return;
  let frame = 0;
  const track = (event: PointerEvent) => {
    if (!desktop.matches || !finePointer.matches || event.pointerType === 'touch') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!image.naturalWidth || !image.naturalHeight) return;
      // Measure the unscaled wrapper and exclude the empty margins of object-fit: contain.
      const { left, top, width, height } = photo.getBoundingClientRect();
      const fit = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const insetX = (width - image.naturalWidth * fit) / 2;
      const insetY = (height - image.naturalHeight * fit) / 2;
      const x = Math.max(insetX, Math.min(width - insetX, event.clientX - left));
      const y = Math.max(insetY, Math.min(height - insetY, event.clientY - top));
      photo.style.setProperty('--zoom-origin', `${x}px ${y}px`);
      photo.setAttribute('data-zoom', '');
    });
  };
  const reset = () => {
    cancelAnimationFrame(frame);
    photo.removeAttribute('data-zoom');
  };
  photo.addEventListener('pointerenter', track);
  photo.addEventListener('pointermove', track);
  photo.addEventListener('pointerleave', reset);
  photo.addEventListener('pointercancel', reset);
  desktop.addEventListener('change', reset);
  finePointer.addEventListener('change', reset);
}

function initializeSwipe(photo: HTMLElement, move: (step: number) => void): void {
  let start: PointerEvent | undefined;
  photo.addEventListener('pointerdown', (event) => {
    start = event.isPrimary && event.pointerType === 'touch' ? event : undefined;
    if (start) photo.setPointerCapture(event.pointerId);
  });
  photo.addEventListener('pointercancel', () => { start = undefined; });
  photo.addEventListener('pointerup', (event) => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) < Math.max(32, photo.clientWidth * 0.08) || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    move(dx > 0 ? 1 : -1);
  });
}

export function initializeProductGalleries(): void {
  document.querySelectorAll<HTMLElement>('[data-product-gallery]').forEach((gallery) => {
    if (gallery.hasAttribute('data-gallery-ready')) return;
    gallery.setAttribute('data-gallery-ready', '');
    const photo = gallery.querySelector<HTMLElement>('.product-gallery__photo');
    if (photo) initializeZoom(photo);

    const rail = gallery.querySelector<HTMLElement>('[data-gallery-rail]');
    const thumbnails = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-thumbnail]'));
    if (!rail || thumbnails.length < 2) return;

    const move = (step: number, focus = false) => {
      const next = (activeIndex(gallery) + step + thumbnails.length) % thumbnails.length;
      selectGalleryImage(gallery, next);
      if (focus) thumbnails[next].focus({ preventScroll: true });
    };

    if (photo) initializeSwipe(photo, move);
    gallery.querySelectorAll<HTMLButtonElement>('[data-carousel-direction]').forEach((button) => {
      button.disabled = false;
      button.addEventListener('click', () => move(button.dataset.carouselDirection === 'next' ? 1 : -1));
    });
    thumbnails.forEach((button) => {
      button.disabled = false;
      button.addEventListener('click', () => selectGalleryImage(gallery, Number(button.dataset.galleryThumbnail)));
    });
    gallery.addEventListener('keydown', (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      const onThumb = event.target instanceof HTMLButtonElement && thumbnails.includes(event.target);
      const vertical = desktop.matches && onThumb;
      const next = event.key === 'ArrowLeft' || (vertical && event.key === 'ArrowDown');
      const previous = event.key === 'ArrowRight' || (vertical && event.key === 'ArrowUp');
      if (!next && !previous) return;
      event.preventDefault();
      move(next ? 1 : -1, onThumb);
    });

    desktop.addEventListener('change', () => {
      const index = activeIndex(gallery);
      revealThumbnail(rail, thumbnails[index], index);
    });

    // Browsing the rail keeps the current photo until it scrolls out of view.
    rail.addEventListener('scrollend', () => {
      const bounds = rail.getBoundingClientRect();
      const index = activeIndex(gallery);
      const visible = thumbnails.filter((button) => {
        const rect = button.getBoundingClientRect();
        return rect.width > 0 && rect.top >= bounds.top - 1 && rect.bottom <= bounds.bottom + 1
          && rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
      });
      if (!visible.length || visible.includes(thumbnails[index])) return;
      const first = Number(visible[0].dataset.galleryThumbnail);
      const last = Number(visible[visible.length - 1].dataset.galleryThumbnail);
      selectGalleryImage(gallery, index < first ? first : last);
    });
  });
}
