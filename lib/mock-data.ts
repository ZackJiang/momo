import type { Category, DealSection, Product, PromoBanner, QuickLink } from "@/lib/types";

export const categories: Category[] = [
  { id: "cat-electronics", name: "3C 家電", slug: "electronics" },
  { id: "cat-home", name: "居家生活", slug: "home" },
  { id: "cat-fashion", name: "流行穿搭", slug: "fashion" },
  { id: "cat-beauty", name: "美妝保養", slug: "beauty" },
  { id: "cat-sports", name: "運動戶外", slug: "sports" }
];

export const products: Product[] = [
  {
    id: "prd-001",
    slug: "aurora-wireless-headphones",
    name: "Aurora 主動降噪藍牙耳機",
    category: "electronics",
    categoryName: "3C 家電",
    price: 3890,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "輕量耳罩、穩定連線與可調式降噪，通勤和工作都能保持清楚聲音。",
    features: ["混合式主動降噪", "最長 36 小時續航", "支援快速充電", "可折疊收納設計"],
    rating: 4.7,
    reviewCount: 214,
    reviews: [
      {
        id: "rev-001",
        author: "林小姐",
        rating: 5,
        content: "降噪效果很明顯，長時間戴也不會太悶。",
        createdAt: "2026-06-18"
      },
      {
        id: "rev-002",
        author: "Kevin",
        rating: 4,
        content: "音質乾淨，收納盒如果再小一點會更好。",
        createdAt: "2026-06-02"
      }
    ],
    featured: true
  },
  {
    id: "prd-002",
    slug: "modular-storage-rack",
    name: "模組化層架收納組",
    category: "home",
    categoryName: "居家生活",
    price: 1680,
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "可自由堆疊與調整高度，適合客廳、書房和租屋小空間。",
    features: ["免工具組裝", "承重 25 公斤", "防刮霧面塗層", "可追加擴充件"],
    rating: 4.5,
    reviewCount: 98,
    reviews: [
      {
        id: "rev-003",
        author: "阿哲",
        rating: 5,
        content: "組裝很快，尺寸放在書桌旁剛好。",
        createdAt: "2026-05-27"
      }
    ],
    featured: true
  },
  {
    id: "prd-003",
    slug: "daily-lightweight-sneakers",
    name: "Daily 輕量緩震休閒鞋",
    category: "fashion",
    categoryName: "流行穿搭",
    price: 2280,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "日常步行與週末出遊都適合的輕量鞋款，簡潔輪廓容易搭配。",
    features: ["透氣網布鞋面", "高回彈中底", "止滑橡膠外底", "男女皆可穿"],
    rating: 4.4,
    reviewCount: 173,
    reviews: [
      {
        id: "rev-004",
        author: "Mina",
        rating: 4,
        content: "顏色好搭，腳背高的人建議拿大半號。",
        createdAt: "2026-06-09"
      }
    ],
    featured: true
  },
  {
    id: "prd-004",
    slug: "botanical-hydration-serum",
    name: "植萃保濕修護精華",
    category: "beauty",
    categoryName: "美妝保養",
    price: 1280,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "清爽水感質地，補水、舒緩與修護乾燥膚況，早晚皆可使用。",
    features: ["添加玻尿酸與積雪草", "不含酒精", "敏弱肌友善", "妝前使用不黏膩"],
    rating: 4.8,
    reviewCount: 321,
    reviews: [
      {
        id: "rev-005",
        author: "小玟",
        rating: 5,
        content: "吸收速度快，換季泛紅時用起來很舒服。",
        createdAt: "2026-06-21"
      }
    ],
    featured: true
  },
  {
    id: "prd-005",
    slug: "trail-active-backpack",
    name: "Trail Active 戶外後背包",
    category: "sports",
    categoryName: "運動戶外",
    price: 2490,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "多隔層與防潑水布料，適合健行、旅行與日常通勤。",
    features: ["24L 大容量", "防潑水尼龍", "筆電獨立夾層", "透氣背負系統"],
    rating: 4.6,
    reviewCount: 87,
    reviews: [
      {
        id: "rev-006",
        author: "David",
        rating: 5,
        content: "背起來穩，短程登山和上班都好用。",
        createdAt: "2026-04-30"
      }
    ]
  },
  {
    id: "prd-006",
    slug: "compact-air-purifier",
    name: "Compact 智慧空氣清淨機",
    category: "electronics",
    categoryName: "3C 家電",
    price: 4990,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1100&q=80",
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=1100&q=80"
    ],
    summary: "小坪數適用，具備自動偵測與靜音模式，維持室內空氣清新。",
    features: ["HEPA 濾網", "PM2.5 即時偵測", "睡眠模式 24dB", "支援 App 提醒換濾網"],
    rating: 4.3,
    reviewCount: 66,
    reviews: [
      {
        id: "rev-007",
        author: "張先生",
        rating: 4,
        content: "聲音安靜，客廳小坪數很夠用。",
        createdAt: "2026-05-14"
      }
    ]
  }
];

export const hotSearches: string[] = [
  "降噪耳機",
  "空氣清淨機",
  "保濕精華",
  "休閒鞋",
  "收納層架",
  "戶外背包"
];

export const promoBanners: PromoBanner[] = [
  {
    id: "promo-summer",
    title: "夏日生活節",
    subtitle: "3C、居家、美妝精選下殺，今天把生活補齊。",
    cta: "逛今日強檔",
    href: "/products",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1200&q=80",
    accent: "滿額最高回饋 12%"
  },
  {
    id: "promo-home",
    title: "居家煥新提案",
    subtitle: "收納、空氣、香氛與小家電，一站整理家的節奏。",
    cta: "看居家生活",
    href: "/products?category=home",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
    accent: "精選組合價"
  }
];

export const quickLinks: QuickLink[] = [
  { id: "member", label: "會員中心", description: "登入與帳戶", href: "/login" },
  { id: "orders", label: "查訂單", description: "配送進度", href: "/orders" },
  { id: "tracking", label: "追蹤清單", description: "收藏好物", href: "/products" },
  { id: "coupons", label: "折價券", description: "優惠集中", href: "/products" },
  { id: "cart", label: "購物車", description: "查看清單", href: "/cart" },
  { id: "checkout", label: "結帳", description: "快速付款", href: "/cart" }
];

export const dealSections: DealSection[] = [
  {
    id: "limited",
    title: "限時優惠",
    description: "高關注商品，適合快速下手。",
    productIds: ["prd-001", "prd-004", "prd-006"]
  },
  {
    id: "today",
    title: "今日強檔",
    description: "商城首頁主推，從生活到通勤一次看。",
    productIds: ["prd-002", "prd-003", "prd-005"]
  },
  {
    id: "hot",
    title: "熱銷推薦",
    description: "評價穩定、瀏覽度高的熱門選物。",
    productIds: ["prd-004", "prd-001", "prd-002"]
  }
];

export function getProductsByIds(productIds: string[]) {
  return productIds
    .map((productId) => products.find((product) => product.id === productId))
    .filter((product): product is Product => Boolean(product));
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function filterProducts({
  query,
  category
}: {
  query?: string;
  category?: string;
}) {
  const normalizedQuery = query?.trim().toLowerCase() ?? "";

  return products.filter((product) => {
    const matchesCategory = category ? product.category === category : true;
    const matchesQuery = normalizedQuery
      ? [product.name, product.summary, product.categoryName]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      : true;

    return matchesCategory && matchesQuery;
  });
}
