package org.epam.carrent.utils;

import io.restassured.builder.RequestSpecBuilder;
import io.restassured.builder.ResponseSpecBuilder;
import io.restassured.filter.log.LogDetail;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import org.hamcrest.Matchers;

import static io.restassured.RestAssured.baseURI;
import static io.restassured.RestAssured.given;

public class SpecBuilder {

    static RequestSpecification requestSpecification;
    static ResponseSpecification responseSpecification;
    // Params
    private static String ACCESS_TOKEN;
    private static String CREDENTIALS = """
                    {
                    "email": "saiswayam_shree@epam.com",
                    "password": "Password!1",
                    }
            """;

    public SpecBuilder() {
    }

    public static RequestSpecification getRequestSpecification() {
        if (requestSpecification == null) {
            baseURI = ConfigReader.getProperty("BASE_URI");

            ACCESS_TOKEN =
                    given()
//                .contentType("application/json") // header
                            .accept("application/json") // header
                            .body(CREDENTIALS)
                            .when()
                            .post(baseURI + "/auth/sign-in")
                            .jsonPath().getString("user.idToken");

            requestSpecification = (RequestSpecification) new RequestSpecBuilder()
                    .setBaseUri(baseURI)
//                    .setPort(8080)
//                    .addHeader("Authorization", "Bearer " + ACCESS_TOKEN)
                    .addHeader("Content-Type", "application/json")
                    .addHeader("Accept", "application/json")
                    .build();
        }


        return requestSpecification;
    }

    public static ResponseSpecification getGetResponseSpecification() {
        if (responseSpecification == null) {
            responseSpecification = (ResponseSpecification) new ResponseSpecBuilder()
//                    .expectStatusCode(200)
//                    .expectResponseTime(Matchers.lessThan(2000L))
//                    .expectHeader("Content-Type", "application/json")
//                    .log(LogDetail.ALL)
                    .build();
        }
        return responseSpecification;
    }
}
