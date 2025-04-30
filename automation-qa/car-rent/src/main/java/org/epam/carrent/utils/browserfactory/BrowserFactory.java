package org.epam.carrent.utils.browserfactory;

import org.epam.carrent.exceptions.BrowserNotFoundException;

public interface BrowserFactory {
    static BrowserDriver getDriver(String browserType) {
        return switch (browserType.toLowerCase()) {
            case "chrome" -> new ChromeDriverManager();
            case "firefox" -> new FirefoxDriverManager();
            case "edge" -> new EdgeDriverManager();
            default -> throw new BrowserNotFoundException("Invalid Browser");
        };
    }
}
