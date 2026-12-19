import '@skylence-ai/liquidglass-react/glass.css'
import { GlassSelect } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const ROLES = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]

// A native `<select>` sits underneath, so the label, the form and `required` are the browser's; the button and the
// list in front are glass and take the arrows, Home, End and typing. `placeholder` shows until a value is chosen, and `onValueChange` hears each choice.
export function SelectBasicDemo(): ReactNode {
  const [role, setRole] = useState('nothing yet')
  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassSelect
        label="Role"
        placeholder="Pick a role"
        options={ROLES}
        className="w-full max-w-xs"
        onValueChange={setRole}
      />
      <p role="status" className="h-5 text-ui text-muted-foreground">
        Chosen: {role}
      </p>
    </div>
  )
}
