import { ActivePromo } from '../../types/promo';

export function buildPromoMarqueeText(activePromos: ActivePromo[]): string {
  if (activePromos.length === 0) return '';

  return activePromos
    .map((promo) => {
      const discountLabel = promo.discountType === 'percentage'
        ? `${promo.discountValue}% OFF`
        : `Rs ${promo.discountValue} OFF`;
      const minOrderLabel = promo.minOrderValue
        ? `on orders above Rs ${promo.minOrderValue}`
        : 'on eligible orders';
      return `${discountLabel} ${minOrderLabel}. Use code ${promo.code}.`;
    })
    .join('  |  ');
}
