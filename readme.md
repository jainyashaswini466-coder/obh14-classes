# Git & GitHub Basics
**OBH14 | Class 01 | Beginner's Guide**

## 1. Introduction to Git and GitHub

Imagine you are building a website. Every day, you make changes to your code.

- What if today's changes break yesterday's working code?
- What if you accidentally delete something?
- What if multiple developers work on the same project?

This is where version control helps.

| Git | GitHub |
|---|---|
| Version control software | Online platform for hosting Git repositories |
| Works locally | Stores repositories remotely |
| Tracks code changes | Enables sharing and collaboration |
| Can work without internet | Requires internet for remote operations |

**Prerequisites:** Install Git from https://git-scm.com and create an account on https://github.com.

Windows users should use Git Bash for this session.

## 2. Basic Unix Commands

A terminal allows us to interact with our computer using text commands instead of graphical interfaces.

| Command | Purpose | Example |
|---|---|---|
| pwd | Display current location | pwd |
| ls | List files and folders | ls |
| mkdir | Create a folder | mkdir myProject |
| cd | Change directory | cd myProject |
| cd .. | Move to parent directory | cd .. |
| touch | Create an empty file | touch index.html |
| cp | Copy a file | cp index.html home.html |
| mv | Move or rename a file | mv home.html about.html |
| rmdir | Remove an empty folder | rmdir demo |
| clear | Clear the terminal | clear |

### Task 1 — Create your first project

Execute the following commands one by one:

    mkdir my-first-project
    cd my-first-project
    touch index.html
    touch style.css
    ls

**Expected result:** A folder containing two files: index.html and style.css.

### Practice

- Create a folder named practice.
- Create a file named hello.txt inside it.
- Copy hello.txt into another file named welcome.txt.
- Rename welcome.txt to greeting.txt.
- Return to the parent directory.

## 3. Git Configuration

Check whether Git is installed:

    git --version

Configure your identity:

    git config --global user.name "Your Name"
    git config --global user.email "your-email@example.com"

Verify the configuration:

    git config --list

Git uses this information to identify the author of commits. This does not authenticate you with GitHub.

## 4. Initialize a Git Repository

Navigate to my-first-project and execute:

    git init

This creates a hidden .git directory that stores repository information and version history.

    ls -a
    git status

**Discussion:** Is every folder on our computer automatically a Git repository?

No. We must initialize it or obtain an existing repository.

## 5. Understanding the Three Areas of Git

    Working Directory
           |
        git add
           |
           v
      Staging Area
           |
       git commit
           |
           v
     Local Repository

**Working directory:** Where we create and modify files.

**Staging area:** Where we select changes for the next commit.

**Local repository:** Where Git stores committed snapshots.

### Real-life analogy

Think of submitting an assignment.

- Writing your answers: Working directory.
- Selecting the pages to submit: Staging area.
- Submitting the final assignment: Commit.

## 6. Git Staging

Open index.html and write:

    <h1>My First Website</h1>

Save the file and execute:

    git status

Stage a specific file:

    git add index.html

Check the status again:

    git status

Stage all remaining changes:

    git add .

**Important:** git add does not upload files to GitHub.

## 7. Git Commits

Create your first commit:

    git commit -m "Create initial website"

View commit history:

    git log --oneline

A commit represents a saved snapshot of staged changes.

### Task 2 — Create another version

1. Add a paragraph to index.html.
2. Save the file.
3. Execute git status.
4. Stage the changes.
5. Create another commit.

    git add .
    git commit -m "Add welcome paragraph"
    git log --oneline

Students should now see two commits.

## 8. Create a Remote Repository

1. Log in to GitHub.
2. Click New Repository.
3. Enter my-first-project as the repository name.
4. Select Public or Private.
5. Do not initialize it with a README, license or .gitignore for this exercise.
6. Click Create Repository.
7. Copy the HTTPS repository URL.

We are creating an empty repository because our local project already has commit history.

## 9. Connect Local Git to GitHub

Rename the current branch to main:

    git branch -M main

Connect the remote repository:

    git remote add origin https://github.com/USERNAME/my-first-project.git

Verify the connection:

    git remote -v

**What is origin?**

Origin is a conventional nickname for the remote repository URL.

Adding a remote establishes a connection reference. It does not upload files.

## 10. Git Authentication and Access Tokens

GitHub needs to verify that you have permission to access and modify a repository.

GitHub account passwords cannot be used for HTTPS Git authentication.

Authentication options include:

- Personal Access Token (PAT)
- Git Credential Manager
- SSH keys

For this class, we will demonstrate a Personal Access Token.

### Creating a Personal Access Token

1. Open GitHub Settings.
2. Navigate to Developer Settings.
3. Select Personal Access Tokens.
4. Select Fine-grained tokens.
5. Generate a new token.
6. Enter a token name and expiration date.
7. Select the repository created earlier.
8. Under repository permissions, give Contents read and write access.
9. Generate the token.

Copy the generated token securely.

**Security rules**

- Never share your token with anyone.
- Never commit a token into a Git repository.
- Never paste it into your source code or remote URL.
- Revoke a token immediately if it is exposed.

## 11. Git Push

Upload your local commits to GitHub:

    git push -u origin main

If prompted for credentials:

- Username: Your GitHub username.
- Password: Your Personal Access Token.

Git Credential Manager may instead open a browser-based sign-in window. This is also a valid authentication method.

Refresh the GitHub repository page to see your uploaded files.

### Understanding the command

| Part | Meaning |
|---|---|
| git push | Upload local commits |
| -u | Set the upstream tracking branch |
| origin | Remote repository |
| main | Branch name |

For subsequent pushes on this branch:

    git push

## 12. Git Pull

Git pull fetches remote changes and integrates them into the current local branch.

### Live demonstration

1. Open index.html directly on GitHub.
2. Click the edit icon.
3. Add a new heading.
4. Commit the change on GitHub.
5. Return to your local terminal.

    git pull

Open your local index.html file and observe the changes.

Keep your local working directory clean before performing this demonstration.

## 13. Complete Git Workflow

    LOCAL COMPUTER -> git init - initialize empty repo

    Create or modify files
             |
          git add <file name>, .      //staging
             |
          git commit
             |
          git push
             |
             v
       GITHUB REPOSITORY
             |
          git pull
             |
             v
       LOCAL COMPUTER

The everyday development workflow:

    git pull

    # Make changes and save files

    git status
    git add .
    git commit -m "Describe your changes"
    git push

## 14. Common Errors

| Error | Possible solution |
|---|---|
| git: command not found | Install Git and restart the terminal |
| Not a git repository | Navigate to the correct project folder |
| Author identity unknown | Configure Git username and email |
| Nothing to commit | Check whether files were modified and saved |
| Remote origin already exists | Check git remote -v; update the URL if incorrect |
| Authentication failed | Check credentials, token expiration and permissions |
| Push rejected | Fetch and integrate remote changes before pushing again |
| src refspec main does not match any | Check branch name and whether a commit exists |

Avoid using force push as a shortcut to fix errors.

## 15. Independent Classroom Assignment

Create and publish a personal introduction website.

**Requirements:**

- Create a folder named personal-portfolio.
- Create index.html and style.css.
- Initialize a Git repository.
- Create your first commit.
- Add your name, hobbies and interests.
- Create a second commit.
- Create a GitHub repository.
- Connect the local and remote repositories.
- Push your project.
- Modify a file directly on GitHub.
- Pull the changes locally.

**Submission:** Share your GitHub repository link.

## 16. Quick Revision Questions

1. What is the difference between Git and GitHub?
2. What happens when we execute git init?
3. What is the staging area?
4. What is the difference between git add and git commit?
5. Can we commit without an internet connection?
6. What is a remote repository?
7. What does origin represent?
8. Why do we need a Personal Access Token?
9. What is the difference between push and pull?
10. Does git commit automatically upload code to GitHub?

## Learning Outcomes

By the end of this class, students should be able to:

- Navigate folders using terminal commands.
- Initialize and configure Git.
- Track and commit file changes.
- Connect a local repository to GitHub.
- Authenticate securely.
- Push and pull changes independently.
