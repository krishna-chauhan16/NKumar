package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.QueryHints;
import org.springframework.stereotype.Repository;

import jakarta.persistence.LockModeType;
import jakarta.persistence.QueryHint;
import school.main.models.User;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {
  User findByUsernameAndPassword(String username, String password);



  User findLockedByUsernameOrEmailOrMobile(String username, String email,
      String mobile);

      User findByUsername(String username);

      User findByEmail(String email);
}
