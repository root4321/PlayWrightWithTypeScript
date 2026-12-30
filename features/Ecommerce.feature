Feature: Placing an order on the Ecommerce application-1
  @Regression @Sanity @foo
  Scenario: Placing the Order-1
    Given a login to Ecommerce application with "vinittyagi09@hotmail.com" and "passpasswordword"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order in present in the OrderHistory


  @Regression
  Scenario Outline: Placing the Order-2
    Given a login to Ecommerce application with "<username>" and "<password>"
    When Add "<product>" to Cart
    Then Verify "<product>" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order in present in the OrderHistory
    
    Examples:
      | username       |password|product|
      | vinittyagi09@hotmail.com | passpasswordword | ZARA COAT 3 |
      | vinittyagi09@hotmail.com | passpasswordword | ADIDAS ORIGINAL |