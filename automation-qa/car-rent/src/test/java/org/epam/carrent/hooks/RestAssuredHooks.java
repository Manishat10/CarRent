package org.epam.carrent.hooks;

import io.cucumber.java.After;
import io.cucumber.java.Before;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.utils.ConfigReader;

import java.io.IOException;
import java.util.Properties;

public class RestAssuredHooks {
    TestContextApi testContextApi;

    @Before
    public void setup() throws IOException {
        testContextApi = TestContextManager.getTestContextApi();
        testContextApi.setBaseURI(ConfigReader.getProperty("BASE_URI"));
    }

    @After
    public void cleanup() {

    }
}
