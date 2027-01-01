import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MenuDishImage } from './MenuDishImage';
import { CookingPotAnimation } from './CookingPotAnimation';
import {
  ArrowRight,
  ChefHat,
  Check,
  ChevronDown,
  ChevronUp,
  Cookie,
  Crown,
  CupSoda,
  Drumstick,
  Flame,
  IceCream,
  Layers,
  Leaf,
  Milk,
  Package,
  Plus,
  Search,
  Snowflake,
  Soup,
  Sparkles,
  Sunrise,
  Utensils,
  UtensilsCrossed,
  Wheat,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  fullMenuCatalog,
  getLocalizedMenuCatalog,
  MenuAddon,
  MenuCategory,
  MenuSubItem,
} from '../data/menuCatalog';
import { Language, translations } from '../data/translations';

interface FullMenuListProps {
  currentLang: Language;
  selectedDishes: string[];
  onToggleDish: (dishName: string) => void;
  activeCategoryId: string;
  onSelectCategoryId: (categoryId: string) => void;
  onExitMenu: () => void;
}

const CATEGORY_ICONS: Record<MenuCategory['iconKey'], React.ComponentType<{ className?: string }>> = {
  CupSoda,
  Sunrise,
  Soup,
  Flame,
  Drumstick,
  Leaf,
  UtensilsCrossed,
  Crown,
  Sparkles,
  Wheat,
  IceCream,
  Cookie,
  ChefHat,
  Layers,
  Package,
  Milk,
};

type DietFilter = 'all' | 'veg' | 'nonveg';
type BevTempFilter = 'all' | 'hot' | 'cold';

interface ActivePreviewModal {
  catId: string;
  groupId: string;
  subId: string;
}

function getLocalizedAddonLabel(addon: MenuAddon, lang: Language): string {
  if (lang === 'te') return addon.teluguName;
  if (lang === 'hi') return addon.hindiName;
  if (lang === 'ta') return addon.tamilName;
  if (lang === 'ml') return addon.malayalamName;
  if (lang === 'kn') return addon.kannadaName;
  return addon.name;
}

export const FullMenuList: React.FC<FullMenuListProps> = ({
  currentLang,
  selectedDishes,
  onToggleDish,
  activeCategoryId,
  onSelectCategoryId,
  onExitMenu,
}) => {
  const t = translations[currentLang];

  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [bevTempFilter, setBevTempFilter] = useState<BevTempFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [highlightedSubId, setHighlightedSubId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  // Track hovered & most-recently-toggled add-on per dish card for crisp live photo swaps
  const [hoveredAddonBySub, setHoveredAddonBySub] = useState<Record<string, string | null>>({});
  const [lastAddonBySub, setLastAddonBySub] = useState<Record<string, string | null>>({});
  const [activeModal, setActiveModal] = useState<ActivePreviewModal | null>(null);
  const [modalHoveredAddonId, setModalHoveredAddonId] = useState<string | null>(null);

  // Fixed in-menu category switcher state
  const [showFixedCategoryBar, setShowFixedCategoryBar] = useState(false);
  const [isFixedBarExpanded, setIsFixedBarExpanded] = useState(false);
  const [fixedBarTop, setFixedBarTop] = useState(112);

  const sectionRef = useRef<HTMLElement | null>(null);
  const asideRef = useRef<HTMLElement | null>(null);
  const modalPanelRef = useRef<HTMLDivElement | null>(null);
  const rightContentRef = useRef<HTMLDivElement | null>(null);
  const sidebarNavRef = useRef<HTMLElement | null>(null);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());
  const wasScrolledDeepRef = useRef(false);



  // Canonical English lookup maps so QuoteForm stores consistent canonical names
  const canonicalLookups = useMemo(() => {
    const categoryTextMap = new Map<string, string>();
    const groupTextMap = new Map<string, string>();
    const subNameMap = new Map<string, string>();

    for (const cat of fullMenuCatalog) {
      categoryTextMap.set(
        cat.id,
        `${cat.title} ${cat.teluguTitle} ${cat.subtitle}`.toLowerCase()
      );
      for (const grp of cat.items) {
        groupTextMap.set(
          grp.id,
          `${grp.name} ${grp.teluguName} ${grp.subtitle}`.toLowerCase()
        );
        for (const sub of grp.subItems) {
          subNameMap.set(sub.id, sub.name);
        }
      }
    }

    return { categoryTextMap, groupTextMap, subNameMap };
  }, []);

  const localizedCatalog = useMemo(
    () => getLocalizedMenuCatalog(currentLang),
    [currentLang]
  );

  const selectedSet = useMemo(() => new Set(selectedDishes), [selectedDishes]);

  // Search matches for the left sidebar "All Categories" search box (matches category names & dish/item names)
  const sidebarSearchResults = useMemo(() => {
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return { categories: [], items: [] };

    const categories: { id: string; title: string; count: number; iconKey: MenuCategory['iconKey'] }[] = [];
    const items: {
      catId: string;
      catTitle: string;
      groupId: string;
      groupName: string;
      subId: string;
      subName: string;
      canonicalName: string;
      isVeg: boolean;
      image: string;
    }[] = [];

    for (const cat of localizedCatalog) {
      const catCanonical = canonicalLookups.categoryTextMap.get(cat.id) || '';
      const catMatches =
        cat.title.toLowerCase().includes(q) ||
        cat.teluguTitle.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        catCanonical.includes(q);
      if (catMatches) {
        categories.push({
          id: cat.id,
          title: cat.title,
          iconKey: cat.iconKey,
          count: cat.items.reduce((sum, g) => sum + g.subItems.length, 0),
        });
      }

      for (const grp of cat.items) {
        for (const sub of grp.subItems) {
          const canonicalName = canonicalLookups.subNameMap.get(sub.id) || sub.name;
          const matchesItem =
            sub.name.toLowerCase().includes(q) ||
            sub.teluguName.toLowerCase().includes(q) ||
            canonicalName.toLowerCase().includes(q);
          if (matchesItem && items.length < 18) {
            items.push({
              catId: cat.id,
              catTitle: cat.title,
              groupId: grp.id,
              groupName: grp.name,
              subId: sub.id,
              subName: sub.name,
              canonicalName,
              isVeg: sub.isVeg,
              image: sub.image,
            });
          }
        }
      }
    }

    return { categories, items };
  }, [sidebarSearch, localizedCatalog, canonicalLookups]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const handleSelectSidebarSearchCategory = (catId: string) => {
    setSearchQuery('');
    setDietFilter('all');
    setBevTempFilter('all');
    setSidebarSearch('');
    handleSelectSidebarCategory(catId);
  };

  const handleSelectSidebarSearchItem = (catId: string, subId: string, canonicalName: string) => {
    setSearchQuery('');
    setDietFilter('all');
    setBevTempFilter('all');
    setSidebarSearch('');
    setIsFixedBarExpanded(false);
    onSelectCategoryId(catId);

    if (!selectedSet.has(canonicalName)) {
      onToggleDish(canonicalName);
    }

    setHighlightedSubId(subId);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedSubId(prev => (prev === subId ? null : prev));
    }, 3500);

    // Wait for category switch render then scroll directly to the chosen item
    window.setTimeout(() => {
      const target = document.querySelector(`[data-sub-id="${subId}"]`) as HTMLElement | null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
  };

  // Helper: resolve which image + active add-ons should represent a dish card or modal (supports multi-addon combinations)
  const resolveSubPreview = useCallback(
    (
      sub: MenuSubItem,
      canonicalSubName: string,
      preferredHoveredAddonId?: string | null
    ): { imageUrl: string; previewedAddons: MenuAddon[] } => {
      const addons = sub.addons;
      if (!addons || addons.length === 0) {
        return { imageUrl: sub.image, previewedAddons: [] };
      }

      const selectedAddons = addons.filter(a =>
        selectedSet.has(`${canonicalSubName} — ${a.name}`)
      );

      let activeAddons: MenuAddon[] = [...selectedAddons];

      if (preferredHoveredAddonId) {
        const hoveredAddon = addons.find(a => a.id === preferredHoveredAddonId);
        if (hoveredAddon) {
          if (hoveredAddon.exclusiveGroup) {
            activeAddons = activeAddons.filter(
              a =>
                a.id === hoveredAddon.id ||
                a.exclusiveGroup !== hoveredAddon.exclusiveGroup
            );
          }
          if (!activeAddons.some(a => a.id === hoveredAddon.id)) {
            activeAddons.push(hoveredAddon);
          }
        }
      }

      if (activeAddons.length === 0) {
        return { imageUrl: sub.image, previewedAddons: [] };
      }

      const resolveSingleAddonImage = (addon: MenuAddon): string => {
        if (
          sub.previewByAddon &&
          Object.prototype.hasOwnProperty.call(sub.previewByAddon, addon.id)
        ) {
          return sub.previewByAddon[addon.id];
        }
        return addon.image || sub.image;
      };

      if (activeAddons.length === 1) {
        return {
          imageUrl: resolveSingleAddonImage(activeAddons[0]),
          previewedAddons: activeAddons,
        };
      }

      const sortedIds = activeAddons.map(a => a.id).sort();
      const exactKey = sortedIds.join('+');

      if (sub.previewByCombo && sub.previewByCombo[exactKey]) {
        return {
          imageUrl: sub.previewByCombo[exactKey],
          previewedAddons: activeAddons,
        };
      }

      const lastAddonId = lastAddonBySub[sub.id];

      if (sub.previewByCombo) {
        const idSet = new Set(sortedIds);
        let bestComboKey: string | null = null;
        let bestScore = -1;

        for (const comboKey of Object.keys(sub.previewByCombo)) {
          const parts = comboKey.split('+');
          if (parts.every(part => idSet.has(part))) {
            let score = parts.length * 10;
            if (preferredHoveredAddonId && parts.includes(preferredHoveredAddonId)) {
              score += 3;
            }
            if (lastAddonId && parts.includes(lastAddonId)) {
              score += 1;
            }
            if (score > bestScore) {
              bestScore = score;
              bestComboKey = comboKey;
            }
          }
        }

        if (bestComboKey) {
          return {
            imageUrl: sub.previewByCombo[bestComboKey],
            previewedAddons: activeAddons,
          };
        }
      }

      const priorityAddon =
        (preferredHoveredAddonId &&
          activeAddons.find(a => a.id === preferredHoveredAddonId)) ||
        (lastAddonId && activeAddons.find(a => a.id === lastAddonId)) ||
        activeAddons[0];

      return {
        imageUrl: resolveSingleAddonImage(priorityAddon),
        previewedAddons: activeAddons,
      };
    },
    [selectedSet, lastAddonBySub]
  );

  // Thumbnail for an add-on chip, accounting for other already-selected add-ons on the dish
  const getAddonChipThumb = useCallback(
    (sub: MenuSubItem, canonicalSubName: string, addon: MenuAddon): string => {
      const otherSelected = (sub.addons || []).filter(
        a =>
          a.id !== addon.id &&
          (!addon.exclusiveGroup || a.exclusiveGroup !== addon.exclusiveGroup) &&
          selectedSet.has(`${canonicalSubName} — ${a.name}`)
      );

      if (otherSelected.length > 0 && sub.previewByCombo) {
        const comboKey = [...otherSelected.map(a => a.id), addon.id].sort().join('+');
        if (sub.previewByCombo[comboKey]) {
          return sub.previewByCombo[comboKey];
        }
        if (otherSelected.length > 1) {
          for (const sibling of otherSelected) {
            const pairKey = [sibling.id, addon.id].sort().join('+');
            if (sub.previewByCombo[pairKey]) {
              return sub.previewByCombo[pairKey];
            }
          }
        }
      }

      if (
        sub.previewByAddon &&
        Object.prototype.hasOwnProperty.call(sub.previewByAddon, addon.id)
      ) {
        return sub.previewByAddon[addon.id];
      }
      return addon.image;
    },
    [selectedSet]
  );

  // First pass: filter strictly by dietFilter ('veg' removes all non-veg; 'nonveg' removes all veg)
  const dietMatchedCategories = useMemo(() => {
    return localizedCatalog
      .map(cat => {
        const filteredGroups = cat.items
          .map(grp => {
            const matchingSubs = grp.subItems.filter(sub => {
              if (dietFilter === 'veg') return sub.isVeg;
              if (dietFilter === 'nonveg') return !sub.isVeg;
              return true;
            });
            if (matchingSubs.length === 0) return null;
            return {
              ...grp,
              isVeg:
                dietFilter === 'veg'
                  ? true
                  : dietFilter === 'nonveg'
                  ? false
                  : grp.isVeg,
              subItems: matchingSubs,
            };
          })
          .filter((g): g is NonNullable<typeof g> => g !== null);

        if (filteredGroups.length === 0) return null;
        return {
          ...cat,
          items: filteredGroups,
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [localizedCatalog, dietFilter]);

  // Second pass: search query filter across categories (keeps left sidebar accurate with match counts)
  const searchMatchedCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return dietMatchedCategories;

    return dietMatchedCategories
      .map(cat => {
        const catMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.teluguTitle.toLowerCase().includes(query) ||
          cat.subtitle.toLowerCase().includes(query) ||
          (canonicalLookups.categoryTextMap.get(cat.id)?.includes(query) ?? false);

        const filteredGroups = cat.items
          .map(grp => {
            const grpMatches =
              grp.name.toLowerCase().includes(query) ||
              grp.teluguName.toLowerCase().includes(query) ||
              grp.subtitle.toLowerCase().includes(query) ||
              (canonicalLookups.groupTextMap.get(grp.id)?.includes(query) ?? false);

            const filteredSubs = grp.subItems.filter(sub => {
              if (catMatches || grpMatches) return true;

              const canonicalSub =
                canonicalLookups.subNameMap.get(sub.id)?.toLowerCase() ?? '';
              const addonMatch =
                sub.addons?.some(
                  a =>
                    a.name.toLowerCase().includes(query) ||
                    a.teluguName.toLowerCase().includes(query) ||
                    a.hindiName.toLowerCase().includes(query)
                ) ?? false;

              return (
                sub.name.toLowerCase().includes(query) ||
                sub.teluguName.toLowerCase().includes(query) ||
                canonicalSub.includes(query) ||
                addonMatch
              );
            });

            if (filteredSubs.length === 0) return null;
            return {
              ...grp,
              subItems: filteredSubs,
            };
          })
          .filter((g): g is NonNullable<typeof g> => g !== null);

        if (filteredGroups.length === 0) return null;
        return {
          ...cat,
          items: filteredGroups,
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [dietMatchedCategories, searchQuery, canonicalLookups]);

  // Active category shown on the right panel (always falls back cleanly to first matching category)
  const activeCategory = useMemo(() => {
    if (searchMatchedCategories.length === 0) return null;
    return (
      searchMatchedCategories.find(c => c.id === activeCategoryId) ||
      searchMatchedCategories[0]
    );
  }, [searchMatchedCategories, activeCategoryId]);

  // Filtered category view for Beverages when Hot / Cold is selected
  const displayedActiveCategory = useMemo(() => {
    if (!activeCategory) return null;
    if (activeCategory.id !== 'beverages' || bevTempFilter === 'all') {
      return activeCategory;
    }

    const filteredGroups = activeCategory.items
      .map(grp => {
        const matchingSubs = grp.subItems.filter(
          sub => sub.temperature === bevTempFilter
        );
        if (matchingSubs.length === 0) return null;
        return {
          ...grp,
          subItems: matchingSubs,
        };
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);

    return {
      ...activeCategory,
      items: filteredGroups,
    };
  }, [activeCategory, bevTempFilter]);

  // Next category for bottom scroll-advance and quick navigation
  const activeCategoryIndex = useMemo(() => {
    if (!activeCategory) return -1;
    return searchMatchedCategories.findIndex(c => c.id === activeCategory.id);
  }, [activeCategory, searchMatchedCategories]);

  const nextCategory = useMemo(() => {
    if (
      activeCategoryIndex < 0 ||
      activeCategoryIndex >= searchMatchedCategories.length - 1
    ) {
      return null;
    }
    return searchMatchedCategories[activeCategoryIndex + 1];
  }, [activeCategoryIndex, searchMatchedCategories]);

  const totalMatchingDishes = useMemo(
    () =>
      searchMatchedCategories.reduce(
        (sum, cat) =>
          sum + cat.items.reduce((gSum, grp) => gSum + grp.subItems.length, 0),
        0
      ),
    [searchMatchedCategories]
  );

  // Locate the active category/group/sub-item for click-to-inspect preview modal
  const activeModalData = useMemo(() => {
    if (!activeModal) return null;
    const cat = dietMatchedCategories.find(c => c.id === activeModal.catId);
    if (!cat) return null;
    const grp = cat.items.find(g => g.id === activeModal.groupId);
    if (!grp) return null;
    const sub = grp.subItems.find(s => s.id === activeModal.subId) || grp.subItems[0];
    if (!sub) return null;
    return { cat, grp, sub };
  }, [activeModal, dietMatchedCategories]);

  // Escape key closes modal when intentionally opened via click
  useEffect(() => {
    if (!activeModalData || !activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setModalHoveredAddonId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, activeModalData]);

  const closePreviewModal = useCallback(() => {
    setActiveModal(null);
    setModalHoveredAddonId(null);
  }, []);

  const openModalForDish = useCallback(
    (catId: string, groupId: string, subId: string) => {
      setModalHoveredAddonId(null);
      setActiveModal({ catId, groupId, subId });
    },
    []
  );

  // Keep the active category visible inside the scrollable left sidebar without moving the main page
  useEffect(() => {
    const navEl = sidebarNavRef.current;
    if (!navEl || !activeCategory) return;
    const activeBtn = navEl.querySelector<HTMLElement>(
      `[data-cat-id="${activeCategory.id}"]`
    );
    if (!activeBtn) return;

    const btnTop = activeBtn.offsetTop;
    const btnBottom = btnTop + activeBtn.offsetHeight;
    const viewTop = navEl.scrollTop;
    const viewBottom = viewTop + navEl.clientHeight;

    if (btnTop < viewTop + 8) {
      navEl.scrollTo({ top: Math.max(0, btnTop - 8), behavior: 'smooth' });
    } else if (btnBottom > viewBottom - 8) {
      navEl.scrollTo({
        top: Math.max(0, btnBottom - navEl.clientHeight + 8),
        behavior: 'smooth',
      });
    }
  }, [activeCategory]);

  // Preload add-on and combo preview images in idle time for instant card swaps
  useEffect(() => {
    if (typeof window === 'undefined' || !displayedActiveCategory) return;

    const urlsToPreload: string[] = [];
    for (const grp of displayedActiveCategory.items) {
      for (const sub of grp.subItems) {
        if (sub.previewByAddon) {
          for (const url of Object.values(sub.previewByAddon)) {
            if (url && !preloadedUrlsRef.current.has(url)) {
              urlsToPreload.push(url);
            }
          }
        }
        if (sub.previewByCombo) {
          for (const url of Object.values(sub.previewByCombo)) {
            if (url && !preloadedUrlsRef.current.has(url)) {
              urlsToPreload.push(url);
            }
          }
        }
      }
    }

    if (urlsToPreload.length === 0) return;

    let cancelled = false;
    const runPreload = () => {
      if (cancelled) return;
      for (const url of urlsToPreload) {
        if (preloadedUrlsRef.current.has(url)) continue;
        preloadedUrlsRef.current.add(url);
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (w.requestIdleCallback) {
      const idleId = w.requestIdleCallback(runPreload, { timeout: 600 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(runPreload, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [displayedActiveCategory]);

  // Track scroll inside #menu-list: auto-collapse directory on scroll down and show fixed bar until user crosses #menu-list
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateMenuScrollChrome = () => {
      const sectionEl = sectionRef.current;
      const rightEl = rightContentRef.current;
      const asideEl = asideRef.current;
      if (!sectionEl || !rightEl) return;

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 96;
      setFixedBarTop(Math.round(headerHeight + 8));

      const sectionRect = sectionEl.getBoundingClientRect();
      const asideRect = asideEl?.getBoundingClientRect();

      const stillInsideMenuSection =
        sectionRect.bottom > headerHeight + 130 && sectionRect.top < window.innerHeight;

      const isMobileOrTablet = window.innerWidth < 1024;
      const scrolledPastCategoryTop = isMobileOrTablet && asideRect
        ? asideRect.bottom <= headerHeight + 12
        : false;

      const shouldShowFixed = isMobileOrTablet && stillInsideMenuSection && scrolledPastCategoryTop;
      setShowFixedCategoryBar(shouldShowFixed);

      if (shouldShowFixed && !wasScrolledDeepRef.current) {
        wasScrolledDeepRef.current = true;
        setIsFixedBarExpanded(false);
      } else if (!scrolledPastCategoryTop && wasScrolledDeepRef.current) {
        wasScrolledDeepRef.current = false;
        setIsFixedBarExpanded(false);
      } else if (!stillInsideMenuSection && isFixedBarExpanded) {
        setIsFixedBarExpanded(false);
      }
    };

    updateMenuScrollChrome();
    window.addEventListener('scroll', updateMenuScrollChrome, { passive: true });
    window.addEventListener('resize', updateMenuScrollChrome);
    return () => {
      window.removeEventListener('scroll', updateMenuScrollChrome);
      window.removeEventListener('resize', updateMenuScrollChrome);
    };
  }, [isFixedBarExpanded, searchMatchedCategories.length, activeCategoryId]);

  const handleDietChange = (nextDiet: DietFilter) => {
    setDietFilter(nextDiet);
  };

  const handleSelectSidebarCategory = (categoryId: string) => {
    onSelectCategoryId(categoryId);
    setIsFixedBarExpanded(false);
    // Scroll the right panel to the top so the first category & first item of the selected list appear cleanly
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        const targetEl = rightContentRef.current;
        if (!targetEl) return;
        const headerEl = document.querySelector('header');
        const offset = (headerEl ? headerEl.getBoundingClientRect().height : 120) + 64;
        const rectTop = targetEl.getBoundingClientRect().top;
        if (rectTop < offset - 6 || rectTop > offset + 120) {
          const top = rectTop + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      });
    }
  };

  const handleExitMenu = () => {
    setIsFixedBarExpanded(false);
    onExitMenu();
  };

  const handleToggleSubDish = (
    subId: string,
    canonicalName: string,
    addonCanonicalNames?: string[]
  ) => {
    const isCurrentlySelected = selectedSet.has(canonicalName);
    onToggleDish(canonicalName);

    // If user unselects the base dish, clear any customized add-on items and remembered preview for it
    if (isCurrentlySelected) {
      setLastAddonBySub(prev => ({ ...prev, [subId]: null }));
      if (addonCanonicalNames) {
        for (const addonKey of addonCanonicalNames) {
          if (selectedSet.has(addonKey)) {
            onToggleDish(addonKey);
          }
        }
      }
    }
  };

  // Enforce mutually exclusive add-ons (e.g. Ghee vs Cheese; Upma vs Jeedi Pappu Upma; White Ravva vs Godhuma Ravva)
  const handleToggleAddonWithExclusion = (
    sub: MenuSubItem,
    canonicalSubName: string,
    addon: MenuAddon
  ) => {
    const addonKey = `${canonicalSubName} — ${addon.name}`;
    const isAddonSelected = selectedSet.has(addonKey);

    // Ensure parent dish is selected whenever a customization is chosen
    if (!isAddonSelected && !selectedSet.has(canonicalSubName)) {
      onToggleDish(canonicalSubName);
    }

    // If turning on an exclusive add-on, deselect any sibling add-on in the same exclusiveGroup
    if (!isAddonSelected && addon.exclusiveGroup && sub.addons) {
      for (const sibling of sub.addons) {
        if (sibling.id !== addon.id && sibling.exclusiveGroup === addon.exclusiveGroup) {
          const siblingKey = `${canonicalSubName} — ${sibling.name}`;
          if (selectedSet.has(siblingKey)) {
            onToggleDish(siblingKey);
          }
        }
      }
    }

    onToggleDish(addonKey);
    setLastAddonBySub(prev => ({
      ...prev,
      [sub.id]: isAddonSelected ? null : addon.id,
    }));
  };

  const handleToggleGroupDishes = (subIds: string[]) => {
    const canonicalNames = subIds
      .map(id => canonicalLookups.subNameMap.get(id))
      .filter((name): name is string => Boolean(name));

    const allSelected =
      canonicalNames.length > 0 &&
      canonicalNames.every(name => selectedSet.has(name));

    for (const name of canonicalNames) {
      if (allSelected) {
        if (selectedSet.has(name)) {
          onToggleDish(name);
        }
      } else if (!selectedSet.has(name)) {
        onToggleDish(name);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setDietFilter('all');
    setBevTempFilter('all');
    onSelectCategoryId('beverages');
  };

  const isSearchOrFilterActive =
    searchQuery.trim().length > 0 ||
    dietFilter !== 'all' ||
    (activeCategory?.id === 'beverages' && bevTempFilter !== 'all');

  const sambarCanonicalName =
    canonicalLookups.subNameMap.get('bf-sambar') || 'Sambar';
  const isSambarAdded = selectedSet.has(sambarCanonicalName);

  // Modal derived resolution values
  const modalCanonicalName = activeModalData
    ? canonicalLookups.subNameMap.get(activeModalData.sub.id) || activeModalData.sub.name
    : '';
  const isModalSubSelected = modalCanonicalName ? selectedSet.has(modalCanonicalName) : false;
  const modalAddonKeys = activeModalData?.sub.addons?.map(
    a => `${modalCanonicalName} — ${a.name}`
  );
  const modalPreview = activeModalData
    ? resolveSubPreview(activeModalData.sub, modalCanonicalName, modalHoveredAddonId)
    : null;

  return (
    <section
      ref={sectionRef}
      id="menu-list"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36 border-t border-[#2B2419] relative"
    >
      {/* Fixed Collapsible Category Switcher Bar (Active only while scrolled inside #menu-list) */}
      {showFixedCategoryBar && activeCategory && displayedActiveCategory && (
        <div
          style={{ top: `${fixedBarTop}px` }}
          className="lg:hidden fixed inset-x-0 z-40 px-3 sm:px-6 pointer-events-none"
        >
          <div className="max-w-7xl mx-auto pointer-events-auto">
            <div className="bg-[#181613]/95 backdrop-blur-md border border-[#D4AF37]/50 rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.65)] overflow-hidden">
              <div className="px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIsFixedBarExpanded(prev => !prev)}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer outline-none"
                  aria-expanded={isFixedBarExpanded}
                >
                  {(() => {
                    const ActiveIcon = CATEGORY_ICONS[displayedActiveCategory.iconKey];
                    return (
                      <span className="w-7 h-7 rounded-lg bg-[#241F17] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                        <ActiveIcon className="w-4 h-4 text-[#E5C158]" />
                      </span>
                    );
                  })()}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E5C158] leading-tight">
                      {t.menuList.allCategoriesShort}
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-[#F7F1E5] truncate">
                      {displayedActiveCategory.title}
                    </span>
                  </span>
                </button>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsFixedBarExpanded(prev => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer outline-none"
                    aria-expanded={isFixedBarExpanded}
                  >
                    <span>
                      {isFixedBarExpanded
                        ? t.menuList.collapseBtn
                        : t.menuList.changeCategoryBtn}
                    </span>
                    {isFixedBarExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleExitMenu}
                    title={t.menuList.exitMenuBtn}
                    aria-label={t.menuList.exitMenuBtn}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#241F17] hover:bg-[#332B1E] text-[#E5C158] border border-[#D4AF37]/35 text-[11px] font-semibold transition-colors cursor-pointer outline-none"
                  >
                    <span className="hidden sm:inline">{t.menuList.exitMenuBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>

              {isFixedBarExpanded && (
                <div className="border-t border-[#2B2419] bg-[#141210] p-2.5 max-h-[62vh] overflow-y-auto overscroll-contain space-y-2.5 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#11100E] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/60">
                  {/* Mobile & Tablet Search Bar inside the Collapse Switcher */}
                  <div className="relative">
                    <div className="relative flex items-center">
                      <Search className="w-3.5 h-3.5 text-[#D4AF37] absolute left-2.5 pointer-events-none" />
                      <input
                        type="text"
                        value={sidebarSearch}
                        onChange={e => setSidebarSearch(e.target.value)}
                        placeholder="Search categories or menu items..."
                        aria-label="Search categories or menu items"
                        className="w-full pl-8 pr-8 py-2 rounded-lg bg-[#1E1A15] border border-[#3A3022] focus:border-[#D4AF37] text-xs text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none transition-colors"
                      />
                      {sidebarSearch && (
                        <button
                          type="button"
                          onClick={() => setSidebarSearch('')}
                          aria-label="Clear category search"
                          className="absolute right-2 text-[#A89984] hover:text-[#E5C158] cursor-pointer outline-none"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {sidebarSearch.trim().length > 0 && (
                      <div className="mt-2 max-h-56 overflow-y-auto rounded-lg bg-[#11100E] border border-[#3A3022] divide-y divide-[#241F17] [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E]">
                        {sidebarSearchResults.categories.length === 0 &&
                        sidebarSearchResults.items.length === 0 ? (
                          <p className="px-3 py-3 text-[11px] text-[#A89984] text-center">
                            No matching category or item found.
                          </p>
                        ) : (
                          <>
                            {sidebarSearchResults.categories.length > 0 && (
                              <div className="p-1.5">
                                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                                  Categories
                                </div>
                                {sidebarSearchResults.categories.map(cat => {
                                  const CatIcon = CATEGORY_ICONS[cat.iconKey];
                                  return (
                                    <button
                                      key={`m-cat-${cat.id}`}
                                      type="button"
                                      onClick={() => handleSelectSidebarSearchCategory(cat.id)}
                                      className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left hover:bg-[#241F17] text-[#F7F1E5] transition-colors cursor-pointer outline-none"
                                    >
                                      <span className="flex items-center gap-2 min-w-0">
                                        <CatIcon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                                        <span className="text-xs font-semibold truncate">{cat.title}</span>
                                      </span>
                                      <span className="text-[10px] text-[#A89984] tabular-nums shrink-0">
                                        {cat.count}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {sidebarSearchResults.items.length > 0 && (
                              <div className="p-1.5">
                                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                                  Items
                                </div>
                                {sidebarSearchResults.items.map(item => {
                                  const isPicked = selectedSet.has(item.canonicalName);
                                  return (
                                    <button
                                      key={`m-item-${item.subId}`}
                                      type="button"
                                      onClick={() =>
                                        handleSelectSidebarSearchItem(
                                          item.catId,
                                          item.subId,
                                          item.canonicalName
                                        )
                                      }
                                      className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left hover:bg-[#241F17] transition-colors cursor-pointer outline-none"
                                    >
                                      <span className="flex items-center gap-2 min-w-0">
                                        <span
                                          className={`w-2 h-2 rounded-full shrink-0 ${
                                            item.isVeg ? 'bg-[#34D399]' : 'bg-[#E06C4D]'
                                          }`}
                                        />
                                        <span className="min-w-0">
                                          <span className="block text-xs font-medium text-[#F7F1E5] truncate">
                                            {item.subName}
                                          </span>
                                          <span className="block text-[10px] text-[#A89984] truncate">
                                            {item.catTitle} · {item.groupName}
                                          </span>
                                        </span>
                                      </span>
                                      {isPicked && (
                                        <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
                    {searchMatchedCategories.map(cat => {
                      const IconComp = CATEGORY_ICONS[cat.iconKey];
                      const isActive = cat.id === activeCategory.id;
                      const dishCount = cat.items.reduce(
                        (sum, grp) => sum + grp.subItems.length,
                        0
                      );
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleSelectSidebarCategory(cat.id)}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer outline-none min-w-0 ${
                            isActive
                              ? 'bg-[#D4AF37] text-[#141210] font-bold'
                              : 'bg-[#181613] text-[#F7F1E5] hover:bg-[#241F17] border border-[#2B2419]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <IconComp
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-[#141210]' : 'text-[#D4AF37]'
                              }`}
                            />
                            <span className="text-xs font-semibold truncate">
                              {cat.title}
                            </span>
                          </span>
                          <span
                            className={`text-[10px] font-semibold tabular-nums shrink-0 ${
                              isActive ? 'text-[#141210]/80' : 'text-[#A89984]'
                            }`}
                          >
                            {dishCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Centered Single-Language Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span
            className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]"
            aria-hidden="true"
          />
          <span className="font-small-label inline-flex items-center gap-1.5 text-[11px] tracking-widest text-[#E5C158]">
            <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.menuList.badge}</span>
          </span>
          <span
            className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]"
            aria-hidden="true"
          />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#F7F1E5] leading-tight text-balance">
          {t.menuList.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#D4C8B6] leading-relaxed">
          {t.menuList.sub}
        </p>
      </div>

      {/* Search & Dietary Filter Toolbar */}
      <div className="bg-[#181613] rounded-xl border border-[#332B1E] p-4 mb-6 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#A89984] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t.menuList.searchPh}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#11100E] border border-[#332B1E] focus:border-[#D4AF37] text-sm text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none transition-colors"
              aria-label={t.menuList.searchPh}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-[#A89984] hover:text-[#F7F1E5] cursor-pointer outline-none"
                aria-label="Clear menu search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Diet Filter Segmented Controls */}
          <div
            className="inline-flex flex-wrap items-center p-1 rounded-lg bg-[#11100E] border border-[#2B2419] self-start lg:self-auto shrink-0 max-w-full"
            role="group"
            aria-label="Dietary filter"
          >
            <button
              type="button"
              onClick={() => handleDietChange('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'all'
                  ? 'bg-[#D4AF37] text-[#141210]'
                  : 'text-[#D4C8B6] hover:text-[#F7DF94]'
              }`}
            >
              {t.menuList.allDiet}
            </button>
            <button
              type="button"
              onClick={() => handleDietChange('veg')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'veg'
                  ? 'bg-[#256D47] text-white'
                  : 'text-[#D4C8B6] hover:text-[#6EE7B7]'
              }`}
            >
              {t.menuList.vegOnly}
            </button>
            <button
              type="button"
              onClick={() => handleDietChange('nonveg')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'nonveg'
                  ? 'bg-[#A14B1A] text-white'
                  : 'text-[#D4C8B6] hover:text-[#E5C158]'
              }`}
            >
              {t.menuList.nonVegOnly}
            </button>
          </div>
        </div>

        {/* Status Summary Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#2B2419] text-xs text-[#A89984] tabular-nums">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#E5C158]">
              {searchMatchedCategories.length} / {dietMatchedCategories.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {totalMatchingDishes} {t.menuList.dishesWord}
            </span>
            {selectedDishes.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#6EE7B7] font-semibold">
                  {selectedDishes.length} {t.menuList.selectedWord}
                </span>
              </>
            )}
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline text-[#A89984]">
              {t.menuList.hoverMobileHint}
            </span>
          </div>

          {isSearchOrFilterActive && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-[#E5C158] hover:underline cursor-pointer outline-none"
            >
              {t.menuList.clearFilters}
            </button>
          )}
        </div>
      </div>

      {/* Master-Detail Split View: Left Side All Menus List -> Right Side Cards Grid */}
      {searchMatchedCategories.length === 0 || !activeCategory || !displayedActiveCategory ? (
        <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-10 text-center">
          <p className="text-sm sm:text-base text-[#D4C8B6] mb-4">
            {t.menuList.noResults}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer outline-none"
          >
            {t.menuList.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Vertical Menu Category Directory */}
          <aside
            ref={asideRef}
            className="lg:col-span-3 lg:sticky lg:top-24 bg-[#181613] rounded-2xl border border-[#332B1E] overflow-hidden min-w-0"
            aria-label={t.menuList.allCategories}
          >
            <div className="px-4 py-3.5 bg-[#141210] border-b border-[#2B2419] flex items-center justify-between gap-2">
              <span className="font-small-label text-xs uppercase tracking-widest text-[#E5C158] truncate">
                {t.menuList.allCategoriesShort}
              </span>
              <span className="font-small-label text-[11px] text-[#A89984] tabular-nums shrink-0">
                {searchMatchedCategories.length}
              </span>
            </div>

            {/* Sidebar Search Box: Desktop only (mobile/tablet uses the search inside the collapsed switcher bar) */}
            <div className="hidden lg:block p-2.5 bg-[#141210]/90 border-b border-[#2B2419] relative">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-[#D4AF37] absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={sidebarSearch}
                  onChange={e => setSidebarSearch(e.target.value)}
                  placeholder="Search categories or menu items..."
                  aria-label="Search categories or menu items"
                  className="w-full pl-8 pr-7 py-2 rounded-lg bg-[#1E1A15] border border-[#3A3022] focus:border-[#D4AF37] text-xs text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none transition-colors"
                />
                {sidebarSearch && (
                  <button
                    type="button"
                    onClick={() => setSidebarSearch('')}
                    aria-label="Clear sidebar search"
                    className="absolute right-2 text-[#A89984] hover:text-[#E5C158] cursor-pointer outline-none"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {sidebarSearch.trim().length > 0 && (
                <div className="mt-2 max-h-64 overflow-y-auto rounded-lg bg-[#11100E] border border-[#3A3022] divide-y divide-[#241F17] [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E]">
                  {sidebarSearchResults.categories.length === 0 &&
                  sidebarSearchResults.items.length === 0 ? (
                    <p className="px-3 py-3 text-[11px] text-[#A89984] text-center">
                      No matching category or item found.
                    </p>
                  ) : (
                    <>
                      {sidebarSearchResults.categories.length > 0 && (
                        <div className="p-1.5">
                          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                            Categories
                          </div>
                          {sidebarSearchResults.categories.map(cat => {
                            const CatIcon = CATEGORY_ICONS[cat.iconKey];
                            return (
                              <button
                                key={`s-cat-${cat.id}`}
                                type="button"
                                onClick={() => handleSelectSidebarSearchCategory(cat.id)}
                                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left hover:bg-[#241F17] text-[#F7F1E5] transition-colors cursor-pointer outline-none"
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <CatIcon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                                  <span className="text-xs font-semibold truncate">{cat.title}</span>
                                </span>
                                <span className="text-[10px] text-[#A89984] tabular-nums shrink-0">
                                  {cat.count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {sidebarSearchResults.items.length > 0 && (
                        <div className="p-1.5">
                          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                            Items
                          </div>
                          {sidebarSearchResults.items.map(item => {
                            const isPicked = selectedSet.has(item.canonicalName);
                            return (
                              <button
                                key={`s-item-${item.subId}`}
                                type="button"
                                onClick={() =>
                                  handleSelectSidebarSearchItem(
                                    item.catId,
                                    item.subId,
                                    item.canonicalName
                                  )
                                }
                                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left hover:bg-[#241F17] transition-colors cursor-pointer outline-none"
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`w-2 h-2 rounded-full shrink-0 ${
                                      item.isVeg ? 'bg-[#34D399]' : 'bg-[#E06C4D]'
                                    }`}
                                  />
                                  <span className="min-w-0">
                                    <span className="block text-xs font-medium text-[#F7F1E5] truncate">
                                      {item.subName}
                                    </span>
                                    <span className="block text-[10px] text-[#A89984] truncate">
                                      {item.catTitle} · {item.groupName}
                                    </span>
                                  </span>
                                </span>
                                {isPicked && (
                                  <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            <nav
              ref={sidebarNavRef}
              className="p-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 max-h-[260px] sm:max-h-[300px] lg:max-h-[calc(100vh-11rem)] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#11100E] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/55 hover:[&::-webkit-scrollbar-thumb]:bg-[#E5C158]"
            >
                {searchMatchedCategories.map(cat => {
                  const IconComp = CATEGORY_ICONS[cat.iconKey];
                  const isActive = cat.id === activeCategory.id;
                  const displayCat = isActive ? displayedActiveCategory : cat;
                  const totalInCategory = displayCat.items.reduce(
                    (sum, grp) => sum + grp.subItems.length,
                    0
                  );
                  const selectedInCat = cat.items.reduce(
                    (sum, grp) =>
                      sum +
                      grp.subItems.filter(sub => {
                        const cName = canonicalLookups.subNameMap.get(sub.id);
                        return cName ? selectedSet.has(cName) : false;
                      }).length,
                    0
                  );

                  return (
                    <div key={cat.id} className="col-span-1 min-w-0">
                      <button
                        type="button"
                        data-cat-id={cat.id}
                        onClick={() => handleSelectSidebarCategory(cat.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 sm:px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer outline-none min-w-0 ${
                          isActive
                            ? 'bg-[#D4AF37] text-[#141210] shadow-md'
                            : 'bg-[#141210]/70 text-[#F7F1E5] hover:bg-[#241F17] border border-transparent hover:border-[#D4AF37]/30'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <IconComp
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#141210]' : 'text-[#D4AF37]'
                            }`}
                          />
                          <span className="text-xs sm:text-sm font-semibold truncate">
                            {cat.title}
                          </span>
                        </span>

                        <span className="flex items-center gap-1 shrink-0 tabular-nums">
                          {selectedInCat > 0 && (
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                isActive
                                  ? 'bg-[#141210] text-[#E5C158]'
                                  : 'bg-[#256D47] text-white'
                              }`}
                            >
                              {selectedInCat}
                            </span>
                          )}
                          <span
                            className={`text-[11px] font-semibold ${
                              isActive ? 'text-[#141210]/80' : 'text-[#A89984]'
                            }`}
                          >
                            {totalInCategory}
                          </span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </nav>

            {/* Quick Exit Menu Button in Sticky Sidebar Footer */}
            <div className="p-2.5 bg-[#141210] border-t border-[#2B2419]">
              <button
                type="button"
                onClick={handleExitMenu}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#241F17] hover:bg-[#D4AF37] text-[#E5C158] hover:text-[#141210] border border-[#D4AF37]/40 text-xs font-bold transition-colors cursor-pointer outline-none"
              >
                <span className="truncate">{t.menuList.exitMenuBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </aside>

          {/* RIGHT COLUMN: Selected Menu's Items Rendered in Distinct Enlarge-on-Hover Cards */}
          <div ref={rightContentRef} className="lg:col-span-9 min-w-0 space-y-6">
            {/* Active Category Banner */}
            <div className="bg-[#181613] rounded-2xl border border-[#D4AF37]/30 px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4 min-w-0">
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-xl bg-[#241F17] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                  {(() => {
                    const ActiveIcon = CATEGORY_ICONS[displayedActiveCategory.iconKey];
                    return <ActiveIcon className="w-5 h-5 text-[#E5C158]" />;
                  })()}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F7F1E5] leading-snug break-words">
                    {displayedActiveCategory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A89984] mt-0.5 break-words">
                    {displayedActiveCategory.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 max-w-full">
                {/* Hot / Cold / All Filter Segmented Control inside Beverages */}
                {displayedActiveCategory.id === 'beverages' && (
                  <div
                    className="inline-flex flex-wrap items-center p-1 rounded-lg bg-[#11100E] border border-[#2B2419] max-w-full"
                    role="group"
                    aria-label={t.menuList.beveragesTempAria}
                  >
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('all')}
                      className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'all'
                          ? 'bg-[#D4AF37] text-[#141210]'
                          : 'text-[#D4C8B6] hover:text-[#F7DF94]'
                      }`}
                    >
                      <CupSoda className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempAll}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('hot')}
                      className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'hot'
                          ? 'bg-[#C26A27] text-white'
                          : 'text-[#D4C8B6] hover:text-[#F5B076]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempHot}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('cold')}
                      className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'cold'
                          ? 'bg-[#2C7A94] text-white'
                          : 'text-[#D4C8B6] hover:text-[#7ED0EA]'
                      }`}
                    >
                      <Snowflake className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempCold}</span>
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-[#D4C8B6] tabular-nums shrink-0">
                  <span>
                    {displayedActiveCategory.items.length} {t.menuList.groupsWord}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#E5C158]">
                    {displayedActiveCategory.items.reduce(
                      (sum, grp) => sum + grp.subItems.length,
                      0
                    )}{' '}
                    {t.menuList.dishesWord}
                  </span>
                </div>
              </div>
            </div>

            {/* Section Groups within Selected Menu */}
            {displayedActiveCategory.items.length === 0 ? (
              <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-8 text-center">
                <p className="text-sm text-[#D4C8B6] mb-3">
                  {t.menuList.noResults}
                </p>
                <button
                  type="button"
                  onClick={() => setBevTempFilter('all')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer outline-none"
                >
                  {t.menuList.tempAll}
                </button>
              </div>
            ) : (
              displayedActiveCategory.items.map(group => {
              const groupSubIds = group.subItems.map(s => s.id);
              const groupAllSelected =
                groupSubIds.length > 0 &&
                groupSubIds.every(id => {
                  const cName = canonicalLookups.subNameMap.get(id);
                  return cName ? selectedSet.has(cName) : false;
                });

              const isChutneysSection = group.id === 'bf-chutneys-podis';

              return (
                <div
                  key={group.id}
                  id={`menu-group-${group.id}`}
                  className="bg-[#181613] rounded-2xl border border-[#332B1E] p-4 sm:p-5 scroll-mt-36"
                >
                  {/* Group Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#2B2419]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-9 rounded-lg overflow-hidden border border-[#D4AF37]/30 bg-[#0E0D0B] shrink-0">
                        <MenuDishImage
                          src={group.image}
                          alt={group.name}
                          loaderSize="xs"
                          className="w-full h-full object-cover"
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-base sm:text-lg font-semibold text-[#F7F1E5] leading-snug">
                          {group.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#A89984] mt-0.5 tabular-nums">
                          <span>{group.subtitle}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              group.isVeg
                                ? 'text-[#6EE7B7] font-semibold'
                                : 'text-[#E5C158] font-semibold'
                            }
                          >
                            {group.isVeg
                              ? t.specialities.pureVeg
                              : t.specialities.nonVeg}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleGroupDishes(groupSubIds)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        groupAllSelected
                          ? 'bg-[#256D47] text-white'
                          : 'bg-[#241F17] text-[#E5C158] border border-[#D4AF37]/35 hover:bg-[#D4AF37] hover:text-[#141210]'
                      }`}
                    >
                      {groupAllSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.menuList.allAddedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.menuList.selectGroupBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Dedicated Hot Sambar Add-On Banner inside Breakfast Chutneys */}
                  {isChutneysSection && (
                    <div className="mb-4 p-3 rounded-xl bg-[#141210] border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src="/assets/menu/sambar_bowl.webp"
                          alt={t.menuList.pairSambarPrompt}
                          referrerPolicy="no-referrer"
                          className="w-12 h-9 rounded-md object-cover border border-[#332B1E] shrink-0"
                          loading="eager"
                          decoding="async"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-[#F7F1E5]">
                          {t.menuList.pairSambarPrompt}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleDish(sambarCanonicalName)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                          isSambarAdded
                            ? 'bg-[#256D47] text-white'
                            : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210]'
                        }`}
                      >
                        {isSambarAdded
                          ? t.menuList.sambarAddedBtn
                          : t.menuList.addSambarBtn}
                      </button>
                    </div>
                  )}

                  {/* Distinct Cards Grid: Image + Bottom (Name + Add '+' Button) + Smooth 5-10px Hover Enlargement */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {group.subItems.map((sub, subIdx) => {
                      const canonicalSubName =
                        canonicalLookups.subNameMap.get(sub.id) || sub.name;
                      const isSelected = selectedSet.has(canonicalSubName);
                      const hasAddons = Boolean(
                        sub.addons && sub.addons.length > 0
                      );
                      const addonCanonicalKeys = sub.addons?.map(
                        a => `${canonicalSubName} — ${a.name}`
                      );

                      const { imageUrl, previewedAddons } = resolveSubPreview(
                        sub,
                        canonicalSubName,
                        hoveredAddonBySub[sub.id]
                      );
                      const previewedAddonText = previewedAddons
                        .map(a => getLocalizedAddonLabel(a, currentLang))
                        .join(' + ');

                      return (
                        <div
                          key={sub.id}
                          data-sub-id={sub.id}
                          className={`relative rounded-xl border flex flex-col overflow-hidden transform-gpu transition-all duration-200 ease-out hover:scale-[1.035] hover:-translate-y-1.5 hover:z-10 hover:shadow-[0_16px_32px_rgba(0,0,0,0.7)] ${
                            highlightedSubId === sub.id
                              ? 'bg-[#2B2417] border-[#E5C158] ring-2 ring-[#E5C158] ring-offset-2 ring-offset-[#181613] shadow-[0_0_24px_rgba(229,193,88,0.45)] z-10'
                              : isSelected
                              ? 'bg-[#241F17] border-[#D4AF37]/80 shadow-md'
                              : 'bg-[#141210] border-[#2E261B] hover:border-[#D4AF37]/75'
                          }`}
                        >
                          {/* Top Dish Image Area (Hover enlarges card only; Click opens larger photo + section menu) */}
                          <div
                            role="button"
                            tabIndex={0}
                            aria-label={`${sub.name} — ${t.menuList.previewDishAria}`}
                            onClick={() =>
                              openModalForDish(
                                displayedActiveCategory.id,
                                group.id,
                                sub.id
                              )
                            }
                            onKeyDown={e => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openModalForDish(
                                  displayedActiveCategory.id,
                                  group.id,
                                  sub.id
                                );
                              }
                            }}
                            className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0D0B] border-b border-[#241F17] cursor-pointer select-none group/photo outline-none"
                          >
                            {imageUrl ? (
                              <MenuDishImage
                                src={imageUrl}
                                alt={
                                  previewedAddonText
                                    ? `${sub.name} (${previewedAddonText})`
                                    : sub.name
                                }
                                loaderSize="md"
                                draggable={false}
                                className="w-full h-full object-cover pointer-events-none"
                                loading="eager"
                                decoding="async"
                                fetchPriority={subIdx < 6 ? 'high' : 'auto'}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1A150E] via-[#13100C] to-[#0E0C09]">
                                <CookingPotAnimation size="md" />
                              </div>
                            )}

                            {/* FSSAI Veg / Non-Veg Mark */}
                            <span
                              className="absolute top-2.5 left-2.5 w-6 h-6 rounded-md bg-[#11100E]/85 border border-[#332B1E] flex items-center justify-center pointer-events-none"
                              aria-label={
                                sub.isVeg
                                  ? t.specialities.pureVeg
                                  : t.specialities.nonVeg
                              }
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                                  sub.isVeg
                                    ? 'border-[#34D399]'
                                    : 'border-[#E06C4D]'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    sub.isVeg
                                      ? 'bg-[#34D399]'
                                      : 'bg-[#E06C4D]'
                                  }`}
                                />
                              </span>
                            </span>

                            {/* Inspect / Enlarge Affordance */}
                            <span
                              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md bg-[#11100E]/80 border border-[#D4AF37]/30 text-[#E5C158] flex items-center justify-center opacity-85 group-hover/photo:opacity-100 group-hover/photo:bg-[#D4AF37] group-hover/photo:text-[#141210] transition-colors pointer-events-none"
                              aria-hidden="true"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </span>

                            {/* Active Topping(s) Label Strip & Visual Swatches */}
                            {previewedAddons.length > 0 && (
                              <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/90 via-black/75 to-transparent flex items-center justify-between gap-2 text-[11px] font-semibold text-[#F7DF94] pointer-events-none">
                                <span className="truncate">
                                  {t.menuList.previewingAddonPrefix}{' '}
                                  {previewedAddonText}
                                </span>
                                {previewedAddons.length > 1 && (
                                  <span
                                    className="flex items-center gap-1 shrink-0"
                                    aria-hidden="true"
                                  >
                                    {previewedAddons.map(a => {
                                      const swatch =
                                        sub.previewByAddon?.[a.id] || a.image;
                                      return swatch ? (
                                        <img
                                          key={a.id}
                                          src={swatch}
                                          alt=""
                                          referrerPolicy="no-referrer"
                                          className="w-5 h-4 rounded-[3px] object-cover border border-[#D4AF37]/70"
                                        />
                                      ) : null;
                                    })}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Card Bottom Bar: Item Name + '+' Add Symbol Button */}
                          <div className="p-3.5 flex items-center justify-between gap-2.5">
                            <div className="min-w-0">
                              <h5
                                className={`font-serif text-base font-semibold leading-snug line-clamp-2 ${
                                  isSelected ? 'text-[#F7DF94]' : 'text-[#F7F1E5]'
                                }`}
                              >
                                {sub.name}
                              </h5>
                              {hasAddons && !isSelected && (
                                <p className="text-[11px] text-[#A89984] mt-0.5 truncate">
                                  {t.menuList.addonsAvailableHint}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                handleToggleSubDish(
                                  sub.id,
                                  canonicalSubName,
                                  addonCanonicalKeys
                                )
                              }
                              aria-label={
                                isSelected
                                  ? `${t.menuList.addedBtn}: ${sub.name}`
                                  : `${t.menuList.selectBtn}: ${sub.name}`
                              }
                              aria-pressed={isSelected}
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer outline-none ${
                                isSelected
                                  ? 'bg-[#256D47] text-white shadow-sm'
                                  : 'bg-[#1C1915] text-[#E5C158] border border-[#D4AF37]/45 hover:bg-[#D4AF37] hover:text-[#141210] hover:border-[#D4AF37]'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              ) : (
                                <Plus className="w-4 h-4 stroke-[2.5]" />
                              )}
                            </button>
                          </div>

                          {/* Customizable Sub-Menu Revealed When Selected (with Mutual Exclusion & Live Previews) */}
                          {hasAddons && isSelected && sub.addons && (
                            <div className="px-3.5 pb-3.5 pt-0">
                              <div className="p-2.5 rounded-lg bg-[#11100E] border border-[#D4AF37]/30 space-y-2">
                                <p className="text-[11px] font-semibold text-[#E5C158] truncate">
                                  {t.menuList.customizePrefix} {sub.name}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {sub.addons.map(addon => {
                                    const addonCanonicalKey = `${canonicalSubName} — ${addon.name}`;
                                    const isAddonSelected =
                                      selectedSet.has(addonCanonicalKey);
                                    const addonThumb = getAddonChipThumb(
                                      sub,
                                      canonicalSubName,
                                      addon
                                    );
                                    const addonLabel = getLocalizedAddonLabel(
                                      addon,
                                      currentLang
                                    );

                                    return (
                                      <button
                                        key={addon.id}
                                        type="button"
                                        onMouseEnter={() =>
                                          setHoveredAddonBySub(prev => ({
                                            ...prev,
                                            [sub.id]: addon.id,
                                          }))
                                        }
                                        onMouseLeave={() =>
                                          setHoveredAddonBySub(prev => ({
                                            ...prev,
                                            [sub.id]: null,
                                          }))
                                        }
                                        onClick={() =>
                                          handleToggleAddonWithExclusion(
                                            sub,
                                            canonicalSubName,
                                            addon
                                          )
                                        }
                                        className={`inline-flex items-center gap-1.5 pr-2 pl-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer max-w-full min-w-0 text-left leading-tight outline-none ${
                                          isAddonSelected
                                            ? 'bg-[#256D47] text-white'
                                            : 'bg-[#1C1915] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/70 hover:text-[#F7DF94]'
                                        }`}
                                      >
                                        {addonThumb ? (
                                          <img
                                            src={addonThumb}
                                            alt={addonLabel}
                                            referrerPolicy="no-referrer"
                                            className="w-5 h-4 rounded-[3px] object-cover shrink-0"
                                            loading="eager"
                                            decoding="async"
                                          />
                                        ) : null}
                                        <span className="break-words min-w-0">{addonLabel}</span>
                                        {isAddonSelected ? (
                                          <Check className="w-3 h-3 shrink-0" />
                                        ) : (
                                          <Plus className="w-3 h-3 text-[#D4AF37] shrink-0" />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
              })
            )}

            {/* Bottom Explicit Next-Category & Exit-Menu Bar */}
            <div
              className="bg-[#181613] rounded-2xl border border-[#D4AF37]/30 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
            >
              {nextCategory ? (
                <div className="flex flex-wrap items-center gap-3 min-w-0 max-w-full">
                  <span className="text-xs sm:text-sm text-[#D4C8B6] break-words">
                    {t.menuList.autoAdvanceHint}{' '}
                    <span className="font-semibold text-[#F7DF94]">
                      {nextCategory.title}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectSidebarCategory(nextCategory.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#241F17] hover:bg-[#D4AF37] text-[#E5C158] hover:text-[#141210] border border-[#D4AF37]/40 text-xs font-bold transition-colors cursor-pointer max-w-full text-left outline-none"
                  >
                    <span className="break-words">
                      {t.menuList.nextCategoryPrefix} {nextCategory.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              ) : (
                <span className="text-xs sm:text-sm text-[#D4C8B6] break-words">
                  {displayedActiveCategory.title}
                </span>
              )}

              <button
                type="button"
                onClick={handleExitMenu}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer max-w-full shrink-0 outline-none"
              >
                <span className="break-words">{t.menuList.exitMenuBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centered Screen Modal (Opened Only on Click): Enlarged Photo + Live Add-On Previews + Complete Section Menu */}
      {activeModal && activeModalData && modalPreview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-preview-modal-title"
          onClick={closePreviewModal}
        >
          <div
            ref={modalPanelRef}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-[#161310] border border-[#D4AF37]/45 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#11100E] border-b border-[#2B2419] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] truncate">
                  {activeModalData.cat.title} · {activeModalData.grp.name}
                </p>
                <h3
                  id="dish-preview-modal-title"
                  className="font-serif text-lg sm:text-xl font-semibold text-[#F7F1E5] truncate mt-0.5"
                >
                  {activeModalData.sub.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={closePreviewModal}
                aria-label={t.menuList.closeModalLabel}
                className="p-2 rounded-lg bg-[#1C1915] border border-[#332B1E] text-[#D4C8B6] hover:text-[#F7F1E5] hover:border-[#D4AF37] cursor-pointer outline-none shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Dual-Column Body */}
            <div className="overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Left: Enlarged Live Dish Preview & Select Control */}
              <div className="md:col-span-7 space-y-3.5">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#0E0D0B]">
                  {modalPreview.imageUrl ? (
                    <MenuDishImage
                      src={modalPreview.imageUrl}
                      alt={
                        modalPreview.previewedAddons.length > 0
                          ? `${activeModalData.sub.name} — ${modalPreview.previewedAddons
                              .map(a => getLocalizedAddonLabel(a, currentLang))
                              .join(' + ')}`
                          : activeModalData.sub.name
                      }
                      loaderSize="lg"
                      className="w-full h-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1A150E] via-[#13100C] to-[#0E0C09]">
                      <CookingPotAnimation size="lg" />
                    </div>
                  )}

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#11100E]/85 border border-[#332B1E] text-xs font-semibold text-[#F7F1E5]">
                    <span
                      className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                        activeModalData.sub.isVeg
                          ? 'border-[#34D399]'
                          : 'border-[#E06C4D]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          activeModalData.sub.isVeg
                            ? 'bg-[#34D399]'
                            : 'bg-[#E06C4D]'
                        }`}
                      />
                    </span>
                    <span>
                      {activeModalData.sub.isVeg
                        ? t.specialities.pureVeg
                        : t.specialities.nonVeg}
                    </span>
                  </span>

                  {modalPreview.previewedAddons.length > 0 && (
                    <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-gradient-to-t from-black/90 via-black/75 to-transparent flex items-center justify-between gap-2.5 text-xs sm:text-sm font-semibold text-[#F7DF94]">
                      <span className="truncate">
                        {t.menuList.previewingAddonPrefix}{' '}
                        {modalPreview.previewedAddons
                          .map(a => getLocalizedAddonLabel(a, currentLang))
                          .join(' + ')}
                      </span>
                      {modalPreview.previewedAddons.length > 1 && (
                        <span
                          className="flex items-center gap-1.5 shrink-0"
                          aria-hidden="true"
                        >
                          {modalPreview.previewedAddons.map(a => {
                            const swatch =
                              activeModalData.sub.previewByAddon?.[a.id] || a.image;
                            return swatch ? (
                              <img
                                key={a.id}
                                src={swatch}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="w-6 h-5 rounded object-cover border border-[#D4AF37]/70"
                              />
                            ) : null;
                          })}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#11100E] border border-[#2B2419]">
                  <div className="min-w-0">
                    <h4 className="font-serif text-lg font-semibold text-[#F7F1E5]">
                      {activeModalData.sub.name}
                    </h4>
                    <p className="text-xs text-[#A89984] mt-0.5">
                      {activeModalData.grp.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleSubDish(
                        activeModalData.sub.id,
                        modalCanonicalName,
                        modalAddonKeys
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap outline-none ${
                      isModalSubSelected
                        ? 'bg-[#256D47] text-white'
                        : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210]'
                    }`}
                  >
                    {isModalSubSelected ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.menuList.addedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>{t.menuList.selectBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right: Add-On Toppings Live Previews + Complete Section Menu */}
              <div className="md:col-span-5 flex flex-col gap-4">
                {activeModalData.sub.addons && activeModalData.sub.addons.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-[#11100E] border border-[#D4AF37]/30 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      {t.menuList.addonsPreviewTitle}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {activeModalData.sub.addons.map(addon => {
                        const addonKey = `${modalCanonicalName} — ${addon.name}`;
                        const isAddonSelected = selectedSet.has(addonKey);
                        const addonThumb = getAddonChipThumb(
                          activeModalData.sub,
                          modalCanonicalName,
                          addon
                        );
                        const addonLabel = getLocalizedAddonLabel(addon, currentLang);

                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onMouseEnter={() => setModalHoveredAddonId(addon.id)}
                            onMouseLeave={() => setModalHoveredAddonId(null)}
                            onClick={() => {
                              setModalHoveredAddonId(addon.id);
                              handleToggleAddonWithExclusion(
                                activeModalData.sub,
                                modalCanonicalName,
                                addon
                              );
                            }}
                            className={`flex items-center gap-2 p-1.5 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer outline-none ${
                              isAddonSelected
                                ? 'bg-[#256D47] text-white border border-[#34D399]/50'
                                : 'bg-[#1C1915] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/70 hover:text-[#F7DF94]'
                            }`}
                          >
                            {addonThumb ? (
                              <img
                                src={addonThumb}
                                alt={addonLabel}
                                referrerPolicy="no-referrer"
                                className="w-8 h-6 rounded object-cover shrink-0"
                              />
                            ) : null}
                            <span className="truncate flex-1">{addonLabel}</span>
                            {isAddonSelected ? (
                              <Check className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Complete Section Menu */}
                <div className="flex-1 flex flex-col min-h-0 rounded-xl bg-[#11100E] border border-[#2B2419] overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#181613] border-b border-[#2B2419] flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] truncate">
                      {t.menuList.sectionMenuTitle}: {activeModalData.grp.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#A89984] tabular-nums shrink-0">
                      {activeModalData.grp.subItems.length}
                    </span>
                  </div>

                  <ul className="divide-y divide-[#2B2419]/80 overflow-y-auto max-h-60 md:max-h-72 list-none m-0 p-0">
                    {activeModalData.grp.subItems.map(item => {
                      const itemCanonical =
                        canonicalLookups.subNameMap.get(item.id) || item.name;
                      const isItemSelected = selectedSet.has(itemCanonical);
                      const isViewing = item.id === activeModalData.sub.id;
                      const itemAddonKeys = item.addons?.map(
                        a => `${itemCanonical} — ${a.name}`
                      );
                      const { imageUrl: itemThumb } = resolveSubPreview(
                        item,
                        itemCanonical
                      );

                      return (
                        <li
                          key={item.id}
                          className={`flex items-center justify-between gap-2.5 px-3 py-2 transition-colors ${
                            isViewing ? 'bg-[#241F17]' : 'hover:bg-[#181613]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setModalHoveredAddonId(null);
                              setActiveModal({
                                catId: activeModalData.cat.id,
                                groupId: activeModalData.grp.id,
                                subId: item.id,
                              });
                            }}
                            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer outline-none"
                          >
                            <div className="w-10 h-8 rounded border border-[#332B1E] bg-[#0E0D0B] overflow-hidden shrink-0">
                              <MenuDishImage
                                src={itemThumb}
                                alt={item.name}
                                loaderSize="xs"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="min-w-0">
                              <span
                                className={`block text-xs font-semibold truncate ${
                                  isViewing ? 'text-[#F7DF94]' : 'text-[#F7F1E5]'
                                }`}
                              >
                                {item.name}
                              </span>
                              <span className="block text-[10px] text-[#A89984]">
                                {item.isVeg
                                  ? t.specialities.pureVeg
                                  : t.specialities.nonVeg}
                              </span>
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSubDish(
                                item.id,
                                itemCanonical,
                                itemAddonKeys
                              )
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                              isItemSelected
                                ? 'bg-[#256D47] text-white'
                                : 'bg-[#1C1915] text-[#E5C158] border border-[#332B1E] hover:bg-[#D4AF37] hover:text-[#141210]'
                            }`}
                          >
                            {isItemSelected ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>{t.menuList.addedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>{t.menuList.selectBtn}</span>
                              </>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
