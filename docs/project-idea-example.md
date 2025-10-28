## AI Prompt Management Library - Application Overview

### **What the Application Is**

A web-based prompt management tool for organizing and finding AI prompts. Users store prompt templates and find them using fuzzy search and tags.

The main page has a search bar at the top, tag filters, and prompt cards below. Users can search with partial matches and typos, or filter by tags.

### **Overall Structure**

The page has a search bar that handles typos and partial matches. Below that are tag buttons for filtering, and then prompt cards showing title, description, and tags.

Search results update as users type. Clicking tags filters the prompts to show only those with that tag.

### **Core User Capabilities**

Users can search for prompts with fuzzy matching - typing "analys" finds "data analysis" prompts, or "sumary" finds "summary" results.

Each prompt can have multiple tags. Users can add, edit, and delete tags. Clicking a tag shows all prompts with that tag.

Clicking a prompt card opens it for viewing and editing. Users can modify the prompt content, title, description, and tags.

### **Common Usage Scenarios**

A user types "meeting summ" and sees meeting summary templates. They click on one to open and edit it.

Later, they click the "writing" tag to see all writing-related prompts, then select one for a blog post.

For data analysis work, they search "python data" to find relevant prompts, or click the "data-analysis" tag to filter by category.

### **POC Data Seeding**

For this proof of concept, the application comes pre-loaded with 15-20 prompts specifically designed for IT professionals. This seed data demonstrates the tagging and search functionality without requiring users to create content from scratch.

The seed prompts include:
- Code review templates (tags: "code-review", "development", "quality")
- Bug report formats (tags: "bugs", "testing", "documentation") 
- Architecture decision records (tags: "architecture", "decisions", "documentation")
- API documentation templates (tags: "api", "documentation", "development")
- Sprint retrospective guides (tags: "agile", "meetings", "team")
- Technical incident reports (tags: "incidents", "operations", "postmortem")
- Database query optimization prompts (tags: "database", "performance", "sql")
- DevOps deployment checklists (tags: "devops", "deployment", "operations")
- Security assessment templates (tags: "security", "assessment", "compliance")

This curated set allows immediate testing of fuzzy search ("retro" finds retrospective prompts) and tag filtering (clicking "documentation" shows all doc-related prompts), providing a realistic demonstration of the application's core features.
