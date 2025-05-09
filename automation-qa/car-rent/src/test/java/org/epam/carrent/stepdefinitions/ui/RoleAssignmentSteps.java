package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.pages.RegistrationPage;
import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.WebDriver;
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
    HomePage homePage1;
    WebDriver driver;
    private final TestContextUi testContextUi;

    {
        testContextUi = TestContextManager.getTestContextUi();
        driver = testContextUi.getWebDriver();
        loginPage = new LoginPage(driver);
    }

    @Then("the user should see {string} in the right side of the header")
    public void userShouldSeeNameAndRole(String expectedUserNameAndRole) {
        homePage1 = new HomePage(testContextUi.getWebDriver());
        Assert.assertEquals(homePage1.getUserNameAndRole(), expectedUserNameAndRole);
    }

    @Given("the user visits the login page")
    public void theUserVisitsTheLoginPage() {
        String url = ConfigReader.getProperty("URL") + "login";
        driver.get(url);
        loginPage.waitUntilPageLoaded(url);
        Assert.assertEquals(loginPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "login");
    }
}
