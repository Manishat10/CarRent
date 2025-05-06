Feature: User Registration

  AS an unregistered user,
  I want to register for a new account
  in order to access the FlexiRide platform

  Background:
    Given user has the base URI


  Scenario Outline: Verify response schema
    Given user sends request for registration with following data
      | email   | firstName   | lastName   | password   |
      | <email> | <firstName> | <lastName> | <password> |
    When the user sends a POST request to "/auth/signup" with the request payload
    Then the response status should be 201
    And the response should match with the "signupResponse" schema

    Examples:
      | email                    | firstName | lastName | password   |
      | saiswayam_shree@epam.com | Sai       | Swayam   | Password!1 |