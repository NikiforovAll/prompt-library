import { Prompt } from '@/types';

export const seedData: Prompt[] = [
  {
    id: '1',
    title: 'Code Review Checklist',
    description: 'Comprehensive checklist for reviewing code changes',
    content: `## Code Review Checklist

1. **Functionality**
   - Does the code implement the intended feature?
   - Are edge cases handled?
   - Is error handling appropriate?

2. **Code Quality**
   - Is the code readable and well-structured?
   - Are variable names meaningful?
   - Are there code smells or anti-patterns?

3. **Testing**
   - Are tests included?
   - Do tests cover edge cases?
   - Is test coverage adequate?

4. **Performance**
   - Could there be performance issues?
   - Are algorithms efficient?
   - Are there unnecessary loops or queries?

5. **Security**
   - Are there security vulnerabilities?
   - Is input validation present?
   - Are secrets properly handled?

6. **Documentation**
   - Is code documented?
   - Are complex sections explained?
   - Is the PR description clear?`,
    tags: ['code-review', 'development', 'quality'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Bug Report Template',
    description: 'Standard format for reporting bugs',
    content: `## Bug Report

### Summary
[Brief description of the bug]

### Steps to Reproduce
1. [First step]
2. [Second step]
3. [Continue as needed]

### Expected Behavior
[What should happen]

### Actual Behavior
[What actually happens]

### Environment
- OS: [Windows/Mac/Linux]
- Browser: [Browser and version]
- Application Version: [Version number]

### Attachments
[Screenshots, logs, or error messages]

### Priority
[Critical/High/Medium/Low]`,
    tags: ['bugs', 'testing', 'documentation'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Architecture Decision Record',
    description: 'Template for documenting architectural decisions',
    content: `# ADR: [Decision Title]

## Status
[Proposed/Accepted/Deprecated]

## Context
[Problem statement and background]

## Decision
[What we decided and why]

## Consequences
**Positive:**
- [Benefit 1]
- [Benefit 2]

**Negative:**
- [Trade-off 1]
- [Trade-off 2]

## Alternatives Considered
1. [Alternative 1]
2. [Alternative 2]

## Implementation Notes
[How to implement this decision]`,
    tags: ['architecture', 'decisions', 'documentation'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'API Documentation Template',
    description: 'Standard format for API endpoint documentation',
    content: `# API: [Endpoint Name]

## Overview
[Brief description of what this endpoint does]

## Endpoint
\`\`\`
METHOD /api/path/{id}
\`\`\`

## Authentication
[Authentication method required]

## Parameters
| Name | Type | Required | Description |
|------|------|----------|-------------|
| id   | string | Yes | The resource ID |

## Request Body
\`\`\`json
{
  "field": "value"
}
\`\`\`

## Response
\`\`\`json
{
  "id": "123",
  "field": "value"
}
\`\`\`

## Status Codes
- 200: Success
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## Examples
[Usage examples]`,
    tags: ['api', 'documentation', 'development'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Sprint Retrospective Guide',
    description: 'Guide for conducting sprint retrospectives',
    content: `# Sprint Retrospective

## What Went Well
[Positive outcomes and wins from the sprint]
- Item 1
- Item 2
- Item 3

## What Could Be Improved
[Challenges and areas for improvement]
- Item 1
- Item 2
- Item 3

## Action Items
[Concrete actions to take in next sprint]
- [ ] Action 1 - Owner
- [ ] Action 2 - Owner
- [ ] Action 3 - Owner

## Metrics
- Sprint Velocity: [#]
- Bugs Fixed: [#]
- Features Completed: [#]
- Team Satisfaction: [1-5]

## Notes
[Additional discussion points]`,
    tags: ['agile', 'meetings', 'team'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Technical Incident Report',
    description: 'Template for documenting technical incidents',
    content: `# Incident Report

## Summary
[Brief description of the incident]

## Timeline
- [Time]: [Event]
- [Time]: [Event]
- [Time]: Resolution

## Impact
- Duration: [Length of outage]
- Affected Services: [Services impacted]
- Users Affected: [Number of users]

## Root Cause
[What caused the incident]

## Resolution
[How the incident was resolved]

## Prevention
[Steps to prevent recurrence]

## Follow-up
- [ ] Implement prevention measures
- [ ] Monitor for similar issues
- [ ] Schedule retrospective
- [ ] Update documentation`,
    tags: ['incidents', 'operations', 'postmortem'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Database Query Optimization',
    description: 'Guide for optimizing database queries',
    content: `# Database Query Optimization

## Analysis Steps
1. Enable query logging
2. Identify slow queries
3. Analyze execution plans
4. Look for missing indexes
5. Review query structure

## Common Issues
- Missing indexes on WHERE clause columns
- Inefficient joins
- N+1 query problems
- Unnecessary columns in SELECT
- Missing LIMIT clauses

## Optimization Techniques
- Add indexes to frequently queried columns
- Use EXPLAIN to analyze query plans
- Normalize data structure
- Use connection pooling
- Cache frequent queries
- Paginate large result sets

## Monitoring
\`\`\`sql
SELECT query, execution_time FROM slow_queries
ORDER BY execution_time DESC
LIMIT 10;
\`\`\``,
    tags: ['database', 'performance', 'sql'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'DevOps Deployment Checklist',
    description: 'Pre-deployment verification checklist',
    content: `# Deployment Checklist

## Pre-Deployment
- [ ] All tests passing
- [ ] Code review completed
- [ ] Staging environment tested
- [ ] Database migrations reviewed
- [ ] Rollback plan documented
- [ ] Monitoring alerts configured
- [ ] Team notified of deployment

## Deployment Steps
- [ ] Create backup of current production
- [ ] Deploy to production
- [ ] Verify deployment successful
- [ ] Run smoke tests
- [ ] Check error logs
- [ ] Monitor system metrics

## Post-Deployment
- [ ] Monitor for 30 minutes
- [ ] Check user feedback
- [ ] Update documentation
- [ ] Log deployment in change log
- [ ] Team standup on results`,
    tags: ['devops', 'deployment', 'operations'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'Security Assessment Template',
    description: 'Template for security vulnerability assessment',
    content: `# Security Assessment

## Scope
[What is being assessed]

## Assessment Date
[Date of assessment]

## Findings

### Critical
- [Issue 1]
- [Issue 2]

### High
- [Issue 1]
- [Issue 2]

### Medium
- [Issue 1]
- [Issue 2]

### Low
- [Issue 1]

## Recommendations
1. [Remediation 1]
2. [Remediation 2]
3. [Remediation 3]

## Compliance Status
- OWASP Top 10: [Status]
- Industry Standards: [Status]
- Data Protection: [Status]

## Follow-up Date
[When to reassess]`,
    tags: ['security', 'assessment', 'compliance'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '10',
    title: 'Performance Testing Guide',
    description: 'Guide for conducting performance tests',
    content: `# Performance Testing

## Test Objectives
- Establish baseline performance
- Identify bottlenecks
- Validate performance targets
- Test under load

## Tools
- Apache JMeter
- Locust
- k6
- Artillery

## Test Scenarios
1. Normal load: [Number] concurrent users
2. Peak load: [Number] concurrent users
3. Stress test: [Number] concurrent users

## Metrics to Measure
- Response time (p50, p95, p99)
- Throughput (requests/sec)
- Error rate
- Resource utilization (CPU, Memory)

## Acceptance Criteria
- p95 response time < [Time]ms
- Error rate < 1%
- Throughput > [Number] req/sec`,
    tags: ['performance', 'testing', 'quality'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
