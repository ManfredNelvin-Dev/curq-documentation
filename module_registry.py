from typing import Dict

# -- Module Registry ---------------------------------------------------------
# Maps folder names in docs/ to display metadata.
# To add a new module:
#   1. Create a folder in docs/ (e.g. docs/accounting/)
#   2. Add an entry below with: display_name, icon, description
#   3. Place an icon named <icon>.png in _static/images/
#   4. Add .md files inside the folder (00-overview.md, 01-manual.md, etc.)
#
# The template auto-discovers .md files inside each module folder and
# generates sidebar submenu items from them.

MODULE_REGISTRY: Dict[str, Dict[str, str]] = {
    'accounting': {
        'display_name': 'Accounting',
        'icon': 'accounting-icon.png',
        'description': 'Financial Management',
        'sidebar_key': 'accounting',
    },
    'crm': {
        'display_name': 'CRM',
        'icon': 'crm-icon.png',
        'description': 'Lead Management',
        'sidebar_key': 'crm',
    },
    'sales': {
        'display_name': 'Sales',
        'icon': 'sales-icon.png',
        'description': 'Sales Management',
        'sidebar_key': 'sales',
    },
    'purchase': {
        'display_name': 'Purchase',
        'icon': 'purchase-icon.png',
        'description': 'Purchase Management',
        'sidebar_key': 'purchase',
    },
    'inventory': {
        'display_name': 'Inventory',
        'icon': 'inventory-icon.png',
        'description': 'Stock Management',
        'sidebar_key': 'inventory',
    },
    'project': {
        'display_name': 'Project',
        'icon': 'project-icon.png',
        'description': 'Project Tracking',
        'sidebar_key': 'project',
    },
    'helpdesk': {
        'display_name': 'Helpdesk',
        'icon': 'helpdesk-icon.png',
        'description': 'Customer Support',
        'sidebar_key': 'helpdesk',
    },
    'email-marketing': {
        'display_name': 'Email Marketing',
        'icon': 'emailmarketing-icon.png',
        'description': 'Email Campaigns',
        'sidebar_key': 'emailmarketing',
    },
    'calendar': {
        'display_name': 'Calendar',
        'icon': 'calendar-icon.png',
        'description': 'Schedule & Meetings',
        'sidebar_key': 'calendar',
    },
    'dashboards': {
        'display_name': 'Dashboards',
        'icon': 'dashboard-icon.png',
        'description': 'Business Insights',
        'sidebar_key': 'dashboards',
    },
    'website': {
        'display_name': 'Website',
        'icon': 'website-icon.png',
        'description': 'Website Builder',
        'sidebar_key': 'website',
    },
    'contacts': {
        'display_name': 'Contacts',
        'icon': 'contacts-icon.png',
        'description': 'Contact Management',
        'sidebar_key': 'contacts',
    },
    'discuss': {
        'display_name': 'Discuss',
        'icon': 'discuss-icon.png',
        'description': 'Team Communication',
        'sidebar_key': 'discuss',
    },
    'time-off': {
        'display_name': 'Time Off',
        'icon': 'timeoff-icon.png',
        'description': 'Leave Management',
        'sidebar_key': 'timeoff',
    },
    'timesheet': {
        'display_name': 'Timesheet',
        'icon': 'timesheet-icon.png',
        'description': 'Time Tracking',
        'sidebar_key': 'timesheet',
    },
    'expenses': {
        'display_name': 'Expenses',
        'icon': 'expenses-icon.png',
        'description': 'Expense Management',
        'sidebar_key': 'expenses',
    },
    'general-settings': {
        'display_name': 'General Settings',
        'icon': 'generalsettings-icon.png',
        'description': 'System Administration',
        'sidebar_key': 'generalsettings',
    },
}
