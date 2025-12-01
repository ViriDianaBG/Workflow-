# 🚀 GitHub Upload Guide

This guide will walk you through uploading your project to GitHub step by step.

## ✅ Prerequisites

- Git installed ([Download](https://git-scm.com/downloads))
- GitHub account created ([Sign up](https://github.com/join))
- Project locally on your computer

---

## 📦 Step 1: Prepare Project Locally

### 1.1 Open Project Folder

Open Terminal/Command Prompt and navigate to your project:

```bash
cd /path/to/your/design-monitoring-system
```

### 1.2 Initialize Git

```bash
git init
```

✅ **Expected output:** `Initialized empty Git repository in ...`

### 1.3 Add Files to Staging

```bash
# Add all files
git add .

# Check status (optional)
git status
```

You should see:
- ✅ `.gitignore` prevents `node_modules/` from being uploaded
- ✅ All `.tsx`, `.ts`, `.css`, `.md` files are ready

### 1.4 Create First Commit

```bash
git commit -m "Initial commit: Design Monitoring System Frontend"
```

✅ **Expected output:** List of all added files

---

## 🌐 Step 2: Create GitHub Repository

### 2.1 Log in to GitHub

Go to [github.com](https://github.com) and log in.

### 2.2 Create New Repository

1. Click the **+** icon in the top right
2. Select **"New repository"**
3. Fill out the form:

```
Repository Name: design-monitoring-frontend
Description: Role-based system for monitoring industrial design processes
Visibility: ⚪ Public or 🔒 Private (recommended for companies)

❌ DO NOT check:
   - Add a README file
   - Add .gitignore
   - Choose a license
```

4. Click **"Create repository"**

---

## 🔗 Step 3: Connect Local Project to GitHub

### 3.1 Add Remote

GitHub shows you commands after creation. Copy them or use:

```bash
# Replace USERNAME and REPONAME with your values!
git remote add origin https://github.com/USERNAME/design-monitoring-frontend.git
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/design-monitoring-frontend.git
```

### 3.2 Rename Branch (if necessary)

```bash
git branch -M main
```

### 3.3 Upload Code

```bash
git push -u origin main
```

**First time:** Git will ask for your GitHub credentials:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your password!)

#### Create Personal Access Token:

1. GitHub → **Settings** (profile top right)
2. **Developer settings** (bottom left)
3. **Personal access tokens** → **Tokens (classic)**
4. **Generate new token** → **Generate new token (classic)**
5. Description: `Design Monitoring Upload`
6. Expiration: `90 days` (or longer)
7. Scopes: ✅ **repo** (all checkboxes)
8. **Generate token**
9. **Copy and save token securely!** (only shown once)

Use this token as password for `git push`.

---

## ✅ Step 4: Verify Upload

### 4.1 Open Repository on GitHub

Go to: `https://github.com/USERNAME/design-monitoring-frontend`

You should see:
- ✅ README.md displayed as project description
- ✅ All folders (components/, lib/, types/, etc.)
- ✅ `.gitignore` is present
- ✅ `node_modules/` is NOT visible (ignored)

### 4.2 Check README

Scroll down on the repository page. The README should display correctly with:
- Project description
- Installation instructions
- Demo accounts
- Backend requirements

---

## 🔄 Step 5: Upload Future Updates

### After making changes:

```bash
# 1. Show changes
git status

# 2. Add changed files
git add .
# Or single files:
git add components/NewComponent.tsx

# 3. Create commit
git commit -m "feat: Add new feature XYZ"

# 4. Upload
git push
```

### Recommended Commit Messages:

```bash
git commit -m "feat: Add user dashboard"           # New feature
git commit -m "fix: Resolve login bug"             # Bug fix
git commit -m "docs: Update README"                # Documentation
git commit -m "refactor: Optimize LayerDetail"     # Code improvement
git commit -m "chore: Update dependencies"         # Dependencies, config
```

---

## 🌿 Step 6: Branches for Demo and Production (Optional)

### Create Demo Branch (for presentations with mock data)

```bash
# Create demo branch
git checkout -b demo

# Upload
git push -u origin demo
```

### Switch Between Branches

```bash
# Switch to main (without mock data)
git checkout main

# Switch to demo (with mock data)
git checkout demo
```

---

## 🔧 Common Problems & Solutions

### Problem: "Authentication failed"

**Solution:** Create Personal Access Token (see Step 3.3)

```bash
# Reset credentials (Windows)
git credential-manager erase https://github.com

# Reset credentials (Mac/Linux)
git credential-cache exit
```

### Problem: "node_modules is too large"

**Solution:** `.gitignore` is correctly configured. If already uploaded:

```bash
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

### Problem: "Repository already exists"

**Solution:** Update remote URL:

```bash
git remote set-url origin https://github.com/USERNAME/NEW-REPONAME.git
```

### Problem: Merge conflicts

**Solution:** Get latest version from server:

```bash
git pull origin main --rebase
# Manually resolve conflicts
git add .
git rebase --continue
git push
```

---

## 📋 Checklist for Successful Upload

- [ ] Git is installed and configured
- [ ] `.gitignore` is in project
- [ ] `node_modules/` is not uploaded
- [ ] README.md is complete
- [ ] GitHub repository is created
- [ ] Remote is correctly added
- [ ] Code is successfully pushed
- [ ] Repository visible on GitHub
- [ ] `.env.example` is in repo (but NOT `.env`)

---

## 🎯 Next Steps After Upload

1. **Check README on GitHub** - Is everything formatted correctly?
2. **Configure Repository Settings**:
   - Add description
   - Add topics (e.g., `react`, `typescript`, `design-system`)
   - Check visibility (Private for companies)
3. **Add Collaborators** (if team):
   - Settings → Collaborators → Add people
4. **Enable Branch Protection** (recommended):
   - Settings → Branches → Add rule
   - Branch name: `main`
   - ✅ Require pull request reviews before merging
5. **Enable Issues** for bug tracking:
   - Settings → Features → Issues

---

## 📞 Help & Support

### Git Documentation
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [GitHub Guides](https://guides.github.com/)

### For Problems:
1. Check `git status` and `git log`
2. Search error message on [StackOverflow](https://stackoverflow.com/questions/tagged/git)
3. GitHub Docs: [docs.github.com](https://docs.github.com)

---

## 🎉 Done!

Your project is now on GitHub and ready for:
- ✅ Backend integration
- ✅ Team collaboration
- ✅ Continuous integration/deployment
- ✅ Version control

**Repository URL:** `https://github.com/USERNAME/design-monitoring-frontend`

Share this URL with your team or backend developers!
