package org.epam.carrent.stepdefinitions.api;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.Given;
import io.cucumber.java.ro.Si;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.pojo.api.SignUpRequestBody;

import java.util.List;
import java.util.Map;

public class RegistrationSteps {
    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();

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


}
