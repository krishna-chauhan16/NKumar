package school.main.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import school.main.models.User;
import school.main.repositories.UserRepo;
import school.main.security.JwtService;
import school.main.utils.FailureResponse;
import school.main.utils.SuccessResponse;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin
@RequestMapping("/user")
public class UserController {

  @Autowired
  UserRepo userRepo;

  @Autowired
  JwtService jwtService;
  @Autowired
   PasswordEncoder passwordEncoder;

   @PostMapping("/login")
   public ResponseEntity<?> login(@RequestBody Map<String, Object> body) {

       var username = body.get("username");
       var password = body.get("password");

       if (username == null || password == null) {
           return FailureResponse.createBadRequest("Missing username or password");
       }

  
       User user = userRepo.findLockedByUsernameOrEmailOrMobile(username.toString(),
               username.toString(), username.toString());

       if (user == null) {
           return FailureResponse.createBadRequest("User not found!");
       }

    
       if (!passwordEncoder.matches(password.toString(), user.getPassword())) {
           return FailureResponse.createBadRequest("Invalid password!");
       }

       String token = jwtService.generateToken(user);
       user.setToken(token);
       System.out.println("Generated JWT Token: " + token);

       return SuccessResponse.createSuccess("Login Successful", user);
   }





    @PostMapping("/signup")
    public ResponseEntity<?> signUp(
            @RequestBody User body
    ) {

        if (body.getUsername() == null ||
            body.getUsername().isBlank()) {

            return FailureResponse.createBadRequest(
                "Missing username"
            );
        }

        if (body.getPassword() == null ||
            body.getPassword().isBlank()) {

            return FailureResponse.createBadRequest(
                "Missing password"
            );
        }

        // BCrypt hash
        String encodedPassword =
                passwordEncoder.encode(
                    body.getPassword()
                );

        body.setPassword(encodedPassword);

                    
        User user = userRepo.save(body);

        return SuccessResponse.createSuccess(
            "User created successfully",
            user
        );
    }

}
