---
lang: en
id: editor
slug: editor
title: "Open the folder in VS Code"
goal: "Check that the editor and PowerShell point to the same folder."
status: published
check: {"prompt":"The editor shows two lines. PowerShell shows one. The path is correct. What do you try first?","answer":2,"options":[["Create another folder","The path is already correct. A second copy makes comparison harder."],["Make a Git commit","Git cannot read unsaved edits from an editor tab."],["Press Ctrl + S and run Get-Content again","The terminal reads the saved file. The second line should now appear."]]}
---

## Set up your tools

Install [Visual Studio Code](https://code.visualstudio.com/docs/setup/windows) and [Git for Windows](https://git-scm.com/install/windows) using a method permitted on your device. Check with your administrator on a managed computer. Restart VS Code after installation.

1. Choose **File → Open Folder** and select your practice folder. Only trust a folder whose contents you know. Find muistio.txt in the sidebar.
2. Choose **Terminal → New Terminal** and select PowerShell. A terminal accepts text commands.
3. Run these commands to display your location and files without changing anything.

```powershell
Get-Location
Get-ChildItem
```

Add a second line to the note in VS Code and save. Read the file from PowerShell.

```powershell
Get-Content .\muistio.txt
```

## Check your work

Both lines appear in the terminal. The path matches File Explorer.

<details><summary>Need a hint?</summary><p>Look for the unsaved indicator on the editor tab.</p></details>

<details><summary>Show the solution</summary><p>Press Ctrl + S. Reopen the right folder, create a new terminal and compare the Get-Location output before retrying.</p></details>
