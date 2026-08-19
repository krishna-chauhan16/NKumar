package school.main.models;

import jakarta.persistence.Transient;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {

  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Id
  private Long id;

  private String firstname;
  private String lastname;
  private String birthday;
  private String gender;
  private String username;

  private String password;

  private String mobile;
  private String email;

  private String name;
  private String role;

  @Transient
  private String token;
}
