Feature: User Login

  As a registered visitor,
  they want to login to the registered account
  in order to access the FlexiRide platform.

  Background:
    Given the user is on the Home page
    When the user clicks on Log in link
    Then the user gets redirected to the Log in page


    @smoke
    Scenario Outline: Login with valid credentials
      Given the user has entered the following data
        | email   | password   |
        | <email> | <password> |
      When the user clicks on Login button
      Then the user should be redirected to the homepage

      Examples:
        | email            | password |
        | jojo@gmail.com   | Jojo@123 |
        | kujojo@gmail.com | Kujo@321 |

  @smoke @invalidEmail
  Scenario Outline: User tries to input invalid email
    Given the user is on login page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field      | data           | message                    |
      | emailInput | ""             | "Blank spaces not allowed" |
      | emailInput | " "            | "Email is required"        |
      | emailInput | "saigmail.com" | "Invalid email format"     |
      | emailInput | "sai@gmailcom" | "Invalid email format"     |
      | emailInput | "@."           | "Invalid email format"     |


  @smoke @invalidPassword
  Scenario Outline: User tries to input invalid password
    Given the user is on login page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field         | data        | message                                                  |
      | passwordInput | "  "        | "Password must be at least 8 characters long"            |
      | passwordInput | "abc"       | "Password must be at least 8 characters long"            |
      | passwordInput | "abcdABCD"  | "Password must contain one digit, one special character" |
      | passwordInput | "abcdABCD1" | "Password must contain one special character"            |
      | passwordInput | "abcdABCD!" | "Password must contain one digit"                        |
      | passwordInput | "ABCD123!"  | "Password must contain one lowercase letter"             |
      | passwordInput | "abcd123!"  | "Password must contain one uppercase letter"             |

