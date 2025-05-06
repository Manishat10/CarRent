package org.epam.carrent.hooks;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.utils.ConfigReader;
import org.epam.carrent.utils.browserfactory.WebDriverSingleton;

import java.io.IOException;

public class SeleniumHooks {
    String browser;
    TestContextUi testContextUi;

    @Before
    public void setup() throws IOException {
        browser = ConfigReader.getProperty("browser");

        testContextUi = TestContextManager.getTestContextUi();
        testContextUi.setWebDriver();
    }

    @After
    public void cleanup() {
        WebDriverSingleton.quitDriver();
        testContextUi.clear();
    }
}
