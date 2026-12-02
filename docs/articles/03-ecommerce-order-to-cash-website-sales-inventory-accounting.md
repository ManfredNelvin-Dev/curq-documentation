# From Online Shop Checkout to Delivery and Paid Invoice (eCommerce Order-to-Cash)

When a customer buys from your online shop, you should not have to re-type their order, update warehouse stock by hand, or build an invoice from scratch. CURQ connects your online store directly to customer profiles, sales orders, warehouse shipping, and accounting.

This article explains each step of an online purchase across **Website**, **Contacts**, **Sales**, **Inventory**, and **Accounting**.

---

## What You Need Before Starting

* Products published on your `/shop` page with prices and stock tracking turned on.
* At least one **Payment Provider** enabled *(such as online card payment or **Wire Transfer**)*.
* At least one **Shipping Method** published *(such as `Standard Delivery` or `In-Store Pickup`)*.
* Access to **Website / eCommerce**, **Sales**, **Inventory**, and **Accounting**.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    W1["Website: Shopper adds items to cart"] --> D1{"Completed checkout?"}
    D1 -->|"Left before paying"| W2["Website: Abandoned Carts - Send a Recovery Email"]
    W2 -->|"Returns to cart"| W3["Website: Shopper clicks Pay Now"]
    D1 -->|"Submitted"| W3
    W3 --> C["Contacts: Billing and shipping address saved"]
    C --> D2{"Paid online or offline?"}
    D2 -->|"Offline like Wire Transfer"| S1["Website: Unpaid Orders - Quotation Sent"]
    S1 -->|"Payment received - Click Confirm"| S2["Sales: Confirmed Sales Order"]
    D2 -->|"Paid online"| S2
    S2 -->|"Stock reserved"| I1["Inventory: Outbound Delivery Order Ready"]
    I1 -->|"Pick, pack, click Validate"| I2["Inventory: Delivery Done - Stock deducted"]
    I2 -->|"Click Create Invoice"| A1["Accounting: Draft Customer Invoice"]
    A1 -->|"Click Confirm"| A2["Accounting: Invoice Posted - Pay or match payment to mark Paid"]
```

---

## Step 1: Shopper Buys Online (Website & Contacts)

The flow starts when a visitor shops on your public `/shop` storefront:

1. **Browsing and Adding to Cart**:
   * The shopper browses your `/shop` catalog, picks product options *(such as color or size)*, and clicks **Add to Cart**.
   * If you use promotions or loyalty programs, eligible discounts apply in the cart.
2. **Entering Address Details (Contacts)**:
   * During checkout, the shopper enters their **Billing** and **Shipping** address.
   * CURQ saves or updates these details on their customer profile in **Contacts**, so your shipping team and finance team both have the exact address.
3. **Choosing Delivery and Payment**:
   * The shopper picks a **Delivery** option *(for example, `Standard Delivery`)* and selects a **Payment** method *(online card payment or **Wire Transfer**)*.
   * They click **Pay Now** to finish checkout.
4. **If the Shopper Leaves Before Paying (Abandoned Carts)**:
   * If an identified shopper leaves items in their cart for longer than the configured delay *(1 hour by default)*, the session appears under **eCommerce > Orders > Abandoned Carts**.
   * Staff can open the cart and click **Send a Recovery Email** so the shopper gets a one-click link to finish buying.

---

## Step 2: Order Appears in Sales (Website → Sales)

Depending on how the shopper paid, the order enters **eCommerce** and **Sales** in one of two ways:

1. **Instant Online Payment (Confirmed Order)**:
   * When an online payment succeeds immediately, CURQ creates a confirmed **Sales Order** right away.
   * You can see it under **eCommerce > Orders > Orders** *(filtered by **Confirmed** and **From Website**)* as well as in **Sales**.
2. **Offline Payment like Wire Transfer (Unpaid Order)**:
   * When the shopper chooses **Wire Transfer**, CURQ puts the order under **eCommerce > Orders > Unpaid Orders** with status **Quotation Sent** and emails payment instructions.
   * Once the money arrives in your bank account, open the order and click **Confirm** to turn it into a confirmed **Sales Order**.

---

## Step 3: Warehouse Ships the Order (Inventory)

As soon as the **Sales Order** is confirmed, CURQ notifies the warehouse automatically:

1. **Delivery Order Created Automatically**:
   * In **Inventory > Overview**, the **Delivery Orders** card increments *(for example, **To Deliver**)*.
   * Open the **Delivery Orders** list and select the transfer linked to the Sales Order *(for example, `WH/OUT/00069`)*.
2. **Check Stock Availability**:
   * On the delivery form, verify that the **Product Availability** shows **Available** in green text and that the **Delivery Address** matches what the shopper entered at checkout.
3. **Pack and Validate Shipment**:
   * Warehouse staff picks and packs the items, confirms the **Quantity** matches **Demand**, and clicks **Validate**.
   * The delivery status moves to **Done**, and CURQ deducts the shipped items from `WH/Stock`.

---

## Step 4: Invoice and Payment Reconciliation (Sales → Accounting)

With the order confirmed and shipped, **Sales** and **Accounting** finalize the financial record:

1. **Create the Customer Invoice**:
   * Open the **Sales Order** in **Sales** and click **Create Invoice**.
   * Choose **Regular invoice** and click **Create Draft Invoice**.
   * *(Note: If the product is set to bill on **Delivered quantities**, make sure Step 3 is validated first so the delivered count is ready to bill.)*
2. **Confirm and Post the Invoice**:
   * CURQ opens the **Draft** invoice in **Accounting** with all products, shipping charges, prices, and taxes copied from the online order.
   * Check the **Invoice Date** and **Due Date**, then click **Confirm** to post the invoice to your accounting books.
3. **Match the Payment**:
   * If the customer paid online or by bank transfer, click **Pay** on the posted invoice or match the incoming bank statement line in **Accounting**.
   * Once matched, the invoice status moves to **Paid** *(or **In Payment** while waiting for bank clearing)*.

---

## What Information Carries Over Automatically

| From App | To App | What CURQ Copies for You |
| :--- | :--- | :--- |
| **Website** | **Contacts** | Customer name, email, phone, billing address, and shipping address. |
| **Website** | **Sales** | Ordered products, quantities, prices, discounts, shipping fee, and taxes. |
| **Sales** | **Inventory** | Customer shipping address, Source Document number, products, and quantities to ship. |
| **Sales** | **Accounting** | Product lines, shipping lines, unit prices, taxes, and customer billing details. |

---

## Common Problems and How to Fix Them

1. **An Online Order Is Stuck in Unpaid Orders**:
   * *Why it happens*: The shopper selected an offline method like **Wire Transfer** or their online card payment was not completed.
   * *How to fix it*: Check your bank account for the transfer. Once received, open the order under **eCommerce > Orders > Unpaid Orders** and click **Confirm** so the warehouse can ship it.
2. **The Warehouse Delivery Order Does Not Show Ready**:
   * *Why it happens*: There are not enough units in `WH/Stock` to cover the online order.
   * *How to fix it*: Receive new stock via **Inventory > Operations > Receipts** or check **Inventory > Reporting > Stock** to verify available quantities.
3. **Create Invoice Shows Zero Quantity to Bill**:
   * *Why it happens*: The product is configured to invoice based on **Delivered quantities**, and the warehouse has not clicked **Validate** on the delivery order yet.
   * *How to fix it*: Finish Step 3 in **Inventory** first, then return to the **Sales Order** and click **Create Invoice**.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Website: Set Up an eCommerce Storefront and Checkout](../website/getting-started/02-set-up-an-ecommerce-storefront-and-checkout.md)
* [Website: Manage Online Orders and Abandoned Carts](../website/task-guides/07-manage-online-orders-and-abandoned-carts.md)
* [Contacts: Create Your First Contact](../contacts/getting-started/01-create-your-first-contact.md)
* [Sales: Process Your First Sale](../sales/getting-started/01-process-your-first-sale.md)
* [Inventory: Fulfill Sales Orders and Process Deliveries](../inventory/getting-started/02-fulfill-sales-orders-and-process-deliveries.md)
* [Accounting: Process Your First Customer Invoice and Payment](../accounting/getting-started/01-process-your-first-customer-invoice-and-payment.md)
