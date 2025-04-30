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
    @FindBy(id = "Surname")
    private WebElement surnameInput;
    @FindBy(id = "email")
    private WebElement emailInput;
    @FindBy(id = "password")
    private WebElement passwordInput;
    @FindBy(id = "confirmpassword")
    private WebElement confirmPasswordInput;

    @FindBy(id = "passwordToggle")
    private WebElement passwordToggleButton;
    @FindBy(id = "confirmPasswordToggle")
    private WebElement confirmPasswordToggleButton;

    @FindBy(id = "cancel")
    private WebElement cancelButton;
    @FindBy(id = "register")
    private WebElement registerButton;

    @FindBy(id = "login")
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

    public LoginPage clickLoginLink() {
        click(loginLink, "loginLink");
        return new LoginPage(driver);
    }
}
