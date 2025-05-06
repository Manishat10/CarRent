package org.epam.carrent.pojo.api;

import lombok.Data;

@Data
public class LoginRequestBody {
    String email;
    String password;
}
