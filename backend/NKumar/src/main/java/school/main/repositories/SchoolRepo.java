package school.main.repositories;

import java.util.List;
import java.util.Map;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import school.main.models.School;

@Repository
public interface SchoolRepo extends JpaRepository<School, Long> {

  @Query(nativeQuery = true, value = """
        SELECT * FROM school
      """)
  List<Map<String, Object>> getSchoolList();

}
