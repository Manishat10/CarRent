package org.epam.carrent.pojo.ui;

import com.github.javafaker.Faker;
import lombok.Getter;
import lombok.ToString;

@ToString
@Getter
public class User {
    private String name;
    private String surname;
    private String email;
    private String password;

    {
        Faker faker = new Faker();
        name = faker.name().firstName();
        surname = faker.name().lastName();
        email = faker.internet().emailAddress();
        password = faker.internet().password(8, 18, true, true, true);
    }


}
