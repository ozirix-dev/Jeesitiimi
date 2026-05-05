# Jeesitiimi Platform And Operations Assessment

- Date: 2026-05-05
- Scope: publishing platform, WordPress/Hostinger/WooCommerce fit, Linear fit, contact email model, and early operational risks
- Current repo: `D:\Projects\Products\Jeesitiimi`
- Current public role: approachable computer-maintenance guide, blog, service, and help content

## Short Decision

Keep the current React/Vite + Markdown model for the next public version.

Do not migrate Jeesitiimi to WordPress, Hostinger WordPress, or WooCommerce yet.
The current site is primarily a guide and publishing surface, and the existing
model is simpler, faster, safer, and easier to version than a CMS with database,
plugins, admin accounts, and commerce data.

Revisit WordPress only if non-technical editing, multi-author publishing,
comments, editorial scheduling, or CMS admin workflows become important enough
to justify the added maintenance. Revisit WooCommerce only after Jeesitiimi has
repeatable paid service packages, online payments, customer order history, or
customer-account needs that are not better handled by a separate invoicing or
CRM tool.

## 1. Current Format vs WordPress, Hostinger, WooCommerce

### Current Model

The current site is a static React/Vite site with Markdown articles under
`content/articles`. This fits the current Jeesitiimi direction:

- publishing and guide content first
- soft service presence
- no customer accounts
- no product catalog
- no checkout
- no booking engine
- no database-backed editorial team

For this phase, the current model is the best default. It keeps the public site
small and predictable, and every content or code change remains visible in Git.

### When WordPress/Hostinger Starts To Make Sense

WordPress or managed WordPress on Hostinger becomes worth considering if one or
more of these become true:

- content needs to be edited directly in a browser by non-developers
- there are several writers or reviewers
- article scheduling, drafts, media library workflows, comments, or editorial
  roles matter
- a plugin ecosystem is clearly needed for forms, SEO, booking, membership, or
  newsletters
- maintenance responsibility is accepted: updates, backups, plugin review,
  login security, and database recovery

Hostinger's managed WordPress direction may reduce some hosting work, but it
does not remove WordPress operational responsibility. A CMS still introduces
admin accounts, plugin/theme lifecycle, database backups, and a larger attack
surface than the current static model.

### WooCommerce

WooCommerce is not the right first move for Jeesitiimi.

It is useful when there is a real store or service checkout model: orders,
payments, customer records, product/service catalog, subscriptions, downloads,
deposits, or appointment-style extensions. That is a different operating model
from the current "read the guide first, ask for help when data risk grows"
positioning.

If billing is needed soon, start lighter:

- email-based intake
- manual invoice or a separate invoicing/accounting tool
- clear service terms and data-handling rules
- no customer portal until the process is proven

WooCommerce can be revisited after the service packages are stable and the
administrative benefit is bigger than the maintenance and compliance cost.

## 2. Linear Fit

Linear can help as an internal planning and work-queue layer, but it should not
become Jeesitiimi's first customer-support or CRM system.

Useful Linear uses:

- content backlog: new guides, update passes, source checks, screenshots
- service-development backlog: intake checklist, privacy page, service page,
  pricing experiments, backup-first workflow
- website tasks: SEO polish, accessibility, browser checks, contact page updates
- sanitized customer feedback: no raw customer data, device serials, private
  files, screenshots, passwords, or support evidence
- future GitHub/Codex work queue if the site becomes more active

Not recommended for now:

- storing full customer cases
- invoicing
- device repair records with personal data
- support inbox replacement

Recommended starting structure if Linear is used:

- Project: `Jeesitiimi public launch`
- Labels: `content`, `site`, `service`, `privacy`, `ops`, `seo`
- Rule: only sanitized summaries, no customer secrets or private evidence

If there are fewer than about 10 active tasks, a Markdown checklist in the repo
or ReportHub is enough. Linear becomes useful when the backlog starts spanning
content, service operations, website implementation, and follow-up decisions.

## 3. Contact Details And Proton Mail

Start with aliases, not many separate inboxes.

Recommended public model:

- `huolto@jeesitiimi.com`
  - primary public service/help address
  - best fit for the current site voice
  - use on the contact page and footer
- `oskari@jeesitiimi.com`
  - personal/owner-facing address for later use
  - do not make this the primary public support address
- `laskutus@jeesitiimi.com`
  - invoice/vendor address
  - keep separate by label or mailbox when billing begins
- `tietosuoja@jeesitiimi.com`
  - privacy/data request address
  - add before collecting structured customer data through forms
- `ministeri@jeesitiimi.com`
  - admin-style address if some external service needs a non-public admin
    mailbox
  - do not publish publicly
- `noreply@jeesitiimi.com`
  - avoid until the site sends transactional mail

Status note 2026-05-05:

- Proton addresses and Cloudflare DNS records were reported done for:
  `oskari@jeesitiimi.com`, `ministeri@jeesitiimi.com`, and
  `huolto@jeesitiimi.com`
- screenshot evidence also showed those three addresses in Proton and
  Cloudflare DNS rows for Proton mail records, including MX, DKIM CNAMEs, SPF,
  DMARC, and Proton verification-style TXT records
- `huolto@jeesitiimi.com` is the official public service/help address
- later sanitized visual evidence confirmed that `huolto@jeesitiimi.com`
  received a test message in Proton on 2026-05-05
- raw mailbox content, message headers, inbox screenshots, and other private
  mailbox evidence are not stored in repo docs, Linear, GitHub, or ReportHub

Recommended Proton setup:

- create the custom-domain addresses before publishing them
- set Proton MX, SPF, DKIM, and DMARC DNS records
- route early aliases into one controlled mailbox with labels/filters
- split into separate Proton users/inboxes only when there are multiple humans,
  legal custody reasons, or separate operational ownership

Do not publish a form before the privacy and retention rules are written. Email
intake is enough for the first public version.

## 4. Other Jeesitiimi Considerations

### Privacy And Customer Data

Computer-help requests can easily contain personal data, screenshots, device
identifiers, serial numbers, error messages, file names, and sometimes sensitive
documents. Before web forms, remote support, or customer case tracking:

- publish a privacy page
- define retention for email, attachments, and case notes
- keep customer evidence out of GitHub, Linear, and ReportHub unless sanitized
- avoid asking users to send passwords, recovery keys, or full disk screenshots

### Service Boundaries

The public copy already has the right line: start with guides when data is safe,
stop when data may be at risk.

Keep that same line in service operations:

- no reset/reinstall guidance without backup path
- no "speed up with one trick" messaging
- clear stop points for BitLocker, failing disks, missing files, and boot loops
- no promise that data recovery is always possible

Remote help decision 2026-05-05:

- remote help is allowed by agreement and only when needed
- primary tool: Microsoft Quick Assist
- fallback tools: Chrome Remote Desktop and RustDesk
- early service model uses attended, session-based help only
- no remote help for data-risk cases before backup or risk check

Service area decision 2026-05-05:

- remote help is available by agreement for cases that fit remote handling
- physical help is initially limited to Luhanka, Joutsa and Sysmä
- device drop-off, pickup and home visits are by agreement only
- the private home address is not published on the public site
- travel, pickup and home-visit pricing still need a separate decision before
  broader public service claims

### Billing And Terms

Before charging through the website:

- define service categories in plain language
- decide whether work is local, remote, pickup/drop-off, or advisory only
- write basic terms: diagnostics, data responsibility, backups, liability,
  cancellations, and payment timing
- choose invoicing/accounting flow before adding checkout

WooCommerce should not be used as a substitute for accounting judgement or a
proper invoicing process.

Pricing decision 2026-05-05:

- use case-based pricing, not open-ended hourly billing
- email first assessment: 0 euros
- light remote-help case: 39 euros
- basic support or diagnostic case: 79 euros
- data-risk assessment: from 59 euros
- agree extra work before it starts
- keep checkout out of the first model; invoice/payment flow can be decided
  separately

### Content Governance

Add a lightweight article checklist:

- what the user can safely try
- where the user must stop
- whether data risk is present
- last reviewed date for technical guidance
- sources when the article depends on Windows or vendor behavior

### SEO And Local Trust

Useful next public additions:

- service area, if Jeesitiimi serves a local area
- one clear contact address
- privacy page
- small "Miten huolto etenee" page
- article excerpts that say the practical benefit, not internal structure
- Facebook page later, after service/contact/pricing copy is stable and the
  channel role is clear

Avoid hard sales until the intake and billing process is ready.

## Recommended Next Steps

1. Keep the current Vite/Markdown site as the canonical public site.
2. Add `huolto@jeesitiimi.com` through Proton and verify MX/SPF/DKIM/DMARC.
3. Add the public contact address to Jeesitiimi only after the mailbox works.
4. Add privacy and service-boundary pages before forms or customer case storage.
5. Use Linear only for internal backlog once there are enough active tasks to
   justify it.
6. Revisit WordPress only if browser-based editorial workflow becomes necessary.
7. Revisit WooCommerce only after paid service packages and billing workflow are
   proven outside the website.

## Sources Checked

- Hostinger, managed WordPress/WooCommerce hosting material:
  <https://www.hostinger.com/woocommerce-hosting>
- WordPress documentation and platform model:
  <https://wordpress.org/documentation/>
- WooCommerce documentation:
  <https://woocommerce.com/documentation/>
- Linear documentation:
  <https://linear.app/docs>
- Proton custom domain addresses and anti-spoofing DNS:
  <https://proton.me/support/addresses-and-aliases>
  <https://proton.me/support/anti-spoofing-custom-domain>
