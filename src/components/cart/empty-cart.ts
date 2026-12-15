export function renderEmptyCart(hidden = false): string {
  return `<section class="rounded-card bg-header px-6 py-12 text-center" aria-labelledby="cart-empty-heading" data-cart-empty${hidden ? ' hidden' : ''}>
    <h2 id="cart-empty-heading" class="text-lg font-medium leading-8" tabindex="-1" data-cart-empty-heading>سبد خرید شما خالی است.</h2>
    <a href="%BASE_URL%products/" class="card-action mt-5 inline-block rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white">مشاهده محصولات</a>
  </section>`;
}
