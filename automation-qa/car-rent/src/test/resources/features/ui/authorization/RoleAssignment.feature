Feature: Role Assignment

  As a Visitor/User/Support Agent/Admin
  I want to see my appropriate role
  in the header of the home page

  Background:
   Given the user is on the Home page
    Then the user should be redirected to the homepage


  @visitorRole @roleAssignment
  Scenario: Visitor is not logged in
    Then the user should see "Login" in the right side of the header

  @clientRole @roleAssignment
  Scenario: Client is logged in
    Given the user visits the login page
    And the user enters "saiswayam_shree@epam.com" into "emailInput"
    And the user enters "Password!1" into "passwordInput"
    And the user clicks on Login button
    Then the user should see "Hello, Sai (Client)" in the right side of the header

  @supportAgentRole @roleAssignment
  Scenario: Support Agent is logged in
    Given the user visits the login page
    And the user enters "support_agent_1@example.com" into "emailInput"
    And the user enters "Support@1234" into "passwordInput"
    And the user clicks on Login button
    Then the user should see "Hello, John (Support)" in the right side of the header

  @adminRole @roleAssignment
  Scenario: Admin is logged in
    Given the user visits the login page
    And the user enters "robert_williams@example.com" into "emailInput"
    And the user enters "PASFsword!112233" into "passwordInput"
    And the user clicks on Login button
    Then the user should see "Hello, Robert (Admin)" in the right side of the header