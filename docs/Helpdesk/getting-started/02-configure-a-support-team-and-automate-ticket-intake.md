# Configure a Support Team and Automate Ticket Intake

Welcome to CURQ Helpdesk. While [Log and Resolve Your First Helpdesk Ticket](./01-log-and-resolve-your-first-helpdesk-ticket.md) walked through logging and solving an individual ticket, enterprise support desks require structured functional teams to automate inquiry routing, email ingestion, and customer communication.

In this tutorial, you will configure a dedicated functional support department *(e.g., `Development Team`)*, attach an inbound email alias, publish the team to your customer web portal, enroll team members, and configure automated ticket reactivation rules.


> **Prerequisites**
> * Helpdesk Manager or Administrator privileges in CURQ.
> * Internal staff profiles *(e.g., `John`)* configured as active users in CURQ.
> * An active project workspace *(e.g., `Development`)* in [**Projects**](../../Project/getting-started/01-create-and-manage-your-first-project.md) for cross-module task coordination.

---

## 1. Configure and Activate a Support Team

### 1.1 Access Helpdesk Team Configuration

1. In the top navigation bar, click **Configuration** and select **Teams**:

![CURQ Helpdesk navigation dropdown highlighting Configuration and Teams](../media/023.png)

2. In the upper-left action bar, click **+ New**:

![CURQ Helpdesk Teams list view highlighting the New action button in the upper toolbar](../media/024.png)

3. CURQ presents the blank team configuration form:

![CURQ blank Helpdesk Team configuration form ready for setup](../media/025.png)

---

### 1.2 Configure Team Identity, Inbound Alias, and Roster

Configure the operational parameters and communication routing on the main team form:

![Helpdesk Team creation form showing Development Team settings, email alias, portal visibility, and Auto Update Ticket Stage option](../media/009.png)

1. Specify department identifiers:
   * **Helpdesk Team**: Enter the functional department title *(e.g., `Development Team`)*.
   * **Team Leader**: Assign the supervisory lead responsible for team throughput and escalations *(e.g., `Siddharth Sathyan`)*.
2. Configure communication channels:
   * **Email Alias**: Specify the inbound mailbox prefix *(e.g., `dev`)*. Inbound emails sent to `dev@yourcompany.com` automatically generate new tickets assigned to this team.
   * **Show in portal form**: Check this box to expose the team as a selectable department on your public customer website portal.
3. Link project operations:
   * **Project**: Select the corresponding project workspace *(e.g., `Development`)*. New tickets linked to this team automatically inherit project task tracking.
4. Enable automated stage transitions:
   * **Auto Update Ticket Stage**: Check this box to enable automated stage rules for incoming customer communications. Checking this box activates the **Auto Update Ticket Stage** notebook tab below.
5. Enroll specialists in the **Team Members** tab:
   * Click **Add**.
   * Select internal agents *(e.g., `Support Specialist` or `Lead Engineer`)* to grant queue access and dispatch eligibility.

> **Coordinate Team Triage with a Dedicated Discuss Channel**  
> When establishing a support roster, consider setting up a corresponding group channel in **Discuss** *(e.g., `#dev-support`)*. This provides your support specialists with a private, real-time collaboration space for ticket escalations, internal triage discussions, and shift handoffs without exposing internal dialogue to customers. You can also reference channels directly inside any ticket chatter *(e.g., `#dev-support`)* to bring urgent issues to the team's immediate attention. For step-by-step instructions, see [**Create and Manage Discuss Channels**](../../Discuss/task-guides/01-create-and-manage-channels.md).

> For a detailed explanation of team configuration fields, email alias parameters, and member roster controls, see [**Helpdesk Team Configuration Header Fields**](../settings-and-fields/02-helpdesk-team-field-definitions.md#1-helpdesk-team-configuration-header-fields) and [**Team Members Tab**](../settings-and-fields/02-helpdesk-team-field-definitions.md#21-team-members-tab).

---

### 1.3 Establish Automated Stage Reactivation Rules

Prevent dormant tickets from languishing when clients respond by configuring automated stage transitions:

![Helpdesk Team Auto Update Ticket Stage configuration tab highlighted](../media/010.png)

1. Ensure the **Auto Update Ticket Stage** checkbox is selected on the main form so that the **Auto Update Ticket Stage** tab is visible.
2. Click the **Auto Update Ticket Stage** tab.
3. Configure the automated reactivation logic:
   * **Autoupdate Source Stages**: Select the waiting or paused stages *(e.g., `Awaiting`)*.
   * **Autoupdate Destination Stage**: Select the active operational stage *(e.g., `In Progress`)*.
4. How this functions in production: When a ticket sits in `Awaiting` waiting for customer input, any incoming email reply from the customer automatically moves the ticket back to `In Progress` and alerts the assigned specialist in real time.
5. Click the Save icon to commit the team configuration.

> For a detailed explanation of automated source and destination stage transitions, see [**Auto Update Ticket Stage Tab Field Definitions**](../settings-and-fields/02-helpdesk-team-field-definitions.md#22-auto-update-ticket-stage-tab).

---

### 1.4 Verify Team Activation on the Dashboard

1. In the top navigation bar, select **Helpdesk > Dashboard**.
2. Observe that CURQ dynamically creates a dedicated workload card for your new team:

<!-- UPDATE_SC: Helpdesk Dashboard. Add red box and pointer arrow highlighting the '1 To Do' action button on the Development Team card. -->
![Helpdesk Dashboard showing Development Team card with To Do button and triage breakdown](../media/011.png)

3. Review the live team metrics:
   * **1 To Do**: Action button providing instant access to all open tickets requiring attention.
   * **Unassigned**: Highlights inquiries routed to the team that lack an individual assignee.
   * **Unattended**: Tracks tickets awaiting first response or internal follow-up.
   * **High Priority**: Identifies urgent inquiries requiring expedited SLA handling.

---

## Related Documentation

* [Log and Resolve Your First Helpdesk Ticket](./01-log-and-resolve-your-first-helpdesk-ticket.md)
* [Configure Helpdesk Teams and Routing](../task-guides/03-configure-helpdesk-teams-and-routing.md)
* [Navigate and Use the Helpdesk Dashboard](../task-guides/02-navigate-and-use-the-helpdesk-dashboard.md)
* [Understanding Support Teams, SLA Policies, and Escalation](../core-concepts/02-understanding-support-teams-sla-policies-and-escalation.md)
* [Helpdesk Team Field Definitions](../settings-and-fields/02-helpdesk-team-field-definitions.md)
* [Create and Manage Discuss Channels](../../Discuss/task-guides/01-create-and-manage-channels.md)
