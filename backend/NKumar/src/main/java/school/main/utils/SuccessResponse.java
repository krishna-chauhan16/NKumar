package school.main.utils;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.ResponseEntity;

public class SuccessResponse<T> {
  private static String message;
  private static Integer statusCode;
  private static String status;
  private T data;

  public SuccessResponse(String message, Integer statusCode, String status, T data) {
    this.message = message;
    this.statusCode = statusCode;
    this.status = status;
    this.data = data;
  }

  public static <T> ResponseEntity<SuccessResponse<T>> createSuccess(String message, T data) {
    SuccessResponse<T> payload = new SuccessResponse<>(message, 200, "success", data);
    return ResponseEntity.ok().body(payload);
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

  public T getData() {
    return data;
  }

}
