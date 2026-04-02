/**
 * Small, readable OOP examples (Strategy + Composition).
 * Intended for learning/copy-paste, not as a full framework.
 */

type Order = { sku: string; quantity: number };

class FixedPriceStrategy {
  constructor(private price: number) {}

  // “Interface” method: each strategy returns a numeric total.
  calculateTotal({ quantity }: { quantity: number }) {
    return this.price * quantity;
  }
}

type Tier = { minQty: number; pricePerUnit: number };

class TieredPricingStrategy {
  private tiers: Tier[];

  constructor(tiers: Tier[]) {
    // tiers: [{ minQty, pricePerUnit }, ...] sorted by minQty ascending
    this.tiers = [...tiers].sort((a, b) => a.minQty - b.minQty);
  }

  calculateTotal({ quantity }: { quantity: number }) {
    let chosen = this.tiers[0];
    for (const tier of this.tiers) {
      if (quantity >= tier.minQty) chosen = tier;
    }
    return chosen.pricePerUnit * quantity;
  }
}

class OrderService<TPricingStrategy extends { calculateTotal: (args: { quantity: number }) => number }> {
  private pricingStrategy: TPricingStrategy;

  constructor({ pricingStrategy }: { pricingStrategy: TPricingStrategy }) {
    // Dependency inversion: inject behavior, don’t hard-code it.
    this.pricingStrategy = pricingStrategy;
  }

  getTotal(order: Order) {
    // Composition: OrderService delegates calculation to a strategy.
    return this.pricingStrategy.calculateTotal(order);
  }
}

// -------- demo --------
const order: Order = { sku: "BOOK", quantity: 12 };

const fixed = new OrderService({
  pricingStrategy: new FixedPriceStrategy(10),
});
console.log("Fixed total:", fixed.getTotal(order));

const tiered = new OrderService({
  pricingStrategy: new TieredPricingStrategy([
    { minQty: 1, pricePerUnit: 12 },
    { minQty: 10, pricePerUnit: 9 },
    { minQty: 20, pricePerUnit: 7 },
  ]),
});
console.log("Tiered total:", tiered.getTotal(order));

