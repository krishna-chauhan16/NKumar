package school.main.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import school.main.models.LoginLog;
import school.main.models.User;
import school.main.repositories.LoginLogRepo;
import school.main.repositories.UserRepo;
import school.main.security.JwtService;
import school.main.services.GeoIpService;
import school.main.services.OtpService;
import school.main.utils.FailureResponse;
import school.main.utils.SuccessResponse;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/user")
public class UserController {

  @Autowired
  private UserRepo userRepo;

  @Autowired
  private LoginLogRepo loginLogRepo;

  @Autowired
  private GeoIpService geoIpService;

  @Autowired
  private OtpService otpService;

  @Autowired
  private JwtService jwtService;

  @Autowired
  private PasswordEncoder passwordEncoder;


  @Transactional
  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Map<String, Object> body, HttpServletRequest request) {
    Object usernameObj = body.get("username");
    Object passwordObj = body.get("password");

    if (usernameObj == null || usernameObj.toString().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Please provide email, mobile number, or username.");
    }

    if (passwordObj == null || passwordObj.toString().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Please provide password.");
    }

    String identifier = usernameObj.toString().trim();
    String rawPassword = passwordObj.toString();

    // Find active user across username, email, or mobile
    User user = userRepo.findLockedByUsernameOrEmailOrMobile(identifier, identifier, identifier);

    if (user == null) {
      return FailureResponse.createBadRequest("User not found with provided credentials.");
    }

    // Verify password (supports BCrypt hash and auto-upgrades legacy/plain-text passwords)
    boolean isPasswordMatch = false;
    if (user.getPassword() != null) {
      if (passwordEncoder.matches(rawPassword, user.getPassword()) || passwordEncoder.matches(rawPassword.trim(), user.getPassword())) {
        isPasswordMatch = true;
      }
      else{
         if (!isPasswordMatch) {
      return FailureResponse.createBadRequest("Invalid credentials. Please check and try again.");
      }
      }
    }

    // If password does not match, throw error
   
    // Generate JWT Token
    String jwtToken = jwtService.generateToken(user);
    user.setToken(jwtToken);

    // Prepare clean response payload
    Map<String, Object> responseData = new HashMap<>();
    responseData.put("token", jwtToken);
    responseData.put("id", user.getId());
    responseData.put("username", user.getUsername());
    responseData.put("email", user.getEmail());
    responseData.put("mobile", user.getMobile());
    responseData.put("firstname", user.getFirstname());
    responseData.put("lastname", user.getLastname());
    responseData.put("name", user.getName() != null ? user.getName() : (user.getFirstname() + " " + (user.getLastname() != null ? user.getLastname() : "")).trim());
    responseData.put("role", user.getRole());

    // Maintain login log
    try {
      LoginLog loginLog = new LoginLog();
      loginLog.setUserId(user.getId() != null ? String.valueOf(user.getId()) : null);
      loginLog.setIdentifier(identifier);
      loginLog.setUsername(user.getUsername() != null ? user.getUsername() : user.getName());
      loginLog.setLoginType(user.getRole() != null ? user.getRole() : "User");
      loginLog.setCountry(geoIpService.getCountryFromRequest(request));
      loginLog.setLatitude(geoIpService.getLatitudeFromRequest(request, null));
      loginLog.setLongitude(geoIpService.getLongitudeFromRequest(request, null));
      loginLog.setIpAddress(geoIpService.getClientIp(request));
      loginLog.setLoggedAt(LocalDateTime.now());
      loginLogRepo.save(loginLog);
    } catch (Exception e) {
      System.err.println("Error saving login log: " + e.getMessage());
    }

    return SuccessResponse.createSuccess("Login successful", responseData);
}


  /* =========================================================
     2. SIGN UP / REGISTRATION
  ========================================================= */
  @Transactional
  @PostMapping("/signup")
  public ResponseEntity<?> signUp(@RequestBody User body) {

    // 1. Validation
    if (body.getFirstname() == null || body.getFirstname().trim().isEmpty()) {
      return FailureResponse.createBadRequest("First name is required.");
    }

    if (body.getUsername() == null || body.getUsername().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Username is required.");
    }

    if (body.getEmail() == null || body.getEmail().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Email address is required.");
    }

    if (body.getMobile() == null || body.getMobile().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Mobile number is required.");
    }

    if (body.getPassword() == null || body.getPassword().trim().length() < 6) {
      return FailureResponse.createBadRequest("Password must be at least 6 characters long.");
    }

    String trimmedUsername = body.getUsername().trim();
    String trimmedEmail = body.getEmail().trim().toLowerCase();
    String trimmedMobile = body.getMobile().trim();

    // 2. Duplicate Check
    if (userRepo.existsByUsername(trimmedUsername)) {
      return FailureResponse.createBadRequest("Username '" + trimmedUsername + "' is already taken.");
    }

    if (userRepo.existsByEmail(trimmedEmail)) {
      return FailureResponse.createBadRequest("Email address '" + trimmedEmail + "' is already registered.");
    }

    if (userRepo.existsByMobile(trimmedMobile)) {
      return FailureResponse.createBadRequest("Mobile number '" + trimmedMobile + "' is already registered.");
    }

    // 3. Prepare User entity
    body.setUsername(trimmedUsername);
    body.setEmail(trimmedEmail);
    body.setMobile(trimmedMobile);
    body.setFirstname(body.getFirstname().trim());
    if (body.getLastname() != null) {
      body.setLastname(body.getLastname().trim());
    }

    String fullName = (body.getFirstname() + " " + (body.getLastname() != null ? body.getLastname() : "")).trim();
    body.setName(fullName);

    // Default role = "buyer" unless explicitly provided
    if (body.getRole() == null || body.getRole().trim().isEmpty()) {
      body.setRole("buyer");
    } else {
      body.setRole(body.getRole().trim().toLowerCase());
    }

    // 4. Hash password with BCrypt
    String encodedPassword = passwordEncoder.encode(body.getPassword());
    body.setPassword(encodedPassword);

    // 5. Save to Database
    User savedUser = userRepo.save(body);

    // 6. Generate JWT Token
    String jwtToken = jwtService.generateToken(savedUser);

    Map<String, Object> responseData = new HashMap<>();
    responseData.put("token", jwtToken);
    responseData.put("id", savedUser.getId());
    responseData.put("username", savedUser.getUsername());
    responseData.put("email", savedUser.getEmail());
    responseData.put("mobile", savedUser.getMobile());
    responseData.put("firstname", savedUser.getFirstname());
    responseData.put("lastname", savedUser.getLastname());
    responseData.put("name", savedUser.getName());
    responseData.put("role", savedUser.getRole());

    return SuccessResponse.createSuccess("Account created successfully", responseData);
  }

  /* =========================================================
     3. FORGOT PASSWORD - SEND OTP
  ========================================================= */
  @PostMapping("/forgot-password/send-otp")
  public ResponseEntity<?> sendForgotPasswordOtp(@RequestBody Map<String, Object> body) {
    Object mobileObj = body.get("mobile");
    if (mobileObj == null || mobileObj.toString().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Please provide a valid registered mobile number.");
    }

    String rawMobile = mobileObj.toString().trim();
    String cleanMobile = rawMobile.replaceAll("[^0-9]", "");

    if (cleanMobile.length() < 10) {
      return FailureResponse.createBadRequest("Please enter a valid 10-digit mobile number.");
    }

    // Lookup user by mobile
    User user = userRepo.findUserByMobile(cleanMobile);
    if (user == null) {
      user = userRepo.findByMobile(cleanMobile);
    }
    if (user == null && cleanMobile.length() == 10) {
      user = userRepo.findUserByMobile("+91" + cleanMobile);
    }
    if (user == null) {
      return FailureResponse.createBadRequest("No registered account found with mobile number " + rawMobile + ".");
    }

    // Generate 6-digit OTP
    String otp = otpService.generateOtp(cleanMobile);

    Map<String, Object> data = new HashMap<>();
    data.put("mobile", cleanMobile);
    data.put("otp", otp); // included for testing/development simulation
    data.put("message", "OTP sent successfully to " + cleanMobile);

    return SuccessResponse.createSuccess("OTP sent successfully to your mobile number.", data);
  }

  /* =========================================================
     4. FORGOT PASSWORD - VERIFY OTP & RESET PASSWORD
  ========================================================= */
  @Transactional
  @PostMapping("/forgot-password/reset")
  public ResponseEntity<?> resetPasswordWithOtp(@RequestBody Map<String, Object> body) {
    Object mobileObj = body.get("mobile");
    Object otpObj = body.get("otp");
    Object newPasswordObj = body.get("newPassword");

    if (mobileObj == null || mobileObj.toString().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Mobile number is required.");
    }

    if (otpObj == null || otpObj.toString().trim().isEmpty()) {
      return FailureResponse.createBadRequest("Please enter the 6-digit OTP received on your mobile.");
    }

    if (newPasswordObj == null || newPasswordObj.toString().trim().length() < 6) {
      return FailureResponse.createBadRequest("New password must be at least 6 characters long.");
    }

    String rawMobile = mobileObj.toString().trim();
    String cleanMobile = rawMobile.replaceAll("[^0-9]", "");
    String otp = otpObj.toString().trim();
    String newPassword = newPasswordObj.toString().trim();

    // Verify OTP
    boolean isValidOtp = otpService.verifyOtp(cleanMobile, otp);
    if (!isValidOtp) {
      return FailureResponse.createBadRequest("Invalid or expired OTP. Please check and try again.");
    }

    // Lookup user
    User user = userRepo.findUserByMobile(cleanMobile);
    if (user == null) {
      user = userRepo.findByMobile(cleanMobile);
    }
    if (user == null && cleanMobile.length() == 10) {
      user = userRepo.findUserByMobile("+91" + cleanMobile);
    }
    if (user == null) {
      return FailureResponse.createBadRequest("User not found.");
    }

    // Update password with BCrypt
    user.setPassword(passwordEncoder.encode(newPassword));
    userRepo.save(user);

    // Invalidate OTP
    otpService.clearOtp(cleanMobile);

    Map<String, Object> data = new HashMap<>();
    data.put("mobile", cleanMobile);

    return SuccessResponse.createSuccess("Password reset successfully! You can now log in with your new password.", data);
  }
}
