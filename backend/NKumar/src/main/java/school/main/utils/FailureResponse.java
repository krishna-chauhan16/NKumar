package school.main.utils;

import org.springframework.http.ResponseEntity;

public class FailureResponse {
  private final String message;
  private final Integer statusCode;
  private final String status;

  public FailureResponse(String message, Integer statusCode, String status) {
    this.message = message;
    this.statusCode = statusCode;
    this.status = status;
  }

  public static ResponseEntity<FailureResponse> createBadRequest(String message) {
    FailureResponse payload = new FailureResponse(message, 400, "error");
    return ResponseEntity.badRequest().body(payload);
  }

  public String getMessage() {
    return message;
  }

  public Integer getStatusCode() {
    return statusCode;
  }

  public String getStatus() {
    return status;
  }
}
