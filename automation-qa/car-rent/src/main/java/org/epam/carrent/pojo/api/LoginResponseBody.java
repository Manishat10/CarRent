package org.epam.carrent.pojo.api;

import lombok.Data;

@Data
public class LoginResponseBody {
   String idToken;
   String role;
   String userId;
   String userEmailUrl;
   String username;
}
