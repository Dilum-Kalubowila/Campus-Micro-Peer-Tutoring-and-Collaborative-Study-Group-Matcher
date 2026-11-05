
# GitHub Workflow

## Branches
- `main`: stable releases
- `develop`: shared integration branch
- `feature/<short-name>`: individual work

Examples:
- `feature/auth-ui`
- `feature/material-library`
- `feature/api-auth`
- `feature/flutter-shell`

## Workflow
1. Pull latest `develop`.
2. Create a feature branch.
3. Make a small, focused change.
4. Run relevant checks.
5. Commit with a meaningful message.
6. Push branch and open a pull request into `develop`.
7. Request review from another member.
8. Merge after approval and checks pass.

## Example commands
```bash
git clone <repository-url>
cd campus-micro-peer-learning
git checkout -b develop
git push -u origin develop

git checkout develop
git pull
git checkout -b feature/backend-health
git add .
git commit -m "Add backend health endpoint"
git push -u origin feature/backend-health
```

## Repository hygiene
- Commit `.env.example`, never `.env`.
- Add `node_modules/`, build output, `.dart_tool/`, and secrets to `.gitignore`.
- Keep README setup instructions current.
- Link pull requests to Jira issues.
