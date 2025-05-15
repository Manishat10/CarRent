package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.pojo.ui.User;
import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.Assert;

import java.util.List;
import java.util.Map;
import java.util.Properties;

public class LoginSteps {
    private static final Logger logger = LoggerFactory.getLogger(LoginSteps.class);
    private HomePage homePage;
    private LoginPage loginPage;
    public Properties properties;
    String browser;


    private final TestContextUi testContextUi;

    {
        testContextUi = TestContextManager.getTestContext();
        loginPage = new LoginPage(testContextUi.getWebDriver());
    }


    @Given("the user is on login page")
    public void userIsOnLoginPage() {
//        loginPage = new LoginPage(testContextUi.getWebDriver());
        Assert.assertEquals(loginPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "login");
    }

    @Given("the user has entered the following data in login page")
    public void enterDataIntoFields(DataTable dataTable) {
        List<Map<String, String>> data = dataTable.asMaps(String.class, String.class);


        for (Map<String, String> dataColumn : data) {
            if (dataColumn.get("email") != null) {
                loginPage.setEmailInput(dataColumn.get("email"));
            }
            if (dataColumn.get("password") != null) {
                loginPage.setPasswordInput(dataColumn.get("password"));
            }
        }
    }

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

    @When("the user enters {string} into {string}")
    public void userEntersDataIntoField(String data, String field) {
        switch (field) {
            case "emailInput" -> loginPage.setEmailInput(data);
            case "passwordInput" -> loginPage.setPasswordInput(data);
            default -> throw new NoSuchElementException("No such input available");
        }
    }

    @Then("the user must see {string} below the {string}")
    public void userShouldSeeErrorMessage(String message, String field) {
        String actualMessage = loginPage.getFieldError(field);
        Assert.assertEquals(loginPage.getFieldError(field), message);
        System.out.println(actualMessage);
    }

}
