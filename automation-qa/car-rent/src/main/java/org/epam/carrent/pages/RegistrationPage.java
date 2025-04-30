package org.epam.carrent.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class RegistrationPage extends BasePage {
    public RegistrationPage(WebDriver driver) {
        super(driver);
    }

    // --------------- Locators ---------------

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

    // --------------- Actions ---------------

    public RegistrationPage setNameInput(String name) {
        type(nameInput, name, "nameInput");
        return this;
    }

    public RegistrationPage setSurnameInput(String surname) {
        type(surnameInput, surname, "surnameInput");
        return this;
    }

    public RegistrationPage setEmailInput(String email) {
        type(emailInput, email, "emailInput");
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
        return new LoginPage(driver);
    }

    public LoginPage clickLoginLink() {
        click(loginLink, "loginLink");
        return new LoginPage(driver);
    }
}
