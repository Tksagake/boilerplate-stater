import type { InfobarContent } from '@/components/ui/infobar';

export const workspacesInfoContent: InfobarContent = {
  title: 'Workspaces Management',
  sections: [
    {
      title: 'Overview',
      description:
        'This route is an extension point. Define your workspace tables, memberships, access policies, and workspace-switching behavior before enabling it.',
      links: [
        {
          title: "Your application’s workspace model documentation",
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security'
        }
      ]
    },
    {
      title: 'Creating Workspaces',
      description:
        'Implement workspace creation with your application's own schema and authorization rules.',
      links: [
        {
          title: 'Multi-tenant Authentication Guide',
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security'
        }
      ]
    },
    {
      title: 'Switching Workspaces',
      description:
        'Implement workspace switching only after defining how the active workspace is represented and verified on the server.',
      links: []
    },
    {
      title: 'Workspace Features',
      description:
        'A multi-tenant implementation needs explicit membership tables, tenant-scoped queries, and Row Level Security policies.',
      links: []
    },
    {
      title: 'Server-Side Permission Checks',
      description:
        "Enforce tenant isolation with server-side authorization and database Row Level Security.",
      links: [
        {
          title: "Your application’s workspace model documentation",
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security'
        }
      ]
    }
  ]
};

export const teamInfoContent: InfobarContent = {
  title: 'Team Management',
  sections: [
    {
      title: 'Overview',
      description:
        "This route is an extension point for team membership, invitations, roles, and workspace security settings.",
      links: [
        {
          title: "Your application’s workspace model documentation",
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security'
        }
      ]
    },
    {
      title: 'Managing Team Members',
      description:
        'Implement member invitations and role management using your chosen data model and email provider.',
      links: []
    },
    {
      title: 'Roles and Permissions',
      description:
        'Define roles and permissions in application-owned tables or trusted server-managed claims, then enforce them in database policies and server-side actions.',
      links: [
        {
          title: "Your application’s workspace model documentation",
          url: 'https://supabase.com/docs/guides/database/postgres/row-level-security'
        }
      ]
    },
    {
      title: 'Security Settings',
      description:
        "Manage security settings for your workspace, including authentication requirements, session management, and access controls. These settings help protect your organization's data and resources.",
      links: []
    },
    {
      title: 'Organization Settings',
      description:
        'Configure general organization settings such as name, logo, and other workspace preferences. These settings apply to the entire workspace and affect all team members.',
      links: []
    },
    {
      title: 'Navigation RBAC System',
      description:
        'The navigation hook currently passes configured items through unchanged. Add presentation-only filtering after defining trusted application roles and memberships.',
      links: []
    }
  ]
};

export const billingInfoContent: InfobarContent = {
  title: 'Billing & Plans',
  sections: [
    {
      title: 'Overview',
      description:
        "This route is an extension point. Select a billing provider and define subscription ownership, plans, entitlements, and webhook handling.",
      links: [
        {
          title: 'your billing provider Documentation',
          url: 'https://stripe.com/docs/billing'
        }
      ]
    },
    {
      title: 'Available Plans',
      description:
        'Define plans and checkout flows through your chosen billing provider.',
      links: [
        {
          title: 'application administration - Plans',
          url: 'https://stripe.com/docs/billing'
        }
      ]
    },
    {
      title: 'Plan Features',
      description:
        'Represent subscription entitlements in your application data model and verify them on the server.',
      links: []
    },
    {
      title: 'Access Control',
      description:
        'Verify subscription status and entitlements server-side. Client-side visibility checks are UX only.',
      links: []
    },
    {
      title: 'Billing Cost Structure',
      description:
        "Fees, payment processing, and product synchronization depend on the billing provider you choose. Review its current pricing and integration model.",
      links: []
    },
    {
      title: 'Setup Requirements',
      description:
        "Follow your selected provider's setup guide and configure webhook secrets as server-only environment variables.",
      links: [
        {
          title: 'Billing Settings',
          url: 'https://stripe.com/docs/billing'
        }
      ]
    },
    {
      title: 'Beta Status',
      description:
        'Pin and review your billing provider SDK version as part of your dependency update process.',
      links: []
    }
  ]
};

export const productInfoContent: InfobarContent = {
  title: 'Product Management',
  sections: [
    {
      title: 'Overview',
      description:
        'The Products page allows you to manage your product catalog. You can view all products in a table format with server-side functionality including sorting, filtering, pagination, and search capabilities. Use the "Add New" button to create new products.',
      links: [
        {
          title: 'Product Management Guide',
          url: '#'
        }
      ]
    },
    {
      title: 'Adding Products',
      description:
        'To add a new product, click the "Add New" button in the page header. You will be taken to a form where you can enter product details including name, description, price, category, and upload product images.',
      links: [
        {
          title: 'Adding Products Documentation',
          url: '#'
        }
      ]
    },
    {
      title: 'Editing Products',
      description:
        'You can edit existing products by clicking on a product row in the table. This will open the product edit form where you can modify any product information. Changes are saved automatically when you submit the form.',
      links: [
        {
          title: 'Editing Products Guide',
          url: '#'
        }
      ]
    },
    {
      title: 'Deleting Products',
      description:
        'Products can be deleted from the product listing table. Click the delete action for the product you want to remove. You will be asked to confirm the deletion before the product is permanently removed from your catalog.',
      links: [
        {
          title: 'Product Deletion Policy',
          url: '#'
        }
      ]
    },
    {
      title: 'Table Features',
      description:
        'The product table includes several powerful features to help you manage large product catalogs efficiently. You can sort columns by clicking on column headers, filter products using the filter controls, navigate through pages using pagination, and quickly find products using the search functionality.',
      links: [
        {
          title: 'Table Features Documentation',
          url: '#'
        },
        {
          title: 'Sorting and Filtering Guide',
          url: '#'
        }
      ]
    },
    {
      title: 'Product Fields',
      description:
        'Each product can have the following fields: Name (required), Description (optional text), Price (numeric value), Category (for organizing products), and Image Upload (for product photos). All fields can be edited when creating or updating a product.',
      links: [
        {
          title: 'Product Fields Specification',
          url: '#'
        }
      ]
    }
  ]
};
