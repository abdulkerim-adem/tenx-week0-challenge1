# Tenx Week0 Challenge1

## Overview
This project demonstrates configuring **VS Code with Tenx MCP** and improving AI agent performance using structured **rules and prompt engineering**.

The goal was to create a modern AI-assisted coding workflow and evaluate how rules and context influence agent behavior.

---

## What I Did
- Installed GitHub Copilot + Copilot Chat
- Connected VS Code to Tenx MCP server (`.vscode/mcp.json`)
- Created custom agent rules (`.github/copilot-instructions.md`)
- Ran multiple experiments with and without rules
- Tested prompts for:
  - utility functions
  - REST APIs with validation
  - unit tests
  - SOLID refactoring
- Documented findings in `/docs`

---

## Observations
- Without rules - simple, minimal solutions
- With rules - production-ready code, validation, and tests
- Clear prompts - fewer turns and better first responses
- Architectural constraints - cleaner, maintainable designs
- Rules consistently reduced hallucinations and improved reliability

---

## Key Insight
AI agents perform best when treated like a junior engineer:
provide clear requirements, constraints, and standards.

Rules act as persistent guidance that transforms the agent from a basic code generator into a structured engineering assistant.

---

## Structure
.github/copilot-instructions.md - agent rules
.vscode/mcp.json - MCP config
/docs - setup, experiments, insights