package org.epam.carrent.pages;

import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.By;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class HomePage extends BasePage{
    public HomePage(WebDriver driver) {
        super(driver);
    }

    // --------------- Locators ---------------
    @FindBy(xpath = "//a[.='Login']")
    private WebElement loginLink;

    @FindBy(xpath = "//div[contains(@class, 'hello_user')]/p")
    private WebElement userNameAndRole;

    // --------------- Actions ---------------
    public LoginPage clickLoginLink() {
        click(loginLink, "loginLink");
        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "login");
        return new LoginPage(driver);
    }

    public String getUserNameAndRole() {
        try {
            WebElement link = userNameAndRole.findElement(By.tagName("a"));
            return link.getText();
        } catch (NoSuchElementException exception) {
            return userNameAndRole.getText();
        }
    }

    @Override
    public String getFieldError(String fieldName) {
        return "";
    }
}
