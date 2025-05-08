Feature:

  As a registered user,
  I want to view all the cars
  based on some conditions
  that are available in FlexiRide platform

  Background:
    Given user is logged in


  @smoke @regression @cars
  Scenario: View all cars
    Given user has the base URI
    When the user sends a GET request to "/cars"
    Then the response status should be 200
    And the response should match with the "carResponse" schema


  @smoke @cars
  Scenario Outline: View cars with id
    Given user has the base URI
    When the user sends a GET request to "<endpoint>"
    Then the response status should be 200
    And the response should match with the "carResponse" schema
    And the car "<modelName>" should match

    Examples:
      | endpoint                       | modelName      |
      | /cars/6819ced6601d738b008388f4 | Tesla Model 3  |
      | 6819ced6601d738b008388ee       | Toyota Corolla |
      | 6819ced6601d738b008388ef       | Honda Civic    |

    @smoke @cars
      Scenario: Popular cars
      Given user has the base URI
      When the user sends a GET request to "/cars/popular"
      Then the response status should be 200
      And the response should match with the "carResponse" schema