export function renderCouponForm(): string {
  return `<details open class="group">
    <summary class="flex cursor-pointer list-none items-center gap-3 text-lg font-medium leading-7 [&::-webkit-details-marker]:hidden">
      <span>اعمال کد تخفیف</span>
      <img src="%BASE_URL%assets/svg/arrow-style.svg" width="12" height="6" alt="" class="h-1.5 w-3 rotate-180 transition-transform duration-300 group-open:rotate-0 motion-reduce:transition-none" />
    </summary>
    <form class="mt-4" data-coupon-form>
      <fieldset disabled class="min-w-0" data-cart-controls>
        <legend class="sr-only">اعمال کد تخفیف</legend>
        <label for="cart-coupon-code" class="sr-only">کد تخفیف</label>
        <div class="flex rounded-md bg-white">
          <input id="cart-coupon-code" name="coupon_code" type="text" dir="auto" autocomplete="off" spellcheck="false" class="min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-sm leading-6" />
          <button type="submit" class="card-action shrink-0 rounded-md bg-ink px-5 py-2 text-base leading-6 text-white disabled:cursor-default">اعمال</button>
        </div>
      </fieldset>
      <p class="mt-2 text-sm leading-6 text-card-muted" data-coupon-feedback hidden></p>
    </form>
  </details>`;
}
