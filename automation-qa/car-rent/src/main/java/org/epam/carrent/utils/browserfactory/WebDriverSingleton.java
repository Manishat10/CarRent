package org.epam.carrent.utils.browserfactory;

import org.epam.carrent.utils.ConfigReader;
import org.openqa.selenium.WebDriver;

import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.util.Properties;

public class WebDriverSingleton {
    private static ThreadLocal<WebDriver> threadLocalDriver = new ThreadLocal<>();
    private static volatile WebDriverSingleton instance;

    private WebDriverSingleton() {}

    public static WebDriverSingleton getInstance() {
        if(instance == null) {
            synchronized (WebDriverSingleton.class) {
                if(instance == null) {
                    instance = new WebDriverSingleton();
                }
            }
        }

        return instance;
    }

    public WebDriver getDriver() throws IOException {
        if(threadLocalDriver.get() == null) {
            threadLocalDriver.set(BrowserFactory.getDriver(ConfigReader.getProperty("browser")).createDriver());
        }
        return threadLocalDriver.get();
    }

    public static void quitDriver() {
        WebDriver driver = threadLocalDriver.get();
        if(driver != null) {
            driver.quit();
            threadLocalDriver.remove();
        }
    }
}
