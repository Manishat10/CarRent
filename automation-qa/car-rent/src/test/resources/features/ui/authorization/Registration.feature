Feature: User Registration

  As an unregistered visitor,
  they want to register for a new account
  in order to access the FlexiRide platform

  Background:
    Given the user is on the Home page
    When the user clicks on Log in link
    Then the user gets redirected to the Log in page
    When the user clicks on Create an account link
    Then the user gets redirected to the Registration page


  Scenario Outline: Successfully register with valid credentials
    Given the user has entered the following valid data
      | name   | surname   | email   | password   | confirmPassword   |
      | <name> | <surname> | <email> | <password> | <confirmPassword> |
    When the user clicks on Register button
    Then the user should be redirected to the login page

    Examples:
      | name   | surname | email            | password | confirmPassword |
      | Joseph | Joestar | jojo@gmail.com   | Jojo@123 | Jojo@123        |
      | Jotaro | Kujo    | kujojo@gmail.com | Kujo@321 | Kujo@321        |