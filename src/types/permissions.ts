export type Resource = 'congregations' | 'members' | 'users' | 'settings';
export type Action = 'read' | 'write' | 'delete';

export interface Permission {
  resource: Resource;
  actions: Action[];
}

export interface UserPermissions {
  userId: string;
  permissions: Permission[];
  role: 'admin' | 'manager' | 'user';
}

export const defaultPermissions: Record<string, Permission[]> = {
  admin: [
    { resource: 'congregations', actions: ['read', 'write', 'delete'] },
    { resource: 'members', actions: ['read', 'write', 'delete'] },
    { resource: 'users', actions: ['read', 'write', 'delete'] },
    { resource: 'settings', actions: ['read', 'write', 'delete'] }
  ],
  manager: [
    { resource: 'congregations', actions: ['read', 'write'] },
    { resource: 'members', actions: ['read', 'write'] },
    { resource: 'users', actions: ['read'] },
    { resource: 'settings', actions: ['read'] }
  ],
  user: [
    { resource: 'congregations', actions: ['read'] },
    { resource: 'members', actions: ['read'] },
    { resource: 'users', actions: [] },
    { resource: 'settings', actions: [] }
  ]
}; 