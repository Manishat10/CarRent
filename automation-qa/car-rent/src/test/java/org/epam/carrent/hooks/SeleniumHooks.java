package org.epam.carrent.hooks;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.utils.ConfigReader;
import org.epam.carrent.utils.browserfactory.BrowserFactory;
import org.epam.carrent.utils.browserfactory.DriverManager;
import org.epam.carrent.utils.browserfactory.WebDriverSingleton;
import org.openqa.selenium.WebDriver;

import java.io.FileReader;
import java.io.IOException;
import java.util.Properties;

public class SeleniumHooks {
    public Properties properties;
    String browser;
    TestContextUi testContextUi;

    @Before
    public void setup() throws IOException {
        browser = ConfigReader.getProperty("browser");

        testContextUi = TestContextManager.getTestContext();
        testContextUi.setWebDriver();
    }

    @After
    public void cleanup() {
        WebDriverSingleton.quitDriver();
    }
}
