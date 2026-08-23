import Decimal from 'decimal.js';
import { InventoryPolicy } from './inventory-policy';

describe('InventoryPolicy', () => {
  it('calculates available inventory from on-hand and reserved quantities', () => {
    const available = InventoryPolicy.available({ onHand: '20', reserved: '5' });

    expect(available.equals(15)).toBe(true);
  });

  it('reserves available inventory without changing the physical stock', () => {
    const result = InventoryPolicy.reserve({ onHand: '20', reserved: '5' }, '4');

    expect(result.onHand.equals(20)).toBe(true);
    expect(result.reserved.equals(9)).toBe(true);
    expect(InventoryPolicy.available(result).equals(11)).toBe(true);
  });

  it('rejects a reservation greater than the available stock', () => {
    expect(() =>
      InventoryPolicy.reserve({ onHand: '20', reserved: '5' }, '16'),
    ).toThrow('Insufficient available inventory');
  });

  it('releases a reservation', () => {
    const result = InventoryPolicy.release({ onHand: '20', reserved: '5' }, '2');

    expect(result.onHand.equals(20)).toBe(true);
    expect(result.reserved.equals(3)).toBe(true);
  });

  it('turns a reservation into a physical stock exit on delivery', () => {
    const result = InventoryPolicy.deliver({ onHand: '20', reserved: '5' }, '5');

    expect(result.onHand.equals(15)).toBe(true);
    expect(result.reserved.equals(0)).toBe(true);
  });

  it('does not rely on binary floating point for quantities', () => {
    const result = InventoryPolicy.reserve(
      { onHand: new Decimal('0.3'), reserved: '0' },
      '0.1',
    );

    expect(InventoryPolicy.available(result).equals('0.2')).toBe(true);
  });

  it('rejects invalid inventory states and quantities', () => {
    expect(() => InventoryPolicy.available({ onHand: '2', reserved: '3' })).toThrow(
      'Reserved inventory cannot exceed on-hand stock',
    );
    expect(() => InventoryPolicy.reserve({ onHand: '2', reserved: '0' }, '0')).toThrow(
      'Inventory quantity must be greater than zero',
    );
  });

  it('rejects non-finite quantities', () => {
    expect(() => InventoryPolicy.available({ onHand: 'NaN', reserved: '0' })).toThrow(
      'On-hand stock must be finite',
    );
    expect(() => InventoryPolicy.reserve({ onHand: '10', reserved: '0' }, 'Infinity')).toThrow(
      'Inventory quantity must be finite',
    );
  });

  it('rejects releasing or delivering more than reserved', () => {
    expect(() => InventoryPolicy.release({ onHand: '20', reserved: '5' }, '6')).toThrow(
      'Cannot release more inventory than reserved',
    );
    expect(() => InventoryPolicy.deliver({ onHand: '20', reserved: '5' }, '6')).toThrow(
      'Cannot deliver more inventory than reserved',
    );
  });
});
