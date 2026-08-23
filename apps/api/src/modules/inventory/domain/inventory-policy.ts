import Decimal from 'decimal.js';

export type DecimalInput = string | Decimal;

export type InventoryBalance = {
  onHand: DecimalInput;
  reserved: DecimalInput;
};

export type InventoryState = {
  onHand: Decimal;
  reserved: Decimal;
};

export class InventoryPolicy {
  static available(balance: InventoryBalance): Decimal {
    const state = this.normalize(balance);
    return state.onHand.minus(state.reserved);
  }

  static reserve(balance: InventoryBalance, quantity: DecimalInput): InventoryState {
    const state = this.normalize(balance);
    const requested = this.positiveQuantity(quantity);

    if (this.available(state).lessThan(requested)) {
      throw new Error('Insufficient available inventory');
    }

    return {
      onHand: state.onHand,
      reserved: state.reserved.plus(requested),
    };
  }

  static release(balance: InventoryBalance, quantity: DecimalInput): InventoryState {
    const state = this.normalize(balance);
    const released = this.positiveQuantity(quantity);

    if (state.reserved.lessThan(released)) {
      throw new Error('Cannot release more inventory than reserved');
    }

    return {
      onHand: state.onHand,
      reserved: state.reserved.minus(released),
    };
  }

  static deliver(balance: InventoryBalance, quantity: DecimalInput): InventoryState {
    const state = this.normalize(balance);
    const delivered = this.positiveQuantity(quantity);

    if (state.reserved.lessThan(delivered)) {
      throw new Error('Cannot deliver more inventory than reserved');
    }

    if (state.onHand.lessThan(delivered)) {
      throw new Error('Cannot deliver more inventory than on-hand stock');
    }

    return {
      onHand: state.onHand.minus(delivered),
      reserved: state.reserved.minus(delivered),
    };
  }

  private static normalize(balance: InventoryBalance): InventoryState {
    const onHand = this.finiteDecimal(balance.onHand, 'On-hand stock');
    const reserved = this.finiteDecimal(balance.reserved, 'Reserved stock');

    if (onHand.isNegative() || reserved.isNegative()) {
      throw new Error('Inventory quantities cannot be negative');
    }

    if (reserved.greaterThan(onHand)) {
      throw new Error('Reserved inventory cannot exceed on-hand stock');
    }

    return { onHand, reserved };
  }

  private static positiveQuantity(quantity: DecimalInput): Decimal {
    const value = this.finiteDecimal(quantity, 'Inventory quantity');

    if (value.lessThanOrEqualTo(0)) {
      throw new Error('Inventory quantity must be greater than zero');
    }

    return value;
  }

  private static finiteDecimal(value: DecimalInput, label: string): Decimal {
    const decimal = new Decimal(value);

    if (!decimal.isFinite()) {
      throw new Error(`${label} must be finite`);
    }

    return decimal;
  }
}
