package org.epam.carrent.utils;

import java.io.FileReader;
import java.io.IOException;
import java.util.Properties;

public class ConfigReader {
    public static Properties properties;

    static {
        try {
            FileReader configFile = new FileReader(".//src//test//resources//config.properties");
            properties = new Properties();
            properties.load(configFile);
        } catch (IOException exception) {
            System.out.println(exception.getMessage());
        }
    }

    public static String getProperty(String property) {
        return properties.getProperty(property);
    }
}
