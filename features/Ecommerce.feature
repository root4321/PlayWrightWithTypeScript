Feature: Placing an order on the Ecommerce application
  @Regression @Sanity @foo
  Scenario: Placing the Order
    Given a login to Ecommerce application with "vinittyagi09@hotmail.com" and "passpasswordword"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order in present in the OrderHistory
