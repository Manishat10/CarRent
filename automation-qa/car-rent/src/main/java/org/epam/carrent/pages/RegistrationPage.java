package org.epam.carrent.pages;

import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class RegistrationPage extends BasePage {
    public RegistrationPage(WebDriver driver) {
        super(driver);
    }

    // ------------------------------------------------ Locators ------------------------------------------------

    @FindBy(id = "name")
    private WebElement nameInput;
    @FindBy(id = "surname")
    private WebElement surnameInput;
    @FindBy(id = "email")
    private WebElement emailInput;
    @FindBy(id = "password")
    private WebElement passwordInput;
    @FindBy(id = "confirmPassword")
    private WebElement confirmPasswordInput;

    @FindBy(xpath = "//*[@id=\"root\"]/div/main/div/div/div[3]/form/div[3]/div/div/div")
    private WebElement passwordToggleButton;
    @FindBy(xpath = "//*[@id=\"root\"]/div/main/div/div/div[3]/form/div[4]/div/div/div")
    private WebElement confirmPasswordToggleButton;

    @FindBy(xpath = "//button[.='Cancel']")
    private WebElement cancelButton;
    @FindBy(xpath = "//button[.='Register']")
    private WebElement registerButton;

    @FindBy(xpath = "//strong[.='Log in']")
    private WebElement loginLink;

    @FindBy(xpath = "//input[@id = 'name']/../following-sibling::span")
    private WebElement nameErrorLabel;
    @FindBy(xpath = "//input[@id = 'surname']/../following-sibling::span")
    private WebElement surnameErrorLabel;
    @FindBy(xpath = "//input[@id = 'email']/../following-sibling::span")
    private WebElement emailErrorLabel;
    @FindBy(xpath = "//input[@id = 'password']/../following-sibling::span")
    private WebElement passwordErrorLabel;
    @FindBy(xpath = "//input[@id = 'confirmPassword']/../following-sibling::span")
    private WebElement confirmPasswordErrorLabel;

    // ------------------------------------------------ Actions ------------------------------------------------

    // Inputs
    public RegistrationPage setNameInput(String name) {
        typeAndFocusOut(nameInput, name, "nameInput");
        return this;
    }

    public RegistrationPage setSurnameInput(String surname) {
        type(surnameInput, surname, "surnameInput");
        return this;
    }

    public RegistrationPage setEmailInput(String email) {
        typeAndFocusOut(emailInput, email, "emailInput");
        return this;
    }

    public RegistrationPage setPasswordInput(String password) {
        type(passwordInput, password, "passwordInput");
        return this;
    }

    public RegistrationPage setConfirmPasswordInput(String confirmPassword) {
        type(confirmPasswordInput, confirmPassword, "confirmPasswordInput");
        return this;
    }

    // Buttons
    public RegistrationPage clickPasswordToggleButton() {
        click(passwordToggleButton, "passwordToggle");
        return this;
    }

    public RegistrationPage clickConfirmPasswordToggleButton() {
        click(confirmPasswordToggleButton, "confirmPasswordToggle");
        return this;
    }

    public LoginPage clickRegisterButton() {
        click(registerButton, "registerButton");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "login");
        return new LoginPage(driver);
    }

    public LoginPage clickLoginLink() {
        click(loginLink, "loginLink");
//        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "login");
        return new LoginPage(driver);
    }

    // Error labels
    public String getNameError() {
        waitForTextToAppear(nameErrorLabel);
        System.out.println(getText(nameErrorLabel, "nameErrorLabel"));
        return getText(nameErrorLabel, "nameErrorLabel");
    }

    public String getSurnameError() {
        waitForTextToAppear(surnameErrorLabel);
        System.out.println(getText(surnameErrorLabel, "surnameErrorLabel"));
        return getText(surnameErrorLabel, "surnameErrorLabel");
    }

    public String getEmailError() {
        waitForTextToAppear(emailErrorLabel);
        return getText(emailErrorLabel, "emailErrorLabel");
    }

    public String getPasswordError() {
        waitForTextToAppear(passwordErrorLabel);
        return getText(passwordErrorLabel, "passwordErrorLabel");
    }

    public String getConfirmPasswordError() {
        waitForTextToAppear(confirmPasswordErrorLabel);
        return getText(confirmPasswordErrorLabel, "confirmPasswordErrorLabel");
    }

    @Override
    public String getFieldError(String fieldName) {
        return switch (fieldName) {
            case "nameInput" -> getNameError();
            case "surnameInput" -> getSurnameError();
            case "emailInput" -> getEmailError();
            case "passwordInput" -> getPasswordError();
            case "confirmPasswordInput" -> getConfirmPasswordError();
            default -> throw new NoSuchElementException("No such input available");
        };
    }
}
