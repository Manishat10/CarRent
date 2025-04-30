package org.epam.carrent.context;

import org.epam.carrent.pages.BasePage;
import org.epam.carrent.utils.browserfactory.WebDriverSingleton;
import org.openqa.selenium.WebDriver;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;

public class TestContextUi {
    private Map<String, Object> contextData = new HashMap<>();
    private WebDriver driver;

    // Add data to the context
    public void set(String key, Object value) {
        contextData.put(key, value);
    }

    // Retrieve data from the context
    public Object get(String key) {
        return contextData.get(key);
    }

    // Retrieve data with type casting
    public <T> T get(String key, Class<T> type) {
        return type.cast(contextData.get(key));
    }

    // Check if a key exists
    public boolean containsKey(String key) {
        return contextData.containsKey(key);
    }

    // Clear all data from the context
    public void clear() {
        contextData.clear();
    }

    //-----------------------------------------------------------

    public void setWebDriver() throws IOException {
        driver = WebDriverSingleton.getInstance().getDriver();
    }

    public WebDriver getWebDriver() {
        return driver;
    }
}
