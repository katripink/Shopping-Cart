const { calculateTotal } = require('./cart');

describe('Shopping Cart Calculation', () => {
  // 邏輯： 一般會員，無優惠券時，輸入金額等於輸出金額。
  test('should return original price for regular member with no coupon', () => {
    // Arrange
    const price = 1000;
    const memberType = 'regular';
    const hasCoupon = false;

    // Act
    const result = calculateTotal(price, memberType, hasCoupon);

    // Assert
    expect(result).toBe(1000);
  });
});
