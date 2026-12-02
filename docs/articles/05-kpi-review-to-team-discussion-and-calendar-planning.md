# From Dashboard KPI Review to Team Discussion and Calendar Planning

Managers often spot a problem on a report, message someone in a separate chat app, and then struggle to find a meeting time in another calendar tool. CURQ keeps **Dashboards**, **Discuss**, and **Calendar** connected so you can move from a live business metric straight to the record, talk to your team, and book a review meeting in one flow.

This article explains how these three apps work together across **Dashboards**, **Discuss**, and **Calendar**.

---

## What You Need Before Starting

* Access to **Dashboards**, **Discuss**, and **Calendar**, plus the app you are reviewing *(such as **Sales**, **CRM**, or **Project**)*.
* User timezone configured in your profile so meeting times show up accurately.

---

## How Information Moves Across Apps

```mermaid
flowchart TD
    D1["Dashboards: Manager checks KPI cards and trends"] -->|"Spot issue and drill down"| R1["Operational App: Open Sales Order, Opportunity, or Task"]
    R1 -->|"Open Chatter pane"| C1["Discuss: Click Log note and @mention teammate"]
    C1 -->|"Need live review?"| C2["Discuss: Chat in team channel or start voice/video call"]
    R1 -->|"Click Activities clock icon"| A1["Chatter: Select Meeting activity and click Open Calendar"]
    A1 -->|"Check Attendees panel"| CAL1["Calendar: Pick open slot and book meeting"]
    CAL1 -->|"Meeting finishes"| R2["Chatter: Click Mark as Done or Done & Schedule Next"]
    R2 -->|"Work updated"| D2["Dashboards: Live KPIs refresh automatically"]
```

---

## Step 1: Spot Issues and Drill Down (Dashboards)

The workflow starts when a manager or team lead checks company performance in **Dashboards**:

1. **Open a Dashboard**:
   * Click the main app menu at the top left and select **Dashboards**.
   * Pick a department group in the left sidebar *(such as **Sales**, **Finance**, **Logistics**, **Services**, **Marketing**, or **Website**)*, or open a custom board under **My Dashboard**.
2. **Check Summary KPIs and Trends**:
   * Look at the top KPI cards *(for example, **Quotations**, **Orders**, **Revenue**, or **Average Order**)* and compare the percentage change against the previous period.
3. **Drill Down to the Exact Record**:
   * When a number looks off *(for example, a stalled deal, an overdue order, or a slow project)*, click into the underlying record directly from the dashboard table or list to inspect it *(such as a **CRM Opportunity**, **Sales Order**, or **Project Task**)*.

---

## Step 2: Message Your Team in Context (Discuss & Record Chatter)

Instead of taking screenshots and pasting them into an external chat app, talk to your team right on the record or in **Discuss**:

1. **Tag a Teammate Internally on the Record**:
   * In the **Chatter** panel on the right or bottom of the record, click **Log note**.
   * Type `@` followed by a colleague's name to tag them *(for example, asking for a delivery update or pricing check)*.
   * Using **Log note** keeps the message internal so customers never see it. *(Use **Send message** only when you want to email the external customer.)*
2. **Coordinate in Discuss Channels or Calls**:
   * Your tagged teammate gets an instant notification in **Discuss** and in their top bar.
   * If multiple people need to weigh in quickly, discuss it in a **Discuss** team channel or start a quick voice or video call from **Discuss** to align without waiting on email replies.

---

## Step 3: Check Availability and Book a Meeting (Chatter → Calendar)

When a quick message is not enough and you need a scheduled review meeting, jump straight from the record's Chatter into **Calendar**:

1. **Start from the Record Chatter**:
   * In the **Chatter** pane of the record, click **Activities** *(the clock icon)*.
   * In **Activity Type**, choose a calendar-linked type such as **Meeting** *(or **Call for Demo**)*.
   * Enter a **Due Date** and a short agenda in the note box, then click **Open Calendar**.
2. **Check Team Availability in Calendar**:
   * CURQ opens **Calendar** with the record and customer already linked.
   * In the right-hand **Attendees** panel, check the boxes next to the colleagues you need *(or click **+ Add Attendees** to add someone new)* so you can see everyone's busy and free blocks side by side.
3. **Book the Meeting**:
   * Click an open time slot on the calendar grid where everyone is free, confirm the attendees, and save the meeting.
   * Each attendee sees the meeting on their **Calendar** along with their invitation status *(yes, maybe, no, or awaiting)*.

---

## Step 4: Log the Outcome and Refresh KPIs (Chatter → Dashboards)

Once the meeting finishes, close the loop so the record and your dashboards stay up to date:

1. **Complete the Activity**:
   * Open the record *(or click the **Activity Clock** icon in the top bar)* and find the scheduled meeting card.
   * Click **Mark as Done** to log your meeting notes in the Chatter history, or click **Done & Schedule Next** to immediately book a follow-up session.
2. **Watch Dashboards Update Automatically**:
   * As the team updates the deal stage, confirms the order, or closes the task after the meeting, **Dashboards** refreshes its numbers dynamically from the live records.

---

## What Connects Automatically Across Apps

| From App | To App | What CURQ Links for You |
| :--- | :--- | :--- |
| **Dashboards** | **Operational Records** | Direct drill-down from summary KPIs and tables into the exact orders, deals, or tasks. |
| **Record Chatter** | **Discuss** | `@mentions` send instant notifications and keep internal notes attached to the record. |
| **Record Chatter** | **Calendar** | **Open Calendar** carries the customer and record link straight into the meeting form. |
| **Calendar** | **Record Chatter** | Completed meetings save back into the record's activity timeline and history. |

---

## Common Problems and How to Fix Them

1. **A Customer Saw an Internal Team Comment**:
   * *Why it happens*: Someone clicked **Send message** instead of **Log note** in the record Chatter.
   * *How to fix it*: Always check that **Log note** is selected before writing internal pricing, margin, or bottleneck notes.
2. **Open Calendar Does Not Appear When Scheduling an Activity**:
   * *Why it happens*: The chosen **Activity Type** *(such as `To-Do` or `Email`)* is not configured with the **Meeting** calendar action.
   * *How to fix it*: Choose **Meeting** *(or another calendar-linked activity type)* in the **Activity Type** dropdown so **Open Calendar** appears.
3. **A Colleague's Busy Slots Do Not Show Up in Calendar**:
   * *Why it happens*: Their name is not checked or added in the right-hand **Attendees** panel.
   * *How to fix it*: Click **+ Add Attendees** in the right-hand Calendar sidebar and check their name to overlay their schedule.

---

## Related Documentation

* [CURQ System Overview](00-overview.md)
* [Dashboards: Explore Standard Dashboards and KPIs](../dashboards/getting-started/01-explore-standard-dashboards-and-kpis.md)
* [Dashboards: Set Up Your First Custom Dashboard](../dashboards/getting-started/02-set-up-your-first-custom-dashboard.md)
* [Discuss: Collaborate Using Record Chatter](../discuss/task-guides/09-collaborate-using-record-chatter.md)
* [Discuss: Start and Manage Voice and Video Calls](../discuss/task-guides/04-start-and-manage-voice-and-video-calls.md)
* [Calendar: Create Meetings from Chatter](../calendar/task-guides/04-create-meetings-from-chatter.md)
* [Calendar: Coordinate Team Availability](../calendar/task-guides/03-coordinate-team-availability.md)
