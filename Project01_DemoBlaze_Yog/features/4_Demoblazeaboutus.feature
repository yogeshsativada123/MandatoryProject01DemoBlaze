Feature: About Us

@regression @yogesh
  Scenario: user verify About us modal functionality
    Given User navigates to Demoblaze homepage
    When User clicks on login button in home page
    And User enters existing user name and password
    And User clicks on about us button
    Then User plays and closes the video