Feature: User Registration

  As an unregistered visitor,
  I want to register for a new account
  in order to access the FlexiRide platform

  Background:
    Given the user is on the Home page
    When the user clicks on Log in link
    Then the user gets redirected to the Log in page
    When the user clicks on Create an account link
    Then the user gets redirected to the Registration page


  @smoke @success
  Scenario Outline: Successfully register with valid credentials
    Given the user has entered the following data
      | name   | surname   | email   | password   | confirmPassword   |
      | <name> | <surname> | <email> | <password> | <confirmPassword> |
    When the user clicks on Register button
    Then the user should be redirected to the login page

    Examples:
      | name   | surname | email                    | password   | confirmPassword |
      | Sai    | Swayam  | saiswayam_shree@epam.com | Password!1 | Password!1      |


  @smoke @emptySpaces
  Scenario Outline: User tries to input empty spaces into a field
    Given the user is on registration page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field                | data  | message                                       |
      | nameInput            | " "   | "Name is required"                            |
      | surnameInput         | "  "  | "Name is required"                            |
      | emailInput           | "   " | "Email is required"                           |
      | passwordInput        | " "   | "Password must be at least 8 characters long" |
      | confirmPasswordInput | " "   | "Passwords must match"                        |


  @smoke @invalidNameAndSurname
  Scenario Outline: User tries to input invalid name and surname
    Given the user is on registration page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field        | data           | message                          |
      | nameInput    | ""             | "Name is required"               |
      | nameInput    | "Sai "         | "Blank spaces are not allowed"   |
      | nameInput    | "1"            | "Only Latin letters are allowed" |
      | nameInput    | "@"            | "Only Latin letters are allowed" |
      | nameInput    | "Swayam Shree" | "Blank spaces are not allowed"   |
      | surnameInput | "22 "          | "Blank spaces are not allowed"                               |
      | surnameInput | "abc$"         | "Only Latin letters are allowed" |


  @smoke @invalidEmail
  Scenario Outline: User tries to input invalid email
    Given the user is on registration page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field      | data           | message                |
      | emailInput | ""             | "Email is required"    |
      | emailInput | " "            | "Email is required"                     |
      | emailInput | "saigmail.com" | "Invalid email format" |
      | emailInput | "sai@gmailcom" | "Invalid email format" |
      | emailInput | "@."           | "Invalid email format" |


  @smoke @invalidEmail
  Scenario Outline: User tries to input a registered email
    Given the user has entered the following data
      | name   | surname   | email   | password   | confirmPassword   |
      | <name> | <surname> | <email> | <password> | <confirmPassword> |
    When the user clicks on Register button
    Then the user should see "This email is already registered." below the "emailInput"

    Examples:
      | name | surname | email                    | password   | confirmPassword |
      | Sai  | Swayam  | saiswayam_shree@epam.com | Password!1 | Password!1      |


  @smoke @invalidPassword
  Scenario Outline: User tries to input invalid password
    Given the user is on registration page
    When the user enters <data> into the "<field>"
    Then the user should see <message> below the "<field>"

    Examples:
      | field         | data        | message                                                            |
      | passwordInput | "  "        | "Password must be at least 8 characters long"                      |
      | passwordInput | "abc"       | "Password must be at least 8 characters long"                      |
      | passwordInput | "abcdABCD"  | "Password must contain one digit, one special character (@$!%*?&)" |
      | passwordInput | "abcdABCD1" | "Password must contain one special character (@$!%*?&)"            |
      | passwordInput | "abcdABCD!" | "Password must contain one digit"                                  |
      | passwordInput | "ABCD123!"  | "Password must contain one lowercase letter"                       |
      | passwordInput | "abcd123!"  | "Password must contain one uppercase letter"                       |


  @smoke @invalidConfirmPassword
  Scenario Outline:  User tries to input invalid confirm password
    Given the user is on registration page
    When the user has entered the following data
      | name   | surname   | email   | password   | confirmPassword   |
      | <name> | <surname> | <email> | <password> | <confirmPassword> |
    When the user clicks on Register button
    Then the user should see "Passwords must match" below the "confirmPasswordInput"

    Examples:
      | name | surname | email                    | password   | confirmPassword |
      | Sai  | Swayam  | saiswayam_shree@epam.com | Password!1 | Password!       |
      | Sai  | Swayam  | saiswayam_shree@epam.com | Password!1 | Password!12     |
