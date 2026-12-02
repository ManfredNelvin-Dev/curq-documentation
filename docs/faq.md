# CURQ Product FAQ

Frequently asked questions about the CURQ open-source ERP platform, included business modules, editions and support, Dutch RGS accounting, security and hosting, and third-party integrations.

---

## 1. What is CURQ and what business functions does it support?

CURQ is an integrated, open-source business management (ERP) platform developed by **Onestein**. Built on **Odoo Community** and enriched with curated **OCA (Odoo Community Association)** modules, CURQ unifies core operations across 16 native applications on a single PostgreSQL database:

* **Finance & Operations**: **Accounting**, **Expenses**, **Sales**, **Purchase**, and **Inventory**
* **Customer & Digital Presence**: **CRM**, **Contacts**, **Helpdesk**, **Website** (including e-commerce), and **Email Marketing**
* **Projects & Team Collaboration**: **Project**, **Timesheet**, **Calendar**, **Discuss**, **Time Off**, and **Dashboards**

Because all applications share one unified database, data flows automatically across departments without manual re-entry or brittle connectors—for example, confirmed sales orders instantly update stock reservations and prepare draft invoices in **Accounting**.

---

## 2. How does CURQ's modular architecture work?

CURQ operates on a flexible, scalable framework where applications can be activated as your organisation grows. You can start with core essentials and enable additional capabilities on demand without migrating to a different system:

* Leads and inquiries submitted through **Website** forms automatically create opportunities in **CRM**.
* Confirmed **Sales** orders generate delivery pickings in **Inventory** and draft customer invoices in **Accounting**.
* Support inquiries in **Helpdesk** can link directly to **Project** tasks, while billable **Timesheet** hours flow into customer invoices.
* Shared **Contacts** keep customer, supplier, and partner records synchronized across every module.

---

## 3. What CURQ editions, custom solutions, and support options are available?

CURQ offers flexible packages tailored to both growing teams and larger enterprises:

* **CURQ SaaS (`Starter`, `Growth`, and `Professional`)**: Ready-to-use cloud ERP packages combining essential business applications in one integrated environment. You can upgrade your package at any time by contacting `info@curq.nl`.
* **Custom Implementations**: Specialized setups tailored to complex workflows, custom dashboards, advanced data analysis, and enterprise security requirements.
* **Additional Digital Workplace Services**: Complementary services including **Matomo** for privacy-friendly web analytics, **Nextcloud** for secure file exchange, business email, VoIP, and domain registration.
* **Onboarding & Ongoing Support**: Every CURQ product includes an average of **2 hours of startup and configuration** free of charge. For **CURQ Professional**, an implementation package (`€1,500.00`) covers full setup. Ongoing training or support can be handled via `support@curq.nl`, standard hourly support (`€85.00/hour`), or discounted prepaid support vouchers (**10 hours** for `€800.00` or **25 hours** for `€1,875.00`).

---

## 4. How does CURQ's open-source foundation (Odoo Community and OCA) benefit my organisation?

Unlike proprietary SaaS vendors that lock your workflows and data into closed ecosystems, CURQ is built on transparent open-source technology:

* **Odoo Community Core**: Provides a proven, modern ERP foundation without restrictive per-module enterprise license lock-in.
* **Odoo Community Association (OCA)**: The OCA is an independent, global non-profit community of developers and ERP experts (separate from Odoo SA) that builds, peer-reviews, and maintains high-quality open-source extensions—such as Dutch localization, banking, and accounting tools.
* **Freedom to Adapt & Scale**: Your organisation keeps full control over its digital foundation and can extend workflows as operational requirements evolve.

---

## 5. How does CURQ handle accounting, Dutch RGS standards, and online payments?

CURQ is designed to simplify financial administration and meet Dutch and European accounting standards:

* **RGS Standards**: Supports the **Reference General Ledger Schema (RGS)** for consistent general ledger classification, statutory reporting (`NL RGS Profit Loss` and `NL RGS Balance Sheet`), and smooth data exchange with accountants and financial institutions.
* **Automated Bank Feeds & Reconciliation**: Connect your bank accounts via **Online (OCA)** feeds, **Mollie Synchronization**, or standard file imports (`CAMT.053`, `CAMT.054`, CSV/XLSX) to match statements quickly with minimal manual entry.
* **Online Payments & SEPA**: Native **Mollie** integration enables customers to pay invoices online via **iDEAL**, credit cards, and **Klarna**, alongside connectors for **Stripe**, **PayPal**, and automated **SEPA** direct debit and vendor payment batches.

---

## 6. Does CURQ support multi-company, multi-website, and multi-currency operations?

Yes. CURQ natively supports multi-entity and international organisations from a single environment:

* **Multi-Company**: Manage separate legal entities with dedicated charts of accounts, fiscal positions, warehouses, journals, and bank accounts, while maintaining centralized oversight and automated inter-company transactions.
* **Multi-Website**: Run multiple public websites and e-commerce storefronts from one backend with separate domains, themes, and product visibility rules.
* **Multi-Currency**: Process international sales, purchases, and bank transactions with automated exchange rate updates and automatic foreign currency gain/loss entries.

---

## 7. How are hosting, security, and user access permissions managed?

CURQ combines enterprise-grade infrastructure partners with granular application-level access controls:

* **Managed Hosting & Proactive Security**: Through technology partnerships with **Smoose** (reliable, high-uptime infrastructure and dedicated technical hosting support) and **Quividet** (proactive cybersecurity monitoring and infrastructure protection), your business data stays protected.
* **Role-Based Access Control (RBAC)**: Administrators assign structured roles (such as *User*, *Officer*, or *Administrator*) per module to govern create, read, edit, export, and delete privileges.
* **Record-Level Rules & Auditability**: Record rules restrict data visibility by company, team, or branch, backed by gapless invoice numbering, multi-tier fiscal lock dates, and full chatter audit trails.

---

## 8. How does CURQ integrate with third-party software and handle data migration?

CURQ supports both standard external integrations and bulk data migration tools:

* **Open APIs**: Connect external portals, mobile applications, and custom services using standard **REST**, **XML-RPC**, and **JSON-RPC** endpoints.
* **Logistics & Communication**: Integrate parcel shipping and label generation via **Sendcloud**, connect external email servers via **SMTP/IMAP**, and configure SMS gateways.
* **Bulk Data Import & Export**: Built-in **CSV** and **Excel (XLSX)** import/export tools make it straightforward to migrate contacts, products, opening accounting balances, and historical records into or out of CURQ.

---

## Related Documentation

* [CURQ System Overview](articles/00-overview.md)
* [System Security & Data Privacy](articles/01-system-security-and-data-privacy.md)
* [Data Import & Export Guide](articles/02-data-import-and-export-guide.md)
* [User Roles & Permissions Setup](articles/03-user-roles-and-permissions-setup.md)
* [Multi-Currency & Localization Guide](articles/05-multi-currency-and-localization-guide.md)
* [Accounting FAQ](accounting/faq.md)
