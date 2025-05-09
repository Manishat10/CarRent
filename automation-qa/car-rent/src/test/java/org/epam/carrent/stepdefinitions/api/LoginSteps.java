package org.epam.carrent.stepdefinitions.api;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.en.Given;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.pojo.api.LoginRequestBody;
import org.epam.carrent.utils.SpecBuilder;

import java.util.List;
import java.util.Map;

public class LoginSteps {
    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();
    private final RequestSpecification requestSpecification = SpecBuilder.getRequestSpecification();
    private final ResponseSpecification responseSpecification = SpecBuilder.getGetResponseSpecification();

    @Given("user sends request for login with following data")
    public void userRequestForLogin(DataTable dataTable) {
        List<Map<String, String>> data = dataTable.asMaps(String.class, String.class);
        LoginRequestBody loginRequestBody = new LoginRequestBody();

        for(Map<String, String> dataColumn : data) {
            if(dataColumn.get("email") != null) {
                loginRequestBody.setEmail(dataColumn.get("email"));
            }
            if(dataColumn.get("password") != null) {
                loginRequestBody.setPassword(dataColumn.get("password"));
            }
        }

//        System.out.println(loginRequestBody);
        testContextApi.setRequestPayload(loginRequestBody);
    }
}
