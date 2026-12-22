# Pages

## app/page.tsx
- URL: /
- What it is: entry page introducing STEPWISE and leading to the
  dashboard (TO CONFIRM: not defined in the documents)

## app/dashboard/page.tsx
- URL: /dashboard
- What it is: overview of active projects, task progress, blocked
  tasks, recent activity, verification status and next actions

## app/dashboard/ai-planner/page.tsx
- URL: /dashboard/ai-planner
- What it is: turns a requirement and repository analysis into an
  editable plan with tasks and acceptance criteria, approved by the
  user before implementation

## app/dashboard/tasks/page.tsx
- URL: /dashboard/tasks
- What it is: tasks with their status, dependencies and acceptance
  criteria

## app/dashboard/verification/page.tsx
- URL: /dashboard/verification
- What it is: checks Git changes, tests, build and lint against
  acceptance criteria, shows evidence and offers corrective prompts

## app/dashboard/insights/page.tsx
- URL: /dashboard/insights
- What it is: measured progress, such as tasks completed,
  verification success rate and rework (no made-up numbers)

## app/dashboard/projects/page.tsx
- URL: /dashboard/projects
- What it is: "My Projects", where users create and manage projects
  (name, description, repository location and requirements) and
  open a project