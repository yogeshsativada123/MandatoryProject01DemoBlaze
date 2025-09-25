Feature: Product Search and cart functionality

@regression @yogesh
  Scenario: verify user able to Search and select laptop product
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User clicks on Laptops category
    And User views all product names and prints them
    And User clicks on required product name
    Then User should see correct product name and description on product page

    @regression @yogesh
  Scenario: verify user able to Add laptop product to cart
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User clicks on Laptops category
    And User views all product names and prints them
    And User clicks on required product name
    And User should see correct product name and description on product page
    Then User clicks on add to cart button

     @regression @yogesh
  Scenario: verify user able to Delete laptop product from cart
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User clicks on Laptops category
    And User views all product names and prints them
    And User clicks on required product name
    And User should see correct product name and description on product page
    And User clicks on add to cart button
    And User clicks on cart button
    And User verifies product name in cart page
    Then User clicks on delete button

     @regression @yogesh
  Scenario: Verify user able see next and previous navigation button in bottom of page in Demoblaze appliacation
     Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User scrolls to the bottom of the page
    And User clicks on next button
    And User clicks on previous button
    Then User should see navigation completed successfully