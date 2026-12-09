# Email, Discuss, Integrations, and System Field Definitions

Complete field reference for system languages, name ordering, units of measure, email servers, automated templates, digest KPIs, WebRTC Discuss infrastructure, PWA, integrations, performance, contacts utilities, and developer modes in CURQ 18 General Settings.

---

## 1. Languages, Name Formatting, and Units of Measure Fields

### 1.1 Languages & Add Languages Dialog

| Field Name | Description |
| :--- | :--- |
| **Add Languages** | Action link in **General Settings > Languages** *(displaying installed count, e.g., `2 Languages`)* that opens the **Add Languages** dialog. |
| **Manage Languages** | Action link opening the full installed languages list view. |
| **Languages** | Dropdown selecting the language and dialect pack *(e.g., `Dutch / Nederlands`)* to install into the database. |
| **Overwrite Existing Terms** | Checkbox that overwrites existing customized translations with default strings from the imported language pack. |
| **Websites to translate** | Selects which active public websites *(e.g., `My Website`)* expose front-end translations *(with **Add** and **Cancel** dialog actions)*. |

### 1.2 Name Formatting & Units of Measure

| Field Name | Description |
| :--- | :--- |
| **Employee Names Order** | Sets the global display order format *(e.g., `Firstname Lastname`)* used for employee records. |
| **Weight** | Defines the system-wide default weight unit (`Kilograms` or `Pounds`) under **Units of Measure**. |
| **Volume** | Defines the system-wide default packaging volume unit (`Cubic Meters` or `Cubic Feet`) under **Units of Measure**. |
| **Partner Names Order** | Sets the global display order format *(e.g., `Firstname Lastname`)* applied to contacts and partners. |

---

## 2. Email Servers, Templates, and Digest Fields

### 2.1 General Settings — Emails Section

| Field Name | Description |
| :--- | :--- |
| **Use Custom Email Servers** | Checkbox enabling custom corporate incoming and outgoing email servers. |
| **Incoming Email Servers** | Action link opening incoming mail server *(IMAP/POP)* configuration. |
| **Outgoing Email Servers** | Action link opening outgoing mail server *(SMTP)* configuration. |
| **Alias Domain** | Specifies the domain suffix *(e.g., `mycompany.com`)* used for email aliases. |
| **Digest Email** | Checkbox adding new users as recipients of periodic KPI digest emails and selecting the active digest record. |
| **Configure Digest Emails** | Action link opening the **Digest Emails** list view. |
| **Google Maps** | Checkbox enabling dynamic Google Maps previews in email templates. |
| **Restrict Template Rendering** | Checkbox restricting mail template editing and QWEB placeholder usage. |
| **Show Aliases in Mail Tracking** | Checkbox displaying mail aliases inside email tracking records. |
| **Max age in days of mail tracking email records** | Positive integer controlling automatic deletion of old mail tracking records to reduce database size. |

### 2.2 Email Templates — List View & Header

| Field Name | Description |
| :--- | :--- |
| **+ New** | Button in the **Email Templates** list view to create a new template. |
| **Name** | Unique name identifying the email template. |
| **Applies to** | Target model associated with the template *(e.g., `Calendar Attendee Information`)*. |
| **User** | Owning user displayed in the list view *(empty when shared with all users)*. |
| **Template Description** | Summary of when and why the template is sent. |
| **Subject** | Dynamic email subject line supporting placeholder expressions. |
| **Preview** | Top action button opening the **Template Preview** modal. |
| **Reset Template** | Top action button restoring the template to its default state. |
| **Add Context Action** | Top action button adding a contextual shortcut on the target model. |

### 2.3 Email Template — Content Tab

| Field Name | Description |
| :--- | :--- |
| **Body** | Rich-text email body editor supporting `/field` dynamic placeholders and interactive action buttons. |
| **Attachments** | Attaches static files directly to outgoing template dispatches. |

### 2.4 Email Template — Email Configuration Tab

| Field Name | Description |
| :--- | :--- |
| **From** | Expression defining the sender email address. |
| **Default recipients** | Checkbox toggling default recipient routing for the target record. |
| **To (Emails)** | Dynamic expression specifying comma-separated recipient email addresses. |
| **To (Partners)** | Dynamic expression specifying recipient partner records. |
| **Cc** | Comma-separated carbon copy recipient email addresses. |
| **Reply To** | Email address to which replies are redirected when sending emails in mass. |
| **Scheduled Send Date** | Optional expression or date scheduling delayed email delivery. |

### 2.5 Email Template — Settings Tab

| Field Name | Description |
| :--- | :--- |
| **Language** | Recipient language expression *(e.g., `{{ object.partner_id.lang }}`)*. |
| **Outgoing Mail Server** | Dedicated outgoing mail server relay used for this template. |
| **Auto Delete** | Checkbox controlling automatic deletion of queued emails after sending. |
| **Dynamic Reports** | Selects generated PDF reports to attach automatically to outgoing emails. |
| **User** | Owning user *(shared with all users when empty)*. |
| **Template Description** | Internal description explaining the template's purpose. |

### 2.6 Email Template — Preview Dialog

| Field Name | Description |
| :--- | :--- |
| **Test Record** | Dropdown selecting a sample record to populate dynamic template fields. |
| **Force a Language** | Dropdown overriding the preview language. |
| **Subject** | Rendered email subject line in the preview. |
| **From** | Rendered sender address in the preview. |
| **Recipients** | Rendered recipient list in the preview. |
| **Attachment** | Preview of any attachments included with the email *(with **Close** button)*. |

### 2.7 Digest Emails — Header & KPIs Tab

| Field Name | Description |
| :--- | :--- |
| **Send Now** | Top action button triggering an immediate digest dispatch. |
| **Deactivate** | Top action button deactivating the scheduled digest. |
| **Status** | Current activation state of the digest *(e.g., `Activated`)*. |
| **Title** | Column displaying the digest name in the **Digest Emails** list view. |
| **Digest Title** | Name of the digest email on the form header *(e.g., `Your Weekly Digest`)*. |
| **Periodicity** | Dispatch frequency (`Daily`, `Weekly`, `Monthly`, or `Quarterly`). |
| **Next Mailing Date** | Scheduled date of the next automatic digest dispatch. |
| **Connected Users** | KPI checkbox under **General** tracking active connected users. |
| **Messages Sent** | KPI checkbox under **General** tracking sent messages. |
| **All Sales** | KPI checkbox under **Sales** tracking total sales volume. |
| **eCommerce Sales** | KPI checkbox under **Sales** tracking online store sales. |
| **New Leads** | KPI checkbox under **CRM** tracking newly created leads. |
| **Opportunities Won** | KPI checkbox under **CRM** tracking won opportunities. |
| **Revenue** | KPI checkbox under **Invoicing** tracking invoiced revenue. |
| **Open Tasks** | KPI checkbox under **Project** tracking open project tasks. |
| **New Employees** | KPI checkbox under **Recruitment** tracking newly hired employees. |
| **Want to add your own KPIs?** | Link under **Custom** for configuring custom digest KPIs. |

### 2.8 Digest Emails — Recipients Tab

| Field Name | Description |
| :--- | :--- |
| **Name** | Recipient name added via **Add a line**. |
| **Email Address** | Recipient email address for scheduled digest dispatches. |

---

## 3. Discuss, Integrations, Performance, Contacts, and Developer Tools Fields

### 3.1 Discuss & Custom ICE Servers

| Field Name | Description |
| :--- | :--- |
| **Activities** | Section header for global activity configuration. |
| **Activity Types** | Action link opening global activity type configuration. |
| **SFU server** | Section for Selective Forwarding Unit WebRTC audio and video call settings. |
| **URL** | SFU server endpoint URL under **SFU server**. |
| **Key** | SFU server authentication key under **SFU server**. |
| **Use Twilio ICE servers** | Checkbox enabling Twilio credentials for WebRTC ICE servers. |
| **Custom ICE server list** | Section for configuring custom STUN and TURN WebRTC servers. |
| **ICE Servers** | Action link opening the **ICE servers** list view. |
| **Type** | ICE server protocol type *(e.g., `stun:`)* in the **ICE servers** list view. |
| **URI** | Endpoint URI of the STUN or TURN server. |
| **Username** | Authentication username for the ICE server. |
| **Credential** | Authentication credential for the ICE server. |
| **Klipy GIF API key** | API key enabling GIF search in Discuss *(replacing retired Tenor GIF keys)*. |
| **Klipy GIF content filter** | Content filter level applied to GIF search results *(e.g., `Low`)*. |
| **Klipy GIF limits** | Maximum number of GIFs fetched per query *(default: `8`)*. |
| **Message Translation** | Google Translate API key enabling real-time chat message translation. |

### 3.2 Progressive Web App, Integrations & Performance

| Field Name | Description |
| :--- | :--- |
| **Web App Name** | Application name *(e.g., `CURQ`)* used when CURQ is installed through the browser under **Progressive Web App**. |
| **Google Authentication** | Checkbox allowing users to sign in with their Google account under **Integrations**. |
| **Profiling enabled until** | Expiration timestamp temporarily activating the performance profiling tool under **Performance** *(may impact performance while active)*. |

### 3.3 Contacts Utilities

| Field Name | Description |
| :--- | :--- |
| **Send SMS** | Section for sending SMS text messages to contacts. |
| **Manage Service & Buy Credits** | Action link to manage SMS services and purchase credits. |
| **Map Website** | System-wide default external map provider *(e.g., `OpenStreetMap`)* under **Default External Map**. |
| **Route Map Website** | System-wide default external route map provider *(e.g., `OpenStreetMap`)* under **Default External Map**. |
| **CURQ IAP** | Section for CURQ In-App Purchase services. |
| **View My Services** | Action link to view active IAP services and recharge credits. |

### 3.4 Developer Tools

| Field Name | Description |
| :--- | :--- |
| **Activate the developer mode** | Enables technical debug menus, external ID inspections, and model metadata. |
| **Activate the developer mode (with assets)** | Enables developer mode with unminified JavaScript and CSS for frontend debugging. |
| **Activate the developer mode (with tests assets)** | Enables developer mode with frontend testing fixtures loaded. |

---

## Related Documentation

* [General Settings Configuration](../configurations/01-general-settings-configuration.md)
* [Users, Companies, and Security Field Definitions](./01-users-companies-and-security-field-definitions.md)
