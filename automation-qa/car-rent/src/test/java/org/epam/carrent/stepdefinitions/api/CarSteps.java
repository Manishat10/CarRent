package org.epam.carrent.stepdefinitions.api;

import io.cucumber.java.en.And;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.utils.SpecBuilder;

import static org.hamcrest.Matchers.equalTo;

public class CarSteps {
    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();
    private final RequestSpecification requestSpecification = SpecBuilder.getRequestSpecification();
    private final ResponseSpecification responseSpecification = SpecBuilder.getGetResponseSpecification();

    @And("the car {string} should match")
    public void carModelShouldMatch(String modelName) {
        testContextApi.getResponse()
                .then()
                .assertThat()
                .body("model", equalTo(modelName));
        System.out.println("Hello World");
    }

}
