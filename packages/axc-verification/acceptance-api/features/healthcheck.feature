Feature: Healthcheck

  As an operator of agentCourses (axc)
  I want a healthcheck endpoint
  So that I can verify the API is running and identify its environment

  Scenario: Checking the health of the API
    Given the agentCourses API is running
    When Alice checks the health of the API
    Then the API should report that it is healthy
