Feature: User Registration

  As an unregistered user,
  I want to register for a new account
  in order to access the FlexiRide platform

  Background:
    Given user has the base URI


  @ValidClientRegistration @smoke
  Scenario Outline: Valid client registration
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   |
      | <email> | <firstName> | <lastName> | <password> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 202
    And the success message should be "User successfully created"

    Examples:
      | email                | firstName | lastName | password       |
      | john.doe@example.com | John      | Doe      | StrongPass@123 |

  @smoke @schemaValidation
  Scenario Outline: Verify response schema
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   |
      | <email> | <firstName> | <lastName> | <password> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 200
    And the response should match with the "signupResponse" schema

    Examples:
      | email                    | firstName | lastName | password   |
      | saiswayam_shree@epam.com | Sai       | Swayam   | Password!1 |

  @missingFieldRegistration @regression
  Scenario Outline: Registration with missing field
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   | message   |
      | <email> | <firstName> | <lastName> | <password> | <message> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 400
    And the error message should contain "<message>"

    Examples:
      | email                   | firstName | lastName | password  | message                      |
      |                         | Alice     | Brown    | Pass@1234 | Email must not be empty      |
      | alice.brown@example.com |           | Brown    | Pass@1234 | First name must not be empty |
      | alice.brown@example.com | Alice     |          | Pass@1234 | Last name must not be empty  |
      | alice.brown@example.com | Alice     | Brown    |           | Password must not be empty   |

  @EmptyFieldRegistration @regression
  Scenario Outline: Registration with empty field
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   | message   |
      | <email> | <firstName> | <lastName> | <password> | <message> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 400
    And the error message should contain "<message>"

    Examples:
      | email                 | firstName | lastName | password  | message                      |
      | @empty                | Bob       | Smith    | Pass@1234 | Email must not be empty      |
      | bob.smith@example.com | @empty    | Smith    | Pass@1234 | First name must not be empty |
      | bob.smith@example.com | Bob       | @empty   | Pass@1234 | Last name must not be empty  |
      | bob.smith@example.com | Bob       | Smith    | @empty    | Password must not be empty   |

  @InvalidEmailFormat @regression
  Scenario Outline: Registration with invalid email format
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   |
      | <email> | <firstName> | <lastName> | <password> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 400
    And the error message should contain "Email Address is not valid"

    Examples:
      | email               | firstName | lastName | password  |
      | invalid-email       | Charlie   | Davis    | Pass@1234 |
      | invalid@email       | Diana     | Evans    | Pass@1234 |
      | invalid.email@      | Frank     | Harris   | Pass@1234 |
      | @invalid.com        | Grace     | Lewis    | Pass@1234 |
      | invalid@domain..com | Henry     | Walker   | Pass@1234 |

  @PasswordValidation @regression
  Scenario Outline: Registration with invalid password
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   | message   |
      | <email> | <firstName> | <lastName> | <password> | <message> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 400
    And the error message should contain "<message>"

    Examples:
      | email                 | firstName | lastName | password       | message                                                           |
      | frank.doe@example.com | Frank     | Doe      | weakpass@123   | Password must contain at least one uppercase letter               |
      | diana.smith@test.com  | Diana     | Smith    | STRONGPASS#456 | Password must contain at least one lowercase letter               |
      | bob.coach@test.com    | Bob       | Coach    | CoachPass@     | Password must contain at least one digit                          |
      | alice.trainer@ex.com  | Alice     | Trainer  | Trainer123     | Password must contain at least one special character (!@#$%^&*()) |
      | short@email.com       | Short     | Name     | Sh0rt!         | Password must be between 8 and 16 characters long                 |

  @DuplicateEmail @regression
  Scenario Outline: Registration with existing email
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   |
      | <email> | <firstName> | <lastName> | <password> |
    When the user sends a POST request to "/auth/sign-up" with the request payload
    Then the response status should be 409
    And the error message should contain "Email Id already exists"

    Examples:
      | email                 | firstName | lastName | password  |
      | frank.doe@example.com | Frank     | Doe      | Pass@1234 |
      | diana.smith@test.com  | Diana     | Smith    | Pass@1234 |

