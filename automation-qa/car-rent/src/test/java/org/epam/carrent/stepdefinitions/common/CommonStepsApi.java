package org.epam.carrent.stepdefinitions.common;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.utils.ConfigReader;

public class CommonStepsApi {

    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();

    @Given("user has the base URI")
    public void userHasBaseUri() {
        testContextApi.setBaseURI(ConfigReader.getProperty("BASE_URI"));
    }

    @When("the user sends a POST request to {string} with the request payload")
    public void userSendsPostRequestWithPayload() {

    }
}
