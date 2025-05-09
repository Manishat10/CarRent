package org.epam.carrent.stepdefinitions.common;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.util.RequestPayload;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import io.restassured.module.jsv.JsonSchemaValidator;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import org.epam.carrent.context.TestContextApi;
import org.epam.carrent.context.TestContextManager;
import org.epam.carrent.utils.ConfigReader;
import org.epam.carrent.utils.SpecBuilder;

import static io.restassured.RestAssured.baseURI;
import static io.restassured.RestAssured.given;

public class CommonStepsApi {

    private final TestContextApi testContextApi = TestContextManager.getTestContextApi();
    private final RequestSpecification requestSpecification = SpecBuilder.getRequestSpecification();
    private final ResponseSpecification responseSpecification = SpecBuilder.getGetResponseSpecification();
    ObjectMapper objectMapper = new ObjectMapper();

    @Given("user has the base URI")
    public void userHasBaseUri() {
        testContextApi.setBaseURI(ConfigReader.getProperty("BASE_URI"));
    }

    @When("the user sends a POST request to {string} with the request payload")
    public void userSendsPostRequestWithPayload(String endpoint) throws JsonProcessingException {
        Object payload = testContextApi.getRequestPayload();
        String serializedPayload = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(payload);

        Response response = given()
                .spec(requestSpecification)
                .header("Authorization", "Bearer " + testContextApi.getToken())
                .body(serializedPayload)
                .post(testContextApi.getBaseURI() + endpoint);

//        response.prettyPrint();
        testContextApi.setResponse(response);
    }

    @When("the user sends a GET request to {string}")
    public void userSendsGetRequest(String endpoint) throws JsonProcessingException {
        Response response = given()
                .spec(requestSpecification)
                .header("Authorization", "Bearer " + testContextApi.getToken())
                .get(testContextApi.getBaseURI() + endpoint);

        testContextApi.setResponse(response);
    }

    @Then("the response status should be {int}")
    public void responseStatusShouldBe(int statusCode) {
        testContextApi.getResponse()
                .then()
                .assertThat()
                .statusCode(statusCode);
    }

    @And("the response should match with the {string} schema")
    public void responseShouldMatchJsonSchema(String schemaName) {
        testContextApi.getResponse()
                .then()
                .assertThat()
                .body(JsonSchemaValidator.matchesJsonSchemaInClasspath("schema/" + schemaName + ".json"))
                .spec(responseSpecification);
    }

    @Given("user is logged in")
    public void userIsLoggedIn() {
        String CREDENTIALS = """
                        {
                        "email": "saiswayam_shree@epam.com",
                        "password": "Password!1",
                        }
                """;
        String token = given()
                .accept("application/json") // header
                .body(CREDENTIALS)
                .when()
                .post(baseURI + "/auth/sign-in")
                .jsonPath().getString("user.idToken");

        testContextApi.setToken(token);
    }

}
