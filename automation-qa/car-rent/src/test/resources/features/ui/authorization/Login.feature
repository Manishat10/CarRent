Feature: User Login

  As a registered visitor,
  they want to login to the registered account
  in order to access the FlexiRide platform.

  Background:
    Given User has the base URL for the UI


    @smoke
    Scenario Outline: Login with valid credentials
      Given User has the login page
      When User enters email "<email>"
      And User enters password "<password>"
      And User click the login button
      Then User should be navigated to the "<page>" page

      Examples:
        | email                      | password       | page      |
        | saina_panda@epam.com      | sainaPanda@12  | HomePage  |
        | amisha_pruseth@epam.com   | amishaP21!     | HomePage  |
        | krutika_naik@epam.com     | Krut34$        | HomePage  |
        | arabh_p@gmail.com         | aRabh23%       | HomePage  |



  @regression
     Scenario Outline: Login with invalid credentials
       Given I have the login page
       When I enter email "<email>"
       And I enter password "<password>"
       And I click the login button
       Then I should see the error message "Invalid email or password"

       Examples:
         | email             | password       |
         | test123@gmail.com | WrongPass@123  |
         | invalid@email.com | Pleasework@123 |
         | test123@gmail.com | Sample!1112    |
         | qwerty@qwerty.com | Pleasework@123 |
