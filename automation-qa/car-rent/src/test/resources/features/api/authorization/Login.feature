Feature: User Login

  As a registered user,
  I want to login to my account
  in order to access the FlexiRide platform

  Background:
    Given user has the base URI

  @smoke @successLoginApi
  Scenario Outline: Valid client login
    Given user sends request for login with following data
      | email   | password   |
      | <email> | <password> |
    When the user sends a POST request to "/auth/sign-in" with the request payload
    Then the response status should be 200
    And the response should match with the "signInResponse" schema

    Examples:
      | email                    | password   |
      | saiswayam_shree@epam.com | Password!1 |
      | saiswayam_shree@epam.com | Password!1 |

  @smoke @invalidLoginApi
  Scenario Outline:  Invalid client login
    Given user sends request for login with following data
      | email   | password   |
      | <email> | <password> |
    When the user sends a POST request to "/auth/sign-in" with the request payload
    Then the response status should be 400
    And the error message should contain "<message>"

    Examples:
      | email                    | password   | message                                                                                                      |
      | saiswayam_shreeepam.com  | Password!1 | Invalid email format                                                                                         |
      | saiswayam_shree@epam.com | Password   | Password must include letters, numbers, and special characters \"@$!%*?#&^_-\" and be at least 8 characters. |