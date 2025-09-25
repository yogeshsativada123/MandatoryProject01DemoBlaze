Feature: Contact Form

  @regression @yogesh
  Scenario: verify user able Submit contact form in Demoblaze application
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User clicks on contact button
    And User fills contact form with valid data
    Then User clicks on send message button