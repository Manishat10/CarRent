Feature: Role Assignment

  As a Visitor/User/Support Agent/Admin
  I want to see my appropriate role
  in the header of the home page

  Background:
    Given the user is on the Home page


  @deez
  Scenario: Visitor is not logged in
    Then the user should see "Login" in the right side of the header

#  @deez
#  Scenario: Visitor is logged in
#    