package org.epam.carrent.pages;

import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.NoSuchElementException;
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

    @FindBy(xpath = "//button[.='Login']")
    private WebElement loginButton;

    @FindBy(xpath = "//a/child::strong[.=' Create an account']")
    private WebElement createAnAccountLink;

    @FindBy(xpath = "//input[@id = 'email']/../following-sibling::span")
    private WebElement emailErrorLabel;
    @FindBy(xpath = "//input[@id = 'password']/../following-sibling::span")
    private WebElement passwordErrorLabel;

    // --------------- Actions ---------------

    public LoginPage setEmailInput(String email) {
        typeAndFocusOut(emailInput, email, "emailInput");
        return this;
    }

    public LoginPage setPasswordInput(String password) {
        type(passwordInput, password, "passwordInput");
        return this;
    }

    public void clickLoginButton() {
        click(loginButton, "loginButton");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL"));
//        return new HomePage(driver);
    }

    public String getEmailError() {
        waitForTextToAppear(emailErrorLabel);
        return getText(emailErrorLabel, "emailErrorLabel");
    }

    public String getPasswordError() {
        waitForTextToAppear(passwordErrorLabel);
        return getText(passwordErrorLabel, "passwordErrorLabel");
    }

    public void clickCreateAnAccountLink() {
        click(createAnAccountLink, "createAnAccountLink");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "registration");
    }

    @Override
    public String getFieldError(String fieldName) {
        return switch (fieldName) {
            case "emailInput" -> getEmailError();
            case "passwordInput" -> getPasswordError();
            default -> throw new NoSuchElementException("No such input available");
        };
    }
}
