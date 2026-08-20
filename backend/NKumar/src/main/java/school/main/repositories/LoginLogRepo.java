package school.main.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import school.main.models.LoginLog;

@Repository
public interface LoginLogRepo extends JpaRepository<LoginLog, Long> {
}
