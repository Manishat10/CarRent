package org.epam.carrent.context;

public class TestContextManager {
    //    private static ThreadLocal<TestContextUi> testContextUi;
    private static ThreadLocal<TestContextUi> testContextUi = ThreadLocal.withInitial(TestContextUi::new);

    public static TestContextUi getTestContext() {
        if (testContextUi == null) {
            testContextUi = new ThreadLocal<>();
        }
        return testContextUi.get();
    }
}
