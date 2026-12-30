Feature: Placing an order on the Ecommerce application
  
  @Regression @bar
  Scenario: Placing the Order
    Given a login to Ecommerce application with "vinittyagi09@hotmail.com" and "passpasswordword"
    When Add "ADIDAS ORIGINAL" to Cart
    Then Verify "ADIDAS ORIGINAL" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order in present in the OrderHistory


  @Regression @bar @foo
  Scenario: Placing the Order
    Given a login to Ecommerce application with "vinittyagi09@hotmail.com" and "passpasswordword"
    When Add "ADIDAS ORIGINAL" to Cart
    Then Verify "ADIDAS ORIGINAL" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order in present in the OrderHistory
