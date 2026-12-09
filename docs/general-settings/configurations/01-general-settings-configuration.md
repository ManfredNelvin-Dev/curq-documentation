# General Settings Configuration

Configure core system preferences, manage users and companies, set up access permissions, and manage integrations in CURQ 18.

> **Prerequisites**
> * Active CURQ 18 user account with **Administration / Settings** permissions.
> * Company details, mail server credentials *(SMTP/IMAP)*, or integration API keys ready when configuring external connectors.

---

## 1. Accessing the Settings Interface

To open system settings:

1. Open the CURQ 18 main dashboard and click the **Settings** app icon.
2. The Settings workspace displays:
   * **Left Sidebar**: Lists **General Settings** at the top, followed by installed application sections *(such as CRM, Sales, Website, Inventory, and Invoicing)*.
   * **Top Search Bar**: Allows administrators to filter settings instantly across all modules.
   * **Main Content Area**: Displays configuration sections, checkboxes, and setup links for the currently selected category.

---

## 2. Finding Settings Using the Search Bar

Instead of scrolling through multiple panels, locate settings instantly using the search tool:

1. Click into the **Search...** bar at the top of the Settings window.
2. Type any feature keyword *(such as `email`, `reCAPTCHA`, `Language`, or `Developer`)*.
3. The interface dynamically filters and highlights all matching settings across both General Settings and installed modules.

   ![Settings search bar filtering for the keyword email and highlighting matching options](../media/029.png)

4. Clear the search input to return to the full settings list.

---

## 3. Managing Users and Invitations

The **Users** section provides immediate controls for onboarding team members:

1. Locate the **Users** section at the top of General Settings.
2. **Invite New Users**:
   * In the **Enter an email** field, type the corporate email address of the new employee.
   * Click **Invite** to dispatch an automated onboarding email containing an account activation link.
3. **Pending Invitations**: Review any pending user invitations that have not yet been accepted, or click a pending badge to open the draft user profile.
4. **Manage Active Accounts**: Review the active user count *(such as `4 Active Users`)* and click **Manage Users** to open the complete user directory.

   ![General Settings Users section showing email invite input, active user count, and Manage Users button](../media/001.png)

5. In the users list, inspect account names *(such as `George Watson` or `John Doe`)*, login usernames, language preferences, latest authentication timestamps, and status badges *(such as `Confirmed` or `Never Connected`)*.

   ![Users list view displaying active user names, login identifiers, and connection statuses](../media/002.png)

6. Click on any user row *(such as `John Doe`)* to open their complete user form view:
   * **Access Rights Tab**: Define **Operating Units** *(Allowed Operating Units and Default Operating Unit)*, **User Type** *(Internal User, Portal, or Public)*, and application-level access roles across **Sales**, **Services** *(Project, Timesheets)*, **Accounting**, and **Inventory** *(Inventory, Purchase)*.

   ![User detail form showing Operating Units, User Type, and application role assignments under the Access Rights tab](../media/003.png)

   * **Preferences Tab**: Set individual **Localization** preferences *(Language, Timezone, Onboarding, Notification delivery via Email or CURQ, CURQBot Status, Email Signature, and Calendar Default Privacy)*, **Menus Customization** *(Home Action and Redirect to Home)*, and **Maps** preferences *(Map Website, Route Map Website, and Start Address for Route Map)*.

   ![User form Preferences tab with Localization, Menus Customization, and Maps options](../media/004.png)

   * **Oauth Tab**: Configure external authentication bindings using **OAuth Provider**, **OAuth User ID**, and **OAuth Access Token**.

   ![User form Oauth tab showing OAuth Provider, OAuth User ID, and OAuth Access Token fields](../media/030.png)

   * **Account Security Tab**: Enable **Two-Factor Authentication** or click **Invite to use 2FA** to require mobile authenticator codes *(such as Authy, Google Authenticator, or Microsoft Authenticator)* on login.

   ![Account Security tab showing Two-Factor Authentication toggle and Invite to use 2FA button](../media/005.png)

> For complete field descriptions, smart button metrics, and tab-by-tab user options, see [**Users & Access Control Fields**](../settings-and-fields/01-users-companies-and-security-field-definitions.md#1-users--access-control-fields).

---

## 4. Setting System Languages

1. Scroll to the **Languages** section in General Settings.
2. View the active language count *(for example, `2 Languages`)* or click **Manage Languages** to review installed packs.

   ![General Settings Languages section highlighting active language count and management links](../media/006.png)

3. Click **Add Languages** to open the **Add Languages** dialog:
   * **Languages**: Select your desired language and dialect *(such as `Dutch / Nederlands`)* from the dropdown list.

   ![Add Languages dialog showing the Languages selection dropdown list](../media/007.png)

   * **Overwrite Existing Terms**: Keep enabled if you want the imported translation pack to overwrite existing customized translations.
   * **Websites to translate**: Select any active websites *(such as `My Website`)* to enable front-end translations, then click **Add** to install the language pack.

   ![Add Languages dialog with Dutch selected, Overwrite Existing Terms enabled, and Add button highlighted](../media/008.png)

> For complete field descriptions of language installation and website translation options, see [**Languages & Add Languages Dialog**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#11-languages--add-languages-dialog).

---

## 5. Configuring Company Information and Branding

The **Companies** section defines corporate identity, addresses, and document styling:

1. Review the primary company summary and click **Update Info** *(highlighted below)* to edit company details.

   ![General Settings Companies section highlighting the Update Info action](../media/009.png)

2. In the company details form:
   * **General Information Tab**: Update **Company Name**, **Your logo**, **Contact**, **Address**, **VAT**, **Company ID**, **Currency**, **Watermark**, **Phone**, **Mobile**, **Email**, **Website**, **Parent Company**, **Email Domain** *(Bounce, Catchall, Default From)*, **Color**, **Social Media** accounts, and **Operating Units** settings.

   ![Company form view General Information tab showing VAT, Company ID, Currency, Watermark, Email Domain, Social Media, and Operating Units](../media/010.png)

   * **Branches Tab**: Manage operational branch offices linked directly under this parent entity using **Add a line** *(displaying Company Name, Partner, and Branches)*.

   ![Company form Branches tab showing Company Name, Partner, and Branches columns](../media/011.png)

   * **Account Spread Tab**: Define **Default Spread Accounts** *(Revenue Spread Account, Expense Spread Account, Allow Spread Planning)* and **Default Spread Journals** *(Revenue Spread Journal, Expense Spread Journal, Auto-post spread lines, Auto-archive spread)*.

   ![Company form Account Spread tab showing default spread accounts and journals](../media/031.png)

3. **Multi-Company Management**:
   * Click **Manage Companies** in the **Companies** section to switch to the complete company directory.

   ![General Settings Companies section highlighting the Manage Companies action](../media/032.png)

   * In the **Companies** list view, review registered entities *(Company Name, Partner, Branches)* or click **New** to create additional parent or child organizations.

   ![Companies list view showing registered corporate entities and New button](../media/012.png)

4. **Document Layout**:
   * Under **Document Layout**, click **Configure Document Layout** *(highlighted below)* to customize the appearance of printed quotations, invoices, and purchase orders.

   ![General Settings Companies section highlighting Configure Document Layout action](../media/033.png)

   * Choose a **Layout** style *(Light, Boxed, Bold, Striped, Bubble, Wave, or Folder)*, **Background**, **Watermark**, **Text** font *(such as Lato)*, **Logo**, **Colors**, **Address**, **Tagline**, **Footer**, **Paper format**, **Tax ID**, **Bank Account Number**, and **QR Code** toggle, then review the live preview invoice on the right.

   ![Configure your document layout dialog with layout styles, watermark, colors, address, bank account, and live invoice preview](../media/013.png)

5. Click **Continue** to save the document branding settings.

> For complete field descriptions of company profile, branches, account spread, and document layout options, see [**Companies, Branches, Document Layout, and Mail Styling Fields**](../settings-and-fields/01-users-companies-and-security-field-definitions.md#3-companies-branches-document-layout-and-mail-styling-fields).

---

## 6. Managing Automated Email Templates

To inspect and customize the automated emails sent to customers and team members:

1. In the **Companies** section under **Email Templates**, click **Review All Templates** *(highlighted below)* to open the templates directory.

   ![General Settings Companies section highlighting the Review All Templates action](../media/034.png)

2. The **Email Templates** list view displays all predefined templates across calendar events, invoices, sales orders, and customer portal invites *(or click **New** to create a custom template)*.

   ![Email Templates list view highlighting the New button and displaying automated notification templates](../media/014.png)

3. Click on any template *(such as `Calendar: Date Updated`)* to open the template editor:
   * **Content Tab**: Edit the template **Name**, target model (**Applies to**), **Subject**, dynamic body text, interactive buttons, and **Attachments** *(type `/field` to insert dynamic placeholders)*.

   ![Email Template editor Content tab showing Applies to, Subject, dynamic body text, and Attachments](../media/015.png)

   * **Email Configuration Tab**: Define sender addresses (**From**), **Default recipients**, dynamic recipient expressions (**To (Emails)** and **To (Partners)**), **Cc**, **Reply To**, and **Scheduled Send Date**.

   ![Email Configuration tab specifying From, Default recipients, To (Emails), To (Partners), Cc, Reply To, and Scheduled Send Date](../media/016.png)

   * **Settings Tab**: Specify the **Language** expression, **Outgoing Mail Server**, **Auto Delete** behavior, **Dynamic Reports**, owning **User**, and **Template Description**.

   ![Email Template Settings tab showing Language, Outgoing Mail Server, Auto Delete, Dynamic Reports, and Template Description](../media/017.png)

4. **Previewing Templates**: Click **Preview** in the top action bar to select a **Test Record**, optionally **Force a Language**, and inspect the rendered email before saving.

   ![Template Preview dialog displaying Test Record selector, Force a Language option, and rendered email](../media/018.png)

> For complete field descriptions across email template tabs and preview options, see [**Email Servers, Templates, and Digest Fields**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#2-email-servers-templates-and-digest-fields).

---

## 7. Defining Global Name Formatting and Units of Measure

Ensure consistency across employee directories, contact lists, inventory, and sales by configuring global naming order and measurement standards:

1. **Employee Names Order**: Under **Employee Names Order**, choose the display order format *(for example, `Firstname Lastname`)* used across HR and employee views.

   ![Employee Names Order section highlighting the name format dropdown](../media/035.png)

2. **Units of Measure**: Under **Units of Measure**, set company-wide measurement defaults:
   * **Weight**: Select **Kilograms** or **Pounds** as the default system weight unit.
   * **Volume**: Select **Cubic Meters** or **Cubic Feet** as the default volume packaging unit.

   ![Units of Measure section showing default Weight and Volume configuration options](../media/019.png)

3. **Partner Names Order**: Under **Partner Names Order**, select how contact names are ordered *(for example, `Firstname Lastname`)* across customers, vendors, and contacts.

   ![Partner Names Order section highlighting the contact name format dropdown](../media/036.png)

> For complete field descriptions of name ordering and default unit of measure options, see [**Name Formatting & Units of Measure**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#12-name-formatting--units-of-measure).

---

## 8. Setting Up Communication and Email Options

Manage how CURQ handles outgoing emails, notifications, and incoming message routing:

1. Navigate to the **Emails** section in General Settings:
   * **Use Custom Email Servers**: Connect corporate outgoing SMTP and incoming IMAP gateways.
   * **Alias Domain**: Define your mail alias domain *(such as `@mycompany.com`)* to route incoming emails into CRM leads or support tickets.
   * **Digest Email**: Enable periodic executive digest summaries.
   * **Google Maps**: Enable dynamic Google Maps previews in email templates.
   * **Restrict Template Rendering**: Lock mail template edition and QWEB placeholder usage to authorized editors.
   * **Show Aliases in Mail Tracking**: Display aliases inside mail tracking records.
   * **Max age in days of mail tracking email records**: Set a positive integer to automatically clean up old mail tracking records and limit database size.

   ![Emails section showing Custom Email Servers, Alias Domain, Digest Email, Restrict Template Rendering, and tracking retention](../media/020.png)

2. **Configuring Digest Emails**:
   * Enable **Digest Email** and click **Configure Digest Emails** *(highlighted below)* to view the active periodic digest list.

   ![Emails section highlighting Configure Digest Emails under Digest Email](../media/037.png)

   * In the **Digest Emails** list view, click **New** to create a digest or open an existing digest record *(such as `Your CURQ Periodic Digest`)*.

   ![Digest Emails list view highlighting New and displaying Periodicity and Status](../media/021.png)

   * On the **KPIs** tab, enter a **Digest Title**, choose **Periodicity** *(Daily, Weekly, Monthly, or Quarterly)*, and check the KPI metrics to include across **General**, **Sales**, **CRM**, **Invoicing**, **Project**, **Recruitment**, and **Custom** sections.

   ![Digest Email form KPIs tab showing KPI metric checkboxes across departments](../media/022.png)

   * On the **Recipients** tab, click **Add a line** to add recipients and their **Email Address** values.

   ![Digest Email form Recipients tab showing Name and Email Address lines](../media/038.png)

> For complete field descriptions of custom mail servers, mail tracking retention, and digest KPIs, see [**Email Servers, Templates, and Digest Fields**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#2-email-servers-templates-and-digest-fields).

---

## 9. Setting Up Discuss and Communication Infrastructure

Configure team collaboration tools, video calling servers, and chat integrations:

1. Scroll to the **Discuss** section in General Settings:
   * **Activities**: Click **Activity Types** to configure scheduling types *(Call, Meeting, Email, To-Do)*.
   * **SFU server / Use Twilio ICE servers / Custom ICE server list**: Configure SFU **URL** and **Key**, Twilio ICE credentials, or a custom WebRTC **ICE Servers** list.
   * **Klipy GIF API key / Content filter / Limits**: Enter your Klipy API key, choose the content filter level *(such as `Low`)*, and set GIF fetch limits for chat.
   * **Message Translation**: Paste a Google Translate API key to enable real-time message translation in channels.

   ![Discuss section showing Activities, SFU server, ICE Servers link, Klipy GIF settings, and Message Translation](../media/023.png)

2. Click **ICE Servers** under **Custom ICE server list**, then click **New** to register a STUN or TURN endpoint:

   ![ICE servers list view highlighting the New button](../media/039.png)

   * Choose the server **Type** *(such as `stun:`)*, enter the **URI**, **Username**, and **Credential**, then click **Save**.

   ![ICE servers inline creation row highlighting Type, URI, Username, and Credential](../media/024.png)

> For complete field descriptions of SFU, ICE server, GIF, and message translation settings, see [**Discuss & Custom ICE Servers**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#31-discuss--custom-ice-servers).

---

## 10. Configuring Permissions and Security

Define baseline access rules and password policies:

1. Navigate to the **Permissions** section:
   * **Password Reset**: Check to allow users to reset their passwords directly from the login page.
   * **Default Access Rights**: Automatically apply standardized access roles to newly created users, and click **Default Access Rights** *(highlighted below)* to edit the template.
   * **API Keys / Customers can generate API Keys**: Manage personal API keys *(via **Manage API Keys**)* and optionally let portal customers generate their own API keys when 2FA is active.
   * **Show Effect**: Enable celebratory visual feedback animations across workflows.

   ![Permissions section highlighting Default Access Rights and showing Password Reset, API Keys, and Show Effect](../media/025.png)

2. Clicking **Default Access Rights** opens the **Default User Template** form *(defining baseline Operating Units, User Type, and default roles across Sales, Services, Accounting, Inventory, Website, and Marketing)*.

   ![Default User Template form defining baseline access rights applied to new accounts](../media/026.png)

> For complete field descriptions of password reset, API keys, and default access rights, see [**Permissions & Default User Template Fields**](../settings-and-fields/01-users-companies-and-security-field-definitions.md#2-permissions--default-user-template-fields).

---

## 11. Managing Progressive Web App, Integrations, Performance, and Contacts

Configure browser app branding, authentication integrations, performance diagnostics, and contact utilities:

1. Scroll through **Progressive Web App**, **Integrations**, and **Performance**:
   * **Progressive Web App — Web App Name**: Set the application name *(for example, `CURQ`)* displayed when installed through a web browser.
   * **Integrations — Google Authentication**: Enable sign-in with Google accounts *(additional integrations such as Mail Plugin, Unsplash, Geolocation, or CAPTCHA appear here when their modules are installed)*.
   * **Performance — Profiling enabled until**: Set an expiration timestamp to temporarily enable performance profiling.

   ![General Settings showing Progressive Web App, Google Authentication integration, and Performance profiling options](../media/027.png)

2. Scroll to the **Contacts** section:
   * **Send SMS**: Click **Manage Service & Buy Credits** to send text messages to contacts.
   * **Default External Map**: Choose the system-wide **Map Website** and **Route Map Website** providers *(such as `OpenStreetMap`)*.
   * **CURQ IAP**: Click **View My Services** to review active In-App Purchase services and recharge credits.

   ![Contacts section showing Send SMS, Default External Map providers, and CURQ IAP services](../media/040.png)

> For complete field descriptions of PWA, integrations, performance profiling, and Contacts utilities, see [**Progressive Web App, Integrations & Performance**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md#32-progressive-web-app-integrations--performance).

---

## 12. Developer Tools and Diagnostics

For technical administrators and system developers:

1. Scroll to the **Developer Tools** section at the bottom of General Settings.
2. Select your desired mode:
   * **Activate the developer mode**: Enables technical debug menus, external ID inspections, and model metadata.
   * **Activate the developer mode (with assets)**: Unminifies JavaScript and CSS for frontend debugging.
   * **Activate the developer mode (with tests assets)**: Loads frontend testing fixtures.

   ![Developer Tools section showing developer mode activation options](../media/028.png)

---

## 13. Saving or Discarding Configuration Changes

After modifying checkboxes, text inputs, or color pickers:

1. Click the **Save** button at the top left of the Settings form to apply all changes across the database.
2. If you do not wish to keep your edits, click **Discard** to revert all inputs back to their saved state.

---

> For complete field-by-field explanations of every option shown above, see [**Users, Companies, and Security Field Definitions**](../settings-and-fields/01-users-companies-and-security-field-definitions.md) and [**Email, Discuss, Integrations, and System Field Definitions**](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md).

---

## Related Documentation

* [Users, Companies, and Security Field Definitions](../settings-and-fields/01-users-companies-and-security-field-definitions.md)
* [Email, Discuss, Integrations, and System Field Definitions](../settings-and-fields/02-email-discuss-integrations-and-system-field-definitions.md)
