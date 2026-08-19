package school.main.utils;

public class Messages {

  private final String entityName;

  public Messages(String entityName) {
    this.entityName = entityName;
  }

  public String savedSuccessfully() {
    return entityName + " Saved Successfully";
  }

  public String fetchedSuccessfully() {
    return entityName + "List Fetched Successfully";
  }

  public String deletedSuccessfully() {
    return entityName + " Deleted Successfully";
  }

  public String missingParams(String parameter) {
    return "Please Provide " + parameter;
  }

}