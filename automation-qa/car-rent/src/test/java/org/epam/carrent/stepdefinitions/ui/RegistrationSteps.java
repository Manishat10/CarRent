package org.epam.carrent.stepdefinitions.ui;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.pages.HomePage;
import org.epam.carrent.pages.LoginPage;
import org.epam.carrent.pages.RegistrationPage;
import org.epam.carrent.pojo.ui.User;
import org.epam.carrent.utils.ConfigReader;

import org.openqa.selenium.WebDriver;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.Assert;

import java.util.List;
import java.util.Map;
import java.util.Properties;

public class RegistrationSteps {
    private static final Logger logger = LoggerFactory.getLogger(RegistrationSteps.class);
    private HomePage homePage;
    private LoginPage loginPage;
    private RegistrationPage registrationPage;
    public Properties properties;
    String browser;

    private final TestContextUi testContextUi = TestContextManager.getTestContext();

    @Given("the user is on the Home page")
    public void userIsOnRegistrationPage() {
        WebDriver driver = testContextUi.getWebDriver();
        driver.get(ConfigReader.getProperty("URL"));
        homePage = new HomePage(driver);
        }

    @When("the user clicks on Log in link")
    public void theUserClicksOnLogInLink() {
        loginPage = homePage
                .clickLoginLink();
    }

    @Then("the user gets redirected to the Log in page")
    public void theUserGetsRedirectedToTheLogInPage() {
        Assert.assertEquals(loginPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "login");
    }

    @When("the user clicks on Create an account link")
    public void theUserClicksOnCreateAnAccountLink() {
        registrationPage = loginPage.clickCreateAnAccountLink();
    }

    @Then("the user gets redirected to the Registration page")
    public void theUserGetsRedirectedToTheRegistrationPage() {
        Assert.assertEquals(registrationPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "registration");
    }

    //------------------------------------------------------------------

    @Given("the user has entered the following data")
    public void enterDataIntoFields(DataTable dataTable) {
        List<Map<String, String>> data = dataTable.asMaps(String.class, String.class);


        for (Map<String, String> dataColumn : data) {
            User user = new User();
            System.out.println(user.toString());

            if (dataColumn.get("name") != null) {
//                registrationPage.setNameInput(dataColumn.get("name"));
                registrationPage.setNameInput(user.getName());
                System.out.println(registrationPage.getNameError());
            }
            if (dataColumn.get("surname") != null) {
//                registrationPage.setSurnameInput(dataColumn.get("surname"));
                registrationPage.setSurnameInput(user.getSurname());
                System.out.println(registrationPage.getSurnameError());
            }
            if (dataColumn.get("email") != null) {
//                registrationPage.setEmailInput(dataColumn.get("email"));
                registrationPage.setEmailInput(user.getEmail());
                System.out.println(registrationPage.getEmailError());
            }
            if (dataColumn.get("password") != null) {
//                registrationPage.setPasswordInput(dataColumn.get("password"));
                registrationPage.setPasswordInput(user.getPassword());
                System.out.println(registrationPage.getPasswordError());
            }
            if (dataColumn.get("confirmPassword") != null) {
//                registrationPage.setConfirmPasswordInput(dataColumn.get("confirmPassword"));
                registrationPage.setConfirmPasswordInput(user.getPassword());
                System.out.println(registrationPage.getConfirmPasswordError());
            }
        }
    }

    @When("the user clicks on Register button")
    public void userClicksOnRegisterButton() {
        loginPage = registrationPage.clickRegisterButton();
    }

    @Then("the user should be redirected to the login page")
    public void userRedirectedToLoginPage() throws InterruptedException {
        Assert.assertEquals(loginPage.getCurrentUrl(), ConfigReader.getProperty("URL") + "login");
    }
}
