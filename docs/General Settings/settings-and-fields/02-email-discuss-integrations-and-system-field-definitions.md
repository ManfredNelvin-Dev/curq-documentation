# Email, Discuss, Integrations, and System Field Definitions

Complete field reference for system languages, name ordering, units of measure, email servers, automated templates, digest KPIs, WebRTC Discuss infrastructure, PWA, integrations, performance, contacts utilities, and developer modes in CURQ 18 General Settings.

---

## 1. Languages, Name Formatting, and Units of Measure Fields

| Field Name | Description |
| :--- | :--- |
| **Add Languages / Manage Languages** | Displays installed language count *(e.g., `2 Languages`)* and opens language installation or management views. |
| **Languages** | Selects the language and dialect pack *(e.g., `Dutch / Nederlands`)* to install into the database. |
| **Overwrite Existing Terms** | Overwrites existing customized translations with default strings from the imported language pack. |
| **Websites to translate** | Selects which active public websites *(e.g., `My Website`)* expose front-end translations. |
| **Employee Names Order** | Sets the global display order format *(e.g., `Firstname Lastname`)* used for employee records. |
| **Weight (Units of Measure)** | Defines the system-wide default weight unit (`Kilograms` or `Pounds`). |
| **Volume (Units of Measure)** | Defines the system-wide default packaging volume unit (`Cubic Meters` or `Cubic Feet`). |
| **Partner Names Order** | Sets the global display order format *(e.g., `Firstname Lastname`)* applied to contacts and partners. |

---

## 2. Email Servers, Templates, and Digest Fields

| Field Name | Description |
| :--- | :--- |
| **Use Custom Email Servers (`Incoming` / `Outgoing`)** | Enables custom corporate email servers and provides quick links to **Incoming Email Servers** and **Outgoing Email Servers**. |
| **Alias Domain** | Specifies the domain suffix *(e.g., `mycompany.com`)* used for email aliases. |
| **Digest Email / Configure Digest Emails** | Adds new users as recipients of periodic KPI digest emails, selects the active digest record, and opens Digest configuration. |
| **Google Maps (Emails)** | Inserts dynamic Google Maps previews into email templates. |
| **Restrict Template Rendering** | Restricts mail template editing and QWEB placeholder usage. |
| **Show Aliases in Mail Tracking** | Displays mail aliases inside email tracking records. |
| **Max age in days of mail tracking email records** | Positive integer controlling automatic deletion of old mail tracking records to reduce database size. |
| **Name / Applies to / Subject (Email Templates)** | Identifies the template name, target model *(e.g., `Calendar Attendee Information`)*, and dynamic subject line. |
| **Content / Attachments** | Rich-text email body supporting `/field` dynamic placeholders and attached files. |
| **From / Default recipients / To (Emails) / To (Partners) / Cc / Reply To / Scheduled Send Date** | Configures sender expression, default recipient routing, email/partner recipients, carbon copies, reply-to address, and scheduled sending under **Email Configuration**. |
| **Language / Outgoing Mail Server / Auto Delete / Dynamic Reports / User / Template Description** | Configures recipient language expression, outgoing mail server relay, queue auto-deletion, attached dynamic reports, owning user, and description under **Settings**. |
| **Preview (`Test Record`, `Force a Language`) / Reset Template / Add Context Action** | Previews the template against live record data in a chosen language, resets customizations, or adds a contextual shortcut. |
| **Digest Title / Periodicity / Next Mailing Date (`Send Now`, `Deactivate`)** | Names the digest email, schedules frequency (`Daily`, `Weekly`, `Monthly`, `Quarterly`), shows next send date, and allows manual dispatch or deactivation. |
| **KPIs (`General`, `CRM`, `Project`, `Sales`, `Invoicing`, `Recruitment`, `Custom`)** | Metric checkboxes included in periodic digest dispatches. |
| **Recipients (`Name`, `Email Address`)** | Lists scheduled digest recipients configured on the **Recipients** tab. |

---

## 3. Discuss, Integrations, Performance, Contacts, and Developer Tools Fields

| Field Name | Description |
| :--- | :--- |
| **Activities (`Activity Types`)** | Opens global activity type configuration. |
| **SFU server (`URL`, `Key`)** | Selective Forwarding Unit **URL** and **Key** supporting WebRTC audio/video calls. |
| **Use Twilio ICE servers** | Adds Twilio credentials for WebRTC ICE servers. |
| **Custom ICE server list (`ICE Servers`: `Type`, `URI`, `Username`, `Credential`)** | Configures custom STUN/TURN WebRTC server endpoints (`stun:`, etc.) and authentication credentials. |
| **Klipy GIF API key / Klipy GIF content filter / Klipy GIF limits** | Configures the Klipy GIF API key *(replacing retired Tenor GIF keys)*, content filter *(e.g., `Low`)*, and maximum GIF fetch limit. |
| **Message Translation** | Paste a Google Translate API key to enable chat message translation. |
| **Web App Name (Progressive Web App)** | Sets the application name *(e.g., `CURQ`)* used when CURQ is installed through the browser. |
| **Google Authentication (Integrations)** | Allows users to sign in with their Google account. |
| **Profiling enabled until (Performance)** | Temporarily activates the performance profiling tool *(may impact performance while active)*. |
| **Send SMS (`Manage Service & Buy Credits`)** | Sends SMS texts to contacts and opens credit/service management. |
| **Default External Map (`Map Website`, `Route Map Website`)** | Selects system-wide default map and route map providers *(e.g., `OpenStreetMap`)*. |
| **CURQ IAP (`View My Services`)** | Views active CURQ In-App Purchase services and recharges credits. |
| **Developer Tools** | Activates `developer mode`, `developer mode (with assets)`, or `developer mode (with tests assets)`. |

---

## Related Documentation

* [General Settings Configuration](../configurations/01-general-settings-configuration.md)
* [Users, Companies, and Security Field Definitions](./01-users-companies-and-security-field-definitions.md)
