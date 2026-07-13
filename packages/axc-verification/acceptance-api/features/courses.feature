Feature: Course Catalog Search

  As a learner or integrator
  I want to search and filter the course catalog
  So that I can find relevant training courses

  Scenario: Default course listing
    Given the agentCourses API is running
    When Alice requests the course catalog with no filters
    Then the response should contain a paginated list of courses

  Scenario: Keyword search
    Given the agentCourses API is running
    When Alice searches courses with keyword "security"
    Then the response should contain courses matching "security"

  Scenario: Filter by modality
    Given the agentCourses API is running
    When Alice filters courses by modality "online"
    Then every returned course should have modality "online"

  Scenario: Filter by status
    Given the agentCourses API is running
    When Alice filters courses by status "active"
    Then every returned course should have status "active"

  Scenario: Filter by tag
    Given the agentCourses API is running
    When Alice filters courses by tag "ai"
    Then every returned course should have the tag "ai"

  Scenario: Combined filters
    Given the agentCourses API is running
    When Alice searches courses with keyword "secure", modality "online", and status "active"
    Then every returned course should match the combined criteria

  Scenario: Pagination
    Given the agentCourses API is running
    When Alice requests page 1 with page size 5
    Then the response should contain at most 5 courses

  Scenario: Sorting
    Given the agentCourses API is running
    When Alice sorts courses by "createdAt"
    Then the courses should be sorted by "createdAt"

  Scenario: Invalid query parameters
    Given the agentCourses API is running
    When Alice requests courses with invalid "pageSize" "100"
    Then the API should respond with 400 and an INVALID_QUERY_PARAMETER error

  Scenario: No matching results
    Given the agentCourses API is running
    When Alice searches courses with keyword "xyz-no-match"
    Then the response should contain an empty items array
