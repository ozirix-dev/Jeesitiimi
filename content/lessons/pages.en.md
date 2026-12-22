---
lang: en
id: pages
slug: cloudflare
title: "Publish with Cloudflare Pages"
goal: "Connect only the practice repository and verify the site at its public address."
status: published
check: {"prompt":"DNS works but the site root returns a 404. What do you check?","answer":2,"options":[["Buy a new domain","The supplied pages.dev address is enough for this exercise."],["Make the repository public","A public site can use a private source repository. Leave visibility unchanged."],["Look for index.html in the deployed folder’s root","Check capitalisation, the output directory and branch. A successful lookup does not prove a file exists."]]}
---

## Check visibility first

Use your own practice account. Cloudflare publishes files from your output directory. Use a project containing only material intended for public release.

1. Go to **Workers & Pages → Create application**. Choose **Pages** and the Git import option. If you only see Workers, check the [static HTML instructions](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/).
2. Connect GitHub and limit access to the exercise repository. Select the repository and set **main** as the production branch.
3. Choose **None** for the framework. For ready-made HTML, **exit 0** is enough as a build command. Set the build output directory to the project root **/** where index.html lives. No environment variables are needed.
4. Review the project and choose **Save and Deploy**. Wait for success and open the project’s **pages.dev** address.

## Names and addresses

DNS connects domain names to records such as IP addresses. Use the included address here. Connecting your own domain is an optional exercise for a separate test environment.

### Try a DNS lookup on Windows

Run this [DNS query](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) in PowerShell. At the prompt enter your own pages.dev hostname without the https prefix, path or trailing slash. This leaves your settings unchanged.

```powershell
$siteName = Read-Host "example.pages.dev"
Resolve-DnsName -Name $siteName -Type A -DnsOnly
```

Find an **A** record and its IPv4 address. You may see several. What if you get an IP address but the page shows a 404? Name resolution worked. Check the browser path and the deployed file next. If the name cannot be found, compare the spelling with your project address.

## Check your work

A second browser session shows your heading without signing in.

<details><summary>Need a hint?</summary><p>Make sure you opened a web address rather than a local file.</p></details>

<details><summary>Show the solution</summary><p>For a 404, check the exact case of index.html, its directory and the main branch. If access fails, review permissions for this repository only.</p></details>
