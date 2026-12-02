import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useQuickNote } from '../hooks/useQuickNote'
import type { StackItem } from '../types'

const STACK_ITEMS: StackItem[] = [
  { name: 'React + TypeScript', description: 'Vite-powered fast HMR and strict types' },
  { name: 'Tailwind CSS v4', description: 'Utility-first styling via @tailwindcss/vite' },
  { name: 'shadcn/ui', description: 'Accessible UI primitives in src/components/ui' },
  { name: 'Feature-Based Architecture', description: 'Isolated modules under src/features/*' },
]

/** Starter overview demonstrating shadcn/ui components inside a feature module. */
export function StarterOverview() {
  const { note, setNote, savedNotes, addNote } = useQuickNote()

  return (
    <section className="flex flex-1 flex-col justify-center gap-6">
      <div className="space-y-2">
        <Badge variant="secondary">Ready to build</Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          REQ App
        </h1>
        <p className="text-muted-foreground">
          React + Tailwind CSS + shadcn/ui configured with a feature-based architecture.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Architecture Stack</CardTitle>
            <CardDescription>
              Core building blocks configured for this workspace.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {STACK_ITEMS.map((item, idx) => (
              <div key={item.name}>
                {idx > 0 && <Separator className="mb-3" />}
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feature Demo</CardTitle>
            <CardDescription>
              Powered by <code>src/features/getting-started</code> and shadcn/ui.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="quick-note">Quick Note</Label>
              <div className="flex gap-2">
                <Input
                  id="quick-note"
                  placeholder="Add a requirement or note..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') addNote()
                  }}
                />
                <Button onClick={addNote}>Add</Button>
              </div>
            </div>

            {savedNotes.length > 0 && (
              <ul className="space-y-2 pt-2">
                {savedNotes.map((entry, index) => (
                  <li
                    key={`${entry}-${index}`}
                    className="rounded-md border bg-muted/40 px-3 py-2 text-sm"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
