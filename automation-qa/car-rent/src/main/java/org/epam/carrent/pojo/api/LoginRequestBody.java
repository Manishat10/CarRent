package org.epam.carrent.pojo.api;

import lombok.Data;
import lombok.ToString;

@ToString
@Data
public class LoginRequestBody {
    String email;
    String password;
}
