Feature: User Login

 @regression @yogesh
  Scenario: Verify user able to login successful in Demoblaze application
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    Then User verify user name after successful login