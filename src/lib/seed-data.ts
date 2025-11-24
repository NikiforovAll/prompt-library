import { Prompt, Tag } from "./types";

// Seed tags for IT professionals
export const SEED_TAGS: Tag[] = [
  { id: "tag-code-review", name: "code-review", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-development", name: "development", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-quality", name: "quality", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-bugs", name: "bugs", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-testing", name: "testing", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-documentation", name: "documentation", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-architecture", name: "architecture", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-decisions", name: "decisions", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-api", name: "api", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-agile", name: "agile", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-meetings", name: "meetings", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-team", name: "team", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-incidents", name: "incidents", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-operations", name: "operations", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-postmortem", name: "postmortem", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-database", name: "database", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-performance", name: "performance", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-sql", name: "sql", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-devops", name: "devops", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-deployment", name: "deployment", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-security", name: "security", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-assessment", name: "assessment", createdAt: "2025-01-01T00:00:00Z" },
  { id: "tag-compliance", name: "compliance", createdAt: "2025-01-01T00:00:00Z" },
];

// Seed prompts for IT professionals
export const SEED_PROMPTS: Prompt[] = [
  {
    id: "prompt-001",
    title: "Code Review Checklist",
    description: "Comprehensive template for conducting thorough code reviews with quality standards",
    content: `# Code Review Checklist

## Functionality Review
- [ ] Does the code work as intended?
- [ ] Are error cases handled appropriately?
- [ ] Is error handling consistent with the codebase?
- [ ] Does the code follow existing code style?
- [ ] Are there any obvious performance issues?

## Testing
- [ ] Are there test cases for the new code?
- [ ] Are all edge cases covered?
- [ ] Does the test code follow existing patterns?

## Code Quality
- [ ] Is the code understandable and maintainable?
- [ ] Are variable names clear and descriptive?
- [ ] Are functions single-responsibility?
- [ ] Are comments present where needed?

## Security
- [ ] No hardcoded credentials or sensitive data?
- [ ] Input validation performed?
- [ ] No SQL injection or XSS vulnerabilities?`,
    tags: ["tag-code-review", "tag-development", "tag-quality"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-002",
    title: "Bug Report Template",
    description: "Structured format for reporting bugs with all necessary technical details",
    content: `# Bug Report

## Summary
[One-line description of the bug]

## Severity
- [ ] Critical (system down)
- [ ] High (major feature broken)
- [ ] Medium (feature degraded)
- [ ] Low (minor issue)

## Environment
- Operating System:
- Browser/Application Version:
- Java/Node/Python Version:

## Steps to Reproduce
1.
2.
3.

## Expected Behavior
[What should happen]

## Actual Behavior
[What actually happens]

## Screenshots/Logs
[Attach relevant screenshots or log output]

## Additional Context
[Any other relevant information]`,
    tags: ["tag-bugs", "tag-testing", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-003",
    title: "Architecture Decision Record (ADR)",
    description: "Template for documenting significant architectural decisions and their rationale",
    content: `# Architecture Decision Record (ADR)

## Status
PROPOSED / ACCEPTED / SUPERSEDED / DEPRECATED

## Context
[Describe the issue we're addressing, providing necessary context]

## Decision
[Describe the architectural choice we've made]

## Consequences

### Positive
- [Benefit 1]
- [Benefit 2]

### Negative
- [Trade-off 1]
- [Trade-off 2]

### Risks
- [Risk 1]
- [Risk 2]

## Alternatives Considered
1. [Alternative A] - Why rejected?
2. [Alternative B] - Why rejected?

## References
- [Link to related docs]
- [Link to RFC or proposal]`,
    tags: ["tag-architecture", "tag-decisions", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-004",
    title: "API Documentation Template",
    description: "Standard format for documenting REST API endpoints with examples",
    content: `# API Documentation

## Endpoint: [METHOD] /api/[resource]

### Description
[Brief description of what the endpoint does]

### Authentication
[Authentication method required]

### Parameters

#### Query Parameters
| Name | Type | Required | Description |
|------|------|----------|-------------|
| | | | |

#### Path Parameters
| Name | Type | Description |
|------|------|-------------|
| | | |

#### Request Body
\`\`\`json
{
  "key": "value"
}
\`\`\`

### Response

#### Success (200)
\`\`\`json
{
  "success": true,
  "data": {}
}
\`\`\`

#### Error (4xx/5xx)
\`\`\`json
{
  "success": false,
  "error": "Error message"
}
\`\`\`

### Examples
[cURL, JavaScript, Python examples]`,
    tags: ["tag-api", "tag-documentation", "tag-development"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-005",
    title: "Sprint Retrospective Guide",
    description: "Structured agenda for conducting productive team retrospectives",
    content: `# Sprint Retrospective

## Meeting Details
- Date: [Date]
- Duration: 60 minutes
- Facilitator: [Name]

## Agenda

### 1. Welcome & Objectives (5 min)
- Explain the retrospective is a safe space to discuss improvements
- Set ground rules for psychological safety

### 2. What Went Well (15 min)
- Team members share wins and successes
- Capture on board

### 3. What Could Be Improved (15 min)
- Team identifies challenges and obstacles
- Focus on process, not people
- Capture on board

### 4. Root Cause Analysis (10 min)
- Discuss why issues occurred
- Identify patterns

### 5. Action Items (10 min)
- Prioritize top 3 improvements
- Assign owners
- Commit to actions for next sprint

### 6. Closing (5 min)
- Recap action items
- Thank team for participation
- Set date for next retrospective

## Follow-up
- Share action items with team within 24 hours
- Track progress in next retrospective`,
    tags: ["tag-agile", "tag-meetings", "tag-team"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-006",
    title: "Incident Report Template",
    description: "Format for documenting system incidents and post-mortems",
    content: `# Incident Report & Post-Mortem

## Incident Details
- Date: [Date/Time]
- Duration: [Start to resolution time]
- Severity: P1 | P2 | P3 | P4
- Status: Resolved | Investigating

## Impact Summary
- Services Affected:
- Users Impacted: [Number]
- Business Impact:

## Timeline
| Time | Event |
|------|-------|
| | Detection |
| | Escalation |
| | Mitigation Started |
| | Resolved |

## Root Cause Analysis
[What was the underlying cause?]

## Contributing Factors
- [Factor 1]
- [Factor 2]

## Immediate Actions Taken
- [Action 1]
- [Action 2]

## Preventive Measures (To prevent recurrence)
- [Action 1] - Owner: [Name]
- [Action 2] - Owner: [Name]

## Follow-up
- Owner responsible for monitoring
- Review effectiveness in 2 weeks`,
    tags: ["tag-incidents", "tag-operations", "tag-postmortem"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-007",
    title: "Database Query Optimization Guide",
    description: "Checklist for optimizing SQL queries and database performance",
    content: `# Database Query Optimization

## Index Analysis
- [ ] Are relevant columns indexed?
- [ ] Are composite indexes used where appropriate?
- [ ] Are there unused indexes?
- [ ] Is the index selectivity high?

## Query Structure
- [ ] Use EXPLAIN to analyze query plan
- [ ] Are joins optimal?
- [ ] Are subqueries necessary or can they be rewritten?
- [ ] Is the WHERE clause filtering early?

## Performance Checks
- [ ] Query execution time: < [threshold]ms
- [ ] Full table scans avoided?
- [ ] Row count returned is minimal?
- [ ] Pagination implemented for large results?

## Common Optimization Techniques
- Use LIMIT to reduce results
- Add WHERE clauses to filter data
- Use EXPLAIN ANALYZE to identify bottlenecks
- Consider query result caching
- Archive old data

## Connection Pooling
- [ ] Connection pool configured?
- [ ] Pool size appropriate for workload?
- [ ] Connections reused effectively?`,
    tags: ["tag-database", "tag-performance", "tag-sql"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-008",
    title: "Deployment Checklist",
    description: "Pre-deployment verification steps for production releases",
    content: `# Deployment Checklist

## Pre-Deployment
- [ ] All tests passing (unit, integration, e2e)
- [ ] Code review completed and approved
- [ ] Security scan completed
- [ ] Performance baseline established
- [ ] Backup of current production state
- [ ] Deployment plan reviewed and approved
- [ ] Rollback procedure documented

## Deployment Steps
1. [ ] Deploy to staging environment first
2. [ ] Run smoke tests in staging
3. [ ] Get stakeholder sign-off
4. [ ] Set maintenance window (if needed)
5. [ ] Execute deployment to production
6. [ ] Run health checks
7. [ ] Monitor logs for errors
8. [ ] Verify key functionality works

## Post-Deployment
- [ ] All metrics normal
- [ ] No critical errors in logs
- [ ] Customer-facing features working
- [ ] Performance acceptable
- [ ] Database migrations completed
- [ ] Cache invalidated if needed
- [ ] CDN purged if applicable

## Rollback Criteria
Rollback immediately if:
- [ ] Service is down
- [ ] Error rate > threshold
- [ ] Performance degraded significantly
- [ ] Data corruption detected`,
    tags: ["tag-devops", "tag-deployment", "tag-operations"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-009",
    title: "Security Assessment Checklist",
    description: "Comprehensive security review checklist for code and infrastructure",
    content: `# Security Assessment Checklist

## Authentication & Authorization
- [ ] User authentication is required
- [ ] Passwords meet complexity requirements
- [ ] Session management implemented correctly
- [ ] Authorization checks are in place
- [ ] Role-based access control (RBAC) enforced

## Data Protection
- [ ] Sensitive data encrypted at rest
- [ ] HTTPS/TLS used for data in transit
- [ ] No hardcoded credentials in code
- [ ] Secrets managed securely (vaults/env vars)
- [ ] PII data properly handled

## Input Validation
- [ ] All user input validated
- [ ] SQL injection prevention (parameterized queries)
- [ ] Cross-site scripting (XSS) prevention
- [ ] Cross-site request forgery (CSRF) protection

## API Security
- [ ] Rate limiting implemented
- [ ] API authentication required
- [ ] Request validation on all endpoints
- [ ] Error messages don't leak sensitive info

## Infrastructure
- [ ] Firewalls configured
- [ ] Unnecessary ports closed
- [ ] Security patches applied
- [ ] Logging and monitoring enabled
- [ ] Incident response plan in place

## Compliance
- [ ] GDPR compliance verified (if EU users)
- [ ] CCPA compliance verified (if CA users)
- [ ] Audit logs maintained`,
    tags: ["tag-security", "tag-assessment", "tag-compliance"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-010",
    title: "Technical Debt Tracking",
    description: "Process for identifying and managing technical debt",
    content: `# Technical Debt Tracking

## Debt Assessment
- [ ] Identify outdated dependencies
- [ ] Document code maintainability issues
- [ ] Note performance hotspots
- [ ] List missing tests
- [ ] Identify architectural inconsistencies

## Debt Catalog
| Issue | Priority | Effort | Owner | Status |
|-------|----------|--------|-------|--------|
| | | | | |

## Impact Analysis
- Maintenance burden: [Low/Medium/High]
- Risk to stability: [Low/Medium/High]
- Developer productivity impact: [Low/Medium/High]

## Repayment Planning
- [ ] Allocate 20% of sprint capacity
- [ ] Prioritize highest-impact items
- [ ] Schedule dedicated debt work
- [ ] Set acceptance criteria for resolution

## Prevention
- [ ] Code review focused on quality
- [ ] Testing standards enforced
- [ ] Documentation requirements clear
- [ ] Refactoring time budgeted`,
    tags: ["tag-development", "tag-quality", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-011",
    title: "Testing Strategy Template",
    description: "Framework for planning comprehensive test coverage",
    content: `# Testing Strategy

## Test Pyramid

### Unit Tests (60%)
- Test individual functions/methods
- Mock external dependencies
- Fast, run frequently
- Target: >80% code coverage

### Integration Tests (30%)
- Test component interactions
- Use test database
- Test API endpoints
- Slower than unit tests

### E2E Tests (10%)
- Test complete user workflows
- Use actual browser/UI
- Test critical paths only
- Slowest, most expensive

## Test Scenarios

### Happy Path
[Describe the ideal success scenario]

### Error Scenarios
- [Error case 1]
- [Error case 2]

### Edge Cases
- [Edge case 1]
- [Edge case 2]

## Test Coverage Goals
- Critical paths: 100%
- Core features: >80%
- Utilities/helpers: >70%

## Test Automation
- [ ] Unit tests automated in CI/CD
- [ ] Integration tests run on PR
- [ ] E2E tests run before merge`,
    tags: ["tag-testing", "tag-quality", "tag-development"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-012",
    title: "Performance Analysis Template",
    description: "Guide for analyzing and documenting system performance",
    content: `# Performance Analysis Report

## Baseline Metrics
- Response time (p50/p95/p99):
- Throughput (requests/sec):
- CPU usage:
- Memory usage:
- Database query time:

## Load Testing Results
- Concurrent users tested:
- Peak response time:
- Error rate under load:
- Bottleneck identified:

## Profiling Results
- Slowest operations:
- Memory leaks detected:
- CPU hotspots:

## Optimization Recommendations
1. [Optimization 1] - Expected improvement:
2. [Optimization 2] - Expected improvement:

## Implementation Plan
- [ ] Prioritize optimizations
- [ ] Estimate effort
- [ ] Schedule work
- [ ] Re-baseline after changes`,
    tags: ["tag-performance", "tag-development", "tag-operations"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-013",
    title: "Documentation Template",
    description: "Standard format for technical documentation",
    content: `# Technical Documentation

## Overview
[Brief description of what this document covers]

## Table of Contents
1. [Section 1]
2. [Section 2]

## Getting Started
[Quick start guide with examples]

## Core Concepts
[Explain fundamental ideas]

## API Reference
[Document available functions/endpoints]

### Function/Endpoint 1
\`\`\`
signature: function(param1: type, param2: type): returnType
\`\`\`
[Description of what it does]

## Examples
[Practical usage examples]

## Troubleshooting
| Issue | Solution |
|-------|----------|
| | |

## Related Documents
- [Link 1]
- [Link 2]`,
    tags: ["tag-documentation", "tag-development"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-014",
    title: "Requirements Analysis Template",
    description: "Framework for capturing and analyzing requirements",
    content: `# Requirements Analysis

## Business Requirements
[What does the business need?]

## User Requirements
- User 1: [Need 1]
- User 2: [Need 2]

## Functional Requirements
1. FR-001: [Requirement description]
2. FR-002: [Requirement description]

## Non-Functional Requirements
- Performance: [Target response time]
- Scalability: [Number of concurrent users]
- Availability: [Uptime requirement]
- Security: [Security considerations]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Dependencies
- [Dependency 1]
- [Dependency 2]

## Assumptions
- [Assumption 1]
- [Assumption 2]

## Risks
- [Risk 1: Mitigation plan]
- [Risk 2: Mitigation plan]`,
    tags: ["tag-documentation", "tag-decisions"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-015",
    title: "Release Notes Template",
    description: "Standard format for release documentation",
    content: `# Release Notes v[Version]

## Release Date
[Date]

## Overview
[Summary of this release]

## New Features
- Feature 1: [Description]
- Feature 2: [Description]

## Improvements
- Improvement 1: [Description]
- Improvement 2: [Description]

## Bug Fixes
- Bug 1: [Description]
- Bug 2: [Description]

## Breaking Changes
- Change 1: [Migration guide]
- Change 2: [Migration guide]

## Deprecations
- Deprecated feature: [Alternative to use]

## Known Issues
- Issue 1: [Workaround if available]
- Issue 2: [Workaround if available]

## Upgrade Instructions
1. [Step 1]
2. [Step 2]

## Contributors
- @contributor1
- @contributor2`,
    tags: ["tag-documentation", "tag-deployment"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-016",
    title: "Meeting Notes Template",
    description: "Framework for capturing action items and decisions from meetings",
    content: `# Meeting Notes

## Attendees
-
-
-

## Date & Time
[Date and Time]

## Agenda
1. [Topic 1]
2. [Topic 2]

## Discussions

### Topic 1
[Summary of discussion]
- Key point 1
- Key point 2

### Topic 2
[Summary of discussion]
- Key point 1
- Key point 2

## Decisions Made
- [ ] Decision 1 - Owner: [Name]
- [ ] Decision 2 - Owner: [Name]

## Action Items
| Action | Owner | Due Date | Status |
|--------|-------|----------|--------|
| | | | |

## Next Steps
[What happens next]

## Next Meeting
[Date, time, location]`,
    tags: ["tag-meetings", "tag-team", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-017",
    title: "Refactoring Plan",
    description: "Template for planning and documenting code refactoring",
    content: `# Refactoring Plan

## Objective
[Why are we refactoring? What problem does it solve?]

## Current State
[Describe current implementation]

## Proposed State
[Describe desired implementation]

## Benefits
- [Benefit 1]
- [Benefit 2]

## Scope
- Files/modules affected:
- Lines of code:
- Estimated effort:

## Migration Strategy
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Testing Requirements
- [ ] Unit tests updated
- [ ] Integration tests pass
- [ ] No behavior changes
- [ ] Performance verified

## Rollout Plan
- [ ] Code review
- [ ] Merge to main
- [ ] Deploy to staging
- [ ] QA validation
- [ ] Production deployment

## Monitoring
- Key metrics to watch:
- Rollback plan:

## Documentation Updates
- [ ] Update README
- [ ] Update API docs
- [ ] Update architecture docs`,
    tags: ["tag-development", "tag-quality", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-018",
    title: "Feature Request Template",
    description: "Standard format for proposing new features",
    content: `# Feature Request

## Title
[Concise feature title]

## Problem Statement
[What problem does this solve?]

## Target Users
[Who would use this feature?]

## Proposed Solution
[How should we solve it?]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Success Metrics
[How will we measure success?]

## Effort Estimate
- Design: [Hours/Days]
- Implementation: [Hours/Days]
- Testing: [Hours/Days]
- Total: [Hours/Days]

## Dependencies
- [Dependency 1]
- [Dependency 2]

## Risks & Considerations
- [Risk 1]
- [Risk 2]

## Priority
P1 (Critical) | P2 (High) | P3 (Medium) | P4 (Low)

## Next Steps
[What needs to happen next?]`,
    tags: ["tag-development", "tag-decisions"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-019",
    title: "Standup Report Template",
    description: "Daily standup format for team coordination",
    content: `# Daily Standup Report

## Date
[Date]

## Team Member
[Name]

## What I Did Yesterday
- [Completed task 1]
- [Completed task 2]

## What I'm Doing Today
- [Task 1]
- [Task 2]

## Blockers
- [Blocker 1 - potential solution]
- [Blocker 2 - potential solution]

## Help Needed
[Specific requests for assistance]

## Notes
[Any additional context]

---

### Team Summary
- Total tasks completed:
- Open blockers:
- On track for sprint: Yes | No`,
    tags: ["tag-team", "tag-agile", "tag-meetings"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "prompt-020",
    title: "Risk Assessment Template",
    description: "Framework for identifying and mitigating project risks",
    content: `# Risk Assessment

## Risk 1: [Risk Title]
- **Probability**: High | Medium | Low
- **Impact**: High | Medium | Low
- **Severity**: P1 | P2 | P3 | P4
- **Description**: [What could go wrong?]
- **Mitigation**: [How do we prevent it?]
- **Contingency**: [What do we do if it happens?]
- **Owner**: [Name]
- **Status**: Identified | Mitigating | Resolved

## Risk 2: [Risk Title]
- **Probability**: High | Medium | Low
- **Impact**: High | Medium | Low
- **Severity**: P1 | P2 | P3 | P4
- **Description**: [What could go wrong?]
- **Mitigation**: [How do we prevent it?]
- **Contingency**: [What do we do if it happens?]
- **Owner**: [Name]
- **Status**: Identified | Mitigating | Resolved

## Risk Matrix
|Probability\\Impact|High|Medium|Low|
|---|---|---|---|
|High|||P1|
|Medium||P2||
|Low|P3|||

## Review Schedule
- Weekly risk review: [Day/Time]
- Monthly escalation: [Day/Time]`,
    tags: ["tag-decisions", "tag-documentation"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
];
