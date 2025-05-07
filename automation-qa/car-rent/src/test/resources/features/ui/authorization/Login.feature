Feature: User Login

  As a registered visitor,
  they want to login to the registered account
  in order to access the FlexiRide platform.

  Background:
    Given the user is on the Home page
    When the user clicks on Log in link
    Then the user gets redirected to the Log in page


  @smoke @validLogin
  Scenario Outline: Login with valid credentials
    Given the user is on login page
    And the user has entered the following data in login page
      | email   | password   |
      | <email> | <password> |
    When the user clicks on Login button
    Then the user should be redirected to the homepage

    Examples:
      | email                    | password   |
      | saiswayam_shree@epam.com | Password!1 |

  @smoke @invalidLoginEmail
  Scenario Outline: User tries to input invalid email
    Given the user is on login page
    When the user enters <data> into "<field>"
    Then the user must see <message> below the "<field>"

    Examples:
      | field      | data           | message                    |
      | emailInput | ""             | "Email is required"        |
      | emailInput | " "            | "Blank spaces not allowed" |
      | emailInput | "saigmail.com" | "Invalid email format"     |
      | emailInput | "sai@gmailcom" | "Invalid email format"     |
      | emailInput | "@."           | "Invalid email format"     |


  @smoke @invalidLoginPassword
  Scenario Outline: User tries to input invalid password
    Given the user is on login page
    When the user enters <data> into "<field>"
    Then the user must see <message> below the "<field>"

    Examples:
      | field         | data        | message                                                                       |
      | passwordInput | "  "        | "Password must contain at least 8 characters"                                 |
      | passwordInput | "abc"       | "Password must contain at least 8 characters"                                 |
      | passwordInput | "abcdABCD"  | "Password should contain at least one digit, one special character (@$!%*?&)" |
      | passwordInput | "abcdABCD1" | "Password should contain at least one special character (@$!%*?&)"            |
      | passwordInput | "abcdABCD!" | "Password should contain at least one digit"                                  |
      | passwordInput | "ABCD123!"  | "Password should contain at least one lowercase letter"                       |
      | passwordInput | "abcd123!"  | "Password should contain at least one capital letter"                         |

