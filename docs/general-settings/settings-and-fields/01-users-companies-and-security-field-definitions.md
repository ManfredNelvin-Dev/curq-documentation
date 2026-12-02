# Users, Companies, and Security Field Definitions

Complete field reference for user onboarding, access rights, preferences, Two-Factor Authentication (2FA), baseline permissions, company profiles, branches, account spread, document layouts, and email styling in CURQ 18 General Settings.

---

## 1. Users & Access Control Fields

| Field Name | Description |
| :--- | :--- |
| **Invite New Users (`Enter an email` / `Invite`)** | Email address input and **Invite** action to invite a new user by email. |
| **Active Users / Manage Users** | Displays the active user count *(e.g., `4 Active Users`)* and opens the user directory. |
| **Name / First name / Last name** | Full display name and given/family name fields shown on the user profile. |
| **Login / Email Address** | Unique username or email credential used to authenticate into CURQ. |
| **Related Partner** | Contact record linked to the user account. |
| **Latest authentication** | Timestamp of the user's most recent sign-in *(visible in the Users list view)*. |
| **Status** | Account connection state (`Confirmed` or `Never Connected`). |
| **Send Password Reset Instructions** | Sends a password reset email directly from the user detail form. |
| **Allowed Operating Units / Default Operating Unit** | Assigns accessible operating units and the user's default operating unit under the **Access Rights** tab. |
| **User types** | Sets user classification (`Internal User`, `Portal`, or `Public`) under **Access Rights**. |
| **Application Roles** | Role assignments per business area (`Sales`, `Services` — *Project, Timesheets*, `Accounting` — *Accounting, Bank*, `Inventory` — *Inventory, Purchase*, `Website`, and `Marketing` — *Events*). |
| **Language** | Session display and document translation language *(e.g., `English (US)`)*. |
| **Timezone** | Local timezone *(e.g., `Asia/Calcutta`)* used for calendar events and timestamps. |
| **Onboarding** | Toggle controlling onboarding guidance prompts under **Preferences**. |
| **Notification** | Sets message delivery mode (`Handle by Emails` or `Handle in CURQ`). |
| **CURQBot Status** | Displays the CURQBot onboarding state under **Preferences**. |
| **Email Signature** | Default signature appended to outgoing emails sent by the user. |
| **Calendar Default Privacy** | Default visibility *(e.g., `Public`)* for calendar events created by the user. |
| **Home Action / Redirect to Home** | Configures landing **Home Action** and **Redirect to Home** under **Menus Customization**. |
| **Map Website / Route Map Website / Start Address for Route Map** | User-level map provider *(e.g., `OpenStreetMap`)* and starting route address under **Maps**. |
| **OAuth Provider / OAuth User ID / OAuth Access Token** | External OAuth identity provider binding, user ID, and access token under the **Oauth** tab. |
| **TWO-FACTOR AUTHENTICATION / Invite to use 2FA** | Enables mobile authenticator 2FA *(Authy, Google Authenticator, Microsoft Authenticator)* or sends a 2FA setup invite under **Account Security**. |

---

## 2. Permissions & Default User Template Fields

| Field Name | Description |
| :--- | :--- |
| **Password Reset** | Enables self-service password reset links directly from the login page. |
| **Default Access Rights** | Applies custom baseline permissions via the **Default User Template** (`Default Access Rights` link) to newly created users. |
| **API Keys / Manage API Keys** | Allows users to generate API keys for external tools when multi-factor authentication is enabled, and opens key management. |
| **Customers can generate API Keys** | Allows portal customers to generate their own personal API keys. |
| **Show Effect** | Adds celebratory visual feedback to motivate employees. |

---

## 3. Companies, Branches, Document Layout, and Mail Styling Fields

| Field Name | Description |
| :--- | :--- |
| **Company Name / Your logo** | Official legal name of the company entity and corporate logo image. |
| **Contact / Address** | Linked company contact record and registered street, municipality, state, and country. |
| **VAT / Company ID / Currency / Watermark** | Statutory VAT ID, company registration ID, primary currency (`EUR`, etc.), and PDF watermark file (`Upload your file`). |
| **Phone / Mobile / Email / Website / Parent Company** | Public corporate phone numbers, email, website URL, and parent entity link. |
| **Email Domain / Bounce / Catchall / Default From / Color** | Company email domain, routing addresses (`Bounce`, `Catchall`, `Default From`), and multi-company accent color. |
| **Social Media** | Links for `X Account`, `Facebook Account`, `GitHub Account`, `LinkedIn Account`, `Youtube Account`, `Instagram Account`, and `TikTok Account`. |
| **Operating Units are self-balanced / Inter-operating unit clearing account** | Enables self-balanced operating units and sets the inter-operating unit clearing account. |
| **Branches (`Company Name`, `Partner`, `Branches`)** | Manages subsidiary branch lines under the parent company's **Branches** tab and Companies list. |
| **Account Spread** | Default **Revenue/Expense Spread Accounts**, **Allow Spread Planning**, **Revenue/Expense Spread Journals**, **Auto-post spread lines**, and **Auto-archive spread**. |
| **Document Layout (`Layout`, `Background`, `Watermark`, `Text`, `Logo`, `Colors`)** | Chooses PDF layout style (`Light`, `Boxed`, `Bold`, `Striped`, `Bubble`, `Wave`, `Folder`), background (`Blank`), watermark, font (`Lato`), logo, and theme colors *(plus **Edit Layout** / **Preview Document**)*. |
| **Address / Tagline / Footer / Paper format / Tax ID / Bank Account Number / QR Code** | Sets printed document address block, slogan, footer note, page format (`A4`, etc.), Tax ID, bank IBAN, and optional payment QR code. |
| **Email Templates (`Header Color`, `Button Color`, `Update Mail Layout`, `Review All Templates`)** | Customizes the header/button styling and layout of automated emails directly from **Companies**. |

---

## Related Documentation

* [General Settings Configuration](../configurations/01-general-settings-configuration.md)
* [Email, Discuss, Integrations, and System Field Definitions](./02-email-discuss-integrations-and-system-field-definitions.md)
