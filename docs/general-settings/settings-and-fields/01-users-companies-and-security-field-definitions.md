# Users, Companies, and Security Field Definitions

Complete field reference for user onboarding, access rights, preferences, Two-Factor Authentication (2FA), baseline permissions, company profiles, branches, account spread, document layouts, and email styling in CURQ 18 General Settings.

---

## 1. Users & Access Control Fields

### 1.1 General Settings — Users Section

| Field Name | Description |
| :--- | :--- |
| **Invite New Users** | Email address input (`Enter an email`) used to invite a new user. |
| **Invite** | Action button that sends an onboarding email with an activation link to the entered address. |
| **Active Users** | Displays the count of active users *(e.g., `4 Active Users`)*. |
| **Manage Users** | Opens the full Users directory list view. |

### 1.2 Users List View

| Field Name | Description |
| :--- | :--- |
| **+ New** | Button in the Users list view to create a new user account. |
| **Name** | Column displaying the user's full display name. |
| **Login** | Column displaying the user's unique login username. |
| **Language** | Column displaying the user's active session language *(e.g., `English (US)`)*. |
| **Latest authentication** | Column displaying the timestamp of the user's most recent sign-in. |
| **Status** | Column displaying the account connection badge (`Confirmed` or `Never Connected`). |

### 1.3 User Form — Header & Smart Buttons

| Field Name | Description |
| :--- | :--- |
| **Send Password Reset Instructions** | Action button on the user detail form that sends a password reset email. |
| **Groups** | Smart button displaying the number of security groups assigned to the user. |
| **Access Rights** | Smart button displaying the count of model access rights active for the user. |
| **Record Rules** | Smart button displaying the count of record-level security rules applied to the user. |
| **Karma** | Smart button displaying the user's gamification karma score. |
| **Employee** | Smart button linking to the employee record(s) associated with the user. |
| **Name** | Full display name shown in the user form header. |
| **First name** | Given name of the user. |
| **Last name** | Family name of the user. |
| **Email Address** | Email address or login credential used to authenticate into CURQ. |
| **Related Partner** | Contact record linked to the user account. |
| **Status** | Status bar in the user form header (`Never Connected` or `Confirmed`). |

### 1.4 User Form — Access Rights Tab

| Field Name | Description |
| :--- | :--- |
| **Allowed Operating Units** | Assigns the operating units the user is permitted to access under **Operating Units**. |
| **Default Operating Unit** | Sets the user's default operating unit under **Operating Units**. |
| **User types** | Sets user classification (`Internal User`, `Portal`, or `Public`) under **User Type**. |
| **Sales** | Role assignment for the **Sales** application area. |
| **Project** | Role assignment for **Project** under **Services**. |
| **Timesheets** | Role assignment for **Timesheets** under **Services**. |
| **Accounting** | Role assignment for **Accounting** under **Accounting**. |
| **Bank** | Role assignment for **Bank** under **Accounting**. |
| **Inventory** | Role assignment for **Inventory** under **Inventory**. |
| **Purchase** | Role assignment for **Purchase** under **Inventory**. |
| **Website** | Role assignment for **Website** editing and design *(shown on the Default User Template and when Website is enabled)*. |
| **Events** | Role assignment for **Events** under **Marketing** *(shown on the Default User Template and when Events is enabled)*. |

### 1.5 User Form — Preferences Tab

| Field Name | Description |
| :--- | :--- |
| **Language** | Session display and document translation language *(e.g., `English (US)`)* under **Localization**. |
| **Timezone** | Local timezone *(e.g., `Asia/Calcutta`)* used for calendar events and timestamps under **Localization**. |
| **Onboarding** | Toggle controlling onboarding guidance prompts under **Localization**. |
| **Notification** | Sets message delivery mode (`Handle by Emails` or `Handle in CURQ`) under **Localization**. |
| **CURQBot Status** | Displays the CURQBot onboarding state under **Localization**. |
| **Email Signature** | Default signature appended to outgoing emails sent by the user under **Localization**. |
| **Calendar Default Privacy** | Default visibility *(e.g., `Public`)* for calendar events created by the user under **Localization**. |
| **Home Action** | Configures the default landing action after login under **Menus Customization**. |
| **Redirect to Home** | Checkbox that redirects the user to their configured Home Action under **Menus Customization**. |
| **Map Website** | User-level external map provider *(e.g., `OpenStreetMap`)* under **Maps**. |
| **Route Map Website** | User-level route navigation map provider *(e.g., `OpenStreetMap`)* under **Maps**. |
| **Start Address for Route Map** | Default starting address used for route maps under **Maps**. |

### 1.6 User Form — Oauth Tab

| Field Name | Description |
| :--- | :--- |
| **OAuth Provider** | External OAuth identity provider linked to the user account. |
| **OAuth User ID** | Unique user identifier returned by the external OAuth provider. |
| **OAuth Access Token** | OAuth access token associated with the external identity binding. |

### 1.7 User Form — Account Security Tab

| Field Name | Description |
| :--- | :--- |
| **TWO-FACTOR AUTHENTICATION** | Toggle to enable mobile authenticator 2FA *(Authy, Google Authenticator, or Microsoft Authenticator)*. |
| **Invite to use 2FA** | Button to send a Two-Factor Authentication setup invitation to the user. |

---

## 2. Permissions & Default User Template Fields

### 2.1 General Settings — Permissions

| Field Name | Description |
| :--- | :--- |
| **Password Reset** | Enables self-service password reset links directly from the login page. |
| **Default Access Rights** | Checkbox and link applying custom baseline permissions via the **Default User Template** to newly created users. |
| **API Keys** | Enables personal API keys so users can access CURQ with external tools when multi-factor authentication is enabled. |
| **Manage API Keys** | Link opening API key management. |
| **Customers can generate API Keys** | Checkbox allowing portal customers to generate their own personal API keys. |
| **Show Effect** | Adds celebratory visual feedback to motivate employees. |

### 2.2 Default User Template

| Field Name | Description |
| :--- | :--- |
| **Send an Invitation Email** | Top action button on the **Default User Template** form for sending onboarding invitations. |
| **Create employee** | Top action button on the **Default User Template** form to generate a linked employee record. |
| **Email Address** | Default template identifier (`default`); its **Access Rights**, **Preferences**, **Oauth**, and **Account Security** tabs share the same fields documented in Section 1. |
| **Related Partner** | Linked partner record (`Default User Template`). |

---

## 3. Companies, Branches, Document Layout, and Mail Styling Fields

### 3.1 Companies Overview & List View

| Field Name | Description |
| :--- | :--- |
| **Update Info** | Opens the active company's detail form directly from **General Settings > Companies**. |
| **Manage Companies** | Displays the active company count *(e.g., `1 Company`)* and opens the full Companies list view. |
| **Company Name** | Column displaying each registered company name in the Companies list view *(with `+ New` to create additional entities)*. |
| **Partner** | Column displaying the linked partner record for each company. |
| **Branches** | Column displaying subsidiary branches linked to each company. |

### 3.2 Company Form — General Information Tab

| Field Name | Description |
| :--- | :--- |
| **Company Name** | Official legal name of the company entity. |
| **Your logo** | Corporate logo image uploaded to the company profile. |
| **Contact** | Linked company contact record. |
| **Address** | Registered street, municipality, state, and country of the company. |
| **VAT** | Statutory VAT identification number. |
| **Company ID** | Official company registration identifier. |
| **Currency** | Primary accounting currency for the company *(e.g., `EUR`)*. |
| **Watermark** | PDF watermark file (`Upload your file`) applied to company documents. |
| **Phone** | Public corporate landline phone number. |
| **Mobile** | Corporate mobile phone number. |
| **Email** | Primary corporate email address. |
| **Website** | Corporate website URL. |
| **Parent Company** | Parent entity link when the company is a subsidiary or branch. |
| **Email Domain** | Company email domain used for outbound and inbound routing. |
| **Bounce** | Email address used to collect bounced messages. |
| **Catchall** | Catchall email address for incoming replies. |
| **Default From** | Default sender email address for outgoing system emails. |
| **Color** | Multi-company accent color picker. |
| **X Account** | Corporate X *(Twitter)* profile URL under **Social Media**. |
| **Facebook Account** | Corporate Facebook page URL under **Social Media**. |
| **GitHub Account** | Corporate GitHub organization URL under **Social Media**. |
| **LinkedIn Account** | Corporate LinkedIn page URL under **Social Media**. |
| **Youtube Account** | Corporate YouTube channel URL under **Social Media**. |
| **Instagram Account** | Corporate Instagram profile URL under **Social Media**. |
| **TikTok Account** | Corporate TikTok profile URL under **Social Media**. |
| **Operating Units are self-balanced** | Checkbox enabling self-balanced operating units under **Operating Units**. |
| **Inter-operating unit clearing account** | Clearing account used to balance inter-operating unit transactions under **Operating Units**. |

### 3.3 Company Form — Branches Tab

| Field Name | Description |
| :--- | :--- |
| **Company Name** | Name of each subsidiary branch added via **Add a line**. |
| **Partner** | Linked partner record for the branch. |
| **Branches** | Sub-branches associated with the listed branch entity. |

### 3.4 Company Form — Account Spread Tab

| Field Name | Description |
| :--- | :--- |
| **Revenue Spread Account** | Default revenue spread account under **Default Spread Accounts**. |
| **Expense Spread Account** | Default expense spread account under **Default Spread Accounts**. |
| **Allow Spread Planning** | Checkbox enabling spread planning for the company under **Default Spread Accounts**. |
| **Revenue Spread Journal** | Default revenue spread journal under **Default Spread Journals**. |
| **Expense Spread Journal** | Default expense spread journal under **Default Spread Journals**. |
| **Auto-post spread lines** | Checkbox controlling automatic posting of spread lines under **Default Spread Journals**. |
| **Auto-archive spread** | Checkbox controlling automatic archiving of completed spreads under **Default Spread Journals**. |

### 3.5 Document Layout

| Field Name | Description |
| :--- | :--- |
| **Configure Document Layout** | Action link in **General Settings > Companies** *(showing the active Layout, e.g., `external_layout_standard`)* that opens the layout configuration dialog. |
| **Edit Layout** | Action link opening the QWeb template editor for the document layout. |
| **Preview Document** | Action link generating a sample PDF document preview. |
| **Layout** | Selects the PDF layout style (`Light`, `Boxed`, `Bold`, `Striped`, `Bubble`, `Wave`, or `Folder`). |
| **Background** | Selects the page background style *(e.g., `Blank`)*. |
| **Watermark** | Uploads a watermark image (`Upload your file`) for printed documents. |
| **Text** | Selects the document font family *(e.g., `Lato`)*. |
| **Logo** | Uploads or previews the corporate logo (`Your logo`) shown on documents. |
| **Colors** | Primary and secondary theme color pickers with a **Reset** button. |
| **Address** | Printed company address block shown on documents. |
| **Tagline** | Short company slogan printed in the document header. |
| **Footer** | Footer text printed at the bottom of documents. |
| **Paper format** | Page size format *(e.g., `A4`)*. |
| **Tax ID** | Tax identifier printed on invoices and orders. |
| **Bank Account Number** | Corporate bank IBAN displayed on payment documents. |
| **QR Code** | Checkbox enabling a payment QR code on printed documents *(with **Continue** and **Discard** dialog actions)*. |

### 3.6 Email Templates Styling (Companies)

| Field Name | Description |
| :--- | :--- |
| **Header Color** | Color picker customizing the header bar of automated emails. |
| **Button Color** | Color picker customizing action buttons inside automated emails. |
| **Update Mail Layout** | Action link to update the global mail layout template. |
| **Review All Templates** | Action link opening the full **Email Templates** directory. |

---

## Related Documentation

* [General Settings Configuration](../configurations/01-general-settings-configuration.md)
* [Email, Discuss, Integrations, and System Field Definitions](./02-email-discuss-integrations-and-system-field-definitions.md)
