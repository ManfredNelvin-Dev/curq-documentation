# Partial Supplier Delivery, Backorders, and Bill Matching

When a supplier only ships part of your purchase order today and promises the rest next week, your warehouse and finance teams need to stay aligned so you never pay for goods that have not arrived yet. CURQ connects **Purchase**, **Inventory**, and **Accounting** to track partial deliveries, automatically schedule backorders, and match vendor bills against what actually reached your dock.

This article explains the complete functional flow across **Purchase**, **Inventory**, and **Accounting**.

---

## What You Need Before Starting

* A supplier profile saved in **Contacts** and tracked products configured for purchasing.
* Access to **Purchase**, **Inventory**, and **Accounting**.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    P1["Purchase: Confirm Purchase Order for 10 units"] -->|"Click Receive Products"| I1["Inventory: Inbound Receipt WH/IN opens"]
    I1 -->|"Enter 6.00 received and click Validate"| D{"Partial delivery?"}
    D -->|"Click Create Backorder"| I2["Inventory: First Receipt Done for 6.00 units"]
    I2 -->|"Auto-creates secondary receipt"| I3["Inventory: Backorder WH/IN waits for 4.00 units"]
    I2 -->|"Click Create Bill on PO"| A1["Accounting: Draft Vendor Bill pre-filled with 6.00 units"]
    A1 -->|"Enter Bill Reference and click Confirm"| A2["Accounting: Bill Posted and ready to Pay"]
    A2 -->|"Check PO smart button"| P2["Purchase: Bill Matching - Select lines and click Match"]
    I3 -->|"Remaining 4.00 units arrive"| I4["Inventory: Click Validate on backorder receipt"]
```

---

## Step 1: Confirm the Purchase Order (Purchase)

Suppose a buyer orders **10 units** of hardware from a supplier:

1. **Create and Confirm the Order**:
   * Open **Purchase**, prepare a Request for Quotation with the **Vendor**, **Product**, **Quantity** (`10.00`), and **Unit Price**, and click **Confirm Order**.
   * CURQ turns the quote into a **Purchase Order** and automatically creates an incoming receipt in **Inventory**.
2. **Open the Warehouse Receipt**:
   * Click **Receive Products** *(or the **Receipt** smart button)* in the top bar of the Purchase Order.

---

## Step 2: Receive Partial Stock and Create a Backorder (Inventory)

When the supplier's truck arrives at the warehouse dock with only **6 units** instead of 10:

1. **Record the Actual Quantity Received**:
   * On the incoming receipt (`WH/IN/...`), look at the **Operations** tab where **Demand** shows `10.00`.
   * Enter `6.00` in the **Quantity** column and click **Validate**.
2. **Create the Backorder**:
   * Because `6.00` is less than `10.00`, CURQ pops up the **Create Backorder?** window.
   * Click **Create Backorder**.
3. **What CURQ Updates Automatically**:
   * The first receipt moves to **Done** for `6.00` units, adding those 6 units into `WH/Stock`.
   * CURQ automatically creates a second waiting receipt (`WH/IN/...`) with **Demand** set to the remaining `4.00` units so the warehouse knows another delivery is still expected.

---

## Step 3: Create and Match the Vendor Bill (Purchase → Accounting)

Now the supplier sends their invoice, and Finance must verify it before paying:

1. **Create the Bill from the Purchase Order**:
   * Open the **Purchase Order** under **Purchase → Orders → Purchase Orders** and click **Create Bill**.
   * CURQ opens a draft **Vendor Bill** in **Accounting** pre-filled with the supplier, unit prices, taxes, and the verified received quantity (`6.00` units).
2. **Confirm and Post the Bill**:
   * Enter the **Bill Reference** *(the supplier's invoice number)*, check the **Bill Date** and **Payment Terms**, and click **Confirm**.
   * The bill moves to **Posted** *(receiving an official bill number like `BILL/2026/10/0004`)*.
   * On the Purchase Order, the **Vendor Bills** smart button updates and the **Billed** column under **Products** shows `6.00`.
3. **Reconcile with Bill Matching**:
   * Open the **Purchase Order** and click the **Bill Matching** smart button in the top-right header.
   * CURQ displays the Purchase Order lines side by side with the Vendor Bill lines so Finance can spot any **Quantity Discrepancy** or **Price Variance** *(for example, if the vendor tried to bill 10 units when only 6 were received)*.
   * Select the matching lines using the checkboxes on the left and click **Match** to pair and reconcile the records.
4. **Pay the Supplier**:
   * Once matched, click **Pay** on the posted Vendor Bill in **Accounting** to register payment for the verified amount.

---

## Step 4: Receive and Bill the Remaining Backorder (Inventory → Accounting)

When the supplier delivers the remaining **4 units** next week:

1. **Validate the Backorder Receipt**:
   * Open the secondary receipt (`WH/IN/...`) from **Inventory** *(or from the **Receipt** smart button on the Purchase Order)*, confirm **Quantity** is `4.00`, and click **Validate**.
   * The backorder moves to **Done**, bringing total received stock to `10.00`.
2. **Bill the Final Balance**:
   * Return to the **Purchase Order** and click **Create Bill** for the newly received `4.00` units, then confirm and pay the second bill in **Accounting**.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Purchase** | **Inventory** | Vendor name, products, and expected **Demand** quantities onto the receipt. |
| **Inventory** | **Inventory (Backorder)** | Unreceived balance (`4.00` units) automatically carried onto a second receipt. |
| **Purchase & Inventory** | **Accounting** | Vendor details, unit prices, taxes, and verified received quantities onto the Vendor Bill. |
| **Accounting** | **Purchase** | **Vendor Bills** count, **Billed** quantity column, and lines for **Bill Matching**. |

---

## Common Problems and How to Fix Them

1. **Create Bill Shows Zero Quantity on the Draft Bill**:
   * *Why it happens*: The product's Control Policy is set to bill on received quantities, and the warehouse has not clicked **Validate** on the receipt yet.
   * *How to fix it*: Validate the incoming receipt (`WH/IN/...`) in **Inventory** first so the received quantity unlocks for billing.
2. **A Supplier Invoice Shows More Units Than Delivered**:
   * *Why it happens*: The supplier billed for the full ordered quantity (`10.00`) even though only part of it (`6.00`) arrived.
   * *How to fix it*: Check the **Bill Matching** smart button on the Purchase Order to compare ordered, received, and billed quantities, and hold or adjust the bill to match what actually arrived.
3. **The Remaining Units Never Show Up in the Warehouse Queue**:
   * *Why it happens*: Someone clicked **No Backorder** instead of **Create Backorder** when validating the partial shipment.
   * *How to fix it*: Always click **Create Backorder** on the **Create Backorder?** popup whenever the supplier still owes you the rest of the shipment.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Purchase: Create and Process Your First Purchase Order](../purchase/getting-started/01-create-and-process-your-first-purchase-order.md)
* [Purchase: Receive Products and Manage Backorders](../purchase/task-guides/05-receive-products-and-manage-backorders.md)
* [Purchase: Generate and Validate Vendor Bills](../purchase/task-guides/06-generate-and-validate-vendor-bills.md)
* [Purchase: Reconcile Vendor Bills with Bill Matching](../purchase/task-guides/07-reconcile-vendor-bills-with-bill-matching.md)
* [Inventory: Process Inbound Receipts and Vendor Deliveries](../inventory/task-guides/02-process-inbound-receipts-and-vendor-deliveries.md)
* [Accounting: Create and Process Vendor Bills](../accounting/task-guides/02-create-and-process-vendor-bills.md)
