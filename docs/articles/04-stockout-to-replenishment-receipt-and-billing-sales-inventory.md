# From Stockout to Replenishment, Warehouse Receipt, and Billing

When a customer orders physical goods and your warehouse is running low, your sales team, warehouse staff, and finance team need to stay in sync. CURQ connects sales orders directly to reordering rules, warehouse receiving, customer shipping, and accounting bills so nothing falls through the cracks.

This article explains the full cycle across **Sales**, **Inventory**, and **Accounting**.

---

## What You Need Before Starting

* Products set up with **Track Inventory** enabled, a **Vendor** assigned under the **Purchase** tab, and a reordering rule *(with **Min** and **Max** quantities)* configured.
* Access to **Sales**, **Inventory**, and **Accounting**.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    S1["Sales: Customer confirms Sales Order"] -->|"Low stock in WH/Stock"| I1["Inventory: Outbound Delivery Order waits for stock"]
    I1 -->|"Forecast drops below Min"| I2["Inventory: Replenishment calculates To Order"]
    I2 -->|"Click Order"| P1["Replenishment: Draft Purchase Order P00132 created"]
    P1 -->|"Click Confirm Order"| I3["Inventory: Inbound Receipt WH/IN created"]
    I3 -->|"Click Validate"| I4["Inventory: Stock enters WH/Stock and Valuation updates"]
    I4 -->|"Stock now Available"| I5["Inventory: Delivery Order WH/OUT Ready - Click Validate"]
    I4 -->|"Three-way match ready"| A1["Accounting: Vendors > Bills - Auto-Complete PO and Confirm"]
    I5 -->|"Items delivered"| S2["Sales: Click Create Invoice"]
    S2 -->|"Click Confirm and Pay"| A2["Accounting: Customer Invoice marked Paid"]
```

---

## Step 1: Customer Order Triggers a Stock Shortage (Sales → Inventory)

The cycle begins when a buyer places an order for physical products that are out of stock or below your safety floor:

1. **Confirm the Sales Order (Sales)**:
   * A salesperson confirms a customer **Sales Order** *(for example, for `Fairphone 5`)*.
   * CURQ automatically creates an outbound **Delivery Order** (`WH/OUT`) in **Inventory**.
2. **Delivery Waits for Stock (Inventory)**:
   * Because `WH/Stock` does not have enough units, the **Delivery Order** cannot be shipped yet and waits for incoming stock.
   * At the same time, the **Forecasted** stock balance drops below the product's **Min** quantity threshold.

---

## Step 2: Replenishment Creates a Purchase Order (Inventory)

Instead of manually checking spreadsheets to see what needs to be reordered, warehouse planners use the **Replenishment** board:

1. **Review the Shortage**:
   * Open **Inventory > Operations > Replenishment**.
   * CURQ lists the product with its **On Hand**, **Forecast**, **Min**, **Max**, and calculated **To Order** quantity *(for example, `50.00 Units`)*.
2. **Generate the Purchase Order**:
   * Click **Order** on the row *(or **Automate** if you want CURQ to place orders automatically whenever forecasted stock drops below Min)*.
   * CURQ displays a banner confirming the new replenishment order *(for example, `P00132`)*.
3. **Confirm the Supplier Order**:
   * Click the order link *(such as `P00132`)* to review the vendor, quantity, and unit price.
   * Click **Confirm Order**. CURQ immediately creates an inbound **Receipt** (`WH/IN`) in **Inventory**.

---

## Step 3: Warehouse Receives Stock and Ships to the Customer (Inventory)

Once the supplier truck arrives at your loading dock, warehouse staff receives the goods and unlocks the waiting customer delivery:

1. **Validate the Inbound Receipt (`WH/IN`)**:
   * Open **Inventory > Overview** and click the **Receipts** card.
   * Open the matching receipt *(linked to `P00132`)*, check that the received **Quantity** matches **Demand**, and click **Validate**.
   * CURQ moves the stock into `WH/Stock`, updates **Inventory > Reporting > Stock**, and records the new stock value in **Inventory > Reporting > Valuation**.
2. **Validate the Outbound Delivery Order (`WH/OUT`)**:
   * Return to **Inventory > Overview** and open the **Delivery Orders** card.
   * The waiting customer delivery now shows **Product Availability: Available** in green text.
   * Warehouse staff picks and packs the order and clicks **Validate**. The delivery moves to **Done** and deducts the shipped items from `WH/Stock`.

---

## Step 4: Pay the Vendor and Bill the Customer (Accounting & Sales)

With physical receiving and customer shipping both validated, finance closes both sides of the books:

1. **Process the Vendor Bill (Accounting)**:
   * Open **Accounting > Vendors > Bills** and click **+ New**.
   * Select the **Vendor**, enter their **Bill Reference** number, and use **Auto-Complete** to pull in the confirmed Purchase Order *(for example, `P00132`)*.
   * *(Note: When the product's Control Policy is set to **On received quantities**, CURQ ensures the vendor bill matches what the warehouse actually validated at the dock.)*
   * Verify the **Bill Date** and **Due Date**, click **Confirm**, and use **Pay** *(or bank statement matching)* when settling the supplier payment.
2. **Invoice the Customer (Sales → Accounting)**:
   * Open the customer's **Sales Order** in **Sales** and click **Create Invoice**.
   * Choose **Regular invoice** and click **Create Draft Invoice**.
   * In **Accounting**, review the invoice lines, click **Confirm** to post it, and click **Pay** *(or match the customer's bank payment)* to mark it **Paid**.

---

## What Information Carries Over Automatically

| From Step | To Step | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Sales Order** | **Inventory Delivery** | Customer shipping address, Source Document number, products, and demanded quantities. |
| **Replenishment** | **Purchase Order** | Preferred vendor, unit cost, and exact **To Order** quantity needed to reach **Max**. |
| **Purchase Order** | **Inventory Receipt** | Supplier name, scheduled arrival date, products, and expected quantities. |
| **Purchase Order & Receipt** | **Vendor Bill** | Vendor details, received quantities, unit costs, and taxes via **Auto-Complete**. |
| **Sales Order & Delivery** | **Customer Invoice** | Customer billing details, delivered quantities, sales prices, and taxes. |

---

## Common Problems and How to Fix Them

1. **The Product Does Not Appear on the Replenishment Board**:
   * *Why it happens*: **Track Inventory** is unchecked on the product form, or there is no **Min / Max** reordering rule set up for the product.
   * *How to fix it*: Open the product under **Inventory > Products > Products**, enable **Track Inventory**, and add a reordering rule or vendor under the **Purchase** tab.
2. **Clicking Order Fails Without Creating a Purchase Order**:
   * *Why it happens*: No **Vendor** or price is configured on the product's **Purchase** tab.
   * *How to fix it*: Open the product form, go to the **Purchase** tab, add a supplier line with a valid price, and click **Order** again.
3. **Create Invoice on the Sales Order Shows Zero to Bill**:
   * *Why it happens*: The product bills on **Delivered quantities**, and the warehouse has not clicked **Validate** on the outbound **Delivery Order** (`WH/OUT`) yet.
   * *How to fix it*: Validate the inbound receipt (`WH/IN`) first so stock enters `WH/Stock`, then validate the customer delivery (`WH/OUT`) before creating the invoice.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
* [Inventory: Manage Replenishment and Automated Reordering Rules](../inventory/task-guides/09-manage-replenishment-and-automated-reordering-rules.md)
* [Inventory: Process Inbound Receipts and Vendor Deliveries](../inventory/task-guides/02-process-inbound-receipts-and-vendor-deliveries.md)
* [Inventory: Fulfill Sales Orders and Process Deliveries](../inventory/getting-started/02-fulfill-sales-orders-and-process-deliveries.md)
* [Accounting: Create and Process Vendor Bills](../accounting/task-guides/02-create-and-process-vendor-bills.md)
* [Accounting: Process Your First Customer Invoice and Payment](../accounting/getting-started/01-process-your-first-customer-invoice-and-payment.md)
