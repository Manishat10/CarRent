package org.epam.carrent.stepdefinitions.api;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.pojo.api.SignUpRequestBody;
import org.epam.carrent.utils.SpecBuilder;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.*;

public class RegistrationSteps {
    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();
    private final RequestSpecification requestSpecification = SpecBuilder.getRequestSpecification();
    private final ResponseSpecification responseSpecification = SpecBuilder.getGetResponseSpecification();

    @Given("user sends request for registration with following data")
    public void userRequestForRegistration(DataTable dataTable) {
        List<Map<String, String>> data = dataTable.asMaps(String.class, String.class);
        SignUpRequestBody signUpRequestBody = new SignUpRequestBody();

        for (Map<String, String> dataColumn : data) {
            if (dataColumn.get("email") != null) {
                signUpRequestBody.setEmail(dataColumn.get("email"));
            }
            if (dataColumn.get("firstName") != null) {
                signUpRequestBody.setEmail(dataColumn.get("firstName"));
            }
            if (dataColumn.get("lastName") != null) {
                signUpRequestBody.setEmail(dataColumn.get("lastName"));
            }
            if (dataColumn.get("password") != null) {
                signUpRequestBody.setEmail(dataColumn.get("password"));
            }
        }

        testContextApi.setRequestPayload(signUpRequestBody);
    }

    @And("the success message should be {string}")
    public void successMessage(String message) {
        testContextApi.getResponse()
                .then()
                .assertThat()
                .body("message", equalTo("User successfully created"))
                .spec(responseSpecification);
    }

    @And("the error message should contain {string}")
    public void errorMessage(String message) {
        testContextApi.getResponse()
                .then()
                .assertThat()
                .body("message", containsString("User successfully created"))
                .spec(responseSpecification);
    }
}
