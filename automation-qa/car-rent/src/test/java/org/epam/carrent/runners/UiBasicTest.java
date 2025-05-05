package org.epam.carrent.runners;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;

@CucumberOptions(
        features = "src/test/resources/features",
        glue = {"org.epam.carrent.stepdefinitions","org.epam.carrent.hooks" },
        tags = "@roleAssignment",
        plugin ={"pretty","io.qameta.allure.cucumber7jvm.AllureCucumber7Jvm"}


)
public class UiBasicTest extends AbstractTestNGCucumberTests {
}
