package school.main.controller;

import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import school.main.models.School;
import school.main.payload.request.LongId;
import school.main.repositories.SchoolRepo;
import school.main.utils.FailureResponse;
import school.main.utils.Messages;
import school.main.utils.SuccessResponse;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class SchoolController {

  Messages schoolMessages = new Messages("School");

  @Autowired
  private SchoolRepo schoolRepo;

  @GetMapping("/schools")
  public ResponseEntity<?> getSchools() {
    var schools = schoolRepo.findAll();
    return SuccessResponse.createSuccess(schoolMessages.fetchedSuccessfully(), schools);
  }

  @PostMapping("/school")
  public ResponseEntity<?> createSchool(@RequestBody School school) {
    if (school != null && StringUtils.isBlank(school.getName())) {
      return FailureResponse.createBadRequest(schoolMessages.missingParams("name"));
    }
    schoolRepo.save(school);
    return SuccessResponse.createSuccess(schoolMessages.savedSuccessfully(), null);
  }

  @DeleteMapping("/school")
  public ResponseEntity<?> deleteSchool(@RequestBody LongId id) {
    if (id.id() == null) {
      return FailureResponse.createBadRequest(schoolMessages.missingParams("id"));
    }
    schoolRepo.deleteById(id.id());
    return SuccessResponse.createSuccess(schoolMessages.deletedSuccessfully(), null);
  }

  @Scheduled(cron = "0 */10 * * * *")
  public void runEveryMinuteCron() {
    System.out.println("Running every minute via cron expression");
  }

}
