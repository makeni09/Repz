import { useState, useMemo, useEffect } from "react";
import { Search, Heart, ExternalLink, ChevronDown, ArrowRight, Lock, Plus, LogOut, X, Pencil, Trash2, Gift, Copy, Check, BookOpen, Calculator, SlidersHorizontal } from "lucide-react";

// Twój link polecający i kod promocyjny do KakoBuy — podmień KAKOBUY_REF_LINK
// na swój prawdziwy link afiliacyjny z panelu KakoBuy, jak już go będziesz miał.
const KAKOBUY_REF_CODE = "MARCELO";
const KAKOBUY_REF_LINK = "https://www.kakobuy.com/register?affcode=marcelo";
const KAKOBUY_PROMO = [
  { code: "MARCELO", desc_pl: "-100¥ przy pierwszym zamówieniu", desc_en: "-100¥ off your first order" },
];

// Hasło do panelu admina — ZMIEŃ na własne przed udostępnieniem strony.
// Panel jest ukryty (bez widocznego przycisku) i chroniony tym hasłem,
// ale to zabezpieczenie działa tylko po stronie przeglądarki (kod jest
// technicznie możliwy do podejrzenia), więc traktuj to jako "niewidoczne
// dla zwykłych użytkowników", a nie jako pełne konto z autoryzacją serwerową.
const ADMIN_PASSWORD = "repzfinds";

const CATEGORY_KEYS = [
  "Wszystkie",
  "Koszulki",
  "Bluzy",
  "Kurtki",
  "Spodnie",
  "Bielizna",
  "Buty",
  "Czapki",
  "Paski",
  "Okulary",
  "Akcesoria",
  "Biżuteria",
  "Elektronika",
  "Dekoracje",
];

// popularity = liczba "polubień społeczności" / a proxy sales/interest score
// used for the "najpopularniejsze" / "most popular" sort option
// quality = ocena jakości 0-10 wystawiona przez społeczność
// link = link do przedmiotu (do uzupełnienia w przyszłości)
// qcPhotos = zdjęcia produktu "na żywo" (QC) — puste dopóki nie zostaną dodane
const PRODUCTS = [
  { id: 1, name: "Runner 90", brand: "Marka A", cat: "Buty", price: 549, tag: "Nowość", popularity: 82, quality: 8, link: "", qcPhotos: [], image: "" },
  { id: 2, name: "Court Classic", brand: "Marka B", cat: "Buty", price: 429, tag: null, popularity: 61, quality: 7, link: "", qcPhotos: [], image: "" },
  { id: 3, name: "Oversize Hoodie", brand: "Marka C", cat: "Bluzy", price: 299, tag: "Hit", popularity: 97, quality: 9, link: "", qcPhotos: [], image: "" },
  { id: 4, name: "Basic Crewneck", brand: "Marka A", cat: "Bluzy", price: 219, tag: null, popularity: 44, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 5, name: "Cargo Pants", brand: "Marka D", cat: "Spodnie", price: 349, tag: null, popularity: 38, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 6, name: "Track Pants", brand: "Marka B", cat: "Spodnie", price: 279, tag: "Nowość", popularity: 55, quality: 7, link: "", qcPhotos: [], image: "" },
  { id: 7, name: "Bucket Hat", brand: "Marka C", cat: "Akcesoria", price: 129, tag: null, popularity: 29, quality: 5, link: "", qcPhotos: [], image: "" },
  { id: 8, name: "Crossbody Bag", brand: "Marka D", cat: "Akcesoria", price: 249, tag: null, popularity: 33, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 9, name: "High Top", brand: "Marka A", cat: "Buty", price: 599, tag: "Hit", popularity: 90, quality: 9, link: "", qcPhotos: [], image: "" },
  { id: 10, name: "Zip Hoodie", brand: "Marka B", cat: "Bluzy", price: 319, tag: null, popularity: 47, quality: 7, link: "", qcPhotos: [], image: "" },
  { id: 11, name: "Essential Tee", brand: "Marka A", cat: "Koszulki", price: 129, tag: "Nowość", popularity: 71, quality: 8, link: "", qcPhotos: [], image: "" },
  { id: 12, name: "Graphic Tee", brand: "Marka C", cat: "Koszulki", price: 139, tag: null, popularity: 52, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 13, name: "Windbreaker", brand: "Marka C", cat: "Kurtki", price: 379, tag: null, popularity: 40, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 14, name: "Puffer Jacket", brand: "Marka D", cat: "Kurtki", price: 459, tag: "Hit", popularity: 88, quality: 9, link: "", qcPhotos: [], image: "" },
  { id: 15, name: "Basic Boxers 3-pak", brand: "Marka B", cat: "Bielizna", price: 89, tag: null, popularity: 25, quality: 5, link: "", qcPhotos: [], image: "" },
  { id: 16, name: "Snapback Logo", brand: "Marka D", cat: "Czapki", price: 99, tag: "Hit", popularity: 63, quality: 7, link: "", qcPhotos: [], image: "" },
  { id: 17, name: "Skórzany Pasek", brand: "Marka A", cat: "Paski", price: 149, tag: null, popularity: 21, quality: 5, link: "", qcPhotos: [], image: "" },
  { id: 18, name: "Sport Shades", brand: "Marka C", cat: "Okulary", price: 199, tag: null, popularity: 34, quality: 6, link: "", qcPhotos: [], image: "" },
  { id: 19, name: "Wireless Buds", brand: "Marka B", cat: "Elektronika", price: 349, tag: "Nowość", popularity: 76, quality: 8, link: "", qcPhotos: [], image: "" },
  { id: 20, name: "Mini Ornament Set", brand: "Marka D", cat: "Dekoracje", price: 59, tag: null, popularity: 12, quality: 4, link: "", qcPhotos: [], image: "" },
  { id: 21, name: "Srebrny Łańcuszek", brand: "Marka A", cat: "Biżuteria", price: 179, tag: "Nowość", popularity: 58, quality: 7, link: "", qcPhotos: [], image: "" },
  { id: 22, name: "Sygnet", brand: "Marka C", cat: "Biżuteria", price: 219, tag: null, popularity: 41, quality: 6, link: "", qcPhotos: [], image: "" },
];

// -------------------- i18n --------------------

const TRANSLATIONS = {
  pl: {
    searchPlaceholder: "Szukaj produktu lub marki",
    eyebrow: "Katalog społeczności",
    heroTitle: "Znajdź to, czego szuka Twoja ekipa.",
    heroDesc: "Buty, bluzy, spodnie i akcesoria w jednym miejscu — przykładowy szkielet, gotowy do wypełnienia realnymi produktami.",
    sortLabel: "Sortuj",
    sortAZ: "Od A do Z",
    sortPriceAsc: "Cena: od najtańszych",
    sortPriceDesc: "Cena: od najdroższych",
    sortPopular: "Najpopularniejsze",
    priceFrom: "Cena od",
    priceTo: "Cena do",
    brandLabel: "Marka",
    allBrands: "Wszystkie marki",
    view: "Zobacz",
    noResults: "Brak wyników dla tego wyszukiwania.",
    landingEyebrow: "Repz Finds",
    landingTitle: "TWÓJ NAJLEPSZY SPREADSHEET",
    landingSubtitle: "Znajdziesz tu wszystko, czego szukasz — ubrania, buty, akcesoria i więcej, wybrane przez społeczność.",
    landingCta: "Przeglądaj",
    categories: {
      Wszystkie: "Wszystkie",
      Koszulki: "Koszulki",
      Bluzy: "Bluzy",
      Kurtki: "Kurtki",
      Spodnie: "Spodnie",
      Bielizna: "Bielizna",
      Buty: "Buty",
      Czapki: "Czapki",
      Paski: "Paski",
      Okulary: "Okulary",
      Akcesoria: "Akcesoria",
      Biżuteria: "Biżuteria",
      Elektronika: "Elektronika",
      Dekoracje: "Dekoracje",
    },
    tags: { Nowość: "Nowość", Hit: "Hit" },
    favoritesNav: "Ulubione",
    catalogNav: "Katalog",
    backToCatalog: "Wróć do katalogu",
    quality: "Jakość",
    addToFavorites: "Dodaj do ulubionych",
    removeFromFavorites: "Usuń z ulubionych",
    productLink: "Link do przedmiotu",
    openLink: "Otwórz link",
    noLinkYet: "Link zostanie dodany wkrótce.",
    qcPhotosTitle: "Zdjęcia QC",
    qcPhotosDesc: "Zdjęcia przedmiotu zrobione na żywo przez sprzedawcę.",
    noQcPhotos: "Zdjęcia QC pojawią się tutaj, gdy tylko zostaną dodane.",
    favoritesTitle: "Twoje ulubione",
    favoritesEmpty: "Nie masz jeszcze żadnych ulubionych przedmiotów.",
    favoritesEmptyDesc: "Kliknij ikonę serca przy przedmiocie, aby dodać go do ulubionych.",
    browseCatalog: "Przeglądaj katalog",
  },
  en: {
    searchPlaceholder: "Search for a product or brand",
    eyebrow: "Community catalog",
    heroTitle: "Find what your crew is looking for.",
    heroDesc: "Shoes, hoodies, pants and accessories in one place — a sample skeleton, ready to fill with real products.",
    sortLabel: "Sort",
    sortAZ: "A to Z",
    sortPriceAsc: "Price: lowest first",
    sortPriceDesc: "Price: highest first",
    sortPopular: "Most popular",
    priceFrom: "Price from",
    priceTo: "Price to",
    brandLabel: "Brand",
    allBrands: "All brands",
    view: "View",
    noResults: "No results for this search.",
    landingEyebrow: "Repz Finds",
    landingTitle: "YOUR BEST SPREADSHEET",
    landingSubtitle: "Find everything you're looking for — clothes, shoes, accessories and more, picked by the community.",
    landingCta: "Browse",
    categories: {
      Wszystkie: "All",
      Koszulki: "T-shirts",
      Bluzy: "Hoodies",
      Kurtki: "Jackets",
      Spodnie: "Pants",
      Bielizna: "Underwear",
      Buty: "Shoes",
      Czapki: "Caps",
      Paski: "Belts",
      Okulary: "Glasses",
      Akcesoria: "Accessories",
      Biżuteria: "Jewelry",
      Elektronika: "Electronics",
      Dekoracje: "Decorations",
    },
    tags: { Nowość: "New", Hit: "Hit" },
    favoritesNav: "Favorites",
    catalogNav: "Catalog",
    backToCatalog: "Back to catalog",
    quality: "Quality",
    addToFavorites: "Add to favorites",
    removeFromFavorites: "Remove from favorites",
    productLink: "Item link",
    openLink: "Open link",
    noLinkYet: "The link will be added soon.",
    qcPhotosTitle: "QC photos",
    qcPhotosDesc: "Live photos of the actual item, taken by the seller.",
    noQcPhotos: "QC photos will appear here once they're added.",
    favoritesTitle: "Your favorites",
    favoritesEmpty: "You don't have any favorite items yet.",
    favoritesEmptyDesc: "Tap the heart icon on an item to add it to your favorites.",
    browseCatalog: "Browse catalog",
  },
};

const LANGUAGES = [
  { code: "pl", label: "Polski", flag: "🇵🇱" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

// -------------------- currency --------------------

// rate = ile jednostek danej waluty za 1 PLN (przybliżone, statyczne kursy)
const CURRENCIES = [
  { code: "PLN", label: "PLN", flag: "🇵🇱", symbol: "zł", rate: 1, position: "after" },
  { code: "EUR", label: "EUR", flag: "🇪🇺", symbol: "€", rate: 0.232, position: "after" },
  { code: "USD", label: "USD", flag: "🇺🇸", symbol: "$", rate: 0.25, position: "before" },
  { code: "CNY", label: "CNY", flag: "🇨🇳", symbol: "¥", rate: 1.8, position: "before" },
];

function formatPrice(pricePln, currencyCode) {
  const c = CURRENCIES.find((x) => x.code === currencyCode) || CURRENCIES[0];
  const converted = pricePln * c.rate;
  const value = c.code === "PLN" ? converted.toFixed(0) : converted.toFixed(2);
  return c.position === "before" ? `${c.symbol}${value}` : `${value} ${c.symbol}`;
}

// -------------------- shipping calculator --------------------
// Realny cennik wysyłki z KakoBuy (podany przez właściciela strony),
// rozliczany w przedziałach co 500g + stałe opłaty dodatkowe.
const SHIPPING_RATE = {
  firstWeightStepPln: 24.05, // za pierwsze 500g
  continuedWeightStepPln: 24.05, // za każde kolejne (rozpoczęte) 500g
  weightStepG: 500,
  carrierProcessingFeePln: 27.37,
  fuelSurchargePln: 16.98,
  operationFeePln: 14.98,
};

// Waga wolumetryczna (kg) = L × W × H (cm) / 8000 — standardowy przelicznik
// stosowany też przez kalkulatory wysyłki KakoBuy.
function volumetricWeightKg(lengthCm, widthCm, heightCm) {
  if (!lengthCm || !widthCm || !heightCm) return 0;
  return (Number(lengthCm) * Number(widthCm) * Number(heightCm)) / 8000;
}

// Rozliczenie wagi w rozpoczętych przedziałach po 500g (tak jak u przewoźnika):
// np. 1g-500g = 1 przedział, 501g-1000g = 2 przedziały, itd.
function estimateShippingPln(weightG, lengthCm, widthCm, heightCm) {
  const actualG = Number(weightG || 0);
  const volG = volumetricWeightKg(lengthCm, widthCm, heightCm) * 1000;
  const billableG = Math.max(actualG, volG);
  const steps = Math.max(1, Math.ceil(billableG / SHIPPING_RATE.weightStepG));
  const weightCost =
    SHIPPING_RATE.firstWeightStepPln + Math.max(0, steps - 1) * SHIPPING_RATE.continuedWeightStepPln;
  const flatFees =
    SHIPPING_RATE.carrierProcessingFeePln + SHIPPING_RATE.fuelSurchargePln + SHIPPING_RATE.operationFeePln;
  return weightCost + flatFees;
}

// Raw shape data per category — no stroke/fill of their own, they inherit
// fill/stroke from the parent <g>, so the same shapes work both as tiny
// category-chip icons (currentColor, 16px) and as the bigger product
// placeholder art (fixed lilac, 24px) without duplicating any paths.
const CATEGORY_ICON_SHAPES = {
  Wszystkie: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  Koszulki: (
    <path d="M8 4 L4 8 L7 11 L8 10 L8 20 L16 20 L16 10 L17 11 L20 8 L16 4 Q14 6 12 6 Q10 6 8 4 Z" />
  ),
  Bluzy: (
    <>
      <path d="M7 4 L10 2 L14 2 L17 4 L17 7 L15 6 L15 20 L9 20 L9 6 L7 7 Z" />
      <path d="M9.5 11 H14.5" />
    </>
  ),
  Kurtki: (
    <>
      <path d="M6 4 L10 2 L12 4 L14 2 L18 4 L18 8 L16 7 L16 20 L14 20 L14 9 L10 9 L10 20 L8 20 L8 7 L6 8 Z" />
      <path d="M12 4 V20" />
    </>
  ),
  Spodnie: <path d="M7 2 H17 L17 7 L15 20 L13 9 L11 20 L9 20 L7 7 Z" />,
  Bielizna: <path d="M5 4 H19 L18 10 Q18 16 12 16 Q6 16 6 10 Z" />,
  Buty: <path d="M2 16 Q5 10 10 11 Q14 9 20 12 Q22 13 22 16 L22 18 L2 18 Z" />,
  Czapki: (
    <>
      <path d="M4 13 Q4 5 12 5 Q20 5 20 13 Z" />
      <path d="M2 13 H12 Q13 13 13 15 L2 15 Z" />
    </>
  ),
  Paski: (
    <>
      <rect x="2" y="10" width="20" height="4" rx="1" />
      <rect x="9" y="8" width="6" height="8" rx="1" />
    </>
  ),
  Okulary: (
    <>
      <circle cx="7" cy="12" r="4" />
      <circle cx="17" cy="12" r="4" />
      <path d="M11 12 H13" />
      <path d="M1 11 L3 10" />
      <path d="M23 11 L21 10" />
    </>
  ),
  Akcesoria: (
    <>
      <path d="M8 9 Q8 5 12 5 Q16 5 16 9 L16 10 L8 10 Z" />
      <path d="M6 10 H18 L17 20 H7 Z" />
    </>
  ),
  Biżuteria: (
    <>
      <path d="M7 4 H17 L21 9 L12 21 L3 9 Z" />
      <path d="M3 9 H21" />
      <path d="M9 4 L12 9 L15 4" />
    </>
  ),
  Elektronika: (
    <>
      <path d="M4 14 V12 Q4 5 12 5 Q20 5 20 12 V14" />
      <rect x="2" y="13" width="4" height="7" rx="2" />
      <rect x="18" y="13" width="4" height="7" rx="2" />
    </>
  ),
  Dekoracje: (
    <>
      <path d="M9 4 H15" />
      <path d="M12 4 V8" />
      <circle cx="12" cy="14" r="6" />
    </>
  ),
};

function CategoryIcon({ name, size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ flexShrink: 0 }}>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {CATEGORY_ICON_SHAPES[name]}
      </g>
    </svg>
  );
}

function ProductImage({ cat, image }) {
  if (image) {
    return (
      <img
        src={image}
        alt=""
        style={{ width: "100%", height: 140, objectFit: "cover", display: "block", background: "#1E0B45" }}
      />
    );
  }
  return (
    <svg viewBox="0 0 48 48" style={{ width: "100%", height: 140 }}>
      <rect x="0" y="0" width="48" height="48" fill="#1E0B45" />
      <svg x="12" y="12" width="24" height="24" viewBox="0 0 24 24" style={{ color: "#A78BFA" }}>
        <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {CATEGORY_ICON_SHAPES[cat]}
        </g>
      </svg>
    </svg>
  );
}

function ProductImageLarge({ cat, image }) {
  if (image) {
    return (
      <img
        src={image}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", background: "#1E0B45" }}
      />
    );
  }
  return (
    <svg viewBox="0 0 48 48" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x="0" y="0" width="48" height="48" fill="#1E0B45" />
      <svg x="10" y="10" width="28" height="28" viewBox="0 0 24 24" style={{ color: "#A78BFA" }}>
        <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {CATEGORY_ICON_SHAPES[cat]}
        </g>
      </svg>
    </svg>
  );
}

function QualityMeter({ value, label }) {
  const filled = Math.max(0, Math.min(10, Math.round(value)));
  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5, fontFamily: "'IBM Plex Mono', monospace" }}>
          {label}
        </span>
        <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace" }}>{value}/10</span>
      </div>
      <div style={{ display: "flex", gap: 3 }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 10,
              background: i < filled ? "#7C3AED" : "#2E1065",
              transition: "background 0.2s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function LanguageSwitcher({ lang, setLang, dark }) {
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <div style={{ position: "relative", zIndex: 40 }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 10px",
          borderRadius: 8,
          border: dark ? "1px solid rgba(167,139,250,0.35)" : "1px solid #2E1065",
          background: dark ? "rgba(21,7,41,0.55)" : "#1E0B45",
          color: "#F3EEFF",
          fontSize: 13,
          cursor: "pointer",
          backdropFilter: dark ? "blur(6px)" : undefined,
          position: "relative",
          zIndex: 41,
        }}
      >
        <span style={{ fontSize: 15, lineHeight: 1 }}>{current.flag}</span>
        {current.label}
        <ChevronDown size={13} color="#8B7CB8" style={{ transform: open ? "rotate(180deg)" : "none" }} />
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 998 }} />
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              right: 0,
              background: "#1E0B45",
              border: "1px solid #2E1065",
              borderRadius: 8,
              overflow: "hidden",
              zIndex: 999,
              minWidth: 140,
            }}
          >
            {LANGUAGES.map((l) => (
              <button
                type="button"
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  width: "100%",
                  padding: "9px 12px",
                  border: "none",
                  background: l.code === lang ? "#2E1065" : "transparent",
                  color: "#F3EEFF",
                  fontSize: 13,
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: 15, lineHeight: 1 }}>{l.flag}</span>
                {l.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CurrencySwitcher({ currency, setCurrency, dark }) {
  const [open, setOpen] = useState(false);
  const current = CURRENCIES.find((c) => c.code === currency);

  return (
    <div style={{ position: "relative", zIndex: 40 }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 10px",
          borderRadius: 8,
          border: dark ? "1px solid rgba(167,139,250,0.35)" : "1px solid #2E1065",
          background: dark ? "rgba(21,7,41,0.55)" : "#1E0B45",
          color: "#F3EEFF",
          fontSize: 13,
          cursor: "pointer",
          backdropFilter: dark ? "blur(6px)" : undefined,
          position: "relative",
          zIndex: 41,
        }}
      >
        <span style={{ fontSize: 15, lineHeight: 1 }}>{current.flag}</span>
        {current.label}
        <ChevronDown size={13} color="#8B7CB8" style={{ transform: open ? "rotate(180deg)" : "none" }} />
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 998 }} />
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              right: 0,
              background: "#1E0B45",
              border: "1px solid #2E1065",
              borderRadius: 8,
              overflow: "hidden",
              zIndex: 999,
              minWidth: 140,
            }}
          >
            {CURRENCIES.map((c) => (
              <button
                type="button"
                key={c.code}
                onClick={() => {
                  setCurrency(c.code);
                  setOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  width: "100%",
                  padding: "9px 12px",
                  border: "none",
                  background: c.code === currency ? "#2E1065" : "transparent",
                  color: "#F3EEFF",
                  fontSize: 13,
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: 15, lineHeight: 1 }}>{c.flag}</span>
                {c.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// -------------------- falling stars background --------------------

function GridTexture() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage:
          "radial-gradient(circle, rgba(167,139,250,0.18) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        backgroundPosition: "-4px -4px",
        maskImage:
          "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0) 100%)",
      }}
    />
  );
}

// Generyczna sylwetka kolekcjonerskiej figurki (nie odwzorowuje żadnego
// konkretnego, zastrzeżonego designu) — jeden z elementów unoszących się
// w tle strony głównej.
function FigureIcon({ size = 48 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: "block" }}>
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5.6" r="3.2" />
        <path d="M12 8.8 V15.5" />
        <path d="M12 10.5 L7.2 9" />
        <path d="M12 10.5 L16.8 9" />
        <path d="M12 15.5 L8.2 21" />
        <path d="M12 15.5 L15.8 21" />
      </g>
    </svg>
  );
}

// Delikatnie unoszące się w tle sylwetki (buty, bluza, czapka, koszulka,
// figurka) — luźno nawiązują do świata streetwearu, bez odwzorowywania
// żadnych konkretnych, zastrzeżonych logo czy wzorów.
const FLOATING_ITEMS = [
  { shape: "Buty", top: "10%", left: "6%", size: 66, duration: 9, delay: 0, rotate: -14 },
  { shape: "Bluzy", top: "64%", left: "5%", size: 74, duration: 11, delay: 1.1, rotate: 9 },
  { shape: "Czapki", top: "16%", left: "85%", size: 52, duration: 8.5, delay: 0.6, rotate: 12 },
  { shape: "Koszulki", top: "68%", left: "88%", size: 58, duration: 10.5, delay: 2, rotate: -10 },
  { shape: "Buty", top: "46%", left: "92%", size: 44, duration: 7.5, delay: 1.8, rotate: 18 },
  { shape: "Figurka", top: "82%", left: "42%", size: 46, duration: 9.5, delay: 0.4, rotate: -6 },
  { shape: "Bluzy", top: "8%", left: "44%", size: 40, duration: 8, delay: 2.4, rotate: -18 },
];

function FloatingBackground() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <style>{`
        @keyframes rf-drift {
          0%, 100% { transform: translateY(0) rotate(var(--rf-rot)); }
          50% { transform: translateY(-18px) rotate(calc(var(--rf-rot) + 5deg)); }
        }
        @media (prefers-reduced-motion: reduce) {
          .rf-float { animation: none !important; }
        }
      `}</style>
      {FLOATING_ITEMS.map((it, i) => (
        <div
          key={i}
          className="rf-float"
          style={{
            position: "absolute",
            top: it.top,
            left: it.left,
            color: "#A78BFA",
            opacity: 0.16,
            "--rf-rot": `${it.rotate}deg`,
            animation: `rf-drift ${it.duration}s ease-in-out ${it.delay}s infinite`,
          }}
        >
          {it.shape === "Figurka" ? <FigureIcon size={it.size} /> : <CategoryIcon name={it.shape} size={it.size} />}
        </div>
      ))}
    </div>
  );
}

function SiteHeader({ t, page, setPage, query, setQuery, currency, setCurrency, lang, setLang, favoritesCount, showSearch = true, onOpenAdmin }) {
  return (
    <header style={{ borderBottom: "1px solid #2E1065", position: "sticky", top: 0, background: "#150729", zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <button
          onClick={() => setPage("home")}
          style={{
            fontWeight: 800,
            fontSize: 19,
            letterSpacing: 0.5,
            fontFamily: "'Big Shoulders Display', 'IBM Plex Sans', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "none",
            border: "none",
            color: "#F3EEFF",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              border: "1.5px solid #7C3AED",
              color: "#7C3AED",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 700,
            }}
          >
            RF
          </div>
          REPZ FINDS
        </button>

        <nav style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            onClick={() => setPage("catalog")}
            style={{
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (page === "catalog" ? "#7C3AED" : "#2E1065"),
              background: page === "catalog" ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {t.catalogNav}
          </button>
          <button
            onClick={() => setPage("favorites")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (page === "favorites" ? "#7C3AED" : "#2E1065"),
              background: page === "favorites" ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <Heart size={13} fill={page === "favorites" ? "#F3EEFF" : "none"} />
            {t.favoritesNav}
            {favoritesCount > 0 && (
              <span
                style={{
                  background: page === "favorites" ? "rgba(255,255,255,0.25)" : "#2E1065",
                  color: "#F3EEFF",
                  fontSize: 11,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: "1px 6px",
                  minWidth: 16,
                  textAlign: "center",
                }}
              >
                {favoritesCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setPage("promo")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (page === "promo" ? "#7C3AED" : "#2E1065"),
              background: page === "promo" ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <Gift size={13} />
            {lang === "pl" ? "Zniżki" : "Deals"}
          </button>
          <button
            onClick={() => setPage("guide")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (page === "guide" ? "#7C3AED" : "#2E1065"),
              background: page === "guide" ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <BookOpen size={13} />
            {lang === "pl" ? "Poradnik" : "Guide"}
          </button>
          <button
            onClick={() => setPage("shipping")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (page === "shipping" ? "#7C3AED" : "#2E1065"),
              background: page === "shipping" ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <Calculator size={13} />
            {lang === "pl" ? "Kalkulator wysyłki" : "Shipping calculator"}
          </button>
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 12px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "transparent",
                color: "#8B7CB8",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Lock size={12} />
              Panel admina
            </button>
          )}
        </nav>

        {showSearch && (
          <div style={{ flex: 1, position: "relative", maxWidth: 380, marginLeft: 12 }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#8B7CB8" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{
                width: "100%",
                padding: "9px 12px 9px 34px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "#1E0B45",
                color: "#F3EEFF",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>
        )}

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <CurrencySwitcher currency={currency} setCurrency={setCurrency} />
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>
      </div>
    </header>
  );
}

function ProductCard({ p, t, currency, isLiked, onToggleLike, onOpen }) {
  return (
    <div
      onClick={() => onOpen(p.id)}
      style={{
        border: "1px solid #2E1065",
        borderRadius: 14,
        background: "#1E0B45",
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
      }}
    >
      {/* Dziurka jak w metce — sygnatura karty produktu */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "1.5px solid rgba(243,238,255,0.55)",
          background: "#150729",
          zIndex: 2,
        }}
      />

      {p.tag && (
        <span
          style={{
            position: "absolute",
            top: 10,
            right: 44,
            border: "1px solid #E4574C",
            color: "#F3EEFF",
            background: "rgba(21,7,41,0.85)",
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: 0.3,
            textTransform: "uppercase",
            padding: "3px 7px",
            borderRadius: 8,
            transform: "rotate(-4deg)",
            zIndex: 1,
          }}
        >
          {t.tags[p.tag]}
        </span>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleLike(p.id);
        }}
        style={{
          position: "absolute",
          top: 8,
          right: 8,
          background: "rgba(21,7,41,0.7)",
          border: "none",
          borderRadius: 8,
          width: 30,
          height: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 1,
        }}
      >
        <Heart size={14} fill={isLiked ? "#A78BFA" : "none"} color="#A78BFA" />
      </button>

      <ProductImage cat={p.cat} image={p.image} />

      {/* Linia perforacji — odrywana metka */}
      <div
        style={{
          borderTop: "1px dashed #2E1065",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -4,
            left: -1,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#150729",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -4,
            right: -1,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#150729",
          }}
        />
      </div>

      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontSize: 11, color: "#8B7CB8", margin: "0 0 3px", textTransform: "uppercase", letterSpacing: 0.5, fontFamily: "'IBM Plex Mono', monospace" }}>
          {p.brand}
        </p>
        <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 10px" }}>{p.name}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700, fontSize: 15, fontFamily: "'IBM Plex Mono', monospace" }}>{formatPrice(p.price, currency)}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(p.id);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              background: "#7C3AED",
              color: "#150729",
              border: "none",
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <ExternalLink size={13} />
            {t.view}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetailPage({ product, t, lang, currency, setCurrency, setLang, isLiked, onToggleLike, onBack, favoritesCount, page, setPage, query, setQuery, onOpenAdmin }) {
  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <SiteHeader
        t={t}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
        favoritesCount={favoritesCount}
        showSearch={false}
        onOpenAdmin={onOpenAdmin}
      />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px 64px" }}>
        <button
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "none",
            border: "none",
            color: "#A78BFA",
            fontSize: 13,
            cursor: "pointer",
            padding: 0,
            marginBottom: 22,
          }}
        >
          <ArrowRight size={14} style={{ transform: "rotate(180deg)" }} />
          {t.backToCatalog}
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 420px) 1fr", gap: 36 }}>
          {/* Photo */}
          <div>
            {product.tag && (
              <span
                style={{
                  display: "inline-block",
                  marginBottom: 10,
                  background: "#7C3AED",
                  color: "#F3EEFF",
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: 8,
                }}
              >
                {t.tags[product.tag]}
              </span>
            )}
            <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #2E1065", aspectRatio: "1 / 1" }}>
              <ProductImageLarge cat={product.cat} image={product.image} />
            </div>
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <p style={{ fontSize: 12, color: "#8B7CB8", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5 }}>
                {product.brand}
              </p>
              <h1 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 800, margin: 0 }}>{product.name}</h1>
              <p style={{ fontSize: 26, fontWeight: 700, margin: "14px 0 0" }}>
                {formatPrice(product.price, currency)}
              </p>
            </div>

            <QualityMeter value={product.quality} label={t.quality} />

            <button
              onClick={() => onToggleLike(product.id)}
              style={{
                alignSelf: "flex-start",
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: isLiked ? "#7C3AED" : "transparent",
                color: "#F3EEFF",
                border: "1px solid " + (isLiked ? "#7C3AED" : "#2E1065"),
                borderRadius: 8,
                padding: "10px 18px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <Heart size={15} fill={isLiked ? "#F3EEFF" : "none"} />
              {isLiked ? t.removeFromFavorites : t.addToFavorites}
            </button>

            <div>
              <p style={{ fontSize: 12, color: "#8B7CB8", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 0.5 }}>
                {t.productLink}
              </p>
              {product.link ? (
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#F3EEFF",
                    background: "#1E0B45",
                    border: "1px solid #2E1065",
                    borderRadius: 8,
                    padding: "9px 14px",
                    fontSize: 13,
                    textDecoration: "none",
                  }}
                >
                  <ExternalLink size={14} />
                  {t.openLink}
                </a>
              ) : (
                <p
                  style={{
                    fontSize: 13,
                    color: "#8B7CB8",
                    border: "1px dashed #2E1065",
                    borderRadius: 8,
                    padding: "10px 14px",
                    margin: 0,
                  }}
                >
                  {t.noLinkYet}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* QC Photos */}
        <div style={{ marginTop: 44 }}>
          <p style={{ fontSize: 12, color: "#8B7CB8", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: 0.5 }}>
            {t.qcPhotosTitle}
          </p>
          <p style={{ fontSize: 13, color: "#B9A9DE", margin: "0 0 16px" }}>{t.qcPhotosDesc}</p>

          {product.qcPhotos && product.qcPhotos.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
              {product.qcPhotos.map((src, i) => (
                <div key={i} style={{ borderRadius: 8, overflow: "hidden", border: "1px solid #2E1065", aspectRatio: "1 / 1" }}>
                  <img src={src} alt={`${product.name} QC ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
                gap: 12,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: "1 / 1",
                    borderRadius: 8,
                    border: "1px dashed #2E1065",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4B3A7A",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="8.5" cy="10" r="1.5" />
                    <path d="M21 15 L16 10 L5 19" />
                  </svg>
                </div>
              ))}
            </div>
          )}
          {(!product.qcPhotos || product.qcPhotos.length === 0) && (
            <p style={{ fontSize: 12, color: "#4B3A7A", marginTop: 10 }}>{t.noQcPhotos}</p>
          )}
        </div>
      </main>
    </div>
  );
}

function FavoritesPage({ t, lang, setLang, currency, setCurrency, page, setPage, query, setQuery, likes, toggleLike, onOpen, products, onOpenAdmin }) {
  const favoriteProducts = products.filter((p) => likes.includes(p.id));

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <SiteHeader
        t={t}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
        favoritesCount={likes.length}
        showSearch={false}
        onOpenAdmin={onOpenAdmin}
      />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 24px 64px" }}>
        <h1 style={{ fontWeight: 800, fontSize: "clamp(24px, 3.5vw, 32px)", margin: "0 0 24px" }}>{t.favoritesTitle}</h1>

        {favoriteProducts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", border: "1px dashed #2E1065", borderRadius: 14 }}>
            <Heart size={28} color="#4B3A7A" style={{ marginBottom: 14 }} />
            <p style={{ fontSize: 15, fontWeight: 600, margin: "0 0 6px" }}>{t.favoritesEmpty}</p>
            <p style={{ fontSize: 13, color: "#8B7CB8", margin: "0 0 20px" }}>{t.favoritesEmptyDesc}</p>
            <button
              onClick={() => setPage("catalog")}
              style={{
                background: "#7C3AED",
                color: "#F3EEFF",
                border: "none",
                borderRadius: 8,
                padding: "10px 20px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {t.browseCatalog}
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {favoriteProducts.map((p) => (
              <ProductCard key={p.id} p={p} t={t} currency={currency} isLiked={likes.includes(p.id)} onToggleLike={toggleLike} onOpen={onOpen} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function PromoPage({ t, lang, setLang, currency, setCurrency, page, setPage, query, setQuery, onOpenAdmin }) {
  const [copied, setCopied] = useState(false);
  const isPl = lang === "pl";

  const copyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(KAKOBUY_REF_CODE).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <SiteHeader
        t={t}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
        favoritesCount={0}
        showSearch={false}
        onOpenAdmin={onOpenAdmin}
      />

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 64px" }}>
        <p style={{ color: "#C9B8FF", fontSize: 12, letterSpacing: 1.5, marginBottom: 8, textTransform: "uppercase" }}>
          {isPl ? "Zniżki i kod polecający" : "Deals & referral code"}
        </p>
        <h1 style={{ fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", margin: "0 0 12px" }}>
          {isPl ? "Załóż konto na KakoBuy i zaoszczędź" : "Sign up on KakoBuy and save"}
        </h1>
        <p style={{ color: "#B9A9DE", fontSize: 15, maxWidth: 560, marginBottom: 32, lineHeight: 1.6 }}>
          {isPl
            ? "KakoBuy to jeden z najlepszych agentów zakupowych — najniższe koszty wysyłki, szybka realizacja i solidna obsługa. Załóż konto z naszym kodem, a wesprzesz przy okazji rozwój tej strony — bez żadnych dodatkowych kosztów po Twojej stronie."
            : "KakoBuy is one of the best shopping agents out there — lowest shipping costs, fast processing and solid support. Sign up with our code and you'll also support this site at no extra cost to you."}
        </p>

        {/* Karta z kodem */}
        <div
          style={{
            border: "1px solid #7C3AED",
            borderRadius: 14,
            padding: 24,
            background: "linear-gradient(135deg, #2E1065 0%, #1E0B45 100%)",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <p style={{ color: "#B9A9DE", fontSize: 12, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 6px" }}>
                {isPl ? "Kod promocyjny" : "Promo code"}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>{KAKOBUY_REF_CODE}</span>
                <button
                  onClick={copyCode}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: copied ? "#22C55E" : "#7C3AED",
                    color: "#F3EEFF",
                    border: "none",
                    borderRadius: 8,
                    padding: "6px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? (isPl ? "Skopiowano" : "Copied") : isPl ? "Kopiuj" : "Copy"}
                </button>
              </div>
              <p style={{ color: "#F3EEFF", fontSize: 14, marginTop: 10, fontWeight: 600 }}>
                {isPl ? KAKOBUY_PROMO[0].desc_pl : KAKOBUY_PROMO[0].desc_en}
              </p>
            </div>
            <a
              href={KAKOBUY_REF_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#7C3AED",
                color: "#F3EEFF",
                borderRadius: 10,
                padding: "12px 20px",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              {isPl ? "Załóż konto na KakoBuy" : "Create a KakoBuy account"}
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Bonus za samą rejestrację */}
        <div style={{ border: "1px solid #2E1065", borderRadius: 14, padding: 24, marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 14px" }}>
            {isPl ? "Bonus za samą rejestrację" : "Sign-up bonus"}
          </p>
          <p style={{ fontSize: 14, color: "#F3EEFF", lineHeight: 1.6, margin: "0 0 8px" }}>
            {isPl
              ? "Poza kodem MARCELO, samo założenie nowego konta na KakoBuy odblokowuje dodatkowy pakiet powitalny — zwykle kilka osobnych kuponów na wysyłkę, każdy z innym progiem minimalnym i terminem ważności (nie jedna kwota do wykorzystania od razu)."
              : "On top of the MARCELO code, simply creating a new KakoBuy account unlocks a separate welcome package — usually several individual shipping coupons, each with its own minimum spend and expiry date (not one lump sum you can use right away)."}
          </p>
          <p style={{ fontSize: 13, color: "#B9A9DE", lineHeight: 1.6, margin: 0 }}>
            {isPl
              ? "Dokładne wartości i progi zmieniają się dość często, więc zamiast podawać tu liczbę, która może być już nieaktualna — sprawdź je sam po zalogowaniu w: Centrum użytkownika → Portfel → Kupony."
              : "Exact values and thresholds change fairly often, so instead of quoting a number here that could go stale — check them yourself after logging in under: User Center → Wallet → Coupons."}
          </p>
        </div>

        {/* Jak skorzystać */}
        <div style={{ border: "1px solid #2E1065", borderRadius: 14, padding: 24, marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 14px" }}>
            {isPl ? "Jak skorzystać" : "How to redeem"}
          </p>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "#F3EEFF" }}>
            <li>{isPl ? "Kliknij „Załóż konto na KakoBuy” powyżej." : "Click “Create a KakoBuy account” above."}</li>
            <li>{isPl ? "Zarejestruj się (mail lub Google)." : "Register (email or Google)."}</li>
            <li>
              {isPl
                ? `Przy pierwszym zamówieniu wpisz kod ${KAKOBUY_REF_CODE} w polu kodu promocyjnego / poleceń w koszyku.`
                : `At checkout on your first order, enter the code ${KAKOBUY_REF_CODE} in the promo/referral code field.`}
            </li>
            <li>{isPl ? "Zniżka nalicza się automatycznie od zamówienia." : "The discount is applied automatically to your order."}</li>
          </ol>
        </div>

        <p style={{ color: "#6B5A99", fontSize: 12, lineHeight: 1.6 }}>
          {isPl
            ? "Link jest linkiem polecającym — jeśli z niego skorzystasz, możemy otrzymać drobną prowizję od KakoBuy. Nie wpływa to na cenę Twoich zamówień."
            : "This is a referral link — if you use it, we may receive a small commission from KakoBuy. It does not affect the price of your orders."}
        </p>
      </main>
    </div>
  );
}

// Treść poradnika — krok po kroku, PL i EN. Trzymane jako dane, żeby
// łatwo było coś dopisać/poprawić bez grzebania w JSX niżej.
const GUIDE_STEPS = [
  {
    title_pl: "Załóż konto na KakoBuy",
    title_en: "Create a KakoBuy account",
    text_pl: "Zarejestruj się przez nasz {{LINK}} — jeśli z niego skorzystasz, dostaniesz dodatkowo -100¥ na pierwsze zamówienie z kodem MARCELO, otrzymasz też pakiet kuponów powitalnych o łącznej wartości 3000¥.",
    text_en: "Sign up through our {{LINK}} — if you use it, you'll also get -100¥ off your first order with code MARCELO, plus a welcome coupon bundle worth 3000¥ in total.",
    link: true,
  },
  {
    title_pl: "Znajdź przedmiot, który chcesz zamówić",
    title_en: "Find the item you want to order",
    text_pl:
      "Przeglądaj katalog na naszej stronie i wybierz przedmiot, który Ci się podoba — to najprostszy sposób, żeby mieć pewność, że kupujesz coś sprawdzonego.",
    text_en:
      "Browse our catalog and pick the item you like — the simplest way to make sure you're buying something already vetted.",
  },
  {
    title_pl: "Sprawdź wariant, rozmiar i dodaj do koszyka",
    title_en: "Check the variant, size and add to cart",
    text_pl:
      "Na stronie produktu wybierz kolor/rozmiar (rozmiarówka chińska bywa inna niż europejska — sprawdź tabelę rozmiarów albo zapytaj sprzedawcę przez czat, jeśli nie masz pewności). Dodaj do koszyka KakoBuy.",
    text_en:
      "On the product page pick the color/size (Chinese sizing often differs from EU sizing — check the size chart or message the seller via chat if unsure). Add it to your KakoBuy cart.",
  },
  {
    title_pl: "Opłać zamówienie",
    title_en: "Pay for the order",
    text_pl:
      "Przejdź do koszyka i opłać zamówienie (karta, PayPal lub inne dostępne metody zależnie od regionu). To jest płatność za sam przedmiot — koszty wysyłki z Chin do Ciebie płacisz osobno, w późniejszym kroku.",
    text_en:
      "Go to your cart and pay for the order (card, PayPal or other methods depending on your region). This only pays for the item itself — international shipping is a separate payment later.",
  },
  {
    title_pl: "Poczekaj na magazyn i sprawdź zdjęcia QC",
    title_en: "Wait for the warehouse and check the QC photos",
    text_pl:
      "Sprzedawca wysyła przedmiot do magazynu KakoBuy w Chinach — to zwykle 2-7 dni. Gdy paczka dotrze, magazyn od razu robi zdjęcia QC (metki, szwy, detale z bliska) i status zamówienia zmieni się na „w magazynie”. To kluczowy moment przy repach — dokładnie obejrzyj zdjęcia, zanim zapakujesz przedmiot do wysyłki, żeby odrzucić towar ze złej partii zanim zapłacisz za shipping.",
    text_en:
      "The seller ships the item to KakoBuy's warehouse in China — usually 2-7 days. As soon as the parcel arrives, the warehouse automatically takes QC photos (close-ups of tags, stitching, details) and the order status changes to “in warehouse”. This is the key moment for reps — check the photos carefully before you ship it out, so you can reject a bad batch before paying for shipping.",
  },
  {
    title_pl: "Skonsoliduj paczki (opcjonalnie)",
    title_en: "Consolidate parcels (optional)",
    text_pl:
      "Jeśli zamawiasz kilka rzeczy naraz, możesz połączyć je w magazynie w jedną paczkę przed wysyłką — zwykle wychodzi taniej niż wysyłanie osobno. Poczekaj, aż wszystkie przedmioty dotrą do magazynu, zanim to zrobisz.",
    text_en:
      "If you're ordering multiple items, you can combine them in the warehouse into a single parcel before shipping — usually cheaper than shipping separately. Wait until all items have arrived at the warehouse first.",
  },
  {
    title_pl: "Wybierz linię wysyłkową i opłać shipping",
    title_en: "Choose a shipping line and pay for it",
    text_pl:
      "Wybierz sposób wysyłki międzynarodowej — dostępne linie różnią się ceną i czasem dostawy (szybsze są droższe). Sprawdź limity wagi/rozmiaru i ewentualne ograniczenia na dany kraj. Opłać wysyłkę.",
    text_en:
      "Choose an international shipping line — available options differ in price and delivery time (faster = pricier). Check weight/size limits and any restrictions for your country, then pay for shipping.",
  },
  {
    title_pl: "Śledź paczkę i odbierz",
    title_en: "Track the parcel and receive it",
    text_pl:
      "Po nadaniu dostaniesz numer śledzenia. Czas dostawy zależy od wybranej linii i kraju docelowego — może to być od kilku dni do kilku tygodni.",
    text_en:
      "Once shipped, you'll get a tracking number. Delivery time depends on the line and destination country — anywhere from a few days to a few weeks.",
  },
];

const GUIDE_TIPS_PL = [
  "Nie zamawiaj opakowań butów — jeśli komuś na nich zależy, poproś sprzedawcę, żeby złożył karton.",
  "Przed wysyłką zrób wstępne ważenie paczki na KakoBuy.",
  "W miarę możliwości zawsze wybieraj wysyłkę DHL lub ETL — to najbezpieczniejsze, najszybsze i najbardziej sprawdzone linie dostawy.",
];
const GUIDE_TIPS_EN = [
  "Don't order shoe boxes — if you care about having one, ask the seller to fold the box flat instead.",
  "Do a preliminary weigh-in of your parcel on KakoBuy before shipping.",
  "Whenever possible, always ship with DHL or ETL — they're the safest, fastest and most reliable shipping lines.",
];

// Zamienia token {{LINK}} w treści kroku na klikalne słowo "LINK"
// prowadzące do naszego linku polecającego KakoBuy.
function renderStepText(text, hasLink) {
  if (!hasLink || !text.includes("{{LINK}}")) return text;
  const [before, after] = text.split("{{LINK}}");
  return (
    <>
      {before}
      <a
        href={KAKOBUY_REF_LINK}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#A78BFA", fontWeight: 700, textDecoration: "underline" }}
      >
        LINK
      </a>
      {after}
    </>
  );
}

function GuidePage({ t, lang, setLang, currency, setCurrency, page, setPage, query, setQuery, onOpenAdmin }) {
  const isPl = lang === "pl";

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <SiteHeader
        t={t}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
        favoritesCount={0}
        showSearch={false}
        onOpenAdmin={onOpenAdmin}
      />

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 64px" }}>
        <p style={{ color: "#C9B8FF", fontSize: 12, letterSpacing: 1.5, marginBottom: 8, textTransform: "uppercase" }}>
          {isPl ? "Poradnik krok po kroku" : "Step-by-step guide"}
        </p>
        <h1 style={{ fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", margin: "0 0 12px" }}>
          {isPl ? "Jak zamówić przedmiot z KakoBuy" : "How to order from KakoBuy"}
        </h1>
        <p style={{ color: "#B9A9DE", fontSize: 15, maxWidth: 560, marginBottom: 32, lineHeight: 1.6 }}>
          {isPl
            ? "Od założenia konta aż po odebraną paczkę — cały proces w dziewięciu krokach."
            : "From creating an account to the delivered parcel — the whole process in nine steps."}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
          {GUIDE_STEPS.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 16,
                border: "1px solid #2E1065",
                borderRadius: 14,
                padding: 20,
                background: "#1E0B45",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  background: "#7C3AED",
                  color: "#F3EEFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                {i + 1}
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: 15, margin: "0 0 6px" }}>{isPl ? s.title_pl : s.title_en}</p>
                <p style={{ color: "#B9A9DE", fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                  {renderStepText(isPl ? s.text_pl : s.text_en, s.link)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Szybkie porady */}
        <div style={{ border: "1px solid #7C3AED", borderRadius: 14, padding: 24, marginBottom: 20, background: "linear-gradient(135deg, #2E1065 0%, #1E0B45 100%)" }}>
          <p style={{ fontSize: 13, color: "#C9B8FF", textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 14px", fontWeight: 700 }}>
            {isPl ? "Szybkie porady" : "Quick tips"}
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#F3EEFF" }}>
            {(isPl ? GUIDE_TIPS_PL : GUIDE_TIPS_EN).map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setPage("promo")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#7C3AED",
            color: "#F3EEFF",
            border: "none",
            borderRadius: 10,
            padding: "12px 20px",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <Gift size={15} />
          {isPl ? "Zobacz kod i zniżki" : "See code & deals"}
        </button>
      </main>
    </div>
  );
}

function ShippingCalculatorPage({ t, lang, setLang, currency, setCurrency, page, setPage, query, setQuery, onOpenAdmin }) {
  const isPl = lang === "pl";
  const [weight, setWeight] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const weightValid = Number(weight) > 0;
  const volKg = useMemo(() => volumetricWeightKg(length, width, height), [length, width, height]);
  const breakdown = useMemo(() => {
    if (!weightValid) return null;
    const actualG = Number(weight || 0);
    const volG = volKg * 1000;
    const billableG = Math.max(actualG, volG);
    const steps = Math.max(1, Math.ceil(billableG / SHIPPING_RATE.weightStepG));
    const weightCost =
      SHIPPING_RATE.firstWeightStepPln + Math.max(0, steps - 1) * SHIPPING_RATE.continuedWeightStepPln;
    const flatFees =
      SHIPPING_RATE.carrierProcessingFeePln + SHIPPING_RATE.fuelSurchargePln + SHIPPING_RATE.operationFeePln;
    return { steps, weightCost, total: weightCost + flatFees };
  }, [weight, volKg, weightValid]);

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #2E1065",
    background: "#1E0B45",
    color: "#F3EEFF",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  };
  const labelStyle = { fontSize: 12, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6 };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <SiteHeader
        t={t}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        currency={currency}
        setCurrency={setCurrency}
        lang={lang}
        setLang={setLang}
        favoritesCount={0}
        showSearch={false}
        onOpenAdmin={onOpenAdmin}
      />

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 64px" }}>
        <p style={{ color: "#C9B8FF", fontSize: 12, letterSpacing: 1.5, marginBottom: 8, textTransform: "uppercase" }}>
          {isPl ? "Kalkulator wysyłki" : "Shipping calculator"}
        </p>
        <h1 style={{ fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", margin: "0 0 12px" }}>
          {isPl ? "Oszacuj koszt wysyłki z KakoBuy" : "Estimate your KakoBuy shipping cost"}
        </h1>
        <p style={{ color: "#B9A9DE", fontSize: 15, maxWidth: 560, marginBottom: 32, lineHeight: 1.6 }}>
          {isPl
            ? "Podaj wagę paczki (i opcjonalnie wymiary), żeby zobaczyć szacowany koszt wysyłki."
            : "Enter the parcel weight (and optionally its dimensions) to see the estimated shipping cost."}
        </p>

        {/* Formularz */}
        <div style={{ border: "1px solid #2E1065", borderRadius: 14, padding: 24, marginBottom: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>{isPl ? "Waga (g) *" : "Weight (g) *"}</label>
            <input
              type="number"
              min="0"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={isPl ? "np. 800" : "e.g. 800"}
              style={inputStyle}
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
            <div>
              <label style={labelStyle}>{isPl ? "Długość (cm) — opcjonalnie" : "Length (cm) — optional"}</label>
              <input type="number" min="0" value={length} onChange={(e) => setLength(e.target.value)} placeholder="0" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>{isPl ? "Szerokość (cm) — opcjonalnie" : "Width (cm) — optional"}</label>
              <input type="number" min="0" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="0" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>{isPl ? "Wysokość (cm) — opcjonalnie" : "Height (cm) — optional"}</label>
              <input type="number" min="0" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="0" style={inputStyle} />
            </div>
          </div>
          {volKg > 0 && (
            <p style={{ color: "#6B5A99", fontSize: 12, marginTop: 12, marginBottom: 0 }}>
              {isPl
                ? `Waga wolumetryczna z podanych wymiarów: ~${volKg.toFixed(2)} kg (liczona jako większa z wagi rzeczywistej i wolumetrycznej).`
                : `Volumetric weight from these dimensions: ~${volKg.toFixed(2)} kg (billing uses the greater of actual and volumetric weight).`}
            </p>
          )}
        </div>

        {/* Wynik */}
        {!weightValid && (
          <p style={{ color: "#8B7CB8", fontSize: 14, textAlign: "center", padding: "20px 0" }}>
            {isPl ? "Wpisz wagę paczki, żeby zobaczyć szacowany koszt." : "Enter the parcel weight to see the estimated cost."}
          </p>
        )}
        {breakdown !== null && (
          <div
            style={{
              border: "1px solid #7C3AED",
              borderRadius: 14,
              padding: 24,
              background: "linear-gradient(135deg, #2E1065 0%, #1E0B45 100%)",
              marginBottom: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
              <p style={{ fontWeight: 700, fontSize: 16, margin: 0 }}>{isPl ? "Szacowany koszt wysyłki" : "Estimated shipping cost"}</p>
              <p style={{ fontSize: 30, fontWeight: 800, margin: 0, whiteSpace: "nowrap" }}>~{formatPrice(breakdown.total, currency)}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#B9A9DE" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>
                  {isPl
                    ? `Waga (${breakdown.steps} × 500g)`
                    : `Weight (${breakdown.steps} × 500g)`}
                </span>
                <span>{formatPrice(breakdown.weightCost, currency)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{isPl ? "Opłata za obsługę przewoźnika" : "Carrier processing fee"}</span>
                <span>{formatPrice(SHIPPING_RATE.carrierProcessingFeePln, currency)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{isPl ? "Dopłata paliwowa" : "Fuel surcharge"}</span>
                <span>{formatPrice(SHIPPING_RATE.fuelSurchargePln, currency)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{isPl ? "Opłata operacyjna" : "Operation fee"}</span>
                <span>{formatPrice(SHIPPING_RATE.operationFeePln, currency)}</span>
              </div>
            </div>
          </div>
        )}

        <p style={{ color: "#6B5A99", fontSize: 12, lineHeight: 1.6 }}>
          {isPl
            ? "Podana kwota to wyliczenie na podstawie naszego cennika wysyłki i nie uwzględnia bieżących promocji ani kuponów. Realną cenę zobaczysz zawsze w koszyku KakoBuy po dodaniu paczki do wysyłki."
            : "This figure is calculated from our shipping price list and doesn't account for current promotions or coupons. The real price is always shown in your KakoBuy cart once the parcel is ready to ship."}
        </p>

        <p style={{ color: "#453A66", fontSize: 9, lineHeight: 1.5, marginTop: 12 }}>
          {isPl
            ? "Istnieje szansa na niedokładność wyliczenia rzędu +/- 5%."
            : "This estimate may be inaccurate by roughly +/- 5%."}
        </p>
      </main>
    </div>
  );
}

function AdminGateModal({ onClose, onUnlock }) {
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (pwd === ADMIN_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(11,3,24,0.75)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
        padding: 20,
      }}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        style={{
          width: "100%",
          maxWidth: 320,
          background: "#1E0B45",
          border: "1px solid #2E1065",
          borderRadius: 14,
          padding: 24,
          fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
          color: "#F3EEFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Lock size={16} color="#A78BFA" />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Panel admina</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: "none", border: "none", color: "#8B7CB8", cursor: "pointer", padding: 4 }}
          >
            <X size={16} />
          </button>
        </div>

        <input
          type="password"
          autoFocus
          value={pwd}
          onChange={(e) => {
            setPwd(e.target.value);
            setError(false);
          }}
          placeholder="Hasło"
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid " + (error ? "#E4574C" : "#2E1065"),
            background: "#150729",
            color: "#F3EEFF",
            fontSize: 14,
            outline: "none",
            marginBottom: error ? 8 : 16,
            boxSizing: "border-box",
          }}
        />
        {error && (
          <p style={{ color: "#F3A3A3", fontSize: 12, margin: "0 0 12px" }}>Nieprawidłowe hasło.</p>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            background: "#7C3AED",
            color: "#F3EEFF",
            border: "none",
            borderRadius: 8,
            padding: "10px 0",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Wejdź
        </button>
      </form>
    </div>
  );
}

const ADMIN_CATEGORY_OPTIONS = CATEGORY_KEYS.filter((c) => c !== "Wszystkie");

function AdminPage({ onBack, onLogout, onAddProduct, onUpdateProduct, onDeleteProduct, recentlyAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState(ADMIN_CATEGORY_OPTIONS[0]);
  const [brand, setBrand] = useState("");
  const [quality, setQuality] = useState(7);
  const [image, setImage] = useState("");
  const [link, setLink] = useState("");
  const [qcPhotosText, setQcPhotosText] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [listFilterCat, setListFilterCat] = useState("Wszystkie");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Import z linku (KakoBuy itp.)
  const [kakoUrl, setKakoUrl] = useState("");
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [fetchedImages, setFetchedImages] = useState([]);
  const [mainImageIdx, setMainImageIdx] = useState(null);
  const [qcImageIdxs, setQcImageIdxs] = useState(new Set());

  const fetchFromLink = async () => {
    if (!kakoUrl.trim()) return;
    setFetchLoading(true);
    setFetchError("");
    setFetchedImages([]);
    setMainImageIdx(null);
    setQcImageIdxs(new Set());
    try {
      const res = await fetch(`/api/fetch-product?url=${encodeURIComponent(kakoUrl.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Nie udało się pobrać danych.");
      if (data.name) setName(data.name);
      if (data.price) setPrice(String(data.price));
      if (!link) setLink(kakoUrl.trim());
      if (data.images && data.images.length) {
        setFetchedImages(data.images);
        setMainImageIdx(0);
      } else {
        setFetchError("Pobrano dane, ale nie znaleziono zdjęć — dodaj je ręcznie.");
      }
    } catch (err) {
      setFetchError(err.message || "Coś poszło nie tak.");
    } finally {
      setFetchLoading(false);
    }
  };

  const toggleQcImage = (i) => {
    setQcImageIdxs((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const applyPickedImages = () => {
    if (mainImageIdx !== null && fetchedImages[mainImageIdx]) {
      setImage(fetchedImages[mainImageIdx]);
    }
    const qcUrls = [...qcImageIdxs]
      .filter((i) => i !== mainImageIdx)
      .map((i) => fetchedImages[i])
      .filter(Boolean);
    if (qcUrls.length) {
      setQcPhotosText((prev) => (prev ? prev + "\n" : "") + qcUrls.join("\n"));
    }
    setFetchedImages([]);
    setKakoUrl("");
  };

  const canSubmit = name.trim() && price !== "" && brand.trim();
  const isEditing = editingId !== null;

  const resetForm = () => {
    setName("");
    setPrice("");
    setCat(ADMIN_CATEGORY_OPTIONS[0]);
    setBrand("");
    setQuality(7);
    setImage("");
    setLink("");
    setQcPhotosText("");
    setEditingId(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setName(p.name);
    setPrice(String(p.price));
    setCat(p.cat);
    setBrand(p.brand);
    setQuality(p.quality);
    setImage(p.image || "");
    setLink(p.link || "");
    setQcPhotosText((p.qcPhotos || []).join("\n"));
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    resetForm();
  };

  const handleDelete = (id) => {
    onDeleteProduct(id);
    if (id === editingId) resetForm();
    setConfirmDeleteId(null);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    const qcPhotos = qcPhotosText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const data = {
      name: name.trim(),
      brand: brand.trim(),
      cat,
      price: Number(price),
      quality: Number(quality),
      image: image.trim(),
      link: link.trim(),
      qcPhotos,
    };
    if (isEditing) {
      onUpdateProduct(editingId, data);
    } else {
      onAddProduct(data);
    }
    resetForm();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2500);
  };

  const listFilteredProducts = useMemo(() => {
    if (listFilterCat === "Wszystkie") return recentlyAdded;
    return recentlyAdded.filter((p) => p.cat === listFilterCat);
  }, [recentlyAdded, listFilterCat]);

  const listCategoryCounts = useMemo(() => {
    const counts = {};
    recentlyAdded.forEach((p) => {
      counts[p.cat] = (counts[p.cat] || 0) + 1;
    });
    return counts;
  }, [recentlyAdded]);

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #2E1065",
    background: "#1E0B45",
    color: "#F3EEFF",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  };
  const labelStyle = { fontSize: 12, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6 };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
      <header style={{ borderBottom: "1px solid #2E1065" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
          <Lock size={16} color="#A78BFA" />
          <span style={{ fontWeight: 800, fontSize: 15 }}>Panel admina</span>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button
              onClick={onBack}
              style={{
                background: "transparent",
                color: "#F3EEFF",
                border: "1px solid #2E1065",
                borderRadius: 8,
                padding: "7px 12px",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              Wróć do strony
            </button>
            <button
              onClick={onLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "transparent",
                color: "#F3A3A3",
                border: "1px solid #4A1F1F",
                borderRadius: 8,
                padding: "7px 12px",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              <LogOut size={13} />
              Wyloguj
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 24px 64px" }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 4px" }}>
          {isEditing ? "Edytuj przedmiot" : "Dodaj nowy przedmiot"}
        </h1>
        <p style={{ fontSize: 13, color: "#8B7CB8", margin: "0 0 24px" }}>
          {isEditing
            ? "Zmiany zapiszą się od razu w katalogu i na podstronie przedmiotu, dla każdego kto otworzy tę stronę."
            : "Przedmiot pojawi się od razu w katalogu i na jego podstronie, dla każdego kto otworzy tę stronę."}
        </p>

        {/* Import z linku (KakoBuy itp.) */}
        {!isEditing && (
          <div
            style={{
              border: "1px solid #2E1065",
              borderRadius: 10,
              padding: 16,
              marginBottom: 24,
              background: "#1E0B45",
            }}
          >
            <label style={labelStyle}>Wklej link do produktu (KakoBuy)</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                style={{ ...inputStyle, flex: 1 }}
                value={kakoUrl}
                onChange={(e) => setKakoUrl(e.target.value)}
                placeholder="https://kakobuy.com/item/details?url=..."
              />
              <button
                type="button"
                onClick={fetchFromLink}
                disabled={fetchLoading || !kakoUrl.trim()}
                style={{
                  background: fetchLoading ? "#4B3A7A" : "#7C3AED",
                  color: "#F3EEFF",
                  border: "none",
                  borderRadius: 8,
                  padding: "0 16px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: fetchLoading ? "wait" : "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {fetchLoading ? "Pobieram…" : "Pobierz dane"}
              </button>
            </div>

            {fetchError && (
              <p style={{ color: "#F3A3A3", fontSize: 12, marginTop: 8 }}>{fetchError}</p>
            )}

            {fetchedImages.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <p style={{ fontSize: 12, color: "#8B7CB8", margin: "0 0 8px" }}>
                  Kliknij zdjęcie, by ustawić je jako <b>główne</b>. Zaznacz checkboxem te, które mają iść do <b>QC</b>.
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))",
                    gap: 8,
                  }}
                >
                  {fetchedImages.map((url, i) => (
                    <div
                      key={i}
                      onClick={() => setMainImageIdx(i)}
                      style={{
                        position: "relative",
                        border: i === mainImageIdx ? "2px solid #7C3AED" : "1px solid #2E1065",
                        borderRadius: 8,
                        overflow: "hidden",
                        cursor: "pointer",
                        aspectRatio: "1 / 1",
                        background: "#150729",
                      }}
                    >
                      <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      {i === mainImageIdx && (
                        <span
                          style={{
                            position: "absolute",
                            top: 4,
                            left: 4,
                            background: "#7C3AED",
                            color: "#F3EEFF",
                            fontSize: 9,
                            fontWeight: 700,
                            padding: "2px 5px",
                            borderRadius: 4,
                          }}
                        >
                          GŁÓWNE
                        </span>
                      )}
                      <label
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          position: "absolute",
                          bottom: 4,
                          right: 4,
                          display: "flex",
                          alignItems: "center",
                          gap: 3,
                          background: "rgba(21,7,41,0.85)",
                          borderRadius: 4,
                          padding: "2px 5px",
                          fontSize: 9,
                          color: "#F3EEFF",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={qcImageIdxs.has(i)}
                          onChange={() => toggleQcImage(i)}
                          style={{ margin: 0 }}
                        />
                        QC
                      </label>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={applyPickedImages}
                  style={{
                    marginTop: 10,
                    background: "#7C3AED",
                    color: "#F3EEFF",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 14px",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Użyj wybranych zdjęć
                </button>
              </div>
            )}
          </div>
        )}

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={labelStyle}>Nazwa przedmiotu</label>
            <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="np. Runner 90" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={labelStyle}>Cena (PLN)</label>
              <input style={inputStyle} type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="299" />
            </div>
            <div>
              <label style={labelStyle}>Firma / marka</label>
              <input style={inputStyle} value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="np. Marka A" />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Kategoria</label>
            <select style={{ ...inputStyle, cursor: "pointer" }} value={cat} onChange={(e) => setCat(e.target.value)}>
              {ADMIN_CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={labelStyle}>Jakość: {quality}/10</label>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              style={{ width: "100%", accentColor: "#7C3AED" }}
            />
          </div>

          <div>
            <label style={labelStyle}>Link do zdjęcia produktu (opcjonalnie)</label>
            <input style={inputStyle} value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
          </div>

          <div>
            <label style={labelStyle}>Link do przedmiotu (opcjonalnie)</label>
            <input style={inputStyle} value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
          </div>

          <div>
            <label style={labelStyle}>Zdjęcia QC — po jednym linku w linii (opcjonalnie)</label>
            <textarea
              style={{ ...inputStyle, minHeight: 70, resize: "vertical", fontFamily: "inherit" }}
              value={qcPhotosText}
              onChange={(e) => setQcPhotosText(e.target.value)}
              placeholder={"https://.../qc1.jpg\nhttps://.../qc2.jpg"}
            />
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="submit"
              disabled={!canSubmit}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                flex: 1,
                background: canSubmit ? "#7C3AED" : "#2E1065",
                color: canSubmit ? "#F3EEFF" : "#6B5A99",
                border: "none",
                borderRadius: 8,
                padding: "12px 0",
                fontSize: 14,
                fontWeight: 700,
                cursor: canSubmit ? "pointer" : "not-allowed",
                marginTop: 4,
              }}
            >
              {isEditing ? <Pencil size={16} /> : <Plus size={16} />}
              {isEditing ? "Zapisz zmiany" : "Dodaj przedmiot"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={cancelEdit}
                style={{
                  background: "transparent",
                  color: "#F3EEFF",
                  border: "1px solid #2E1065",
                  borderRadius: 8,
                  padding: "12px 18px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  marginTop: 4,
                }}
              >
                Anuluj
              </button>
            )}
          </div>

          {justAdded && (
            <p style={{ color: "#A78BFA", fontSize: 13, margin: 0, textAlign: "center" }}>
              {isEditing ? "Zapisano zmiany." : "Dodano! Przedmiot jest już na stronie."}
            </p>
          )}
        </form>

        <div style={{ marginTop: 48 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
            <p style={{ ...labelStyle, margin: 0 }}>Wszystkie dodane przedmioty ({recentlyAdded.length})</p>
          </div>

          {recentlyAdded.length === 0 ? (
            <p style={{ color: "#8B7CB8", fontSize: 13 }}>Nie dodano jeszcze żadnych przedmiotów.</p>
          ) : (
            <>
              {/* Filtr kategorii — dla łatwiejszego poruszania się po liście */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={() => setListFilterCat("Wszystkie")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    borderRadius: 999,
                    border: listFilterCat === "Wszystkie" ? "1px solid #7C3AED" : "1px solid #2E1065",
                    background: listFilterCat === "Wszystkie" ? "#7C3AED" : "#1E0B45",
                    color: "#F3EEFF",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Wszystkie ({recentlyAdded.length})
                </button>
                {ADMIN_CATEGORY_OPTIONS.filter((c) => listCategoryCounts[c]).map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setListFilterCat(c)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "6px 12px",
                      borderRadius: 999,
                      border: listFilterCat === c ? "1px solid #7C3AED" : "1px solid #2E1065",
                      background: listFilterCat === c ? "#7C3AED" : "#1E0B45",
                      color: "#F3EEFF",
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    <CategoryIcon name={c} size={13} />
                    {c} ({listCategoryCounts[c]})
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[...listFilteredProducts].reverse().map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 12px",
                      border: p.id === editingId ? "1px solid #7C3AED" : "1px solid #2E1065",
                      borderRadius: 8,
                      fontSize: 13,
                    }}
                  >
                    <CategoryIcon name={p.cat} size={15} />
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span style={{ color: "#8B7CB8" }}>{p.brand} · {p.cat}</span>
                    <span style={{ marginLeft: "auto", color: "#8B7CB8" }}>{p.price} zł</span>

                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      title="Edytuj"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "transparent",
                        border: "1px solid #2E1065",
                        borderRadius: 8,
                        color: "#A78BFA",
                        cursor: "pointer",
                        padding: 6,
                      }}
                    >
                      <Pencil size={13} />
                    </button>

                    {confirmDeleteId === p.id ? (
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        style={{
                          background: "#4A1F1F",
                          border: "1px solid #E4574C",
                          borderRadius: 8,
                          color: "#F3A3A3",
                          cursor: "pointer",
                          padding: "6px 8px",
                          fontSize: 12,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Na pewno?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(p.id)}
                        title="Usuń"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "transparent",
                          border: "1px solid #4A1F1F",
                          borderRadius: 8,
                          color: "#F3A3A3",
                          cursor: "pointer",
                          padding: 6,
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function LandingPage({ t, lang, setLang, currency, setCurrency, onEnter }) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% -10%, #2E1065 0%, #150729 55%, #0B0318 100%)",
        color: "#F3EEFF",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
      }}
    >
      <GridTexture />
      <FloatingBackground />

      <div style={{ position: "relative", zIndex: 1, padding: "20px 24px", display: "flex", justifyContent: "flex-end", gap: 10 }}>
        <CurrencySwitcher currency={currency} setCurrency={setCurrency} dark />
        <LanguageSwitcher lang={lang} setLang={setLang} dark />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 22,
            padding: "6px 14px",
            borderRadius: 8,
            border: "1px solid rgba(167,139,250,0.35)",
            background: "rgba(30,11,69,0.5)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 8,
              border: "1.5px solid #7C3AED",
              color: "#7C3AED",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              fontFamily: "'IBM Plex Mono', monospace",
              fontWeight: 700,
            }}
          >
            RF
          </div>
          <span style={{ fontSize: 12, letterSpacing: 1.2, color: "#C9B8FF", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace" }}>
            {t.landingEyebrow} · NR 0417
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Big Shoulders Display', 'IBM Plex Sans', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(38px, 9vw, 84px)",
            margin: 0,
            lineHeight: 0.98,
            letterSpacing: 0.5,
            maxWidth: 820,
            color: "#F3EEFF",
            textTransform: "uppercase",
          }}
        >
          {t.landingTitle}
        </h1>
        <div style={{ width: 84, height: 3, background: "#7C3AED", margin: "20px 0 0" }} />

        <p style={{ color: "#B9A9DE", fontSize: 17, maxWidth: 480, marginTop: 20, lineHeight: 1.5 }}>
          {t.landingSubtitle}
        </p>

        <button
          onClick={onEnter}
          style={{
            marginTop: 36,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#7C3AED",
            color: "#150729",
            border: "none",
            borderRadius: 999,
            padding: "14px 30px",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            fontFamily: "'IBM Plex Mono', monospace",
            cursor: "pointer",
          }}
        >
          {t.landingCta}
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

function LanguagePicker({ onChoose }) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% -10%, #2E1065 0%, #150729 55%, #0B0318 100%)",
        color: "#F3EEFF",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
        padding: 24,
      }}
    >
      <GridTexture />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            border: "2px solid #7C3AED",
            color: "#7C3AED",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 15,
            fontWeight: 700,
            fontFamily: "'IBM Plex Mono', monospace",
            marginBottom: 22,
          }}
        >
          RF
        </div>
        <p style={{ fontSize: 13, letterSpacing: 1.5, color: "#C9B8FF", textTransform: "uppercase", marginBottom: 26, fontFamily: "'IBM Plex Mono', monospace" }}>
          Wybierz język / Choose your language
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          {LANGUAGES.map((l) => (
            <button
              type="button"
              key={l.code}
              onClick={() => onChoose(l.code)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "16px 26px",
                borderRadius: 14,
                border: "1px solid rgba(167,139,250,0.35)",
                background: "rgba(30,11,69,0.6)",
                backdropFilter: "blur(6px)",
                color: "#F3EEFF",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <span style={{ fontSize: 24, lineHeight: 1 }}>{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RepzFinds() {
  const [page, setPage] = useState("home"); // "home" | "catalog" | "product" | "favorites" | "admin"
  const [lang, setLang] = useState("pl");
  const [langChosen, setLangChosen] = useState(false);
  const [currency, setCurrency] = useState("PLN");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Wszystkie");
  const [brand, setBrand] = useState("Wszystkie");
  const [likes, setLikes] = useState([]);
  const [sortBy, setSortBy] = useState("az");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [customProducts, setCustomProducts] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminGateOpen, setAdminGateOpen] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const t = TRANSLATIONS[lang];

  // Wczytaj przedmioty dodane przez admina (współdzielone dla wszystkich
  // otwierających tę stronę) oraz stan odblokowania panelu (tylko lokalnie,
  // na tym urządzeniu/przeglądarce).
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("repz-custom-products", true);
        if (res && res.value) setCustomProducts(JSON.parse(res.value));
      } catch (e) {
        // brak zapisanych przedmiotów lub błąd storage — zaczynamy od pustej listy
      }
    })();
    (async () => {
      try {
        const res = await window.storage.get("repz-admin-unlocked", false);
        if (res && res.value === "true") setIsAdmin(true);
      } catch (e) {
        // panel pozostaje zablokowany
      }
    })();
  }, []);

  const allProducts = useMemo(() => [...PRODUCTS, ...customProducts], [customProducts]);

  const toggleLike = (id) =>
    setLikes((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const openProduct = (id) => {
    setSelectedProductId(id);
    setPage("product");
  };

  const selectedProduct = allProducts.find((p) => p.id === selectedProductId) || null;

  const brands = useMemo(
    () => ["Wszystkie", ...Array.from(new Set(allProducts.map((p) => p.brand))).sort()],
    [allProducts]
  );

  const filtered = useMemo(() => {
    const from = priceFrom !== "" ? Number(priceFrom) : null;
    const to = priceTo !== "" ? Number(priceTo) : null;

    let result = allProducts.filter((p) => {
      const matchCat = category === "Wszystkie" || p.cat === category;
      const matchBrand = brand === "Wszystkie" || p.brand === brand;
      const q = query.toLowerCase();
      const matchQuery = p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      const matchFrom = from === null || p.price >= from;
      const matchTo = to === null || p.price <= to;
      return matchCat && matchBrand && matchQuery && matchFrom && matchTo;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "az") return a.name.localeCompare(b.name);
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "popular") return b.popularity - a.popularity;
      return 0;
    });

    return result;
  }, [allProducts, category, brand, query, sortBy, priceFrom, priceTo]);

  // Otwiera panel admina: jeśli już odblokowany na tym urządzeniu, przechodzi
  // od razu do panelu, w przeciwnym razie pokazuje bramkę z hasłem.
  const openAdmin = () => {
    if (isAdmin) setPage("admin");
    else setAdminGateOpen(true);
  };

  const unlockAdmin = async () => {
    setIsAdmin(true);
    setAdminGateOpen(false);
    setPage("admin");
    try {
      await window.storage.set("repz-admin-unlocked", "true", false);
    } catch (e) {
      // odblokowanie zadziała tylko do odświeżenia strony
    }
  };

  const logoutAdmin = async () => {
    setIsAdmin(false);
    setPage("catalog");
    try {
      await window.storage.set("repz-admin-unlocked", "false", false);
    } catch (e) {
      // brak trwałego zapisu wylogowania
    }
  };

  const addProduct = async (data) => {
    const newProduct = {
      id: Date.now(),
      name: data.name,
      brand: data.brand,
      cat: data.cat,
      price: data.price,
      tag: null,
      popularity: 0,
      quality: data.quality,
      link: data.link || "",
      image: data.image || "",
      qcPhotos: data.qcPhotos || [],
    };
    const updated = [...customProducts, newProduct];
    setCustomProducts(updated);
    try {
      await window.storage.set("repz-custom-products", JSON.stringify(updated), true);
    } catch (e) {
      // przedmiot zostanie widoczny w tej sesji, ale może nie zapisać się trwale
    }
  };

  const updateProduct = async (id, data) => {
    const updated = customProducts.map((p) =>
      p.id === id
        ? {
            ...p,
            name: data.name,
            brand: data.brand,
            cat: data.cat,
            price: data.price,
            quality: data.quality,
            link: data.link || "",
            image: data.image || "",
            qcPhotos: data.qcPhotos || [],
          }
        : p
    );
    setCustomProducts(updated);
    try {
      await window.storage.set("repz-custom-products", JSON.stringify(updated), true);
    } catch (e) {
      // zmiana zostanie widoczna w tej sesji, ale może nie zapisać się trwale
    }
  };

  const deleteProduct = async (id) => {
    const updated = customProducts.filter((p) => p.id !== id);
    setCustomProducts(updated);
    if (selectedProductId === id) setSelectedProductId(null);
    try {
      await window.storage.set("repz-custom-products", JSON.stringify(updated), true);
    } catch (e) {
      // usunięcie zostanie widoczne w tej sesji, ale może nie zapisać się trwale
    }
  };

  if (!langChosen) {
    return (
      <LanguagePicker
        onChoose={(code) => {
          setLang(code);
          setCurrency(code === "pl" ? "PLN" : "EUR");
          setLangChosen(true);
        }}
      />
    );
  }

  let content;

  if (page === "home") {
    content = (
      <LandingPage
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        onEnter={() => setPage("catalog")}
      />
    );
  } else if (page === "admin" && isAdmin) {
    content = (
      <AdminPage
        onBack={() => setPage("catalog")}
        onLogout={logoutAdmin}
        onAddProduct={addProduct}
        onUpdateProduct={updateProduct}
        onDeleteProduct={deleteProduct}
        recentlyAdded={customProducts}
      />
    );
  } else if (page === "product" && selectedProduct) {
    content = (
      <ProductDetailPage
        product={selectedProduct}
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        isLiked={likes.includes(selectedProduct.id)}
        onToggleLike={toggleLike}
        onBack={() => setPage("catalog")}
        favoritesCount={likes.length}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        onOpenAdmin={openAdmin}
      />
    );
  } else if (page === "favorites") {
    content = (
      <FavoritesPage
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        likes={likes}
        toggleLike={toggleLike}
        onOpen={openProduct}
        products={allProducts}
        onOpenAdmin={openAdmin}
      />
    );
  } else if (page === "promo") {
    content = (
      <PromoPage
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        onOpenAdmin={openAdmin}
      />
    );
  } else if (page === "guide") {
    content = (
      <GuidePage
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        onOpenAdmin={openAdmin}
      />
    );
  } else if (page === "shipping") {
    content = (
      <ShippingCalculatorPage
        t={t}
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        page={page}
        setPage={setPage}
        query={query}
        setQuery={setQuery}
        onOpenAdmin={openAdmin}
      />
    );
  } else {
    content = (
      <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#150729", color: "#F3EEFF", minHeight: "100vh" }}>
        {/* Header */}
        <SiteHeader
          t={t}
          page={page}
          setPage={setPage}
          query={query}
          setQuery={setQuery}
          currency={currency}
          setCurrency={setCurrency}
          lang={lang}
          setLang={setLang}
          favoritesCount={likes.length}
          onOpenAdmin={openAdmin}
        />

        {/* Hero */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "44px 24px 24px" }}>
          <p
            style={{
              color: "#A78BFA",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 12,
              letterSpacing: 1.5,
              marginBottom: 10,
              textTransform: "uppercase",
            }}
          >
            NR KAT. 0417 — {t.eyebrow}
          </p>
          <h1
            style={{
              fontFamily: "'Big Shoulders Display', 'IBM Plex Sans', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(30px, 5vw, 50px)",
              margin: 0,
              maxWidth: 640,
              lineHeight: 1.02,
              letterSpacing: 0.2,
              textTransform: "uppercase",
            }}
          >
            {t.heroTitle}
          </h1>
          <div style={{ width: 64, height: 3, background: "#7C3AED", margin: "16px 0" }} />
          <p style={{ color: "#B9A9DE", fontSize: 15, maxWidth: 460, marginTop: 0 }}>
            {t.heroDesc}
          </p>
        </section>

        {/* Categories */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 20px", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORY_KEYS.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 14px",
                borderRadius: 999,
                border: c === category ? "1px solid #7C3AED" : "1px solid #2E1065",
                background: c === category ? "#7C3AED" : "#1E0B45",
                color: c === category ? "#150729" : "#F3EEFF",
                fontWeight: c === category ? 700 : 500,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              <CategoryIcon name={c} size={15} />
              {t.categories[c]}
            </button>
          ))}
        </div>

        {/* Przełącznik filtrów */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 12px" }}>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid " + (filtersOpen ? "#7C3AED" : "#2E1065"),
              background: filtersOpen ? "#7C3AED" : "transparent",
              color: "#F3EEFF",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal size={14} />
            {lang === "pl" ? "Filtry" : "Filters"}
            <ChevronDown
              size={14}
              style={{ transform: filtersOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}
            />
          </button>
        </div>

        {/* Filters: sort + price range */}
        {filtersOpen && (
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 24px 24px",
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5 }}>
              {t.sortLabel}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "#1E0B45",
                color: "#F3EEFF",
                fontSize: 13,
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="az">{t.sortAZ}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="popular">{t.sortPopular}</option>
            </select>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#8B7CB8", textTransform: "uppercase", letterSpacing: 0.5 }}>
              {t.brandLabel}
            </span>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              style={{
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "#1E0B45",
                color: "#F3EEFF",
                fontSize: 13,
                outline: "none",
                cursor: "pointer",
              }}
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === "Wszystkie" ? t.allBrands : b}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#8B7CB8" }}>{t.priceFrom}</span>
            <input
              type="number"
              min="0"
              value={priceFrom}
              onChange={(e) => setPriceFrom(e.target.value)}
              placeholder="0"
              style={{
                width: 84,
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "#1E0B45",
                color: "#F3EEFF",
                fontSize: 13,
                outline: "none",
              }}
            />
            <span style={{ fontSize: 12, color: "#8B7CB8" }}>{t.priceTo}</span>
            <input
              type="number"
              min="0"
              value={priceTo}
              onChange={(e) => setPriceTo(e.target.value)}
              placeholder="999"
              style={{
                width: 84,
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid #2E1065",
                background: "#1E0B45",
                color: "#F3EEFF",
                fontSize: 13,
                outline: "none",
              }}
            />
          </div>
        </div>
        )}
        {/* Grid */}
        <main style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 64px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                t={t}
                currency={currency}
                isLiked={likes.includes(p.id)}
                onToggleLike={toggleLike}
                onOpen={openProduct}
              />
            ))}
          </div>
          {filtered.length === 0 && (
            <p style={{ color: "#8B7CB8", textAlign: "center", padding: "40px 0" }}>{t.noResults}</p>
          )}
        </main>
      </div>
    );
  }

  return (
    <>
      {content}
      {adminGateOpen && (
        <AdminGateModal onClose={() => setAdminGateOpen(false)} onUnlock={unlockAdmin} />
      )}
    </>
  );
}
