# Record and Submit Your First Expense

Welcome to CURQ Expenses. This tutorial provides employees with a quick, end-to-end walkthrough of logging an out-of-pocket business expenditure, attaching proof of purchase, bundling the transaction into an expense report, and submitting it to management for reimbursement.

```mermaid
flowchart LR
    E["`**1. Log Expense**
    Category & Amount`"] --> R["`**2. Attach Receipt**
    Audit Proof Stored`"] --> B["`**3. Create Report**
    Bundle Claim Lines`"] --> S["`**4. Submit to Manager**
    Enters Validation Queue`"]
```

> **Prerequisites**
> * An active CURQ user account with **Expenses / User (Own Records)** rights.
> * An employee profile linked to your user account under **Employees**.
> * At least one active **Expense Category** configured by your organization *(e.g., `Client expenses`)*.

---

## 1. Hands-On Exercise: Record and Submit an Expense

In this exercise, you will log an out-of-pocket client hospitality lunch (`Client Lunch` for `€ 1,200.00`), attach proof of purchase, and submit the claim for manager approval.

### 1.1 Log the Expense Record

1. Open the **Expenses** application from your main dashboard.
2. In the top navigation bar, click **My Expenses → My Expenses**.
3. In the upper-left action toolbar, click **New** to open a blank expense form:

![CURQ My Expenses register highlighting the New action button in the upper toolbar](../media/006.png)

CURQ opens a blank expense record form:

![CURQ blank expense form view ready for transaction entry](../media/038.png)

4. Complete the primary transaction fields:
   * **Description**: Enter `Client Lunch`.
   * **Category**: Select `Client expenses`. CURQ automatically populates default tax rates and guideline notes.
   * **Total**: Enter `1,200.00`. The tax breakdown (`€ 208.26` at 21% VAT: `Inkopen - BTW hoog (21%)`) is calculated automatically.
   * **Paid By**: Keep **Employee (to reimburse)** selected for personal out-of-pocket purchases.
   * **Account**: Select the appropriate expense account to categorize the expenditure in the company's accounting records *(e.g., `7001010 Kosten van grond- en hulpstoffen`)*. For example, select the relevant general ledger account for meals, travel, accommodation, or office supplies, depending on the nature of the expense. This ensures that the expense is recorded under the correct accounting category. CURQ automatically pre-fills this based on the selected **Category**, so regular claimants can typically leave the default selection as-is unless specific project accounting is required.
   * **Customer to Reinvoice**: Optional relational lookup to bill the cost to a client sales order *(leave blank for non-rechargeable internal expenditures)*.

![CURQ Expense form view for Client Lunch displaying Description, Category, Total, Included taxes, Employee, Paid By, Expense Date, Account, and Customer to Reinvoice](../media/007.png)

5. Click the cloud icon or navigate to the next step to save your record.

> **Note on Button Appearance and Workflow Guidance:**
> The position and appearance of buttons in CURQ change as you complete each step to guide you through the submission process:
> * When you save an expense record, the **Attach Receipt** button becomes highlighted in **solid dark blue**, visually signaling that audit proof is required before creating a report.
> * Once a receipt file is attached, the **Create Report** button turns **solid dark blue**, indicating that the expense is verified and you can proceed to the next step.
> * After creating the consolidated report, the **Submit to Manager** button becomes the primary action button.

> For complete field definitions of the expense form, see [**Individual Expense Form Fields Data Dictionary**](../settings-and-fields/02-expense-record-and-report-field-definitions.md#2-individual-expense-form-fields-data-dictionary).

---

### 1.2 Attach Proof of Purchase

Corporate audit compliance requires legible receipts for all claimed expenditures:

1. In the upper action bar of the expense form, click the dark blue **Attach Receipt** button:

![CURQ Expense form view highlighting the Attach Receipt action button in the upper control bar](../media/008.png)

2. In the file selection window, select your scanned bill *(e.g., `Restaurant Bill Template 2.pdf`)* and click **Open**.
3. CURQ uploads and binds the document directly to the record.
4. Click the **paperclip icon** in the upper-right chatter toolbar to view the documents you have attached:
   * The paperclip counter reflects the number of uploaded attachments *(e.g., `1`)*.
   * The **Files** sidebar displays your uploaded document preview *(e.g., `Restaurant Bill Template 2.pdf`)* with inline preview and download controls.
   * **Visual Guidance**: Now that proof is attached, CURQ automatically shifts the primary action—the **Create Report** button turns **solid dark blue**, signaling that the expense is verified and ready to be bundled into an expense report.

![CURQ Expense form view highlighting the paperclip icon in the chatter and the uploaded receipt in the Files sidebar](../media/010.png)

> **Note:** For automated intake methods such as receipt OCR scanning, drag-and-drop ingestion, and email alias forwarding, see [**Log Expenses and Attach Receipts**](../task-guides/02-log-expenses-and-attach-receipts.md#2-alternative-automated-intake-channels).

---

### 1.3 Bundle and Submit for Approval

Individual expense entries must be packaged into a formal expense report before managers can review and authorize reimbursement:

1. In the upper action bar of the verified expense record, click the now-highlighted dark blue **Create Report** button:

![CURQ Expense form view highlighting the Create Report action button in the upper toolbar](../media/011.png)

2. CURQ consolidates the line into an **Expense Report** summary sheet:
   * **Expense Report Summary**: Pre-populated as `Client Lunch`.
   * **Employee**: Confirms `John Doe` with assigned Manager `George Watson`.
   * **Financial Breakdown**: Reflects untaxed expenditure (`€ 991.74`), taxes (`€ 208.26`), and the total reimbursement claim (`€ 1,200.00`).
   * **Status Ribbon**: Sets the initial stage to **To Submit**.

![CURQ Expense Report form view for Client Lunch displaying smart buttons, itemized expense lines, and tax summary](../media/012.png)

3. In the upper-left action bar, click **Submit to Manager**:

![CURQ Expense Report form view highlighting the Submit to Manager action button](../media/039.png)

   * The status advances to **Submitted**, locking the claim lines against accidental edits.
   * Your department supervisor receives an automated approval activity notification:

![CURQ Expense Report form view in Submitted stage displaying scheduled manager approval activity in chatter](../media/040.png)

---

## 2. Exploring Further: Key Capabilities of CURQ Expenses

### 2.1 Multi-Channel Receipt Digitization (OCR)
Upload paper or digital receipts directly via OCR scanning, drag-and-drop file ingestion, or dedicated inbound email aliases. CURQ automatically parses merchant names, transaction dates, tax totals, and amounts into draft records.

### 2.2 Commercial Reinvoicing and Sales Order Recovery
Link project or client expenses directly to Customer Sales Orders. When approved, costs or sales-price markups automatically queue onto draft customer invoices, eliminating unrecovered project expenses.

### 2.3 General Ledger Accounting and Tax Compliance
Posting approved claims automatically generates balanced double-entry vouchers across operating expense accounts, VAT input tax grids, and employee payable or bank clearing ledgers.

---

## 3. Next Steps

Now that your report is submitted, proceed to [**Approve, Post, and Reimburse Expenses**](./02-approve-post-and-reimburse-expenses.md) to explore how managers validate submissions, how finance posts journal vouchers to the general ledger, and how reimbursement disbursements are executed.

---

## Related Documentation

* [Approve, Post, and Reimburse Expenses](./02-approve-post-and-reimburse-expenses.md)
* [Log Expenses and Attach Receipts](../task-guides/02-log-expenses-and-attach-receipts.md)
* [Submit and Track Expense Reports](../task-guides/03-submit-and-track-expense-reports.md)
* [Create and Manage Expense Categories](../task-guides/01-create-and-manage-expense-categories.md)
* [Expense Record and Report Field Definitions](../settings-and-fields/02-expense-record-and-report-field-definitions.md)
