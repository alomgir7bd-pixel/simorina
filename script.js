/* ==========================================================================
   SIMORINA — Static Storefront, WhatsApp Checkout & Supabase Admin (Vanilla JS)
   Zero frameworks, zero build dependencies. Upload directly to GitHub/Vercel.
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CONFIGURATION (Edit directly here or configure inside Admin -> Setup)
  // --------------------------------------------------------------------------
  const DEFAULT_CONFIG = {
    brandName: 'SIMORINA',
    whatsappNumber: '8801711000000',
    supabaseUrl: '', // e.g. 'https://your-project-id.supabase.co'
    supabaseAnonKey: '', // e.g. 'eyJhbGciOi...'
    deliveryRates: {
      'Inside Dhaka': 80,
      'Outside Dhaka': 150,
    },
  };

  const STORAGE_KEYS = {
    cart: 'simorina_cart_v1',
    products: 'simorina_products_v1',
    orders: 'simorina_orders_v1',
    config: 'simorina_runtime_config_v1',
    adminToken: 'simorina_admin_token_v1',
    adminEmail: 'simorina_admin_email_v1',
    demoAdmin: 'simorina_demo_admin',
  };

  const ALL_SIZES = ['Unstitched', 'S', 'M', 'L', 'XL'];

  const MOCK_PRODUCTS = [
    {
      id: 'sim-001',
      title: 'Gulbahar Crimson Sequin Three-Piece',
      title_bn: 'গুলবাহার ক্রিমসন সিকুইন থ্রি-পিস',
      category: 'Eid Collection',
      fabric: 'Silk Cotton & Organza Dupatta',
      work_description:
        'Hand-guided scalloped champagne sequin trellis across a deep rose-crimson kameez paired with matching straight-cut trousers and a sheer embroidered organza dupatta with delicate floral bootis.',
      regular_price: 4850,
      sale_price: 3950,
      in_stock: true,
      sizes: ['Unstitched', 'S', 'M', 'L', 'XL'],
      colors: ['Crimson Rose', 'Ruby Red'],
      images: [
        './assets/aistudio/DSC03466_2d899af7-c000-4bbc-b4da-8a95eca860f8_4fab8d76.jpg',
        './assets/aistudio/DSC03476_c3ba2e55-0046-44a7-a8d3-264febd8c898_2eff1859.jpg',
        './assets/aistudio/DSC03471_b79f71f4.jpg',
        './assets/aistudio/DSC04950_f11a05a2-d84e-43fe-b0f2-becaa96961ec_93e7ce6f.jpg',
      ],
      created_at: '2026-12-20T10:00:00Z',
    },
    {
      id: 'sim-002',
      title: 'Jamuna Plum Zari Muslin Ensemble',
      title_bn: 'যমুনা বেগুনি জরি মসলিন থ্রি-পিস',
      category: 'Party Wear',
      fabric: 'Pure Jamdani Muslin & Silk',
      work_description:
        'Regal aubergine sheer muslin over-layer adorned with antique gold zari floral embroidery, hand-beaded neckline accents, wide embroidered cuffs, and a scalloped organza dupatta.',
      regular_price: 5600,
      sale_price: 4650,
      in_stock: true,
      sizes: ['Unstitched', 'S', 'M', 'L', 'XL'],
      colors: ['Deep Plum', 'Midnight Navy'],
      images: [
        './assets/aistudio/DSC07199_3a5c1716-a8eb-4e3d-a4a2-17e30b3542d5_9736830f.jpg',
        './assets/aistudio/DSC07267_f424802e-8d25-4cfa-bfad-d55ab482fd06_50e2baad.jpg',
        './assets/aistudio/DSC08235_a543a383-564a-4a50-8f78-145cebd8da95_f6a3e0f5.jpg',
        './assets/aistudio/DSC07222_1f0963e9-c940-44be-9603-6d5302b59eb1_medium_0210aa4d.jpg',
      ],
      created_at: '2026-12-19T10:00:00Z',
    },
    {
      id: 'sim-003',
      title: 'Surma Charcoal Paisley Lawn Suit',
      title_bn: 'সুরমা গ্রে পেইসলি লন থ্রি-পিস',
      category: 'Casual Wear',
      fabric: 'Swiss Voile Cotton Lawn',
      work_description:
        'Breathable slate-charcoal woven jacquard lawn featuring crimson and burnt-sienna Kashmiri paisley motifs, intricate resham neckline embroidery, coin-tassel sleeves, and a soft cotton-silk dupatta.',
      regular_price: 3450,
      sale_price: 2890,
      in_stock: true,
      sizes: ['Unstitched', 'S', 'M', 'L', 'XL'],
      colors: ['Charcoal Grey', 'Crimson Accent'],
      images: [
        './assets/aistudio/DSC1002_576fb4ed-0b45-4f24-abda-56632a76ae52_cfff48e1.jpg',
        './assets/aistudio/DSC1024_94ba9298-b3e4-4b1c-8b46-cc004ea24083_86414fe8.jpg',
        './assets/aistudio/DSC1029_ab8e811f-b751-47ac-97e7-47fb9bd6e7d2_4fa19b4d.jpg',
      ],
      created_at: '2026-12-18T10:00:00Z',
    },
    {
      id: 'sim-004',
      title: 'Noor-e-Sahar Festive Organza Set',
      title_bn: 'নূর-ই-সাহার ফেস্টিভ অর্গানজা সেট',
      category: 'New Arrivals',
      fabric: 'Soft Silk & Embroidered Organza',
      work_description:
        'Tailored A-line festive silhouette finished with fine golden cord scalloping, delicate mirror-accented floral motifs, wide relaxed trousers, and a gossamer dupatta.',
      regular_price: 4950,
      sale_price: 4190,
      in_stock: true,
      sizes: ['Unstitched', 'S', 'M', 'L'],
      colors: ['Crimson Rose', 'Maroon'],
      images: [
        './assets/aistudio/DSC03476_c3ba2e55-0046-44a7-a8d3-264febd8c898_2eff1859.jpg',
        './assets/aistudio/DSC04950_f11a05a2-d84e-43fe-b0f2-becaa96961ec_93e7ce6f.jpg',
        './assets/aistudio/DSC03466_2d899af7-c000-4bbc-b4da-8a95eca860f8_4fab8d76.jpg',
      ],
      created_at: '2026-12-21T10:00:00Z',
    },
    {
      id: 'sim-005',
      title: 'Meghna Heritage Resham Muslin',
      title_bn: 'মেঘনা হেরিটেজ রেশম মসলিন',
      category: 'New Arrivals',
      fabric: 'Handloom Muslin & Raw Silk',
      work_description:
        'Artisanal heritage yoke embroidery in ivory and cobalt thread over deep plum self-woven muslin, complemented by bead-trimmed neckline finishing and airy dupatta.',
      regular_price: 5400,
      sale_price: 5400,
      in_stock: true,
      sizes: ['Unstitched', 'M', 'L', 'XL'],
      colors: ['Deep Plum'],
      images: [
        './assets/aistudio/DSC07267_f424802e-8d25-4cfa-bfad-d55ab482fd06_50e2baad.jpg',
        './assets/aistudio/DSC08235_a543a383-564a-4a50-8f78-145cebd8da95_f6a3e0f5.jpg',
        './assets/aistudio/DSC07199_3a5c1716-a8eb-4e3d-a4a2-17e30b3542d5_9736830f.jpg',
      ],
      created_at: '2026-12-22T10:00:00Z',
    },
    {
      id: 'sim-006',
      title: 'Barsha Artisan Printed Cotton Three-Piece',
      title_bn: 'বর্ষা আর্টিসান প্রিন্টেড কটন থ্রি-পিস',
      category: 'Casual Wear',
      fabric: '100% Combed Bangladeshi Cotton',
      work_description:
        'All-day breathable summer cotton kameez with tonal botanical block print, jewel-toned embroidered placket, matching solid salwar, and bordered lightweight dupatta.',
      regular_price: 2950,
      sale_price: 2450,
      in_stock: true,
      sizes: ['Unstitched', 'S', 'M', 'L', 'XL'],
      colors: ['Charcoal Grey', 'Sage Border'],
      images: [
        './assets/aistudio/DSC1024_94ba9298-b3e4-4b1c-8b46-cc004ea24083_86414fe8.jpg',
        './assets/aistudio/DSC1029_ab8e811f-b751-47ac-97e7-47fb9bd6e7d2_4fa19b4d.jpg',
        './assets/aistudio/DSC1002_576fb4ed-0b45-4f24-abda-56632a76ae52_cfff48e1.jpg',
      ],
      created_at: '2026-12-17T10:00:00Z',
    },
  ];

  const SUPABASE_SQL_SCHEMA = `-- SIMORINA — Supabase PostgreSQL Schema, Storage Bucket & RLS Policies
create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_bn text,
  category text not null check (category in ('New Arrivals', 'Eid Collection', 'Casual Wear', 'Party Wear')),
  fabric text not null,
  work_description text not null,
  regular_price integer not null check (regular_price >= 0),
  sale_price integer not null check (sale_price >= 0),
  in_stock boolean not null default true,
  sizes text[] not null default array['Unstitched', 'S', 'M', 'L', 'XL'],
  colors text[] not null default array['Crimson'],
  images text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  delivery_area text not null check (delivery_area in ('Inside Dhaka', 'Outside Dhaka')),
  delivery_charge integer not null check (delivery_charge in (80, 150)),
  subtotal integer not null check (subtotal >= 0),
  total_amount integer not null check (total_amount >= 0),
  items jsonb not null default '[]'::jsonb,
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Delivered', 'Cancelled')),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

create policy "Public can read products" on public.products for select to anon, authenticated using (true);
create policy "Admins insert products" on public.products for insert to authenticated with check (true);
create policy "Admins update products" on public.products for update to authenticated using (true) with check (true);
create policy "Admins delete products" on public.products for delete to authenticated using (true);

create policy "Public can insert orders" on public.orders for insert to anon, authenticated with check (true);
create policy "Admins read orders" on public.orders for select to authenticated using (true);
create policy "Admins update orders" on public.orders for update to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

create policy "Public read product images" on storage.objects for select to anon, authenticated using (bucket_id = 'product-images');
create policy "Admins upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images');
create policy "Admins delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images');`;

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // --------------------------------------------------------------------------
  const state = {
    products: [],
    cart: [],
    orders: [],
    activeCategory: 'All',
    searchQuery: '',
    selectedColor: 'All',
    priceRange: 'all',
    justAddedId: null,

    // PDP state
    pdpProduct: null,
    pdpImageIdx: 0,
    pdpZoomed: false,
    pdpSize: 'Unstitched',
    pdpColor: '',
    pdpQty: 1,

    // Cart state
    deliveryArea: 'Inside Dhaka',
    receipt: null,

    // Admin state
    isAdminView: false,
    adminAuthed: false,
    adminEmail: '',
    adminToken: '',
    adminTab: 'products',
    orderFilter: 'All',
    editingProductId: null,
    formImages: [],
    formSizes: [...ALL_SIZES],
  };

  // --------------------------------------------------------------------------
  // 3. UTILITIES & RUNTIME CONFIG
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBDT(amount) {
    return '৳' + Math.round(Number(amount) || 0).toLocaleString('en-IN');
  }

  function generateOrderCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    const suffix = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `#ORD-${num}${suffix}`;
  }

  function getRuntimeConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.config) || '{}');
      return {
        brandName: DEFAULT_CONFIG.brandName,
        whatsappNumber: saved.whatsappNumber || DEFAULT_CONFIG.whatsappNumber,
        supabaseUrl: (saved.supabaseUrl || DEFAULT_CONFIG.supabaseUrl).replace(/\/+$/, ''),
        supabaseAnonKey: saved.supabaseAnonKey || DEFAULT_CONFIG.supabaseAnonKey,
        deliveryRates: DEFAULT_CONFIG.deliveryRates,
      };
    } catch {
      return DEFAULT_CONFIG;
    }
  }

  function isSupabaseConfigured() {
    const cfg = getRuntimeConfig();
    return Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);
  }

  function readLocalJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeLocalJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  // --------------------------------------------------------------------------
  // 4. DATA LAYER (Supabase REST API + Graceful localStorage Fallback)
  // --------------------------------------------------------------------------
  async function apiFetchProducts() {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured()) {
      try {
        const res = await fetch(
          `${cfg.supabaseUrl}/rest/v1/products?select=*&order=created_at.desc`,
          {
            headers: {
              apikey: cfg.supabaseAnonKey,
              Authorization: `Bearer ${cfg.supabaseAnonKey}`,
            },
          }
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            return data;
          }
        }
      } catch {
        // Fallback to local
      }
    }

    const local = readLocalJson(STORAGE_KEYS.products, null);
    if (!Array.isArray(local) || local.length === 0) {
      writeLocalJson(STORAGE_KEYS.products, MOCK_PRODUCTS);
      return [...MOCK_PRODUCTS];
    }
    return local;
  }

  async function apiCreateProduct(payload) {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const res = await fetch(`${cfg.supabaseUrl}/rest/v1/products`, {
        method: 'POST',
        headers: {
          apikey: cfg.supabaseAnonKey,
          Authorization: `Bearer ${state.adminToken}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to create product in Supabase');
      }
      const rows = await res.json();
      return rows[0];
    }

    const newItem = {
      ...payload,
      id: 'sim-' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    const next = [newItem, ...state.products];
    writeLocalJson(STORAGE_KEYS.products, next);
    return newItem;
  }

  async function apiUpdateProduct(id, updates) {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const res = await fetch(`${cfg.supabaseUrl}/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          apikey: cfg.supabaseAnonKey,
          Authorization: `Bearer ${state.adminToken}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify(updates),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to update product');
      }
      return (await res.json())[0];
    }

    const next = state.products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    writeLocalJson(STORAGE_KEYS.products, next);
    return next.find((p) => p.id === id);
  }

  async function apiDeleteProduct(id) {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const res = await fetch(`${cfg.supabaseUrl}/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {
          apikey: cfg.supabaseAnonKey,
          Authorization: `Bearer ${state.adminToken}`,
        },
      });
      if (!res.ok) throw new Error('Failed to delete product');
      return;
    }

    const next = state.products.filter((p) => p.id !== id);
    writeLocalJson(STORAGE_KEYS.products, next);
  }

  async function apiUploadImages(files) {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const urls = [];
      for (const file of files) {
        const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
        const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const res = await fetch(`${cfg.supabaseUrl}/storage/v1/object/product-images/${path}`, {
          method: 'POST',
          headers: {
            apikey: cfg.supabaseAnonKey,
            Authorization: `Bearer ${state.adminToken}`,
            'Content-Type': file.type || 'image/jpeg',
          },
          body: file,
        });
        if (!res.ok) throw new Error('Failed to upload image to Supabase Storage');
        urls.push(`${cfg.supabaseUrl}/storage/v1/object/public/product-images/${path}`);
      }
      return urls;
    }

    return Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error('Failed to read image file'));
            reader.readAsDataURL(file);
          })
      )
    );
  }

  async function apiCreateOrder(orderPayload) {
    const cfg = getRuntimeConfig();
    const record = { ...orderPayload, status: 'Pending' };

    if (isSupabaseConfigured()) {
      try {
        const res = await fetch(`${cfg.supabaseUrl}/rest/v1/orders`, {
          method: 'POST',
          headers: {
            apikey: cfg.supabaseAnonKey,
            Authorization: `Bearer ${cfg.supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(record),
        });
        if (res.ok) {
          return {
            ...record,
            id: 'ord-' + Date.now().toString(36),
            created_at: new Date().toISOString(),
          };
        }
      } catch {
        // Fallback to local
      }
    }

    const localOrder = {
      ...record,
      id: 'ord-' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    const existing = readLocalJson(STORAGE_KEYS.orders, []);
    writeLocalJson(STORAGE_KEYS.orders, [localOrder, ...existing]);
    return localOrder;
  }

  async function apiFetchOrders() {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const res = await fetch(
        `${cfg.supabaseUrl}/rest/v1/orders?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: cfg.supabaseAnonKey,
            Authorization: `Bearer ${state.adminToken}`,
          },
        }
      );
      if (res.ok) {
        return await res.json();
      }
    }
    return readLocalJson(STORAGE_KEYS.orders, []);
  }

  async function apiUpdateOrderStatus(id, status) {
    const cfg = getRuntimeConfig();
    if (isSupabaseConfigured() && state.adminToken) {
      const res = await fetch(`${cfg.supabaseUrl}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          apikey: cfg.supabaseAnonKey,
          Authorization: `Bearer ${state.adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update order status');
      return;
    }

    const existing = readLocalJson(STORAGE_KEYS.orders, []);
    writeLocalJson(
      STORAGE_KEYS.orders,
      existing.map((o) => (o.id === id ? { ...o, status } : o))
    );
  }

  // --------------------------------------------------------------------------
  // 5. WHATSAPP ORDER URL BUILDER
  // --------------------------------------------------------------------------
  function buildWhatsAppOrderUrl(order) {
    const cfg = getRuntimeConfig();
    const itemLines = order.items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title}\n   Size: ${item.size} | Color: ${item.color} | Qty: ${item.quantity} × ${formatBDT(item.price)} = ${formatBDT(item.price * item.quantity)}`
      )
      .join('\n');

    const message = [
      `*${cfg.brandName} — নতুন অর্ডার কনফার্মেশন*`,
      `Order ID: *${order.order_code}*`,
      '',
      `*ক্রেতার তথ্য (Customer Details):*`,
      `• নাম (Name): ${order.customer_name}`,
      `• মোবাইল (Phone): ${order.customer_phone}`,
      `• ঠিকানা (Address): ${order.delivery_address}`,
      `• ডেলিভারি এলাকা (Area): ${order.delivery_area}`,
      '',
      `*অর্ডারকৃত থ্রি-পিস (Order Items):*`,
      itemLines,
      '',
      `*হিসাব (Summary):*`,
      `• সাবটোটাল (Subtotal): ${formatBDT(order.subtotal)}`,
      `• ডেলিভারি চার্জ (Delivery): ${formatBDT(order.delivery_charge)}`,
      `• সর্বমোট (Grand Total): *${formatBDT(order.total_amount)}*`,
      '',
      'পেমেন্ট পদ্ধতি: Cash on Delivery (COD)',
    ].join('\n');

    const cleanPhone = String(cfg.whatsappNumber || '').replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  // --------------------------------------------------------------------------
  // 6. STOREFRONT RENDERING
  // --------------------------------------------------------------------------
  function getFilteredProducts() {
    return state.products.filter((p) => {
      if (state.activeCategory !== 'All' && p.category !== state.activeCategory) {
        return false;
      }
      if (state.selectedColor !== 'All' && !(p.colors || []).includes(state.selectedColor)) {
        return false;
      }
      if (state.priceRange === 'under-3500' && p.sale_price >= 3500) {
        return false;
      }
      if (
        state.priceRange === '3500-4500' &&
        (p.sale_price < 3500 || p.sale_price > 4500)
      ) {
        return false;
      }
      if (state.priceRange === 'above-4500' && p.sale_price <= 4500) {
        return false;
      }
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.trim().toLowerCase();
        const match =
          p.title.toLowerCase().includes(q) ||
          (p.title_bn && p.title_bn.toLowerCase().includes(q)) ||
          p.fabric.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.colors || []).some((c) => c.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }

  function renderColorOptions() {
    const select = document.getElementById('color-filter');
    if (!select) return;
    const colors = new Set();
    state.products.forEach((p) => (p.colors || []).forEach((c) => colors.add(c)));
    const options = ['All', ...Array.from(colors)];
    select.innerHTML = options
      .map(
        (c) =>
          `<option value="${escapeHtml(c)}" ${
            state.selectedColor === c ? 'selected' : ''
          }>${c === 'All' ? 'All Colors' : escapeHtml(c)}</option>`
      )
      .join('');
  }

  function syncCategoryControls() {
    document
      .querySelectorAll('[data-category]')
      .forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-category') === state.activeCategory);
      });

    const heading = document.getElementById('catalog-heading');
    if (heading) {
      heading.textContent =
        state.activeCategory === 'All' ? 'All Signatures' : state.activeCategory;
    }

    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      const hasFilters =
        state.activeCategory !== 'All' ||
        state.selectedColor !== 'All' ||
        state.priceRange !== 'all' ||
        state.searchQuery.trim() !== '';
      resetBtn.classList.toggle('hidden', !hasFilters);
    }
  }

  function renderCatalog() {
    syncCategoryControls();
    const filtered = getFilteredProducts();
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-catalog-state');
    const countLabel = document.getElementById('catalog-count');

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? 'ensemble' : 'ensembles'
      }`;
    }

    if (!grid || !emptyState) return;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    grid.innerHTML = filtered
      .map((product) => {
        const primary = (product.images && product.images[0]) || '';
        const secondary = (product.images && product.images[1]) || '';
        const hasDiscount = product.regular_price > product.sale_price;
        const isJustAdded = state.justAddedId === product.id;

        return `
          <article class="product-card" data-product-id="${escapeHtml(product.id)}">
            <div class="product-media ${secondary ? 'has-secondary' : ''}">
              <img src="${escapeHtml(primary)}" alt="${escapeHtml(product.title)}" class="img-primary" loading="lazy" />
              ${
                secondary
                  ? `<img src="${escapeHtml(secondary)}" alt="${escapeHtml(product.title)} alternate view" class="img-secondary" loading="lazy" />`
                  : ''
              }
              ${
                !product.in_stock
                  ? `<div class="out-of-stock-overlay"><span class="out-of-stock-tag">Out of Stock</span></div>`
                  : ''
              }
            </div>

            <div class="product-body">
              <div>
                <div class="product-meta">${escapeHtml(product.category)} · ${escapeHtml(product.fabric)}</div>
                <h3 class="product-title">${escapeHtml(product.title)}</h3>
                ${
                  product.title_bn
                    ? `<p class="product-title-bn">${escapeHtml(product.title_bn)}</p>`
                    : ''
                }
              </div>

              <div class="product-footer">
                <div class="product-price-row tabular-nums">
                  <span class="price-sale">${formatBDT(product.sale_price)}</span>
                  ${
                    hasDiscount
                      ? `<span class="price-regular">${formatBDT(product.regular_price)}</span>`
                      : ''
                  }
                </div>

                <div class="product-card-actions">
                  <button type="button" class="card-btn-details" data-action="view" data-product-id="${escapeHtml(product.id)}">
                    View Details
                  </button>
                  <button
                    type="button"
                    class="card-btn-add ${isJustAdded ? 'added' : ''}"
                    data-action="quick-add"
                    data-product-id="${escapeHtml(product.id)}"
                    ${!product.in_stock ? 'disabled' : ''}
                  >
                    ${!product.in_stock ? 'Sold Out' : isJustAdded ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // 7. PRODUCT DETAIL ZOOM MODAL
  // --------------------------------------------------------------------------
  function openProductModal(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    state.pdpProduct = product;
    state.pdpImageIdx = 0;
    state.pdpZoomed = false;
    state.pdpSize = (product.sizes && product.sizes[0]) || 'Unstitched';
    state.pdpColor = (product.colors && product.colors[0]) || 'Signature';
    state.pdpQty = 1;

    renderProductModal();
    document.getElementById('pdp-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    document.getElementById('pdp-modal').classList.add('hidden');
    state.pdpProduct = null;
    state.pdpZoomed = false;
    document.body.style.overflow = '';
  }

  function renderProductModal() {
    const p = state.pdpProduct;
    if (!p) return;

    const images = p.images && p.images.length > 0 ? p.images : [''];
    const currentImage = images[state.pdpImageIdx] || images[0];
    const hasDiscount = p.regular_price > p.sale_price;

    document.getElementById('pdp-crumb-category').textContent = p.category;
    document.getElementById('pdp-crumb-title').textContent = p.title;
    document.getElementById('pdp-meta-text').textContent = `${p.category} · ${p.fabric}`;

    const stockBadge = document.getElementById('pdp-stock-badge');
    stockBadge.textContent = p.in_stock ? 'In Stock' : 'Out of Stock';
    stockBadge.className = `stock-status ${p.in_stock ? 'in-stock' : 'out-stock'}`;

    document.getElementById('pdp-title').textContent = p.title;
    const bnEl = document.getElementById('pdp-title-bn');
    bnEl.textContent = p.title_bn || '';
    bnEl.classList.toggle('hidden', !p.title_bn);

    document.getElementById('pdp-sale-price').textContent = formatBDT(p.sale_price);
    const regEl = document.getElementById('pdp-regular-price');
    const saveEl = document.getElementById('pdp-save-label');
    if (hasDiscount) {
      regEl.textContent = formatBDT(p.regular_price);
      regEl.classList.remove('hidden');
      saveEl.textContent = `Save ${formatBDT(p.regular_price - p.sale_price)}`;
      saveEl.classList.remove('hidden');
    } else {
      regEl.classList.add('hidden');
      saveEl.classList.add('hidden');
    }

    document.getElementById('pdp-fabric').textContent = p.fabric;
    document.getElementById('pdp-work').textContent = p.work_description;

    const zoomContainer = document.getElementById('pdp-zoom-container');
    const mainImg = document.getElementById('pdp-main-image');
    mainImg.src = currentImage;
    mainImg.alt = p.title;
    zoomContainer.classList.toggle('zoomed', state.pdpZoomed);
    document.getElementById('pdp-zoom-label').textContent = state.pdpZoomed
      ? 'Reset Zoom'
      : 'Tap to Zoom';

    const thumbsWrap = document.getElementById('pdp-thumbnails');
    if (images.length > 1) {
      thumbsWrap.classList.remove('hidden');
      thumbsWrap.innerHTML = images
        .map(
          (url, idx) => `
            <button type="button" class="pdp-thumb-btn ${
              idx === state.pdpImageIdx ? 'active' : ''
            }" data-thumb-idx="${idx}" aria-label="View photo ${idx + 1}">
              <img src="${escapeHtml(url)}" alt="${escapeHtml(p.title)} thumbnail ${idx + 1}" />
            </button>
          `
        )
        .join('');
    } else {
      thumbsWrap.classList.add('hidden');
      thumbsWrap.innerHTML = '';
    }

    document.getElementById('pdp-selected-size').textContent = state.pdpSize;
    document.getElementById('pdp-size-list').innerHTML = ALL_SIZES.map((sz) => {
      const available = (p.sizes || []).includes(sz);
      const selected = state.pdpSize === sz;
      return `
        <button type="button" class="variant-btn ${selected ? 'active' : ''}" data-pdp-size="${escapeHtml(sz)}" ${
        !available ? 'disabled' : ''
      }>${escapeHtml(sz)}</button>
      `;
    }).join('');

    document.getElementById('pdp-selected-color').textContent = state.pdpColor;
    document.getElementById('pdp-color-list').innerHTML = (p.colors || ['Signature'])
      .map((color) => {
        const selected = state.pdpColor === color;
        return `
          <button type="button" class="variant-btn color-btn ${selected ? 'active' : ''}" data-pdp-color="${escapeHtml(color)}">
            ${escapeHtml(color)}
          </button>
        `;
      })
      .join('');

    document.getElementById('pdp-qty-val').textContent = String(state.pdpQty);
    document.getElementById('pdp-add-to-cart').disabled = !p.in_stock;
    document.getElementById('pdp-buy-now').disabled = !p.in_stock;
  }

  // --------------------------------------------------------------------------
  // 8. CART & WHATSAPP CHECKOUT DRAWER
  // --------------------------------------------------------------------------
  function addToCart(product, size, color, quantity = 1) {
    const key = `${product.id}__${size}__${color}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        title: product.title,
        image: (product.images && product.images[0]) || '',
        size,
        color,
        price: product.sale_price,
        quantity,
      });
    }
    writeLocalJson(STORAGE_KEYS.cart, state.cart);
    updateCartBadge();
  }

  function updateCartBadge() {
    const total = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('header-cart-count');
    if (badge) badge.textContent = String(total);
  }

  function openCartDrawer() {
    renderCartDrawer();
    document.getElementById('cart-drawer-backdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.add('hidden');
    state.receipt = null;
    document.body.style.overflow = '';
  }

  function renderCartDrawer() {
    const receiptView = document.getElementById('cart-receipt-view');
    const emptyView = document.getElementById('cart-empty-view');
    const activeView = document.getElementById('cart-active-view');
    const footer = document.getElementById('cart-drawer-footer');
    const titleEl = document.getElementById('cart-drawer-title');

    if (state.receipt) {
      titleEl.textContent = 'Order Confirmed';
      receiptView.classList.remove('hidden');
      emptyView.classList.add('hidden');
      activeView.classList.add('hidden');
      footer.classList.add('hidden');

      const { order, whatsappUrl } = state.receipt;
      document.getElementById('receipt-order-code').textContent = order.order_code;
      document.getElementById('receipt-whatsapp-link').href = whatsappUrl;
      document.getElementById('receipt-summary-box').innerHTML = `
        <p><strong>Name:</strong> ${escapeHtml(order.customer_name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(order.customer_phone)}</p>
        <p><strong>Delivery:</strong> ${escapeHtml(order.delivery_area)} (${formatBDT(order.delivery_charge)})</p>
        <p><strong>Address:</strong> ${escapeHtml(order.delivery_address)}</p>
        <div style="padding-top:8px;margin-top:4px;border-top:1px solid rgba(31,27,24,0.1);display:flex;justify-content:space-between;font-weight:600;" class="tabular-nums">
          <span>Grand Total (COD)</span>
          <span>${formatBDT(order.total_amount)}</span>
        </div>
      `;
      return;
    }

    titleEl.textContent = 'Your Shopping Bag';
    receiptView.classList.add('hidden');

    if (state.cart.length === 0) {
      emptyView.classList.remove('hidden');
      activeView.classList.add('hidden');
      footer.classList.add('hidden');
      return;
    }

    emptyView.classList.add('hidden');
    activeView.classList.remove('hidden');
    footer.classList.remove('hidden');

    document.getElementById('cart-items-list').innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item-card">
            <div class="cart-item-thumb">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
            </div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div style="min-width:0;">
                  <h3 class="cart-item-title">${escapeHtml(item.title)}</h3>
                  <p class="cart-item-meta">Size: ${escapeHtml(item.size)} · Color: ${escapeHtml(item.color)}</p>
                </div>
                <button type="button" class="cart-remove-btn" data-remove-key="${escapeHtml(item.key)}" aria-label="Remove item">✕</button>
              </div>
              <div class="cart-item-bottom">
                <div class="mini-stepper">
                  <button type="button" class="mini-step-btn" data-step-key="${escapeHtml(item.key)}" data-delta="-1" aria-label="Decrease quantity">−</button>
                  <span class="mini-step-val tabular-nums">${item.quantity}</span>
                  <button type="button" class="mini-step-btn" data-step-key="${escapeHtml(item.key)}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-price tabular-nums">${formatBDT(item.price * item.quantity)}</span>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryCharge = DEFAULT_CONFIG.deliveryRates[state.deliveryArea] || 80;
    const grandTotal = subtotal + deliveryCharge;

    document.getElementById('cart-subtotal-val').textContent = formatBDT(subtotal);
    document.getElementById('cart-delivery-label').textContent = `Delivery (${state.deliveryArea})`;
    document.getElementById('cart-delivery-val').textContent = formatBDT(deliveryCharge);
    document.getElementById('cart-total-val').textContent = formatBDT(grandTotal);

    document
      .getElementById('label-inside-dhaka')
      .classList.toggle('active', state.deliveryArea === 'Inside Dhaka');
    document
      .getElementById('label-outside-dhaka')
      .classList.toggle('active', state.deliveryArea === 'Outside Dhaka');
  }

  // --------------------------------------------------------------------------
  // 9. ADMIN PANEL & ROUTING (/admin or #admin)
  // --------------------------------------------------------------------------
  function isAdminRoute() {
    const path = window.location.pathname;
    const hash = window.location.hash;
    return (
      path === '/admin' ||
      path.startsWith('/admin/') ||
      hash === '#admin' ||
      window.location.search.includes('page=admin')
    );
  }

  function navigateTo(view) {
    if (view === 'admin') {
      state.isAdminView = true;
      window.location.hash = 'admin';
    } else {
      state.isAdminView = false;
      if (window.location.pathname.startsWith('/admin')) {
        window.history.pushState({}, '', '/');
      } else {
        window.location.hash = '';
      }
    }
    renderRouteView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderRouteView() {
    const storefront = document.getElementById('storefront-view');
    const admin = document.getElementById('admin-view');
    if (state.isAdminView) {
      storefront.classList.add('hidden');
      admin.classList.remove('hidden');
      renderAdminScreen();
    } else {
      admin.classList.add('hidden');
      storefront.classList.remove('hidden');
    }
  }

  async function renderAdminScreen() {
    const loginScreen = document.getElementById('admin-login-screen');
    const dashScreen = document.getElementById('admin-dashboard-screen');
    const modeBadge = document.getElementById('admin-auth-mode-badge');
    const localPreviewBox = document.getElementById('admin-local-preview-box');

    modeBadge.textContent = isSupabaseConfigured() ? 'Supabase Auth' : 'Local Fallback';
    localPreviewBox.classList.toggle('hidden', isSupabaseConfigured());

    if (!state.adminAuthed) {
      loginScreen.classList.remove('hidden');
      dashScreen.classList.add('hidden');
      return;
    }

    loginScreen.classList.add('hidden');
    dashScreen.classList.remove('hidden');
    document.getElementById('admin-user-email').textContent =
      state.adminEmail || 'Local Preview Admin';
    document.getElementById('admin-products-count').textContent = String(state.products.length);

    // Sync Admin Tab visibility
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-admin-tab') === state.adminTab);
    });
    document
      .getElementById('admin-tab-products')
      .classList.toggle('hidden', state.adminTab !== 'products');
    document
      .getElementById('admin-tab-orders')
      .classList.toggle('hidden', state.adminTab !== 'orders');
    document
      .getElementById('admin-tab-setup')
      .classList.toggle('hidden', state.adminTab !== 'setup');
    document
      .getElementById('admin-add-product-btn')
      .classList.toggle('hidden', state.adminTab !== 'products');

    if (state.adminTab === 'products') {
      renderAdminProductsTable();
    } else if (state.adminTab === 'orders') {
      state.orders = await apiFetchOrders();
      document.getElementById('admin-orders-count').textContent = String(state.orders.length);
      renderAdminOrdersList();
    } else if (state.adminTab === 'setup') {
      renderAdminSetupTab();
    }
  }

  function renderAdminProductsTable() {
    const tbody = document.getElementById('admin-products-tbody');
    tbody.innerHTML = state.products
      .map(
        (p) => `
          <tr>
            <td>
              <div class="admin-prod-cell">
                <img src="${escapeHtml((p.images && p.images[0]) || '')}" alt="${escapeHtml(p.title)}" class="admin-prod-thumb" />
                <div>
                  <p style="font-weight:500;">${escapeHtml(p.title)}</p>
                  ${p.title_bn ? `<p style="font-size:12px;color:var(--ink-muted);">${escapeHtml(p.title_bn)}</p>` : ''}
                </div>
              </div>
            </td>
            <td>
              <p style="font-weight:500;">${escapeHtml(p.category)}</p>
              <p style="font-size:12px;color:var(--ink-muted);">${escapeHtml(p.fabric)}</p>
            </td>
            <td class="tabular-nums">
              <p style="font-weight:600;">${formatBDT(p.sale_price)}</p>
              ${
                p.regular_price > p.sale_price
                  ? `<p style="font-size:12px;color:var(--ink-muted);text-decoration:line-through;">${formatBDT(p.regular_price)}</p>`
                  : ''
              }
            </td>
            <td>
              <button type="button" class="stock-toggle-btn ${p.in_stock ? 'in' : 'out'}" data-toggle-stock="${escapeHtml(p.id)}">
                ${p.in_stock ? 'In Stock' : 'Out of Stock'}
              </button>
            </td>
            <td class="text-right">
              <button type="button" class="row-action-btn" data-edit-product="${escapeHtml(p.id)}">Edit</button>
              <button type="button" class="row-action-btn delete" data-delete-product="${escapeHtml(p.id)}">Delete</button>
            </td>
          </tr>
        `
      )
      .join('');
  }

  function renderAdminOrdersList() {
    const list = document.getElementById('admin-orders-list');
    const filtered =
      state.orderFilter === 'All'
        ? state.orders
        : state.orders.filter((o) => o.status === state.orderFilter);

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="empty-catalog">
          <p class="empty-title">No orders yet</p>
          <p class="empty-sub">Orders placed from the storefront WhatsApp Checkout drawer appear here automatically.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered
      .map(
        (order) => `
          <div class="order-card">
            <div class="order-card-top">
              <div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <strong class="tabular-nums">${escapeHtml(order.order_code)}</strong>
                  <span style="font-size:12px;color:var(--ink-muted);">${new Date(order.created_at).toLocaleString()}</span>
                </div>
                <p style="font-size:14px;margin-top:4px;">
                  <strong>${escapeHtml(order.customer_name)}</strong> ·
                  <span class="tabular-nums">${escapeHtml(order.customer_phone)}</span> ·
                  ${escapeHtml(order.delivery_area)}
                </p>
                <p style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${escapeHtml(order.delivery_address)}</p>
              </div>
              <div style="display:flex;align-items:center;gap:12px;">
                <strong class="tabular-nums" style="font-size:16px;">${formatBDT(order.total_amount)}</strong>
                <select class="filter-select" data-order-status-select="${escapeHtml(order.id)}">
                  ${['Pending', 'Confirmed', 'Delivered', 'Cancelled']
                    .map(
                      (st) =>
                        `<option value="${st}" ${order.status === st ? 'selected' : ''}>${st}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>
            <div class="order-items-grid">
              ${(order.items || [])
                .map(
                  (it) => `
                    <div class="order-item-chip">
                      <span>${escapeHtml(it.title)} (${escapeHtml(it.size)}, ${escapeHtml(it.color)}) × ${it.quantity}</span>
                      <strong class="tabular-nums">${formatBDT(it.price * it.quantity)}</strong>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderAdminSetupTab() {
    const cfg = getRuntimeConfig();
    document.getElementById('cfg-supabase-url').value = cfg.supabaseUrl;
    document.getElementById('cfg-supabase-key').value = cfg.supabaseAnonKey;
    document.getElementById('cfg-whatsapp').value = cfg.whatsappNumber;
    document.getElementById('setup-connection-status').textContent = isSupabaseConfigured()
      ? `Connection status: Connected to ${cfg.supabaseUrl}`
      : 'Connection status: Local Fallback Mode (Enter Supabase credentials below to enable cloud sync)';
    document.getElementById('sql-schema-code').textContent = SUPABASE_SQL_SCHEMA;
  }

  function openAdminProductModal(product) {
    state.editingProductId = product ? product.id : null;
    state.formImages = product ? [...(product.images || [])] : [];
    state.formSizes = product ? [...(product.sizes || ALL_SIZES)] : [...ALL_SIZES];

    document.getElementById('admin-product-modal-title').textContent = product
      ? 'Edit Three-Piece Ensemble'
      : 'Add New Three-Piece';
    document.getElementById('admin-product-save').textContent = product
      ? 'Save Changes'
      : 'Create Product';
    document.getElementById('admin-product-form-error').classList.add('hidden');

    document.getElementById('prod-title').value = product ? product.title : '';
    document.getElementById('prod-title-bn').value = product ? product.title_bn || '' : '';
    document.getElementById('prod-category').value = product ? product.category : 'New Arrivals';
    document.getElementById('prod-fabric').value = product ? product.fabric : '';
    document.getElementById('prod-reg-price').value = product ? String(product.regular_price) : '';
    document.getElementById('prod-sale-price').value = product ? String(product.sale_price) : '';
    document.getElementById('prod-work').value = product ? product.work_description : '';
    document.getElementById('prod-colors').value = product
      ? (product.colors || []).join(', ')
      : 'Crimson Rose';
    document.getElementById('prod-in-stock').checked = product ? product.in_stock : true;

    renderFormSizesAndImages();
    document.getElementById('admin-product-modal').classList.remove('hidden');
  }

  function renderFormSizesAndImages() {
    document.querySelectorAll('#prod-sizes-group .size-chip').forEach((btn) => {
      const sz = btn.getAttribute('data-size');
      btn.classList.toggle('active', state.formSizes.includes(sz));
    });

    document.getElementById('prod-images-preview').innerHTML = state.formImages
      .map(
        (url, idx) => `
          <div class="preview-img-box">
            <img src="${escapeHtml(url)}" alt="Preview ${idx + 1}" />
            <button type="button" class="preview-remove-btn" data-remove-form-img="${idx}" aria-label="Remove image">×</button>
          </div>
        `
      )
      .join('');
  }

  // --------------------------------------------------------------------------
  // 10. EVENT BINDINGS & INITIALIZATION
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Header Mobile Menu
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', isOpen);
      iconOpen.classList.toggle('hidden', !isOpen);
      iconClose.classList.toggle('hidden', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Header Search
    const searchOpenBtn = document.getElementById('header-search-open');
    const searchBox = document.getElementById('header-search-box');
    const searchInput = document.getElementById('header-search-input');
    const searchCloseBtn = document.getElementById('header-search-close');
    const catalogSearchInput = document.getElementById('catalog-search-input');
    const catalogSearchClear = document.getElementById('catalog-search-clear');
    const mobileSearchInput = document.getElementById('mobile-search-input');

    function updateSearchQuery(val) {
      state.searchQuery = val;
      if (searchInput.value !== val) searchInput.value = val;
      if (catalogSearchInput.value !== val) catalogSearchInput.value = val;
      if (mobileSearchInput.value !== val) mobileSearchInput.value = val;
      catalogSearchClear.classList.toggle('hidden', !val);
      renderCatalog();
    }

    searchOpenBtn.addEventListener('click', () => {
      searchOpenBtn.classList.add('hidden');
      searchBox.classList.remove('hidden');
      searchInput.focus();
    });

    searchCloseBtn.addEventListener('click', () => {
      updateSearchQuery('');
      searchBox.classList.add('hidden');
      searchOpenBtn.classList.remove('hidden');
    });

    searchInput.addEventListener('input', (e) => updateSearchQuery(e.target.value));
    catalogSearchInput.addEventListener('input', (e) => updateSearchQuery(e.target.value));
    mobileSearchInput.addEventListener('input', (e) => updateSearchQuery(e.target.value));
    catalogSearchClear.addEventListener('click', () => updateSearchQuery(''));

    // Brand Home Link
    document.getElementById('brand-home-link').addEventListener('click', (e) => {
      e.preventDefault();
      state.activeCategory = 'All';
      updateSearchQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hero Buttons
    document.getElementById('hero-shop-now').addEventListener('click', () => {
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('hero-eid-btn').addEventListener('click', () => {
      state.activeCategory = 'Eid Collection';
      renderCatalog();
      document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    });

    // Category Nav & Tabs
    document.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-category');
        mobileDrawer.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
        renderCatalog();
        if (btn.classList.contains('nav-link') || btn.classList.contains('mobile-cat-btn')) {
          document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Color & Price Filters
    document.getElementById('color-filter').addEventListener('change', (e) => {
      state.selectedColor = e.target.value;
      renderCatalog();
    });
    document.getElementById('price-filter').addEventListener('change', (e) => {
      state.priceRange = e.target.value;
      renderCatalog();
    });

    function resetAllFilters() {
      state.activeCategory = 'All';
      state.selectedColor = 'All';
      state.priceRange = 'all';
      document.getElementById('color-filter').value = 'All';
      document.getElementById('price-filter').value = 'all';
      updateSearchQuery('');
    }
    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

    // Product Grid Click Delegation
    document.getElementById('product-grid').addEventListener('click', (e) => {
      const quickAddBtn = e.target.closest('[data-action="quick-add"]');
      if (quickAddBtn) {
        e.stopPropagation();
        const id = quickAddBtn.getAttribute('data-product-id');
        const product = state.products.find((p) => p.id === id);
        if (!product || !product.in_stock) return;
        addToCart(
          product,
          (product.sizes && product.sizes[0]) || 'Unstitched',
          (product.colors && product.colors[0]) || 'Signature',
          1
        );
        state.justAddedId = id;
        renderCatalog();
        window.setTimeout(() => {
          if (state.justAddedId === id) {
            state.justAddedId = null;
            renderCatalog();
          }
        }, 1200);
        return;
      }

      const card = e.target.closest('[data-product-id]');
      if (card) {
        openProductModal(card.getAttribute('data-product-id'));
      }
    });

    // Product Detail Modal Interactions
    const pdpModal = document.getElementById('pdp-modal');
    pdpModal.addEventListener('click', (e) => {
      if (e.target === pdpModal) closeProductModal();
    });
    document.getElementById('pdp-close-btn').addEventListener('click', closeProductModal);

    const zoomContainer = document.getElementById('pdp-zoom-container');
    const mainImg = document.getElementById('pdp-main-image');
    zoomContainer.addEventListener('click', () => {
      state.pdpZoomed = !state.pdpZoomed;
      renderProductModal();
    });
    zoomContainer.addEventListener('mousemove', (e) => {
      if (!state.pdpZoomed) return;
      const rect = zoomContainer.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      mainImg.style.transformOrigin = `${x}% ${y}%`;
    });
    zoomContainer.addEventListener('mouseleave', () => {
      if (state.pdpZoomed) {
        state.pdpZoomed = false;
        renderProductModal();
      }
    });

    document.getElementById('pdp-thumbnails').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-thumb-idx]');
      if (!btn) return;
      state.pdpImageIdx = Number(btn.getAttribute('data-thumb-idx'));
      state.pdpZoomed = false;
      renderProductModal();
    });

    document.getElementById('pdp-size-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pdp-size]');
      if (!btn || btn.disabled) return;
      state.pdpSize = btn.getAttribute('data-pdp-size');
      renderProductModal();
    });

    document.getElementById('pdp-color-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pdp-color]');
      if (!btn) return;
      state.pdpColor = btn.getAttribute('data-pdp-color');
      renderProductModal();
    });

    document.getElementById('pdp-qty-minus').addEventListener('click', () => {
      state.pdpQty = Math.max(1, state.pdpQty - 1);
      renderProductModal();
    });
    document.getElementById('pdp-qty-plus').addEventListener('click', () => {
      state.pdpQty += 1;
      renderProductModal();
    });

    document.getElementById('pdp-add-to-cart').addEventListener('click', () => {
      if (!state.pdpProduct || !state.pdpProduct.in_stock) return;
      addToCart(state.pdpProduct, state.pdpSize, state.pdpColor, state.pdpQty);
      closeProductModal();
    });

    document.getElementById('pdp-buy-now').addEventListener('click', () => {
      if (!state.pdpProduct || !state.pdpProduct.in_stock) return;
      addToCart(state.pdpProduct, state.pdpSize, state.pdpColor, state.pdpQty);
      closeProductModal();
      openCartDrawer();
    });

    // Cart Drawer Interactions
    document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
    document.getElementById('cart-close-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-browse-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('receipt-continue-btn').addEventListener('click', closeCartDrawer);

    const cartBackdrop = document.getElementById('cart-drawer-backdrop');
    cartBackdrop.addEventListener('click', (e) => {
      if (e.target === cartBackdrop) closeCartDrawer();
    });

    document.getElementById('cart-items-list').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-key]');
      if (rem) {
        const key = rem.getAttribute('data-remove-key');
        state.cart = state.cart.filter((i) => i.key !== key);
        writeLocalJson(STORAGE_KEYS.cart, state.cart);
        updateCartBadge();
        renderCartDrawer();
        return;
      }
      const step = e.target.closest('[data-step-key]');
      if (step) {
        const key = step.getAttribute('data-step-key');
        const delta = Number(step.getAttribute('data-delta'));
        state.cart = state.cart
          .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
          .filter((i) => i.quantity > 0);
        writeLocalJson(STORAGE_KEYS.cart, state.cart);
        updateCartBadge();
        renderCartDrawer();
      }
    });

    document.querySelectorAll('input[name="deliveryArea"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.deliveryArea = e.target.value;
        renderCartDrawer();
      });
    });

    document.getElementById('whatsapp-checkout-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('checkout-error-box');
      errBox.classList.add('hidden');

      const name = document.getElementById('checkout-name').value.trim();
      const phone = document.getElementById('checkout-phone').value.replace(/\s+/g, '').trim();
      const address = document.getElementById('checkout-address').value.trim();

      if (name.length < 2) {
        errBox.textContent = 'Please enter your full name.';
        errBox.classList.remove('hidden');
        return;
      }
      if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone)) {
        errBox.textContent = 'Please enter a valid Bangladeshi mobile number (e.g. 017XXXXXXXX).';
        errBox.classList.remove('hidden');
        return;
      }
      if (address.length < 8) {
        errBox.textContent = 'Please enter your full delivery address (house, road, area/thana).';
        errBox.classList.remove('hidden');
        return;
      }

      const btn = document.getElementById('confirm-whatsapp-btn');
      btn.disabled = true;
      btn.textContent = 'Confirming Order...';

      try {
        const subtotal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
        const deliveryCharge = DEFAULT_CONFIG.deliveryRates[state.deliveryArea] || 80;
        const totalAmount = subtotal + deliveryCharge;
        const orderCode = generateOrderCode();

        const order = await apiCreateOrder({
          order_code: orderCode,
          customer_name: name,
          customer_phone: phone,
          delivery_address: address,
          delivery_area: state.deliveryArea,
          delivery_charge: deliveryCharge,
          subtotal,
          total_amount: totalAmount,
          items: state.cart.map((i) => ({
            productId: i.productId,
            title: i.title,
            size: i.size,
            color: i.color,
            price: i.price,
            quantity: i.quantity,
          })),
        });

        const whatsappUrl = buildWhatsAppOrderUrl(order);
        const a = document.createElement('a');
        a.href = whatsappUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        state.receipt = { order, whatsappUrl };
        state.cart = [];
        writeLocalJson(STORAGE_KEYS.cart, []);
        updateCartBadge();
        document.getElementById('whatsapp-checkout-form').reset();
        renderCartDrawer();
      } catch (err) {
        errBox.textContent = err.message || 'Could not place your order. Please try again.';
        errBox.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Confirm Order on WhatsApp';
      }
    });

    // Policy Modals
    const policyModal = document.getElementById('policy-modal');
    function openPolicy(type) {
      document.getElementById('policy-modal-title').textContent =
        type === 'delivery' ? 'Delivery Policy (ডেলিভারি নীতিমালা)' : 'Return & Exchange Policy';
      document.getElementById('policy-modal-body').innerHTML =
        type === 'delivery'
          ? `
            <p><strong>Inside Dhaka City:</strong> ৳80 flat delivery charge. Orders confirmed before 4:00 PM are delivered within 24–48 hours.</p>
            <p><strong>Outside Dhaka (All 64 Districts):</strong> ৳150 delivery charge via Steadfast / Pathao / RedX courier within 2–4 working days.</p>
            <p><strong>Cash on Delivery:</strong> Check your parcel in front of the delivery rider and pay in cash upon receipt.</p>
          `
          : `
            <p>Please inspect your three-piece set in front of the courier rider upon delivery. If you receive an incorrect size, color, or manufacturing defect, notify us immediately via WhatsApp.</p>
            <p>Unused, unwashed items with original tags intact can be exchanged within 3 days of delivery. Customized stitched pieces are eligible for size adjustments at our Banani atelier.</p>
          `;
      policyModal.classList.remove('hidden');
    }
    document.getElementById('open-delivery-policy').addEventListener('click', () => openPolicy('delivery'));
    document.getElementById('open-return-policy').addEventListener('click', () => openPolicy('return'));
    document.getElementById('policy-close-btn').addEventListener('click', () => policyModal.classList.add('hidden'));
    document.getElementById('policy-done-btn').addEventListener('click', () => policyModal.classList.add('hidden'));
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) policyModal.classList.add('hidden');
    });

    // Escape key closes overlays
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCartDrawer();
        policyModal.classList.add('hidden');
        document.getElementById('admin-product-modal').classList.add('hidden');
      }
    });

    // Admin Navigation & Auth
    document.getElementById('open-admin-portal').addEventListener('click', () => navigateTo('admin'));
    document.getElementById('admin-back-store-1').addEventListener('click', () => navigateTo('store'));
    document.getElementById('admin-back-store-2').addEventListener('click', () => navigateTo('store'));

    window.addEventListener('hashchange', () => {
      state.isAdminView = isAdminRoute();
      renderRouteView();
    });

    document.getElementById('admin-demo-enter-btn').addEventListener('click', () => {
      sessionStorage.setItem(STORAGE_KEYS.demoAdmin, '1');
      state.adminAuthed = true;
      state.adminEmail = 'Local Preview Admin';
      renderAdminScreen();
    });

    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('admin-auth-error');
      errBox.classList.add('hidden');

      if (!isSupabaseConfigured()) {
        errBox.textContent =
          'Supabase credentials are not configured yet. Use "Enter Local Admin Preview" below.';
        errBox.classList.remove('hidden');
        return;
      }

      const email = document.getElementById('admin-email-input').value.trim();
      const password = document.getElementById('admin-password-input').value;
      const cfg = getRuntimeConfig();

      try {
        const res = await fetch(`${cfg.supabaseUrl}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: {
            apikey: cfg.supabaseAnonKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error_description || data.msg || 'Invalid credentials');

        state.adminAuthed = true;
        state.adminToken = data.access_token;
        state.adminEmail = data.user?.email || email;
        sessionStorage.setItem(STORAGE_KEYS.adminToken, state.adminToken);
        sessionStorage.setItem(STORAGE_KEYS.adminEmail, state.adminEmail);
        renderAdminScreen();
      } catch (err) {
        errBox.textContent = err.message || 'Sign in failed';
        errBox.classList.remove('hidden');
      }
    });

    document.getElementById('admin-signout-btn').addEventListener('click', () => {
      sessionStorage.removeItem(STORAGE_KEYS.demoAdmin);
      sessionStorage.removeItem(STORAGE_KEYS.adminToken);
      sessionStorage.removeItem(STORAGE_KEYS.adminEmail);
      state.adminAuthed = false;
      state.adminToken = '';
      state.adminEmail = '';
      renderAdminScreen();
    });

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.getAttribute('data-admin-tab');
        renderAdminScreen();
      });
    });

    // Admin Products Table Actions
    document.getElementById('admin-add-product-btn').addEventListener('click', () => {
      openAdminProductModal(null);
    });

    document.getElementById('admin-products-tbody').addEventListener('click', async (e) => {
      const toggleBtn = e.target.closest('[data-toggle-stock]');
      if (toggleBtn) {
        const id = toggleBtn.getAttribute('data-toggle-stock');
        const p = state.products.find((item) => item.id === id);
        if (!p) return;
        await apiUpdateProduct(id, { in_stock: !p.in_stock });
        state.products = await apiFetchProducts();
        renderColorOptions();
        renderCatalog();
        renderAdminScreen();
        return;
      }

      const editBtn = e.target.closest('[data-edit-product]');
      if (editBtn) {
        const id = editBtn.getAttribute('data-edit-product');
        const p = state.products.find((item) => item.id === id);
        if (p) openAdminProductModal(p);
        return;
      }

      const delBtn = e.target.closest('[data-delete-product]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-product');
        await apiDeleteProduct(id);
        state.products = await apiFetchProducts();
        renderColorOptions();
        renderCatalog();
        renderAdminScreen();
      }
    });

    // Admin Product Modal
    const adminProdModal = document.getElementById('admin-product-modal');
    document.getElementById('admin-product-modal-close').addEventListener('click', () => {
      adminProdModal.classList.add('hidden');
    });
    document.getElementById('admin-product-cancel').addEventListener('click', () => {
      adminProdModal.classList.add('hidden');
    });

    document.getElementById('prod-sizes-group').addEventListener('click', (e) => {
      const chip = e.target.closest('.size-chip');
      if (!chip) return;
      const sz = chip.getAttribute('data-size');
      if (state.formSizes.includes(sz)) {
        state.formSizes = state.formSizes.filter((s) => s !== sz);
      } else {
        state.formSizes.push(sz);
      }
      renderFormSizesAndImages();
    });

    document.getElementById('prod-image-files').addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;
      const label = document.getElementById('upload-btn-label');
      label.textContent = 'Uploading...';
      try {
        const urls = await apiUploadImages(files);
        state.formImages.push(...urls);
        renderFormSizesAndImages();
      } finally {
        label.textContent = 'Upload Multiple Images';
        e.target.value = '';
      }
    });

    document.getElementById('prod-add-url-btn').addEventListener('click', () => {
      const input = document.getElementById('prod-image-url');
      if (!input.value.trim()) return;
      state.formImages.push(input.value.trim());
      input.value = '';
      renderFormSizesAndImages();
    });

    document.getElementById('prod-images-preview').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-form-img]');
      if (!rem) return;
      const idx = Number(rem.getAttribute('data-remove-form-img'));
      state.formImages = state.formImages.filter((_, i) => i !== idx);
      renderFormSizesAndImages();
    });

    document.getElementById('admin-product-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('admin-product-form-error');
      errBox.classList.add('hidden');

      const title = document.getElementById('prod-title').value.trim();
      const fabric = document.getElementById('prod-fabric').value.trim();
      const regPrice = Number(document.getElementById('prod-reg-price').value);
      const salePrice = Number(document.getElementById('prod-sale-price').value);

      if (!title || !fabric || Number.isNaN(regPrice) || regPrice <= 0 || Number.isNaN(salePrice) || salePrice <= 0) {
        errBox.textContent = 'Please provide valid title, fabric, and BDT prices.';
        errBox.classList.remove('hidden');
        return;
      }

      const colors = document
        .getElementById('prod-colors')
        .value.split(',')
        .map((c) => c.trim())
        .filter(Boolean);

      const payload = {
        title,
        title_bn: document.getElementById('prod-title-bn').value.trim() || null,
        category: document.getElementById('prod-category').value,
        fabric,
        work_description:
          document.getElementById('prod-work').value.trim() ||
          'Artisan Bangladeshi three-piece ensemble with tailored finishing.',
        regular_price: Math.round(regPrice),
        sale_price: Math.round(salePrice),
        in_stock: document.getElementById('prod-in-stock').checked,
        sizes: state.formSizes.length > 0 ? state.formSizes : ['Unstitched'],
        colors: colors.length > 0 ? colors : ['Signature'],
        images:
          state.formImages.length > 0
            ? state.formImages
            : ['./assets/aistudio/DSC03466_2d899af7-c000-4bbc-b4da-8a95eca860f8_4fab8d76.jpg'],
      };

      if (state.editingProductId) {
        await apiUpdateProduct(state.editingProductId, payload);
      } else {
        await apiCreateProduct(payload);
      }

      state.products = await apiFetchProducts();
      renderColorOptions();
      renderCatalog();
      adminProdModal.classList.add('hidden');
      renderAdminScreen();
    });

    // Admin Orders Filter & Status Update
    document.querySelectorAll('[data-order-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.orderFilter = btn.getAttribute('data-order-status');
        document.querySelectorAll('[data-order-status]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderAdminOrdersList();
      });
    });

    document.getElementById('admin-refresh-orders').addEventListener('click', async () => {
      state.orders = await apiFetchOrders();
      renderAdminOrdersList();
    });

    document.getElementById('admin-orders-list').addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-order-status-select]');
      if (!sel) return;
      const id = sel.getAttribute('data-order-status-select');
      await apiUpdateOrderStatus(id, sel.value);
      state.orders = state.orders.map((o) => (o.id === id ? { ...o, status: sel.value } : o));
    });

    // Admin Setup Form & Copy SQL
    document.getElementById('supabase-config-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      writeLocalJson(STORAGE_KEYS.config, {
        supabaseUrl: document.getElementById('cfg-supabase-url').value.trim(),
        supabaseAnonKey: document.getElementById('cfg-supabase-key').value.trim(),
        whatsappNumber: document.getElementById('cfg-whatsapp').value.trim() || DEFAULT_CONFIG.whatsappNumber,
      });
      state.products = await apiFetchProducts();
      renderColorOptions();
      renderCatalog();
      renderAdminSetupTab();
    });

    document.getElementById('clear-supabase-cfg').addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_KEYS.config);
      state.products = await apiFetchProducts();
      renderColorOptions();
      renderCatalog();
      renderAdminSetupTab();
    });

    document.getElementById('copy-sql-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
        const btn = document.getElementById('copy-sql-btn');
        btn.textContent = 'Copied SQL';
        window.setTimeout(() => {
          btn.textContent = 'Copy SQL Schema';
        }, 2000);
      } catch {
        // Ignore clipboard failure
      }
    });
  }

  async function init() {
    document.getElementById('footer-year').textContent = String(new Date().getFullYear());

    state.cart = readLocalJson(STORAGE_KEYS.cart, []);
    updateCartBadge();

    if (sessionStorage.getItem(STORAGE_KEYS.demoAdmin) === '1') {
      state.adminAuthed = true;
      state.adminEmail = 'Local Preview Admin';
    } else if (sessionStorage.getItem(STORAGE_KEYS.adminToken)) {
      state.adminAuthed = true;
      state.adminToken = sessionStorage.getItem(STORAGE_KEYS.adminToken);
      state.adminEmail = sessionStorage.getItem(STORAGE_KEYS.adminEmail) || 'Admin';
    }

    state.products = await apiFetchProducts();
    renderColorOptions();
    renderCatalog();

    state.isAdminView = isAdminRoute();
    renderRouteView();

    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
