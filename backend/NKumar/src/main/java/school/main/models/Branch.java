package school.main.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "branches")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Branch {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "branch_code", unique = true, nullable = false, length = 20)
  private String branchCode; // e.g. B1, B2, NX1, STN

  @Column(name = "branch_name", nullable = false, length = 150)
  private String branchName; // e.g. N. Kumar Showroom (Nexus-1)

  @Column(name = "tagline", length = 200)
  private String tagline;

  @Column(name = "address", columnDefinition = "TEXT")
  private String address;

  @Column(name = "city", length = 80)
  private String city; // Nadiad

  @Column(name = "pincode", length = 10)
  private String pincode; // 387001

  @Column(name = "phone", length = 30)
  private String phone;

  @Column(name = "email", length = 100)
  private String email;

  @Column(name = "gstin", length = 30)
  private String gstin;

  @Column(name = "manager_name", length = 100)
  private String managerName;

  @Column(name = "is_active")
  private Boolean isActive = true;

  @Column(name = "created_at")
  private LocalDateTime createdAt = LocalDateTime.now();
}
