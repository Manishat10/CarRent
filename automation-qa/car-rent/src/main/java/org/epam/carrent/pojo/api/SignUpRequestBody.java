package org.epam.carrent.pojo.api;

import lombok.Data;
import lombok.ToString;

@ToString
@Data
public class SignUpRequestBody {
    private String email;
    private String firstName;
    private String lastName;
    private String password;
}
