# From Website Inquiry to Paid Invoice (Lead-to-Cash)

When a customer contacts you on your website, your team should not have to type their details again in CRM, Sales, and Accounting. CURQ connects these apps together so customer information moves smoothly from the first message all the way to the final payment.

This article explains each step of that journey across **Website**, **CRM**, **Contacts**, **Sales**, and **Accounting**.

---

## What You Need Before Starting

* Access to **CRM**, **Contacts**, **Sales**, and **Accounting**.
* A **Contact Us** or **Request a Quote** form published on your **Website**.
* Products or services already set up in your catalog with prices and taxes.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    W["Website: Customer fills out a form"] -->|"Creates a Lead"| L["CRM: New Lead arrives"]
    L --> D{"Is this customer already in Contacts?"}
    D -->|"Yes"| C1["Contacts: Link to existing customer"]
    D -->|"No"| C2["Contacts: Create a new customer"]
    C1 --> Q["CRM: Turn Lead into an Opportunity"]
    C2 --> Q
    Q -->|"Move deal forward"| S1["Sales: Click New Quotation"]
    S1 --> S2["Sales: Add products, prices, and payment terms"]
    S2 -->|"Send by Email"| S3["Sales: Customer agrees to the quote"]
    S3 -->|"Click Confirm"| SO["Sales: Quote becomes a Sales Order"]
    SO -->|"Click Create Invoice"| INV1["Accounting: Draft Invoice created"]
    INV1 -->|"Click Confirm"| INV2["Accounting: Invoice posted and sent"]
    INV2 -->|"Customer pays"| PAID["Accounting: Invoice marked as Paid"]
```

---

## Step 1: A Customer Contacts You on Your Website (Website)

The process starts when someone visits your website and asks for help, a demo, or a price quote:

1. **Filling Out the Form**:
   * A visitor goes to your **Contact Us**, **Request a Demo**, or **Get a Quote** page.
   * They type in their **Name**, **Email**, **Company Name**, **Phone Number**, and a short message about what they need.
2. **Sending Details to CRM**:
   * As soon as they click **Submit**, CURQ sends their message straight into **CRM**.
   * Your team does not need to check an email inbox or copy details into a spreadsheet.
   * The customer's exact message is saved in the notes section so your sales team knows what they asked for.

---

## Step 2: Check for Duplicate Leads (CRM)

Before qualifying a new inquiry, check whether this person or company has contacted you before:

1. **New Lead Appears (CRM)**:
   * The website message shows up in **CRM** as a new **Lead** *(or directly as a card in the first column of your CRM board)*.
2. **Check the Similar Lead Button**:
   * When CURQ detects a matching email, phone number, or company name, the **Similar Lead** smart button in the top-right header lights up *(for example, `Similar Lead 1`)*.
   * Click **Similar Lead** to compare matching records side by side so you do not contact the same prospect twice.
3. **Check Their Contact Information**:
   * Look over the person's **Email**, **Phone Number**, **Billing Address**, and **Tax ID** *(if needed)*. Fixing mistakes now saves trouble when you create an invoice later.

---

## Step 3: Qualify the Deal and Link to Contacts (CRM → Contacts)

Once your sales team sees that the customer is a real buyer, they turn the lead into an opportunity and link it to **Contacts**:

1. **Follow Up with the Customer**:
   * Open the **Lead** in **CRM** and read the message they sent from the website.
   * Use the **Activities** button to schedule a phone call or meeting so you remember to follow up.
2. **Convert to an Opportunity**:
   * Click **Convert to Opportunity** in the top bar.
   * Under **Conversion Action**, choose **Convert to opportunity** *(or **Merge with existing opportunities** if a duplicate deal was found)*.
   * Under **Customer**, choose one of three options:
     * **Link to an existing customer**: Connects the deal to a company or person already saved in **Contacts**.
     * **Create a new customer**: Automatically creates a new profile in **Contacts** using the lead's details.
     * **Do not link to a customer**: Keeps the deal in CRM without creating a Contact record yet.
   * Click **Create Opportunity**.
3. **Add Deal Details**:
   * **Salesperson & Sales Team**: Pick who is responsible for closing this deal.
   * **Expected Revenue**: Type how much money you think this deal will bring in.
   * **Probability (%)**: Set how likely it is that the customer will buy.
   * **Expected Closing**: Pick the date when you hope to close the deal.
4. **Move the Deal Forward**:
   * As you talk to the customer, drag their card across the columns on your CRM board *(for example, from `New` to `Qualified` and then `Proposition`)*.

---

## Step 4: Create a Price Quote and Confirm the Order (Sales)

When the customer asks for an official price, you move from **CRM** into **Sales** with one click:

1. **Start the Quote from CRM**:
   * Open the **Opportunity** in **CRM** and click **New Quotation**.
   * CURQ opens a new quote in **Sales** and fills in the customer's name, address, and salesperson for you.
   * The quote stays connected to your CRM deal so you can jump back and forth anytime.
2. **Add Products and Prices**:
   * Under **Order Lines**, pick the **Products** or **Services** the customer wants, type the **Quantity**, and check the **Unit Price** and **Taxes**.
   * Check the **Expiration** date *(how long the price is good for)* and **Payment Terms** *(such as `Immediate Payment` or `30 Days`)*.
3. **Send the Quote to the Customer**:
   * Click **Send by Email** to send a PDF quote and a link where the customer can view it online.
   * The quote status changes from **Quotation** to **Quotation Sent**.
   * The customer can review the quote online and accept or sign it digitally.
4. **Confirm the Order**:
   * Once the customer says yes, click **Confirm**.
   * The quote turns into a **Sales Order**.
   * If you are selling physical goods, CURQ automatically prepares a delivery order in **Inventory**. In **CRM**, you can now mark the deal as **Won**.

---

## Step 5: Send the Invoice and Collect Payment (Accounting)

After the **Sales Order** is confirmed, it is time to bill the customer in **Accounting**:

1. **Create the Invoice**:
   * Open the **Sales Order** and click **Create Invoice**.
   * Choose what kind of bill to make:
     * **Regular Invoice**: Bills the customer for the items or full order.
     * **Down Payment**: Bills the customer for a deposit first *(like 50% upfront)*, which is taken off the final bill later.
   * Click **Create Draft Invoice**.
2. **Check the Draft Invoice**:
   * CURQ opens a **Draft** invoice in **Accounting** with all the products, prices, and taxes already filled in from the Sales Order.
   * Check the **Invoice Date** and **Due Date** to make sure they are right.
3. **Confirm and Post the Invoice**:
   * Click **Confirm**.
   * CURQ gives the invoice an official number *(such as `INV/2026/00001`)*, changes its status from **Draft** to **Posted**, and records the money owed to you in your accounting books.
4. **Record Payment**:
   * When the customer pays *(by bank transfer, card, or cash)*, click **Pay** on the invoice or match the payment on your bank statement in **Accounting**.
   * Once matched, the invoice changes to **Paid** *(or **In Payment** while waiting for bank clearing)*.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Website** | **CRM** | Customer name, email, phone, company name, and their website message. |
| **CRM** | **Contacts** | Customer name, email, phone, and company details when you convert a lead. |
| **CRM** | **Sales** | Customer profile, billing and shipping addresses, salesperson, and deal link. |
| **Sales** | **Accounting** | Product lines, quantities, prices, discounts, taxes, and payment terms. |

---

## Common Problems and How to Fix Them

1. **The Same Customer Appears Twice in Contacts**:
   * *Why it happens*: A customer sent a website message using a different email address than the one you already have saved.
   * *How to fix it*: Open **Contacts**, find both profiles, and merge them together before you confirm the order.
2. **A Sales Order Does Not Show Up in CRM Numbers**:
   * *Why it happens*: Someone created a new quote directly inside **Sales** instead of clicking **New Quotation** from the **CRM Opportunity**.
   * *How to fix it*: Always start quotes from inside the **CRM Opportunity**, or open the Sales Order's **Other Info** tab and pick the matching Opportunity there.
3. **The Create Invoice Button Does Not Work or Shows Nothing to Bill**:
   * *Why it happens*: The product is set up to bill only after delivery, and the warehouse has not shipped the items yet *(or timesheets have not been logged for a service)*.
   * *How to fix it*: Finish the delivery order first, or choose a **Down Payment** invoice if you want to collect money before shipping.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Website: Build and Publish Your First Web Page](../website/getting-started/01-build-and-publish-your-first-web-page.md)
* [CRM: Track Your First Lead from Inquiry to Won Deal](../crm/getting-started/01-track-your-first-lead-from-inquiry-to-won-deal.md)
* [Contacts: Create Your First Contact](../contacts/getting-started/01-create-your-first-contact.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
* [Accounting: Process Your First Customer Invoice and Payment](../accounting/getting-started/01-process-your-first-customer-invoice-and-payment.md)
