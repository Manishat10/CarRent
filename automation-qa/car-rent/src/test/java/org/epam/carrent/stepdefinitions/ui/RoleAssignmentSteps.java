package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.pages.RegistrationPage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.Assert;

import java.util.Properties;

public class RoleAssignmentSteps {
    private static final Logger logger = LoggerFactory.getLogger(RoleAssignmentSteps.class);
    private HomePage homePage;
    private LoginPage loginPage;
    private RegistrationPage registrationPage;
    public Properties properties;
    String browser;

    private final TestContextUi testContextUi = TestContextManager.getTestContext();

    @Then("the user should see {string} in the right side of the header")
    public void userShouldSeeNameAndRole(String expectedUserNameAndRole) {
       HomePage homePage1 = new HomePage(testContextUi.getWebDriver());
        Assert.assertEquals(homePage1.getUserNameAndRole(), expectedUserNameAndRole);
    }
}
