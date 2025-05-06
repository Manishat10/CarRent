package org.epam.carrent.context;

public class TestContextManager {
    //    private static ThreadLocal<TestContextUi> testContextUi;
    private static ThreadLocal<TestContextUi> testContextUi = ThreadLocal.withInitial(TestContextUi::new);
    private static ThreadLocal<TestContextApi> testContextApi = ThreadLocal.withInitial(TestContextApi::new);

    public static TestContextUi getTestContextUi() {
        if (testContextUi == null) {
            testContextUi = new ThreadLocal<>();
        }
        return testContextUi.get();
    }

    public static TestContextApi getTestContextApi() {
        if (testContextApi == null) {
            testContextApi = new ThreadLocal<>();
        }
        return testContextApi.get();
    }

}
