export default {
  editor: {
    label: 'Member Cards (Mobile)',
    icon: 'person',
  },
  properties: {
    data: {
      label: { en: 'Member Data' },
      type: 'Array',
      section: 'settings',
      bindable: true,
      defaultValue: [
        {
          id: 1,
          created_at: '2025-08-26T00:00:00.000Z',
          user_id: 1,
          tenant_id: 1,
          role: 'owner',
          status: 'active',
          first_name: 'Don',
          last_name: 'Kang',
          email: 'don@donkang.com',
          is_active: true
        }
      ],
      options: {
        expandable: true,
        getItemLabel(item) {
          return (item.first_name && item.last_name)
            ? item.first_name + ' ' + item.last_name
            : item.email || 'Member ' + (item.id || 'Unknown');
        },
        item: {
          type: 'Object',
          defaultValue: {
            id: 1,
            created_at: '',
            user_id: 1,
            tenant_id: 1,
            role: 'member',
            status: 'active',
            first_name: '',
            last_name: '',
            email: '',
            is_active: true
          },
          options: {
            item: {
              id: { label: { en: 'ID' }, type: 'Number' },
              created_at: { label: { en: 'Created At' }, type: 'Text' },
              user_id: { label: { en: 'User ID' }, type: 'Number' },
              tenant_id: { label: { en: 'Tenant ID' }, type: 'Number' },
              role: { label: { en: 'Role' }, type: 'Text' },
              status: { label: { en: 'Status' }, type: 'Text' },
              first_name: { label: { en: 'First Name' }, type: 'Text' },
              last_name: { label: { en: 'Last Name' }, type: 'Text' },
              email: { label: { en: 'Email' }, type: 'Text' },
              is_active: { label: { en: 'Is Active' }, type: 'OnOff' }
            }
          }
        }
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'array',
        tooltip: 'Array of member objects with id, role, status, first_name, last_name, email, created_at fields'
      },
      /* wwEditor:end */
    },
    dataIdFormula: {
      label: { en: 'ID Field' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['id']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataNameFormula: {
      label: { en: 'Name Field (first_name)' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['first_name']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataLastNameFormula: {
      label: { en: 'Last Name Field' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['last_name']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataEmailFormula: {
      label: { en: 'Email Field' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['email']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataRoleFormula: {
      label: { en: 'Role Field' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['role']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataStatusFormula: {
      label: { en: 'Status Field' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['status']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
    dataJoinedFormula: {
      label: { en: 'Joined Date Field (created_at)' },
      type: 'Formula',
      section: 'settings',
      options: content => ({
        template: Array.isArray(content.data) && content.data.length > 0 ? content.data[0] : null,
      }),
      defaultValue: {
        type: 'f',
        code: "context.mapping?.['created_at']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.data) || !content.data.length || !boundProps.data,
    },
  },
  triggerEvents: [
    {
      name: 'manage-click',
      label: { en: 'On Manage click' },
      event: { row: {} },
      default: true,
    },
    {
      name: 'name-click',
      label: { en: 'On Name click' },
      event: { row: {} },
    },
    {
      name: 'email-click',
      label: { en: 'On Email click' },
      event: { row: {} },
    },
  ],
};
