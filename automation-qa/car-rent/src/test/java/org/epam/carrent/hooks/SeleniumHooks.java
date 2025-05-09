package org.epam.carrent.hooks;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.context.TestContextUi;
import org.epam.carrent.utils.ConfigReader;
import org.epam.carrent.utils.browserfactory.WebDriverSingleton;

import java.io.IOException;

public class SeleniumHooks {
    String browser;
    TestContextUi testContextUi;
    TestContextApi testContextApi;

    @Before
    public void setup() throws IOException {
        browser = ConfigReader.getProperty("browser");

        testContextUi = TestContextManager.getTestContextUi();
        testContextUi.setWebDriver();

        testContextApi = TestContextManager.getTestContextApi();
        testContextApi.setBaseURI(ConfigReader.getProperty("BASE_URI"));
    }

    @After
    public void cleanup() {
        WebDriverSingleton.quitDriver();
        testContextUi.clear();
    }
}
