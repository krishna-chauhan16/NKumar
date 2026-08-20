package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import school.main.models.User;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {

  User findByUsernameAndPassword(String username, String password);

  @Query("SELECT u FROM User u WHERE LOWER(TRIM(u.username)) = LOWER(TRIM(:identifier)) OR LOWER(TRIM(u.email)) = LOWER(TRIM(:identifier)) OR TRIM(u.mobile) = TRIM(:identifier)")
  User findByIdentifier(@Param("identifier") String identifier);

  @Query("SELECT u FROM User u WHERE LOWER(TRIM(u.username)) = LOWER(TRIM(:username)) OR LOWER(TRIM(u.email)) = LOWER(TRIM(:email)) OR TRIM(u.mobile) = TRIM(:mobile)")
  User findLockedByUsernameOrEmailOrMobile(@Param("username") String username, @Param("email") String email, @Param("mobile") String mobile);

  User findByUsername(String username);

  User findByEmail(String email);

  User findByMobile(String mobile);

  @Query("SELECT u FROM User u WHERE TRIM(u.mobile) = TRIM(:mobile) OR TRIM(u.mobile) = TRIM(CONCAT('+91', :mobile)) OR TRIM(CONCAT('+91', u.mobile)) = TRIM(:mobile)")
  User findUserByMobile(@Param("mobile") String mobile);

  boolean existsByUsername(String username);

  boolean existsByEmail(String email);

  boolean existsByMobile(String mobile);
}
