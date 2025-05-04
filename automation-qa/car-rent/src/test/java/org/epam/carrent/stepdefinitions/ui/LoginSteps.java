package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.WebDriver;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.Assert;

import java.util.Properties;

public class LoginSteps {
    private static final Logger logger = LoggerFactory.getLogger(LoginSteps.class);
    private HomePage homePage;
    private LoginPage loginPage;
    public Properties properties;
    String browser;

    private final TestContextUi testContextUi = TestContextManager.getTestContext();

    @When("the user clicks on Login button")
    public void userClicksOnLoginButton() {
        loginPage.clickLoginButton();
    }

    @Then("the user should be redirected to the homepage")
    public void userRedirectedToHomePage() throws InterruptedException {
        homePage = new HomePage(testContextUi.getWebDriver());
        String expectedUrl = ConfigReader.getProperty("URL");
        homePage.waitUntilPageLoaded(expectedUrl);
        Assert.assertEquals(homePage.getCurrentUrl(), expectedUrl);
    }

    @Given("the user is on login page")
    public void userIsOnLoginPage() {
        Assert.assertEquals(loginPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "registration");
    }





}
