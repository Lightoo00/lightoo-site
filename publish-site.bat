@echo off
setlocal EnableExtensions
cd /d "%~dp0"

REM ---- Settings -------------------------------------------------------
set "OWNER=Lightoo00"
set "REPO=lightoo-site"
set "BRANCH=main"
set "REPO_URL=https://github.com/%OWNER%/%REPO%.git"
set "SITE_URL=https://%OWNER%.github.io/%REPO%/"
REM ---------------------------------------------------------------------

REM Optional commit message:  publish-site.bat "Added a new app"
set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update site"

echo ======================================
echo       Lightoo Site Publisher
echo ======================================
echo.

where git >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH.
    echo Install Git for Windows, then run publish-site.bat again.
    goto :fail
)

git config user.name >nul 2>&1
if errorlevel 1 git config user.name "%OWNER%"
git config user.email >nul 2>&1
if errorlevel 1 git config user.email "%OWNER%@users.noreply.github.com"

if not exist ".git" (
    echo Initializing local Git repository...
    git init || goto :fail
)

git branch -M "%BRANCH%" || goto :fail

git remote get-url origin >nul 2>&1
if errorlevel 1 (
    git remote add origin "%REPO_URL%" || goto :fail
) else (
    git remote set-url origin "%REPO_URL%" || goto :fail
)

REM Optional: if GitHub CLI (gh) is installed and logged in, create the repo when missing.
set "HAS_GH=0"
where gh >nul 2>&1
if not errorlevel 1 (
    gh auth status >nul 2>&1
    if not errorlevel 1 set "HAS_GH=1"
)
if "%HAS_GH%"=="1" (
    gh repo view "%OWNER%/%REPO%" >nul 2>&1
    if errorlevel 1 (
        echo Creating public repository %OWNER%/%REPO% ...
        gh repo create "%OWNER%/%REPO%" --public || goto :fail
    )
)

REM Save the current site files as a commit.
git add -A || goto :fail
git diff --cached --quiet
if errorlevel 1 (
    REM Something changed: refresh the cache-busting number so visitors get the new files at once.
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0stamp-version.ps1"
    git add -A || goto :fail
    git commit -m "%MSG%" || goto :fail
) else (
    echo No new local changes to commit.
)

echo.
echo Synchronizing with GitHub...
git fetch origin >nul 2>&1

git show-ref --verify --quiet "refs/remotes/origin/%BRANCH%"
if not errorlevel 1 (
    git merge "origin/%BRANCH%" --no-edit --allow-unrelated-histories -X ours
    if errorlevel 1 (
        echo.
        echo Merge needs attention. Your local site files have not been deleted.
        echo Send the error shown above for help resolving it safely.
        goto :fail
    )
) else (
    echo GitHub branch %BRANCH% does not exist yet; first push will create it.
)

echo.
echo Uploading site to GitHub...
git push -u origin "%BRANCH%" || goto :fail

REM First time only: turn on GitHub Pages (needs gh). If already on, this is ignored.
if "%HAS_GH%"=="1" (
    gh api -X POST "repos/%OWNER%/%REPO%/pages" -f "source[branch]=%BRANCH%" -f "source[path]=/" >nul 2>&1
)

echo.
echo SUCCESS: Site pushed to GitHub.
echo GitHub Pages will update in about 1-2 minutes:
echo   %SITE_URL%
if "%HAS_GH%"=="0" (
    echo.
    echo NOTE: GitHub CLI (gh) was not found or not logged in, so Pages was not switched on automatically.
    echo If the link above shows 404, do this once: GitHub repo ^> Settings ^> Pages ^> Deploy from a branch ^> main ^> / ^(root^) ^> Save.
)
echo.
pause
exit /b 0

:fail
echo.
echo ERROR: Publishing did not complete.
echo No force-push was used; the existing GitHub history was not overwritten.
echo If the repository does not exist yet, create an empty PUBLIC repo named %REPO% on github.com, then run this file again.
echo.
pause
exit /b 1
