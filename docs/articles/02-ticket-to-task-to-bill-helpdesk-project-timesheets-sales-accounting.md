# From Support Ticket to Billable Invoice (Ticket-to-Task-to-Bill)

When a customer reports a technical problem or asks for custom work, your support team, developers, and finance team should not have to chase updates in separate emails or spreadsheets. CURQ connects customer support directly to project tasks, employee timesheets, sales orders, and billing so every billable hour gets tracked and invoiced accurately.

This article explains how a support request flows across **Website / Portal**, **Helpdesk**, **Project**, **Timesheets**, **Sales**, and **Accounting**.

---

## What You Need Before Starting

* Access to **Helpdesk**, **Project**, **Timesheets**, **Sales**, and **Accounting**.
* A customer **Sales Order** for a service product set up to bill **Based on Timesheets**.
* A maintenance **Project** linked to that Sales Order so logged hours count as delivered work.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    W["Website or Portal: Customer submits support request"] -->|"Creates Ticket"| H1["Helpdesk: New Ticket in support board"]
    H1 -->|"Support checks issue"| D{"Needs developer work?"}
    D -->|"No"| H2["Helpdesk: Support moves ticket to Done"]
    D -->|"Yes"| P1["Helpdesk: Agent selects Project and Task on Ticket"]
    P1 -->|"Links to Task"| P2["Project: Task opens in customer Project"]
    P2 -->|"Developers work"| T["Timesheets: Team logs and approves hours"]
    T -->|"Approved hours sync"| S["Sales: Delivered quantity updates on Sales Order"]
    S -->|"Click Create Invoice"| A1["Accounting: Draft Invoice with logged hours"]
    A1 -->|"Click Confirm"| A2["Accounting: Click Pay and mark Paid"]
```

---

## Step 1: The Customer Submits a Request (Website / Portal)

The process starts when a client needs technical help or asks for a custom change:

1. **Sending the Request**:
   * The customer logs into your **Website Customer Portal** *(or sends an email to your support address)*.
   * They fill out the support form with a clear **Subject**, a description of the problem or request, and any helpful **Screenshots or Files**.
2. **Ticket Created Automatically**:
   * As soon as they submit, CURQ creates a new ticket in **Helpdesk** and sends the customer an automatic email confirmation with their ticket number.

---

## Step 2: Support Reviews and Checks the Ticket (Helpdesk)

Your support team receives the ticket and decides who needs to handle it:

1. **Ticket Lands on the Support Board**:
   * The new ticket appears in the **New** column of your **Helpdesk** pipeline.
   * A support agent opens the ticket, reads the customer's message, and checks the attached files.
2. **First Check**:
   * If it is a simple question, the support agent replies directly in the ticket and moves it to **Done**.
   * If the issue is a software bug or a custom feature that needs a developer, the support agent moves the ticket to **In Progress** and prepares to link it to the engineering team.

---

## Step 3: Link the Ticket to Engineering (Helpdesk → Project)

Instead of copying and pasting details into an email for developers, the support agent connects the ticket directly to a project task:

1. **Select the Project and Task on the Ticket**:
   * Open the **Helpdesk Ticket** form.
   * In the **Project** field, choose the customer's workspace *(for example, `Development`)*.
   * In the **Task** field, pick the matching engineering task *(for example, `Frontend development`)* or create a new task under that project.
2. **Everything Stays Connected**:
   * On the linked **Task** in **Project**, CURQ automatically updates the **Tickets** smart button counter *(such as `1 Tickets`)*.
   * Developers can click that **Tickets** smart button anytime to open the original Helpdesk ticket and read the customer's messages without asking support for updates.

---

## Step 4: Developers Fix the Issue and Log Hours (Project & Timesheets)

Now the engineering team takes over the task and tracks the time they spend on it:

1. **Assign and Work on the Task**:
   * A developer opens the **Task** in **Project**, checks the linked ticket notes, and moves the task across stages toward **Done**.
2. **Log Time in Timesheets**:
   * While working, the developer records their hours directly under the **Timesheets** tab inside the task *(or clicks **Start work** and **Start new timer** to track live time, then **Stop work** when finished)*.
   * For each entry, they pick the **Date**, **Employee**, a short **Description** of the work done, the **Sales Order Item**, and the **Hours Spent** *(for example, `3.50` hours)*.
3. **Approve Timesheets**:
   * The manager reviews and approves the submitted timesheets in **Timesheets**.
   * Once the fix is tested and ready, the developer moves the task to **Done** and leaves a note so the support agent can update the customer and close the Helpdesk ticket.

---

## Step 5: Approved Hours Update the Sales Order (Sales)

Because the maintenance **Project** and **Task** are connected to a billable **Sales Order**, no one has to manually count developer hours at the end of the month:

1. **Automatic Hour Sync**:
   * When a manager approves hours logged on the task in **Timesheets**, CURQ updates the linked **Sales Order** in **Sales**.
   * The **Delivered** column on the service line increases automatically to match the approved hours *(for example, `3.50 Hours` delivered)*.
2. **Track Remaining Budget**:
   * The **Project** overview and **Sales Order** both show how many hours were ordered, how many hours have been delivered so far, and how many hours are left.

---

## Step 6: Generate and Collect the Bill (Accounting)

At the end of the week or month, the finance team bills the customer for the approved engineering time:

1. **Create the Invoice from the Sales Order**:
   * Open the **Sales Order** in **Sales** and click **Create Invoice**.
   * Choose **Regular Invoice** and click **Create Draft Invoice**.
   * CURQ automatically pulls in the approved delivered hours from **Timesheets** *(such as `3.50 Hours`)* multiplied by the hourly rate on the order.
2. **Review and Confirm**:
   * In **Accounting**, review the draft invoice lines, check the **Invoice Date** and **Due Date**, and click **Confirm**.
   * CURQ assigns an official invoice number and posts the amount owed to your accounting books.
3. **Record Payment**:
   * When the customer pays, click **Pay** on the invoice or match the payment on your bank statement to mark the invoice as **Paid**.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Website / Portal** | **Helpdesk** | Customer name, email, subject, problem description, and attached files. |
| **Helpdesk** | **Project** | Ticket title, customer details, notes, and a direct link back to the ticket. |
| **Project / Timesheets** | **Sales** | Total hours logged on tasks, updated straight into the Delivered quantity on the Sales Order. |
| **Sales** | **Accounting** | Service item, delivered hours, hourly rate, taxes, and customer billing address. |

---

## Common Problems and How to Fix Them

1. **Developer Hours Do Not Show Up on the Sales Order**:
   * *Why it happens*: The **Task** or **Project** is not linked to the **Sales Order Item** in the task settings, or the product on the Sales Order is not set to invoice **Based on Timesheets**.
   * *How to fix it*: Open the **Task** (or **Project Settings**) and make sure the **Sales Order Item** field points to the right service line on the customer's Sales Order.
2. **The Create Invoice Button Is Missing or Disabled**:
   * *Why it happens*: All logged hours have already been invoiced on an earlier bill, or no new hours have been recorded since the last invoice.
   * *How to fix it*: Check the **Delivered** vs **Invoiced** columns on the Sales Order to see if there are unbilled hours remaining.
3. **The Customer Cannot See the Status of Their Request**:
   * *Why it happens*: Developers wrote updates only inside the internal **Project Task**, while the customer is checking the **Helpdesk Ticket**.
   * *How to fix it*: When the task is marked **Done**, the support agent should post a clear reply in the **Helpdesk Ticket** chatter so the customer receives an email update and sees the fix in the portal.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Lead-to-Cash: Website Inquiry to Paid Invoice](01-lead-to-cash-website-crm-sales-accounting.md)
* [Helpdesk: Log and Resolve Your First Helpdesk Ticket](../helpdesk/getting-started/01-log-and-resolve-your-first-helpdesk-ticket.md)
* [Project: Create and Manage Your First Project](../project/getting-started/01-create-and-manage-your-first-project.md)
* [Timesheet: Log Your First Timesheet and Submit for Approval](../timesheet/getting-started/01-log-your-first-timesheet-and-submit-for-approval.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
* [Accounting: Process Your First Customer Invoice and Payment](../accounting/getting-started/01-process-your-first-customer-invoice-and-payment.md)
