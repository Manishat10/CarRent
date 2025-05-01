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


  @smoke
  Scenario Outline: Successfully register with valid credentials
    Given the user has entered the following data
      | name   | surname   | email   | password   | confirmPassword   |
      | <name> | <surname> | <email> | <password> | <confirmPassword> |
    When the user clicks on Register button
    Then the user should be redirected to the login page

    Examples:
      | name   | surname | email            | password | confirmPassword |
      | Joseph | Joestar | jojo@gmail.com   | Jojo@123 | Jojo@123        |
      | Jotaro | Kujo    | kujojo@gmail.com | Kujo@321 | Kujo@321        |


#  @smoke
#  Scenario Outline: Invalid name/surname
#    Given the user has entered the following data
#      | name   | surname   | email   | password   | confirmPassword   |
#      | <name> | <surname> | <email> | <password> | <confirmPassword> |
#    When the user clicks on Register button
#    Then the user should see the following error messages
#      | field   | errorMessage   |
#      | <field> | <errorMessage> |
#
#    Examples:
#      | name   | surname | email          | password | confirmPassword | field   | errorMessage                   |
#      | ""     | Joestar | jojo@gmail.com | Jojo@123 | Jojo@123        | name    | Name is required               |
#      | Joseph | ""      | jojo@gmail.com | Jojo@123 | Jojo@123        | surname | Surname is required            |
#      | 123    | Joestar | jojo@gmail.com | Jojo@123 | Jojo@123        | name    | Only Latin letters are allowed |
#      | Joseph | 456     | jojo@gmail.com | Jojo@123 | Jojo@123        | surname | Only Latin letters are allowed |

#  Scenario Outline: User tries to register but skips a mandatory field
#    Given I am registering
#    And I leave the "<field>" blank
#    When I click "Submit"
#    Then I should see "<message>"
#    And I should not be registered
#      | field         | message                         |
#      | Forename      | Please enter your forename      |
#      | Surname       | Please enter your surname       |
#      | Date of Birth | Please enter your date of birth |