# Targeted Email Campaign to CRM Follow-Up and Sales

Sending promotional emails without tracking who opens them or connecting interested buyers to your sales team wastes marketing effort. CURQ connects **Contacts**, **Email Marketing**, **CRM**, and **Sales** so you can build clean subscriber lists, send targeted promotions, measure engagement, and turn interested responders into closed sales orders.

This article explains the complete functional flow across **Contacts**, **Email Marketing**, **CRM**, and **Sales**.

---

## What You Need Before Starting

* Customer and prospect profiles stored in **Contacts** *(with valid email addresses)*.
* Products or promotional offers set up in **Sales**.
* Access to **Contacts**, **Email Marketing**, **CRM**, and **Sales**.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    C1["Contacts: Customer profiles and tags"] -->|"Build subscriber list"| EM1["Email Marketing: Create Mailing List and Import Contacts"]
    EM1 -->|"Skips Opt-out and Blacklist"| EM2["Email Marketing: Design Mailing and Send Test"]
    EM2 -->|"Click Send or Schedule"| EM3["Email Marketing: Broadcast dispatched"]
    EM3 -->|"Track Delivered, Opened, Clicked"| CRM1["CRM: Follow up on interested leads / replies"]
    CRM1 -->|"Qualify and move stages"| CRM2["CRM: Click New Quotation on Opportunity"]
    CRM2 -->|"Send by Email and Confirm"| S1["Sales: Confirmed Sales Order"]
```

---

## Step 1: Build a Subscriber Mailing List (Contacts & Email Marketing)

Suppose marketing wants to promote a seasonal offer to existing customers and warm prospects:

1. **Create the Mailing List**:
   * Open **Email Marketing → Mailing Lists → Mailing Lists** and click **+ New**.
   * Enter a **Mailing List** name *(for example, `Seasonal Offer Subscribers`)*.
   * Check **Mandatory Partner** if every subscriber must link to a record in **Contacts**, and optionally assign a **Partner Tag** or check **Show In Preferences ?** so customers can manage their own subscription preferences.
2. **Add Contacts to the List**:
   * Click **Import Contacts** on the mailing list form.
   * Paste subscriber names and emails into **Contact List** *(or click **Upload a file** for a spreadsheet)* and click **Import**.
   * *(Note: You can also select **Recipients** directly from **Contacts** or **Lead/Opportunity** records when composing a mailing.)*
3. **Automatic Opt-Out and Blacklist Protection**:
   * On the **Mailing Lists** overview, CURQ tracks **Total Contacts**, **% Bounce**, **% Opt-out**, and **% Blacklist**, automatically excluding unsubscribed or blacklisted addresses so you stay compliant.

---

## Step 2: Design, Test, and Send the Campaign (Email Marketing)

Next, build the promotional email and verify how it looks before sending it to everyone:

1. **Compose the Mailing**:
   * Click **Mailings** in the top bar and click **+ New**.
   * Enter a clear **Subject** *(for example, `New Sale on All Hardware`)*, keep **Recipients** set to `Mailing List`, and choose your list under **Mailing Lists**.
   * Pick a layout template under **Mail Body** *(such as `Event Promo`, `Newsletter`, or `Coupon Code`)* and customize the text and call-to-action buttons with the drag-and-drop editor.
   * *(Optional: Open the **A/B Tests** tab and check **Allow A/B Testing** to test two versions on a small percentage first.)*
2. **Send a Test Email**:
   * Click **Test** in the top action bar, enter your email in the **Test Mailing** window, and click **Send Test** to check formatting and links.
3. **Send or Schedule**:
   * Click **Send** to dispatch immediately *(or click **Schedule**, pick a date and time, and click **Confirm** to queue it)*.

---

## Step 3: Monitor Engagement and Follow Up in CRM (Email Marketing → CRM)

Once the campaign is sent, marketing and sales review who interacted with the offer:

1. **Check Campaign Metrics**:
   * In **Email Marketing** reporting, review **Delivered**, **Opened** *(who viewed the email)*, **Clicked** *(who clicked a link or offer button)*, and **Bounced** *(failed deliveries)*.
2. **Work Interested Inquiries in CRM**:
   * When recipients reply with questions or show interest, open **CRM** and create or update their **Opportunity** *(or link to an existing customer in **Contacts** via **Similar Lead** / **Convert to Opportunity**)*.
   * Schedule follow-up calls using **Activities** and move the deal card across stages *(such as `New` → `Qualified` → `Proposition`)*.

---

## Step 4: Issue the Quotation and Close the Sale (CRM → Sales)

When a campaign prospect is ready to buy:

1. **Generate the Quote from CRM**:
   * Open the **Opportunity** in **CRM** and click **New Quotation** in the top bar.
   * CURQ opens a draft quotation in **Sales** with the customer details, salesperson, and opportunity link already filled in.
2. **Send and Confirm**:
   * Add the promoted products, quantities, and any campaign discount or pricelist pricing.
   * Click **Send by Email** to send the quote, and once the customer accepts, click **Confirm** to lock it as a **Sales Order**.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Carries Over |
| :--- | :--- | :--- |
| **Contacts** | **Email Marketing** | Partner records, tags, email addresses, and opt-out / blacklist status. |
| **Email Marketing** | **CRM / Sales** | Subscriber engagement and campaign context used when qualifying leads. |
| **CRM** | **Sales** | Customer profile, salesperson, sales team, and linked Opportunity on **New Quotation**. |

---

## Common Problems and How to Fix Them

1. **Some Contacts Did Not Receive the Campaign Email**:
   * *Why it happens*: Their email address previously unsubscribed (**% Opt-out**), bounced (**% Bounce**), or is marked in **% Blacklist**.
   * *How to fix it*: Check the **Mailing Lists** metrics and contact subscription status; CURQ blocks opted-out and blacklisted addresses automatically to protect your sender reputation.
2. **A Queued Scheduled Mailing Needs to Be Stopped**:
   * *Why it happens*: A typo or wrong date was noticed while the mailing is still in **In Queue** status.
   * *How to fix it*: Open the mailing record before the scheduled time and click **Cancel** in the action bar.
3. **A Sales Order Does Not Link Back to the CRM Deal**:
   * *Why it happens*: The salesperson created a quote directly in **Sales** instead of clicking **New Quotation** from the **CRM Opportunity**.
   * *How to fix it*: Always start quotes from inside the **CRM Opportunity** so marketing-driven deals are tracked in pipeline revenue.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Contacts: Create Your First Contact](../contacts/getting-started/01-create-your-first-contact.md)
* [Email Marketing: Create and Send Your First Email Marketing Campaign](../email-marketing/getting-started/01-create-and-send-your-first-email-marketing-campaign.md)
* [Email Marketing: Design, Schedule, and Send Email Mailings](../email-marketing/task-guides/04-design-schedule-and-send-email-mailings.md)
* [Email Marketing: Generate and Analyze Email Marketing Reports](../email-marketing/task-guides/06-generate-and-analyze-email-marketing-reports.md)
* [CRM: Track Your First Lead from Inquiry to Won Deal](../crm/getting-started/01-track-your-first-lead-from-inquiry-to-won-deal.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
