package org.epam.carrent.pages;

import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class LoginPage extends BasePage {
    public LoginPage(WebDriver driver) {
        super(driver);
    }

    // --------------- Locators ---------------

    @FindBy(id = "email")
    private WebElement emailInput;
    @FindBy(id = "password")
    private WebElement passwordInput;

    @FindBy(id = "login")
    private WebElement loginButton;

    @FindBy(xpath = "//a/child::strong[.=' Create an account']")
    private WebElement createAnAccountLink;

    // --------------- Actions ---------------

    public LoginPage setEmailInput(String email) {
        type(emailInput, email, "emailInput");
        return this;
    }

    public LoginPage setPasswordInput(String password) {
        type(passwordInput, password, "passwordInput");
        return this;
    }

    public HomePage clickLoginButton() {
        click(loginButton, "loginButton");
        waitUntilPageLoaded(ConfigReader.getProperty("URL"));
        return new HomePage(driver);
    }

//    public RegistrationPage clickCreateAnAccountLink() {
//        click(createAnAccountLink, "createAnAccountLink");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "registration");
//        return new RegistrationPage(driver);
//    }

    public void clickCreateAnAccountLink() {
        click(createAnAccountLink, "createAnAccountLink");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "registration");
    }
}
