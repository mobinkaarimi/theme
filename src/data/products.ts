import { categories } from './categories.ts';
import { variationAttributeDefinitions } from './product-attributes.ts';
import { getMinimumVariation } from '../features/product-detail/variations.ts';
import type { Product, ProductVariationAttribute, SimpleProduct, VariableProduct } from '../types/product.ts';
import type { VariationAttributeId } from '../types/product-attribute.ts';
import type { ImageAsset } from '../types/image.ts';

function productCategories(...ids: string[]): Product['categories'] {
  return ids.flatMap((id) => {
    const category = categories.find((item) => item.id === id);
    if (!category) throw new Error(`Unknown product category: ${id}`);
    return [category];
  });
}

function variationAttribute(id: VariationAttributeId, ...optionIds: string[]): ProductVariationAttribute {
  const definition = variationAttributeDefinitions[id];
  return { id, label: definition.label, values: optionIds.map((optionId) => {
    const option = definition.values.find((candidate) => candidate.id === optionId);
    if (!option) throw new Error(`Unknown variation ${id}: ${optionId}`);
    return option;
  }) };
}

const strainerImage: ImageAsset = {
  src: 'assets/images/product-1.png',
  alt: 'سه صافی استیل دسته‌دار شنگیا در اندازه‌های مختلف',
  width: 635,
  height: 953,
};

// Original photography belongs to products 1–4. Products 5–8 temporarily reuse it.
type ProductRecord = Omit<SimpleProduct, 'url'> | Omit<VariableProduct, 'url' | 'price'>;
const productRecords: readonly ProductRecord[] = [
  {
    id: 1,
    type: 'simple',
    slug: 'shengya-three-size-strainers',
    title: 'صافی سه سایز شنگیا',
    image: strainerImage,
    categories: productCategories('cooking-utensils'),
    description: 'این مجموعه شامل سه صافی استیل دسته‌دار در اندازه‌های مختلف است؛ برای صاف‌کردن چای و دمنوش و آبکش‌کردن مقدار کم مواد غذایی. دسته‌های بلند و اندازه‌های متنوع، انتخاب صافی مناسب را هنگام آماده‌سازی غذا آسان می‌کنند.',
    fullDescription: [
      'صافی سه سایز شنگیا مجموعه‌ای کاربردی برای آماده‌سازی نوشیدنی و مواد غذایی در آشپزخانه است. سه اندازهٔ متفاوت به شما کمک می‌کند برای هر کار، از صاف‌کردن یک فنجان چای تا جداکردن مواد ریز، صافی متناسب را انتخاب کنید.',
      'بدنهٔ توری اجازه می‌دهد مایعات از صافی عبور کنند و مواد جامد در آن باقی بمانند. دستهٔ بلند نیز نگه‌داشتن صافی روی فنجان، کاسه یا ظرف را آسان می‌کند. ظاهر ساده و رنگ استیل این مجموعه با دیگر ابزارهای آشپزخانه هماهنگ است.',
      'پس از استفاده، باقی‌ماندهٔ مواد غذایی را از توری خارج کنید و صافی را با آب و شویندهٔ ملایم بشویید. شست‌وشوی به‌موقع و خشک‌کردن کامل، نگهداری روزمرهٔ این ابزار را ساده‌تر می‌کند.',
    ],
    price: 460_000,
    brand: 'shengya',
    material: 'stainless-steel',
    colors: ['silver'],
    salesCount: 156,
  },
  {
    id: 2,
    type: 'simple',
    slug: 'ribbed-glass-salt-shakers',
    title: 'نمکدان شیشه‌ای',
    image: {
      src: 'assets/images/product-2.png',
      alt: 'یک جفت نمکدان شیشه‌ای شفاف و شیاردار',
      width: 1396,
      height: 931,
    },
    categories: productCategories('serveware', 'salt-pepper'),
    description: 'نمکدان‌های شیشه‌ای شیاردار برای سفره و آشپزخانه.',
    fullDescription: [
      'این جفت نمکدان شیشه‌ای برای قرارگرفتن روی میز غذا و استفادهٔ روزمره در آشپزخانه در نظر گرفته شده است. بدنهٔ شفاف، تشخیص محتویات و زمان پرکردن دوبارهٔ ظرف را آسان می‌کند.',
      'طرح شیاردار شیشه جلوه‌ای ساده به چیدمان میز می‌دهد و در کنار ظروف پذیرایی مختلف قابل استفاده است. برای نظافت، اجزای ظرف را با شویندهٔ ملایم بشویید و پیش از پرکردن دوباره، کاملاً خشک کنید.',
    ],
    price: 1_320_000,
    brand: 'generic',
    material: 'glass',
    colors: ['clear'],
    salesCount: 98,
  },
  {
    id: 3,
    type: 'simple',
    slug: 'unique-silicone-handle-colanders',
    title: 'آبکش دسته سیلیکونی یونیک',
    image: {
      src: 'assets/images/product-3.png',
      alt: 'ست سه‌عددی آبکش مشکی یونیک با دسته‌های سیلیکونی',
      width: 1285,
      height: 857,
    },
    categories: productCategories('basin-colander'),
    description: 'ست سه‌عددی آبکش با پایه و دسته‌های سیلیکونی.',
    fullDescription: [
      'ست آبکش دسته سیلیکونی یونیک شامل سه آبکش در اندازه‌های متفاوت است. انتخاب اندازهٔ مناسب برای شست‌وشوی میوه، سبزی و آماده‌سازی مواد غذایی، استفادهٔ روزمره از این مجموعه را آسان می‌کند.',
      'پایه‌های آبکش به فاصله‌گرفتن کف آن از سطح زیرین کمک می‌کنند و دسته‌ها برای جابه‌جایی راحت‌تر در نظر گرفته شده‌اند. پس از استفاده، سوراخ‌ها و بدنه را از باقی‌ماندهٔ مواد غذایی پاک کنید و مجموعه را خشک نگه دارید.',
    ],
    price: 11_460_000,
    brand: 'unique',
    material: 'plastic',
    colors: ['black', 'gray'],
    salesCount: 74,
  },
  {
    id: 4,
    type: 'simple',
    slug: 'rectangular-stainless-steel-trays',
    title: 'سینی استیل مستطیلی دو عددی',
    image: {
      src: 'assets/images/product-4.png',
      alt: 'دو سینی استیل مستطیلی در دو اندازه',
      width: 1171,
      height: 1171,
    },
    categories: productCategories('stainless-steel', 'serveware'),
    description: 'دو سینی استیل مستطیلی برای سرو و پذیرایی.',
    fullDescription: [
      'این مجموعهٔ دو عددی سینی استیل مستطیلی برای سرو و پذیرایی در خانه مناسب است. دو اندازهٔ متفاوت به شما امکان می‌دهد متناسب با تعداد ظروف و فضای میز، سینی مورد نیاز را انتخاب کنید.',
      'لبهٔ پیرامونی، قرارگرفتن ظروف درون سینی را آسان‌تر می‌کند و سطح سادهٔ استیل با چیدمان‌های مختلف هماهنگ می‌شود. برای حفظ ظاهر سطح، از شویندهٔ ملایم و اسفنج نرم استفاده کنید و پس از شست‌وشو آن را خشک کنید.',
    ],
    price: 460_000,
    brand: 'generic',
    material: 'stainless-steel',
    colors: ['silver'],
    salesCount: 132,
  },
  {
    id: 5,
    type: 'variable',
    slug: 'shengya-fine-mesh-tea-strainer',
    title: 'صافی ریزبافت چای شنگیا',
    image: {
      src: 'assets/images/product-1.png',
      alt: 'عکس موقت صافی چای؛ تصویر مجموعه صافی‌های استیل شنگیا',
      width: 635,
      height: 953,
    },
    categories: productCategories('cooking-utensils', 'stainless-steel'),
    description: 'صافی ریزبافت دسته‌دار برای صاف‌کردن چای و دمنوش.',
    fullDescription: [
      'صافی ریزبافت چای شنگیا برای جداکردن برگ چای و ذرات دمنوش هنگام سرو نوشیدنی کاربرد دارد. دستهٔ آن نگه‌داشتن صافی روی فنجان یا ظرف را ساده می‌کند.',
      'برای استفادهٔ روزمره، صافی را پس از هر بار مصرف از تفاله خالی کنید و با آب و شویندهٔ ملایم بشویید. تمیزکردن توری پیش از خشک‌شدن تفاله و خشک‌کردن کامل آن، نگهداری این ابزار را آسان‌تر می‌کند.',
    ],
    attributes: [variationAttribute('size', 'small', 'medium', 'large')],
    variations: [
      { id: 501, options: { size: 'small' }, price: 330_000, available: true },
      { id: 502, options: { size: 'medium' }, price: 390_000, available: true },
      { id: 503, options: { size: 'large' }, price: 450_000, available: false },
    ],
    brand: 'shengya',
    material: 'stainless-steel',
    colors: ['silver'],
    salesCount: 205,
  },
  {
    id: 6,
    type: 'variable',
    slug: 'pasabahce-glass-pepper-shaker',
    title: 'فلفل‌پاش شیشه‌ای پاشاباغچه',
    image: {
      src: 'assets/images/product-2.png',
      alt: 'عکس موقت فلفل‌پاش؛ تصویر یک جفت نمکدان شیشه‌ای شیاردار',
      width: 1396,
      height: 931,
    },
    categories: productCategories('salt-pepper', 'serveware'),
    description: 'فلفل‌پاش شیشه‌ای شفاف برای استفاده روزمره روی میز غذا.',
    fullDescription: [
      'فلفل‌پاش شیشه‌ای پاشاباغچه برای نگهداری و سرو فلفل روی میز غذا در نظر گرفته شده است. بدنهٔ شفاف کمک می‌کند میزان محتویات ظرف را به‌سادگی ببینید.',
      'ظاهر سادهٔ ظرف در کنار نمکدان و سایر لوازم پذیرایی قابل استفاده است. پیش از پرکردن دوباره، ظرف را بشویید و کاملاً خشک کنید تا رطوبت درون آن باقی نماند.',
    ],
    attributes: [variationAttribute('color', 'clear', 'gray')],
    variations: [
      { id: 601, options: { color: 'clear' }, price: 780_000, available: true },
      { id: 602, options: { color: 'gray' }, price: 860_000, available: true },
    ],
    brand: 'pasabahce',
    material: 'glass',
    colors: ['clear', 'gray'],
    salesCount: 116,
  },
  {
    id: 7,
    type: 'variable',
    slug: 'unique-compact-kitchen-colander',
    title: 'آبکش جمع‌وجور آشپزخانه یونیک',
    image: {
      src: 'assets/images/product-3.png',
      alt: 'عکس موقت آبکش جمع‌وجور؛ تصویر ست آبکش‌های مشکی یونیک',
      width: 1285,
      height: 857,
    },
    categories: productCategories('basin-colander', 'kitchen-accessories'),
    description: 'آبکش سبک با دسته‌های راحت برای شست‌وشوی میوه و سبزی.',
    fullDescription: [
      'آبکش جمع‌وجور آشپزخانه یونیک برای شست‌وشوی مقدار کم میوه، سبزی و مواد غذایی کاربرد دارد. اندازهٔ جمع‌وجور آن برای کارهای روزمره و استفاده در کنار سینک مناسب است.',
      'دسته‌ها به جابه‌جایی آسان‌تر آبکش کمک می‌کنند. پس از استفاده، بدنه و سوراخ‌ها را تمیز کنید و پیش از قراردادن در کابینت اجازه دهید آب باقی‌مانده خارج شود.',
    ],
    attributes: [variationAttribute('color', 'black', 'gray'), variationAttribute('size', 'small', 'medium', 'large')],
    variations: [
      {
        id: 701, options: { color: 'black', size: 'small' }, price: 2_650_000, available: true,
        // Shared supplied photo only; not photography of this specific option.
        image: {
          src: 'assets/images/product-3.png', width: 1285, height: 857,
          alt: 'تصویر موقت گزینهٔ مشکی کوچک؛ عکس مشترک ست آبکش‌های یونیک',
        },
      },
      { id: 702, options: { color: 'black', size: 'medium' }, price: 2_950_000, available: true },
      { id: 703, options: { color: 'black', size: 'large' }, price: 3_250_000, available: false },
      { id: 704, options: { color: 'gray', size: 'small' }, price: 2_750_000, available: true },
      { id: 705, options: { color: 'gray', size: 'medium' }, price: 3_050_000, available: false },
      // Gray/large intentionally has no variation to preview a nonexistent combination.
    ],
    brand: 'unique',
    material: 'plastic',
    colors: ['black', 'gray'],
    salesCount: 87,
  },
  {
    id: 8,
    type: 'simple',
    slug: 'stainless-steel-tea-serving-tray',
    title: 'سینی استیل سرو چای',
    image: {
      src: 'assets/images/product-4.png',
      alt: 'عکس موقت سینی سرو چای؛ تصویر دو سینی استیل مستطیلی',
      width: 1171,
      height: 1171,
    },
    categories: productCategories('stainless-steel', 'serveware'),
    description: 'سینی استیل با لبه‌های بلند برای سرو چای و پذیرایی.',
    fullDescription: [
      'سینی استیل سرو چای برای کنار هم قراردادن فنجان، استکان و لوازم کوچک پذیرایی در نظر گرفته شده است. فرم مستطیلی آن چیدمان ظروف و استفاده از فضای میز را ساده می‌کند.',
      'لبه‌های بلند به نگه‌داشتن ظروف در محدودهٔ سینی کمک می‌کنند. برای نظافت روزمره از اسفنج نرم و شویندهٔ ملایم استفاده کنید و پس از شست‌وشو، سطح استیل را خشک کنید.',
    ],
    price: 920_000,
    brand: 'unique',
    material: 'stainless-steel',
    colors: ['silver'],
    salesCount: 142,
  },
];

// One destination contract shared by cards, page registration, and future templates.
export const products: readonly Product[] = productRecords.map((product) => ({
  ...product,
  price: product.type === 'variable' ? (getMinimumVariation(product)?.price ?? 0) : product.price,
  url: `%BASE_URL%products/${product.slug}/`,
}));
