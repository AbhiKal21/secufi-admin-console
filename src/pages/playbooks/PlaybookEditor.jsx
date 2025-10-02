import { useState } from 'react'
import { ArrowLeft, Save, Play, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const PlaybookEditor = () => {
  const [playbook, setPlaybook] = useState({
    name: 'KYC Verification Flow',
    description: 'Automated workflow for customer KYC verification',
    trigger: 'Document Upload',
    steps: [
      { id: 1, action: 'Verify document authenticity', type: 'automated' },
      { id: 2, action: 'Cross-check with government database', type: 'automated' },
      { id: 3, action: 'Request additional documents if needed', type: 'manual' },
      { id: 4, action: 'Update customer profile', type: 'automated' }
    ]
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Playbooks
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">Edit Playbook</h1>
          <p className="text-muted-foreground">Configure automated workflow steps</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button>
            <Play className="w-4 h-4 mr-2" />
            Activate
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Playbook Configuration</CardTitle>
              <CardDescription>Define your automated workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Playbook Name</Label>
                <Input
                  id="name"
                  value={playbook.name}
                  onChange={(e) => setPlaybook(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={playbook.description}
                  onChange={(e) => setPlaybook(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Workflow Steps</Label>
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Step
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {playbook.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{step.action}</p>
                        <p className="text-sm text-muted-foreground capitalize">{step.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Playbook Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Trigger Event</Label>
                <p className="text-sm text-muted-foreground mt-1">{playbook.trigger}</p>
              </div>
              
              <div>
                <Label>Success Rate</Label>
                <p className="text-sm text-muted-foreground mt-1">87% acceptance rate</p>
              </div>
              
              <div>
                <Label>Average Completion Time</Label>
                <p className="text-sm text-muted-foreground mt-1">2.3 hours</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default PlaybookEditor
