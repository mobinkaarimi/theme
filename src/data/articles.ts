import type { Article } from '../types/article.ts';
import type { ImageAsset } from '../types/image.ts';

// Approved temporary cover: replace individual image fields when editorial photos arrive.
const placeholderImage: ImageAsset = {
  src: 'assets/images/banner.webp',
  alt: 'مجموعه لوازم آشپزخانه سکرت هوم روی پیشخوان',
  width: 1994,
  height: 666,
};

export const articles: readonly Article[] = [
  {
    id: 1,
    url: '#',
    title: 'چرا ظروف استیل برای آشپزخانه انتخابی ماندگارند؟',
    excerpt: 'با ویژگی‌های ظروف استیل و نکته‌های انتخاب وسایل بادوام برای آشپزخانه آشنا شوید.',
    image: placeholderImage,
  },
  {
    id: 2,
    url: '#',
    title: 'راهنمای خرید ظروف فریزری و نگهدارنده',
    excerpt: 'برای انتخاب ظرف مناسب نگهداری مواد غذایی، به جنس، اندازه و کیفیت درپوش دقت کنید.',
    image: placeholderImage,
  },
  {
    id: 3,
    url: '#',
    title: 'چطور نظم آشپزخانه را با چند وسیله ساده حفظ کنیم؟',
    excerpt: 'چند پیشنهاد ساده برای مرتب‌کردن پیشخوان و استفاده بهتر از فضای کابینت‌های آشپزخانه.',
    image: placeholderImage,
  },
  {
    id: 4,
    url: '#',
    title: 'روش نگهداری و شست‌وشوی آبکش و صافی',
    excerpt: 'با شست‌وشو و خشک‌کردن درست، وسایل پرکاربرد آشپزخانه را تمیز و آماده استفاده نگه دارید.',
    image: placeholderImage,
  },
  {
    id: 5,
    url: '#',
    title: 'چطور یک سینی چای‌خوری بچینیم؟',
    excerpt: 'از جای قندان تا فاصلهٔ استکان‌ها، چند نکته برای چیدن سینی چای و پذیرایی راحت‌تر.',
    image: placeholderImage,
  },
  {
    id: 6,
    url: '#',
    title: 'انتخاب پارچ برای میز ناهارخوری',
    excerpt: 'گنجایش پارچ، فرم دسته و شکل دهانه چه تأثیری بر سرو نوشیدنی سر میز دارند؟',
    image: placeholderImage,
  },
];
