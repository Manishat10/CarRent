package org.epam.carrent.pages;

import org.epam.carrent.utils.ConfigReader;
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

    // --------------- Actions ---------------
    public LoginPage clickLoginLink() {
        click(loginLink, "loginLink");
        waitUntilPageLoaded(ConfigReader.getProperty("URL") + "login");
        return new LoginPage(driver);
    }
}
