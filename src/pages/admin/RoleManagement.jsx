import { useState } from 'react'
import { Shield, Plus, Edit, Users, Settings, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const RoleManagement = () => {
  const roles = [
    {
      id: 'ROLE-001',
      name: 'Admin Superuser',
      description: 'Full system access with all permissions',
      userCount: 3,
      permissions: ['*'],
      created: '2023-08-01',
      lastModified: '2024-01-10'
    },
    {
      id: 'ROLE-002',
      name: 'Senior Analyst',
      description: 'Advanced operations with customer management access',
      userCount: 8,
      permissions: ['cases.read', 'cases.write', 'customers.read', 'customers.write', 'admin.read'],
      created: '2023-08-01',
      lastModified: '2023-12-15'
    },
    {
      id: 'ROLE-003',
      name: 'Ops Analyst',
      description: 'Standard operations analyst with case management',
      userCount: 12,
      permissions: ['cases.read', 'cases.write', 'customers.read'],
      created: '2023-08-01',
      lastModified: '2023-11-20'
    },
    {
      id: 'ROLE-004',
      name: 'Compliance Officer',
      description: 'Privacy and compliance oversight permissions',
      userCount: 4,
      permissions: ['privacy.read', 'privacy.write', 'audit.read', 'emergency.read'],
      created: '2023-08-01',
      lastModified: '2024-01-05'
    },
    {
      id: 'ROLE-005',
      name: 'Data Analyst',
      description: 'Analytics and insights access only',
      userCount: 6,
      permissions: ['insights.read', 'cohorts.read', 'cohorts.write', 'reports.read'],
      created: '2023-09-15',
      lastModified: '2023-12-01'
    }
  ]

  const permissionCategories = [
    { name: 'Cases', permissions: ['cases.read', 'cases.write', 'cases.delete'] },
    { name: 'Customers', permissions: ['customers.read', 'customers.write', 'customers.delete'] },
    { name: 'Partners', permissions: ['partners.read', 'partners.write', 'partners.delete'] },
    { name: 'Privacy', permissions: ['privacy.read', 'privacy.write', 'privacy.delete'] },
    { name: 'Documents', permissions: ['documents.read', 'documents.write', 'documents.process'] },
    { name: 'Gaps', permissions: ['gaps.read', 'gaps.write', 'gaps.resolve'] },
    { name: 'Nudges', permissions: ['nudges.read', 'nudges.write', 'nudges.send'] },
    { name: 'Playbooks', permissions: ['playbooks.read', 'playbooks.write', 'playbooks.execute'] },
    { name: 'Insights', permissions: ['insights.read', 'cohorts.read', 'cohorts.write'] },
    { name: 'Emergency', permissions: ['emergency.read', 'emergency.write', 'breakglass.approve'] },
    { name: 'Admin', permissions: ['admin.read', 'admin.write', 'users.manage', 'roles.manage'] }
  ]

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Role Management</h1>
          <p className="text-muted-foreground">Manage user roles and permissions</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Role
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Roles</CardTitle>
            <Shield className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">System roles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Users Assigned</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">33</div>
            <p className="text-xs text-muted-foreground">Across all roles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Permission Groups</CardTitle>
            <Settings className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">11</div>
            <p className="text-xs text-muted-foreground">Categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Custom Roles</CardTitle>
            <Eye className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">User-defined</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Roles</CardTitle>
          <CardDescription>Manage roles and their associated permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((role) => (
                <TableRow key={role.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{role.name}</p>
                      <p className="text-sm text-muted-foreground">{role.id}</p>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm">{role.description}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{role.userCount} users</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions[0] === '*' ? (
                        <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                          All Permissions
                        </Badge>
                      ) : (
                        <>
                          {role.permissions.slice(0, 2).map((permission, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {permission}
                            </Badge>
                          ))}
                          {role.permissions.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{role.permissions.length - 2} more
                            </Badge>
                          )}
                        </>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{formatDate(role.created)}</TableCell>
                  <TableCell>{formatDate(role.lastModified)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Permission Categories</CardTitle>
          <CardDescription>Available permissions organized by functional area</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {permissionCategories.map((category, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">{category.name}</h4>
                <div className="space-y-1">
                  {category.permissions.map((permission, permIndex) => (
                    <div key={permIndex} className="text-sm text-muted-foreground">
                      • {permission}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default RoleManagement
