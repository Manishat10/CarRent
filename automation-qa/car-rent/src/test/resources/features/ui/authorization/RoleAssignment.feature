Feature: Role Assignment

  As a Visitor/User/Support Agent/Admin
  I want to see my appropriate role
  in the header of the home page

  Background:
    Given the user visits the login page
    And the user enters "saiswayam_shree@epam.com" into "emailInput"
    And the user enters "Password!1" into "passwordInput"
    And the user clicks on Login button
    Then the user should be redirected to the homepage


#  @visitorRole
#  Scenario: Visitor is not logged in
#    Then the user should see "Login" in the right side of the header

  @clientRole
  Scenario: Client is logged in
    Then the user should see "Hello, Sai (Client)" in the right side of the header

  @supportAgentRole
  Scenario: Support Agent is logged in
    Then the user should see "Hello, Sai (Support Agent)" in the right side of the header

  @adminRole
  Scenario: Admin is logged in
    Then the user should see "Hello, Sai (Admin)" in the right side of the header