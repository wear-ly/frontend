import { catalogCategoriesConfig } from '@/features/catalog/config/catalogCategories';
import { formatCatalogPrice } from '@/features/catalog/lib/resolveVariantOffer';
import type {
  CatalogListingSlug,
  CatalogProductGroup,
} from '@/features/catalog/model/catalogCategory';
import type { CatalogProduct } from '@/features/catalog/model/catalogProduct';
import type { Locale } from '@/i18n/config';

type StubCategory = Extract<CatalogListingSlug, 'accessories' | 'fragrances' | 'shoes'>;

type CatalogStubItem = {
  title: string;
  price: number;
  subcategory: string;
  brandName?: string;
};

const STUB_CURRENCY = 'USD';

const STUB_GROUP: Record<StubCategory, CatalogProductGroup> = {
  accessories: 'accessories',
  fragrances: 'fragrances',
  shoes: 'clothing',
};

const catalogStubItems: Record<StubCategory, CatalogStubItem[]> = {
  accessories: [
    { title: 'Green Floral Scarf', price: 25, subcategory: 'scarves' },
    { title: 'Charcoal Denim Cap', price: 20, subcategory: 'hats-caps' },
    { title: 'Embroidered Duck Cap', price: 20, subcategory: 'hats-caps' },
    { title: 'Black Paisley Scarf', price: 17, subcategory: 'scarves' },
    { title: 'Navy Leather Watch', price: 30, subcategory: 'watches' },
    { title: 'Silver Mesh Watch', price: 28, subcategory: 'watches' },
    { title: 'Black Round Sunglasses', price: 20, subcategory: 'sunglasses' },
    { title: 'Brown Round Sunglasses', price: 20, subcategory: 'sunglasses' },
    { title: 'Blue Beaded Necklace', price: 23, subcategory: 'jewellery' },
    { title: 'Pearl Chain Necklace', price: 25, subcategory: 'jewellery' },
    { title: 'Pink Mini Bucket Bag', price: 30, subcategory: 'bags' },
    { title: 'Burgundy Rolltop Backpack', price: 35, subcategory: 'backpacks' },
  ],
  fragrances: [
    {
      title: 'Tobacco Vanille Eau de Parfum',
      price: 300,
      subcategory: 'perfumes',
      brandName: 'Tom Ford',
    },
    {
      title: 'Lost Cherry Eau de Parfum',
      price: 500,
      subcategory: 'perfumes',
      brandName: 'Tom Ford',
    },
    {
      title: 'Vanilla Sex Eau de Parfum',
      price: 405,
      subcategory: 'perfumes',
      brandName: 'Tom Ford',
    },
    { title: 'Libre Le Parfum YSL', price: 200, subcategory: 'perfumes', brandName: 'YSL' },
    { title: 'Libre Berry Crush YSL', price: 150, subcategory: 'perfumes', brandName: 'YSL' },
    { title: 'Libre YSL', price: 75, subcategory: 'perfumes', brandName: 'YSL' },
    {
      title: 'Eilish Billie Eilish',
      price: 90,
      subcategory: 'perfumes',
      brandName: 'Billie Eilish',
    },
    {
      title: 'Eilish No 2 Billie Eilish',
      price: 100,
      subcategory: 'perfumes',
      brandName: 'Billie Eilish',
    },
    {
      title: 'Eilish No.3 Billie Eilish',
      price: 85,
      subcategory: 'perfumes',
      brandName: 'Billie Eilish',
    },
    {
      title: 'JP Gaultier Le Beau Le Parfum',
      price: 100,
      subcategory: 'perfumes',
      brandName: 'Jean Paul Gaultier',
    },
    { title: "Angels' Share by Kilian", price: 250, subcategory: 'perfumes', brandName: 'Kilian' },
    { title: 'Bleu de Chanel', price: 200, subcategory: 'perfumes', brandName: 'Chanel' },
  ],
  shoes: [
    { title: 'Almond Mary Jane Flats', price: 100, subcategory: 'casual-shoes' },
    { title: 'Blush Classic Sneakers', price: 120, subcategory: 'sneakers' },
    { title: 'Brown Lug Loafers', price: 90, subcategory: 'casual-shoes' },
    { title: 'Ivory Strappy Heels', price: 80, subcategory: 'sandals' },
    { title: 'Classic Black Pumps', price: 90, subcategory: 'casual-shoes' },
    { title: 'Retro Runner Sneakers', price: 115, subcategory: 'running-shoes' },
    { title: 'Black Sport Sneakers', price: 115, subcategory: 'running-shoes' },
    { title: 'Beige Casual Sneakers', price: 120, subcategory: 'sneakers' },
    { title: 'Dark Brown Oxford Shoes', price: 150, subcategory: 'casual-shoes' },
    { title: 'Vintage Brown Runners', price: 115, subcategory: 'running-shoes' },
    { title: 'Burgundy Low-Top Sneakers', price: 120, subcategory: 'sneakers' },
    { title: 'Black & White Court Sneakers', price: 120, subcategory: 'sneakers' },
  ],
};

export function hasCatalogStubs(category: string): category is StubCategory {
  return category in catalogStubItems;
}

export function buildCatalogStubProducts(category: StubCategory, locale: Locale): CatalogProduct[] {
  return catalogStubItems[category].map((item, index) => {
    const position = String(index + 1).padStart(2, '0');

    return {
      id: `stub-${category}-${position}`,
      title: item.title,
      price: formatCatalogPrice(item.price, STUB_CURRENCY, locale),
      priceValue: item.price,
      image: {
        src: `/images/catalog/stubs/${category}/${position}.webp`,
        alt: item.title,
      },
      href: catalogCategoriesConfig[category].href,
      description: '',
      category,
      subcategory: item.subcategory,
      group: STUB_GROUP[category],
      brandName: item.brandName,
      inStock: true,
    };
  });
}
