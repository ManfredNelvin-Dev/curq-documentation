# Client Travel and Expense Recovery (Expense-to-Reinvoice and Reimbursement)

When an engineer or consultant travels to a customer site and pays for train tickets, lodging, or client meals out of pocket, two things must happen: the employee needs to get paid back, and the company needs to bill those approved costs back to the client. CURQ connects **Expenses**, **Sales**, and **Accounting** so one expense entry handles both employee reimbursement and customer billing.

This article explains the complete functional flow across **Expenses**, **Sales**, and **Accounting** using a real-world on-site client visit scenario.

---

## What You Need Before Starting

* A confirmed customer **Sales Order** *(for example, `S00051 - Acme Technologies`)* for the client project or service.
* Expense categories *(such as `Travel & Accommodation` or `Meals`)* set up to allow re-invoicing to customers.
* Access to **Expenses**, **Sales**, and **Accounting**.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    E1["Expenses: Employee logs travel/meal cost and picks Customer to Reinvoice"] -->|"Attach Receipt and Create Report"| E2["Expenses: Click Submit to Manager"]
    E2 -->|"Manager reviews"| D{"Approved?"}
    D -->|"No - Click Refuse"| E1
    D -->|"Yes - Click Approve"| E3["Expenses: Report moves to Approved"]
    E3 -->|"Finance clicks Post Journal Entries"| A1["Accounting: Journal Entry posted in Vendor Bills"]
    A1 -->|"Pay employee back"| A2["Expenses: Click Pay and Create Payment - Status Done"]
    A1 -->|"Line auto-added to Sales Order"| S1["Sales: Open Sales Order and click Create Invoice"]
    S1 -->|"Click Confirm and Send"| A3["Accounting: Customer Invoice posted and paid"]
```

---

## Step 1: Employee Logs the Client Expense and Attaches Receipts (Expenses)

Suppose a field engineer travels to `Acme Technologies` for an installation covered by Sales Order `S00051` and spends **€ 180.00** on travel and a client meal:

1. **Create the Expense**:
   * Open **Expenses → My Expenses → My Expenses** and click **New**.
   * Pick the **Category** *(for example, `Travel & Accommodation` or `Meals`)*.
   * Enter a clear **Description**, the **Unit Price** *(for example, `€ 180.00`)*, and **Quantity** (`1.00 Units`).
   * Confirm **Employee** and set **Paid By** to **Employee (to reimburse)**.
2. **Link the Customer Sales Order**:
   * In the **Customer to Reinvoice** field, select the confirmed Sales Order *(such as `S00051 - Acme Technologies`)*.
   * This tells CURQ that the expense belongs to this client deal and should be billed back to them later.
3. **Attach Receipt and Submit**:
   * Click **Attach Receipt** in the top toolbar to upload a photo or PDF of the receipt.
   * Click **Create Report** to group the expense into a formal **Expense Report** (`To Submit` stage).
   * Notice the **Expenses 1** and **Sales Orders 1** smart buttons at the top confirming the link.
   * Click **Submit to Manager**.

---

## Step 2: Manager Reviews and Approves the Claim (Expenses)

The employee's manager checks that the receipt is valid and approved under the client contract:

1. **Review the Submitted Report**:
   * The manager opens the **Expense Report**, checks the **Expense Date**, **Category**, **Description**, **Subtotal**, attached receipt, and **Customer to Reinvoice** (`S00051`).
2. **Approve or Refuse**:
   * Click **Approve** to authorize both employee reimbursement and customer billing.
   * *(If a receipt is missing or the cost is not allowed, click **Refuse** so the employee can fix and resubmit it.)*
   * Once approved, the status moves to **Approved**, **Analytic Distribution** inherits the project tag automatically, and the **Post Journal Entries** button unlocks.

---

## Step 3: Post to Accounting and Reimburse the Employee (Expenses → Accounting)

Now the finance team records the expense in the accounting books and pays the employee back:

1. **Post Journal Entries**:
   * Open the approved report under **Expenses → Expense Reports** and click **Post Journal Entries**.
   * CURQ creates the accounting entry in the **Vendor Bills** journal, moves the report status to **Posted**, and adds a **Journal Entry** smart button.
   * At the exact same time, CURQ automatically adds the **€ 180.00** expense line to the **Order Lines** tab of the linked **Sales Order** (`S00051`).
2. **Pay Back the Employee**:
   * On the **Posted** expense report, click the dark blue **Pay** button.
   * In the **Pay** window, check the **Journal** *(e.g., `Bank`)*, **Payment Method**, **Recipient Bank Account**, **Amount**, and **Payment Date**, then click **Create Payment**.
   * The report moves to **Done** and shows a green **IN PAYMENT** banner.

---

## Step 4: Invoice the Customer for the Expense (Sales → Accounting)

With the expense posted, the linked **Sales Order** already has the billable expense line waiting:

1. **Open the Linked Sales Order**:
   * On the posted expense report, click the **Sales Orders** smart button *(or go to **Sales → Orders → Orders** and open `S00051`)*.
   * Under **Order Lines**, verify the new expense line and its delivered quantity.
2. **Create and Confirm the Customer Invoice**:
   * Click **Create Invoice**, choose **Regular Invoice** *(or a down payment option)*, and click **Create Draft Invoice**.
   * Review the description, unit price, and taxes on the draft invoice, then click **Confirm** to post it.
   * Click **Send** to email the PDF invoice to the customer.
3. **Track Customer Payment**:
   * Once the client pays, open the invoice *(showing **In Payment**)*, verify or validate the payment under the **Payments** smart button, and confirm the status updates to **Paid**.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Expenses** | **Expense Report** | Expense date, category, description, receipt file, amount, and **Customer to Reinvoice**. |
| **Expense Report** | **Accounting** | Expense account, taxes, analytic distribution, and amount due to the employee. |
| **Expense Report** | **Sales Order** | New billable expense line added automatically under **Order Lines** with delivered quantity. |
| **Sales Order** | **Customer Invoice** | Client billing details, expense description, re-invoice price, and customer sales taxes. |

---

## Common Problems and How to Fix Them

1. **The Customer to Reinvoice Field Does Not Show the Sales Order**:
   * *Why it happens*: The customer's quote is still a draft **Quotation** instead of a confirmed **Sales Order**, or the selected expense category is not set to re-invoice costs.
   * *How to fix it*: Confirm the **Sales Order** first, and verify you picked a re-invoiceable expense category *(such as `Travel & Accommodation` or `Meals`)*.
2. **The Expense Line Does Not Appear on the Sales Order After Approval**:
   * *Why it happens*: The manager clicked **Approve**, but finance has not clicked **Post Journal Entries** yet.
   * *How to fix it*: Open the approved Expense Report and click **Post Journal Entries**; the line appears on the Sales Order immediately after posting.
3. **Create Invoice on the Sales Order Does Not Include the Expense**:
   * *Why it happens*: The expense was logged with **Paid By** or a category policy that does not bill back, or **Customer to Reinvoice** was left blank.
   * *How to fix it*: Check the expense line to confirm **Customer to Reinvoice** points to the right Sales Order before posting.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Expenses: Record and Submit Your First Expense](../expenses/getting-started/01-record-and-submit-your-first-expense.md)
* [Expenses: Approve, Post, and Reimburse Expenses](../expenses/getting-started/02-approve-post-and-reimburse-expenses.md)
* [Expenses: Reinvoice Project Expenses to Customers](../expenses/task-guides/07-reinvoice-project-expenses-to-customers.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
* [Accounting: Process Your First Customer Invoice and Payment](../accounting/getting-started/01-process-your-first-customer-invoice-and-payment.md)
