package org.epam.carrent.pages;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.epam.carrent.constants.Constants;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedCondition;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;


public abstract class BasePage {
    protected WebDriver driver;
    protected Logger logger = LogManager.getLogger(this.getClass());
    WebDriverWait wait;

    public BasePage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
        wait = new WebDriverWait(driver, Duration.ofSeconds(Constants.IMPLICIT_WAIT_TIMEOUT));
    }

    // ------------------ utility methods ------------------

    public void click(WebElement element, String elementName) {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(element)).click();
            logger.info("Clicked on the element " + elementName);
        } catch (Exception exception) {
            logger.error("Failed to click on the element " + elementName + ": " + exception.getMessage());
            throw exception;
        }
    }

    protected void type(WebElement element, String text, String elementName) {
        try {
            wait.until(ExpectedConditions.visibilityOf(element)).sendKeys(text);
            logger.info("Typed text into " + elementName + ": " + text);

        } catch (Exception e) {
            logger.error("Failed to type in element " + elementName + ": " + e.getMessage());
            throw e;
        }
    }

    protected String getText(WebElement element, String elementName) {
        try {
            String res = wait.until(ExpectedConditions.visibilityOf(element)).getText();
            logger.info("Returned text in " + elementName + ". ");
            return res;

        } catch (Exception e) {
            logger.error("Failed to fetch text in element " + elementName + ": " + e.getMessage());
            return "";
        }
    }

    protected void waitUntilVisible(WebElement element, String elementName) {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        logger.info("Waiting for the element " + elementName + " to be visible");
        wait.until(ExpectedConditions.visibilityOf(element));
    }

    public String getCurrentUrl() {
        return driver.getCurrentUrl();
    }
}
