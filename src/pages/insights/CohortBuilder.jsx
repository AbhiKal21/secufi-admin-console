import { useState } from 'react'
import { Users, Plus, Download, Filter } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const CohortBuilder = () => {
  const [cohortName, setCohortName] = useState('')
  const [filters, setFilters] = useState([])

  const existingCohorts = [
    {
      id: 'COH-001',
      name: 'High Value Customers',
      description: 'Customers with AUM > ₹10L',
      size: 1250,
      created: '2024-01-10',
      lastUpdated: '2024-01-15'
    },
    {
      id: 'COH-002',
      name: 'Inactive Users',
      description: 'No activity in last 90 days',
      size: 890,
      created: '2024-01-08',
      lastUpdated: '2024-01-14'
    }
  ]

  const addFilter = () => {
    setFilters([...filters, { field: '', operator: '', value: '' }])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Cohort Builder</h1>
          <p className="text-muted-foreground">Create and manage customer segments</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Cohort
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Build New Cohort</CardTitle>
            <CardDescription>Define criteria to segment customers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cohortName">Cohort Name</Label>
              <Input
                id="cohortName"
                placeholder="Enter cohort name"
                value={cohortName}
                onChange={(e) => setCohortName(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Filters</Label>
                <Button size="sm" variant="outline" onClick={addFilter}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Filter
                </Button>
              </div>

              {filters.map((filter, index) => (
                <div key={index} className="grid grid-cols-3 gap-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Field" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aum">AUM</SelectItem>
                      <SelectItem value="age">Age</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                      <SelectItem value="lastActivity">Last Activity</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Operator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gt">Greater than</SelectItem>
                      <SelectItem value="lt">Less than</SelectItem>
                      <SelectItem value="eq">Equals</SelectItem>
                      <SelectItem value="contains">Contains</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Input placeholder="Value" />
                </div>
              ))}

              {filters.length === 0 && (
                <p className="text-sm text-muted-foreground">No filters added yet</p>
              )}
            </div>

            <div className="flex space-x-2">
              <Button className="flex-1">Preview Cohort</Button>
              <Button variant="outline" className="flex-1">Save Cohort</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cohort Preview</CardTitle>
            <CardDescription>Estimated cohort size and characteristics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Add filters to preview cohort</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Existing Cohorts</CardTitle>
          <CardDescription>Manage your saved customer segments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cohort Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {existingCohorts.map((cohort) => (
                <TableRow key={cohort.id}>
                  <TableCell className="font-medium">{cohort.name}</TableCell>
                  <TableCell>{cohort.description}</TableCell>
                  <TableCell>{cohort.size.toLocaleString()}</TableCell>
                  <TableCell>{cohort.created}</TableCell>
                  <TableCell>{cohort.lastUpdated}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Filter className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default CohortBuilder
