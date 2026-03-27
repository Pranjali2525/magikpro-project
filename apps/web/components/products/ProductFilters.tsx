'use client';

import { Category } from '../../types/product';
import { X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'react';

interface ProductFiltersProps {
  brand: string;
  categories: Category[];
  selectedCategories: string[];
  selectedPrice?: string;
  selectedRating?: string;
  selectedAvailability?: string;
  selectedSort?: string;
  visibleProductsCount: number;
  totalProductsCount: number;
  onCategoryToggle: (categorySlug: string) => void;
  onPricePresetChange: (pricePreset?: string) => void;
  onRatingChange: (rating?: string) => void;
  onAvailabilityChange: (availability?: string) => void;
  onSortChange: (sortPreset?: string) => void;
  onClearAll: () => void;
  onPriceChange: (min?: number, max?: number) => void;
}

export default function ProductFilters({
  brand,
  categories,
  selectedCategories,
  selectedPrice,
  selectedRating,
  selectedAvailability,
  selectedSort,
  visibleProductsCount,
  totalProductsCount,
  onCategoryToggle,
  onPricePresetChange,
  onRatingChange,
  onAvailabilityChange,
  onSortChange,
  onClearAll,
  onPriceChange,
}: ProductFiltersProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [pinnedMenu, setPinnedMenu] = useState<string | null>(null);
  const [stickyTop, setStickyTop] = useState(112);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const header = document.getElementById('global-header');
    if (!header) return;

    const updateStickyTop = () => {
      setStickyTop(header.offsetHeight);
    };

    updateStickyTop();

    const observer = new ResizeObserver(updateStickyTop);
    observer.observe(header);
    window.addEventListener('resize', updateStickyTop);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateStickyTop);
    };
  }, []);


  const categoryOptions = useMemo(() => {
    return categories.map((item) => ({
     label: item.name,
     value: item.slug,
    }));
  }, [categories]);

  const priceOptions = [
    { label: '₹0 – ₹200', value: '0-200', min: 0, max: 200 },
    { label: '₹200 – ₹500', value: '200-500', min: 200, max: 500 },
    { label: '₹500 – ₹1000', value: '500-1000', min: 500, max: 1000 },
    { label: 'Above ₹1000', value: '1000-plus', min: 1000, max: undefined },
  ];

  const ratingOptions = [
    { label: '4★ & up', value: '4' },
    { label: '3★ & up', value: '3' },
    { label: '2★ & up', value: '2' },
  ];

  const availabilityOptions = [
    { label: 'In Stock', value: 'in-stock' },
    { label: 'Out of Stock', value: 'out-of-stock' },
  ];

  const sortOptions = [
    { label: 'Newest', value: 'newest' },
    { label: 'Price Low to High', value: 'price-low' },
    { label: 'Price High to Low', value: 'price-high' },
    { label: 'Best Selling', value: 'best-selling' },
    { label: 'Top Rated', value: 'top-rated' },
  ];

  const selectedCategoryItems = categoryOptions.filter((item) => selectedCategories.includes(item.value));
  const selectedCategoryLabel =
    selectedCategoryItems.length === 0
      ? undefined
      : selectedCategoryItems.length === 1
        ? selectedCategoryItems[0]?.label
        : `${selectedCategoryItems.length} selected`;
  const selectedPriceLabel = priceOptions.find((item) => item.value === selectedPrice)?.label;
  const selectedRatingLabel = ratingOptions.find((item) => item.value === selectedRating)?.label;
  const selectedAvailabilityLabel = availabilityOptions.find((item) => item.value === selectedAvailability)?.label;
  const selectedSortLabel = sortOptions.find((item) => item.value === selectedSort)?.label;

  const activeFiltersCount = [selectedCategories.length > 0, selectedPrice, selectedRating, selectedAvailability, selectedSort].filter(Boolean).length;
  return (
    <div className="sticky z-30 mb-2" style={{ top: `${stickyTop}px` }} ref={wrapperRef} data-brand={brand}>
      <div className="bg-white py-2">
        <div className="flex flex-col gap-2 pb-0 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto px-2 -mx-2 sm:gap-3 sm:overflow-visible sm:px-0 sm:mx-0">
            <DropdownPill
              menuKey="category"
              label="Category"
              value={selectedCategoryLabel}
              isOpen={openMenu === 'category'}
              onToggle={() => setOpenMenu(openMenu === 'category' ? null : 'category')}
            >
              {categoryOptions.map((item) => (
                <MenuItem
                  key={item.value}
                  active={selectedCategories.includes(item.value)}
                  onClick={() => {
                    onCategoryToggle(item.value);
                    setOpenMenu(null);
                    setPinnedMenu(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </DropdownPill>

            <DropdownPill
              menuKey="price"
              label="Price"
              value={selectedPriceLabel}
              isOpen={openMenu === 'price'}
              onToggle={() => setOpenMenu(openMenu === 'price' ? null : 'price')}
            >
              {priceOptions.map((item) => (
                <MenuItem
                  key={item.value}
                  active={selectedPrice === item.value}
                  onClick={() => {
                    onPricePresetChange(item.value);
                    onPriceChange(item.min, item.max);
                    setOpenMenu(null);
                    setPinnedMenu(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </DropdownPill>

            <DropdownPill
              menuKey="rating"
              label="Rating"
              value={selectedRatingLabel}
              isOpen={openMenu === 'rating'}
              onToggle={() => setOpenMenu(openMenu === 'rating' ? null : 'rating')}
            >
              {ratingOptions.map((item) => (
                <MenuItem
                  key={item.value}
                  active={selectedRating === item.value}
                  onClick={() => {
                    onRatingChange(item.value);
                    setOpenMenu(null);
                    setPinnedMenu(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </DropdownPill>

            <DropdownPill
              menuKey="availability"
              label="Availability"
              value={selectedAvailabilityLabel}
              isOpen={openMenu === 'availability'}
              onToggle={() => setOpenMenu(openMenu === 'availability' ? null : 'availability')}
            >
              {availabilityOptions.map((item) => (
                <MenuItem
                  key={item.value}
                  active={selectedAvailability === item.value}
                  onClick={() => {
                    onAvailabilityChange(item.value);
                    setOpenMenu(null);
                    setPinnedMenu(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </DropdownPill>

            <DropdownPill
              menuKey="sort"
              label="Sort By"
              value={selectedSortLabel}
              isOpen={openMenu === 'sort'}
              onToggle={() => setOpenMenu(openMenu === 'sort' ? null : 'sort')}
            >
              {sortOptions.map((item) => (
                <MenuItem
                  key={item.value}
                  active={selectedSort === item.value}
                  onClick={() => {
                    onSortChange(item.value);
                    setOpenMenu(null);
                    setPinnedMenu(null);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </DropdownPill>
          </div>

          <p className="shrink-0 text-xs text-gray-500 sm:text-sm">
            Showing {visibleProductsCount} of {totalProductsCount} products
          </p>
        </div>

        {(activeFiltersCount > 0) && (
          <div className="mt-3 mx-2 rounded-xl bg-gray-50/70 p-2.5 sm:mx-0">
            <div className="flex flex-wrap items-center gap-2">
            {selectedCategoryItems.map((item) => (
              <Tag key={item.value} label={`Category: ${item.label}`} onRemove={() => onCategoryToggle(item.value)} />
            ))}
            {selectedPriceLabel && (
              <Tag
                label={`Price: ${selectedPriceLabel}`}
                onRemove={() => {
                  onPricePresetChange(undefined);
                  onPriceChange(undefined, undefined);
                }}
              />
            )}
            {selectedRatingLabel && (
              <Tag label={`Rating: ${selectedRatingLabel}`} onRemove={() => onRatingChange(undefined)} />
            )}
            {selectedAvailabilityLabel && (
              <Tag label={`Availability: ${selectedAvailabilityLabel}`} onRemove={() => onAvailabilityChange(undefined)} />
            )}
            {selectedSortLabel && (
              <Tag label={`Sort: ${selectedSortLabel}`} onRemove={() => onSortChange(undefined)} />
            )}

            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                onClick={onClearAll}
                className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  function DropdownPill({
    menuKey,
    label,
    value,
    isOpen,
    onToggle,
    children,
  }: {
    menuKey: string;
    label: string;
    value?: string;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
  }) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

    useLayoutEffect(() => {
      if (!isOpen || !buttonRef.current) return;

      const updatePosition = () => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const menuWidth = 224;
        const viewportPadding = 8;
        const maxLeft = window.innerWidth - menuWidth - viewportPadding;
        const left = Math.min(Math.max(rect.left, viewportPadding), Math.max(maxLeft, viewportPadding));

        setMenuPosition({ top: rect.bottom + 8, left });
      };

      updatePosition();
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);

      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
      };
    }, [isOpen]);

    return (
      <div
        className="relative shrink-0"
        onMouseLeave={() => {
          if (!pinnedMenu) {
            setOpenMenu(null);
          }
        }}
      >
        <button
          ref={buttonRef}
          onClick={() => {
            if (pinnedMenu === menuKey) {
              setPinnedMenu(null);
              setOpenMenu(null);
              return;
            }

            setPinnedMenu(menuKey);
            setOpenMenu(menuKey);
          }}
          onMouseEnter={() => {
            if (!pinnedMenu) {
              setOpenMenu(menuKey);
            }
          }}
          className={`flex min-w-max items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors cursor-pointer ${
            isOpen || value
              ? 'border-gray-300 bg-gray-100 text-gray-800'
              : 'border-transparent bg-transparent text-gray-600 hover:border-gray-200 hover:bg-gray-50 hover:text-gray-800'
          }`}
        >
          <span>{value ? `${label}: ${value}` : label}</span>
          <ChevronDown size={15} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.16 }}
              className="fixed z-40 w-56 overflow-hidden rounded-xl border border-white/50 bg-white/40 shadow-xl backdrop-blur-md"
              style={{ top: menuPosition.top, left: menuPosition.left }}
            >
              <div className="max-h-64 overflow-auto py-1">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  function MenuItem({
    children,
    active,
    onClick,
  }: {
    children: React.ReactNode;
    active: boolean;
    onClick: () => void;
  }) {
    return (
      <button
        onClick={onClick}
        className={`block w-full px-4 py-2 text-left text-sm transition-colors cursor-pointer ${
          active ? 'bg-blue-50 font-medium text-blue-600' : 'text-gray-700 hover:bg-gray-50'
        }`}
      >
        <div className="flex items-center justify-between">
          <span>{children}</span>
          {active && <span className="text-blue-600">✓</span>}
        </div>
      </button>
    );
  }

  function Tag({ label, onRemove }: { label: string; onRemove: () => void }) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700">
        {label}
        <button onClick={onRemove} className="rounded-full p-0.5 hover:bg-gray-200 cursor-pointer transition-colors" aria-label={`Remove ${label}`}>
          <X size={13} />
        </button>
      </span>
    );
  }
}