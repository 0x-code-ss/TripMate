# Contributing to TripMate

Thank you for your interest in contributing to **TripMate**! Whether
this is your first pull request or your fiftieth, we're happy to have
you here.

TripMate is an open-source travel-planning app that helps people
discover destinations, explore nearby places, check weather, create
itineraries, and manage trip expenses.

Please follow this guide before submitting a contribution.

------------------------------------------------------------------------

## 1. Before You Start

1.  Check the repository's [open
    issues](https://github.com/opencodeiiita/TripMate/issues).
2.  Choose an issue you want to work on.
3.  Read the issue description and acceptance criteria carefully.
4.  If required, comment on the issue and wait for it to be assigned to
    you or for maintainer approval before starting.
5.  Make sure the issue is not already being worked on by someone else.

**Important:** Always sync your fork with the latest `main` branch of
the original TripMate repository before starting work on a new issue.

------------------------------------------------------------------------

## 2. Fork and Clone the Repository

1.  Open the [TripMate
    repository](https://github.com/opencodeiiita/TripMate).
2.  Click **Fork** to create your own copy.
3.  Clone your fork:

``` bash
git clone https://github.com/YOUR-USERNAME/TripMate.git
cd TripMate
```

Replace `YOUR-USERNAME` with your GitHub username.

------------------------------------------------------------------------

## 3. Set Up the Original Repository as Upstream

You need to connect your local fork to the original TripMate repository.
Do this **only once**:

``` bash
git remote add upstream https://github.com/opencodeiiita/TripMate.git
```

Check your remotes:

``` bash
git remote -v
```

You should see: - `origin` pointing to your fork. - `upstream` pointing
to `opencodeiiita/TripMate`.

If `upstream` is already configured, do not add it again.

------------------------------------------------------------------------

## 4. Sync Before Starting Every New Issue

Before starting work on **each new issue**, update your local `main`
branch with the latest changes from the original repository:

``` bash
git checkout main
git fetch upstream
git merge upstream/main
git push origin main
```

This helps ensure that your work starts from the latest project code,
including recently merged pull requests.

If you have local changes on `main`, do not overwrite them. Commit or
safely move your work to a feature branch before syncing.

------------------------------------------------------------------------

## 5. Create a Separate Branch

Do not work directly on `main`. After syncing, create a new branch for
the issue:

``` bash
git checkout -b feature/short-issue-description
```

For example:

``` bash
git checkout -b feature/app-navigation
```

Use a separate branch for each issue.

------------------------------------------------------------------------

## 6. Install Dependencies and Run the App

TripMate uses React Native, Expo, and TypeScript.

Install dependencies:

``` bash
npm install
```

Start the Expo development server:

``` bash
npx expo start
```

Follow the Expo instructions to open the app on a supported device,
emulator, or web target.

Before submitting your changes, check TypeScript if the project is
configured for it:

``` bash
npx tsc --noEmit
```

------------------------------------------------------------------------

## 7. Make Your Changes

-   Work only on the issue you selected.
-   Follow the existing project structure and coding style.
-   Reuse existing components, utilities, and dependencies where
    appropriate.
-   Avoid creating duplicate files, folders, or navigation systems.
-   Do not commit `node_modules`, `.expo`, local environment files,
    secrets, or machine-specific paths.
-   Do not include unrelated changes in your pull request.
-   If the issue requirements are unclear, ask in the issue before
    making assumptions.

------------------------------------------------------------------------

## 8. Commit Your Changes

Review the files you changed:

``` bash
git status
```

Stage and commit only the files relevant to your issue:

``` bash
git add .
git commit -m "Add navigation structure"
```

Use a short, meaningful commit message that describes your change.

------------------------------------------------------------------------

## 9. Push Your Branch

Push your feature branch to your fork:

``` bash
git push -u origin feature/short-issue-description
```

For example:

``` bash
git push -u origin feature/app-navigation
```

------------------------------------------------------------------------

## 10. Open a Pull Request

1.  Open your fork on GitHub.
2.  Click **Compare & pull request**.
3.  Make sure the base repository is `opencodeiiita/TripMate` and the
    base branch is `main`.
4.  Make sure the head repository is your fork and the compare branch is
    your feature branch.
5.  Give your pull request a clear title and description.
6.  Link the issue your PR addresses, for example: `Closes #3`.
7.  Submit the pull request.

Please explain: - What you changed. - How you tested it. - Any
screenshots, if the change affects the UI. - Any known limitations or
unfinished work.

------------------------------------------------------------------------

## 11. If New Changes Are Merged While You're Working

If changes are merged into TripMate's `main` while you are working, your
existing branch will not update automatically.

If your work needs the latest changes, you can update your branch:

``` bash
git fetch upstream
git checkout feature/short-issue-description
git merge upstream/main
```

Resolve any conflicts carefully, test your changes again, and push your
updated branch:

``` bash
git push
```

If you are unsure how to resolve a conflict, ask for help in your pull
request. Do not delete or overwrite another contributor's work.

------------------------------------------------------------------------

## 12. Pull Request Checklist

Before submitting, confirm that:

-   [ ] I worked on an issue or received maintainer approval.
-   [ ] I synced my fork with the latest upstream `main` before
    starting.
-   [ ] I created a separate feature branch.
-   [ ] My changes are limited to the issue.
-   [ ] I did not commit dependencies, secrets, or local configuration
    files.
-   [ ] The app starts successfully, where applicable.
-   [ ] TypeScript checks pass, where applicable.
-   [ ] I tested the changes and included relevant screenshots.
-   [ ] My PR targets `opencodeiiita/TripMate:main`.
-   [ ] My PR description links the relevant issue.

------------------------------------------------------------------------

## 13. Need Help?

If you are stuck, ask questions in the relevant GitHub issue or pull
request. Include the command you ran and the error message you received.

Thank you for helping make **TripMate** better! Happy contributing!
:rocket:
