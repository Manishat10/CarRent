package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.pages.RegistrationPage;
import org.epam.carrent.utils.browserfactory.BrowserFactory;
import org.openqa.selenium.WebDriver;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.Assert;

import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.util.Properties;

public class RegistrationSteps {
    private static final Logger log = LoggerFactory.getLogger(RegistrationSteps.class);
    private WebDriver driver;
    private HomePage homePage;
    private LoginPage loginPage;
    private RegistrationPage registrationPage;
    public Properties properties;
    String browser;

    @Before
    public void setup() throws IOException {
        FileReader configFile = new FileReader(".//src//test//resources//config.properties");
        properties = new Properties();
        properties.load(configFile);

        browser = properties.getProperty("browser");
        driver = BrowserFactory.getDriver(browser).createDriver();
    }

    @After
    public void cleanup() {
        if (driver != null)
            driver.quit();
    }

    @Given("the user is on the Home page")
    public void userIsOnRegistrationPage() {
        driver.get(properties.getProperty("URL"));
        homePage = new HomePage(driver);
    }

    @When("the user clicks on Log in link")
    public void theUserClicksOnLogInLink() {
        loginPage = homePage
                .clickLoginLink();
    }

    @Then("the user gets redirected to the Log in page")
    public void theUserGetsRedirectedToTheLogInPage() {
        Assert.assertEquals(loginPage.getCurrentUrl(), properties.getProperty("URL") + "login");
    }

    @When("the user clicks on Create an account link")
    public void theUserClicksOnCreateAnAccountLink() {
        registrationPage = loginPage.clickCreateAnAccountLink();
    }

    @Then("the user gets redirected to the Registration page")
    public void theUserGetsRedirectedToTheRegistrationPage() {
        Assert.assertEquals(registrationPage.getCurrentUrl(), properties.getProperty("URL") + "registration");
    }


}
