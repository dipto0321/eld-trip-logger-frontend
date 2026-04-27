import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './components/ui/card'

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground shadow-sm">
          Tailwind CSS + shadcn/ui ready
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Build the ELD Trip Logger interface with a clean design system.
        </h1>

        <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Tailwind is configured and shadcn components are ready for forms,
          dashboards, and workflow screens.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button className="gap-2">
            Start building
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="outline">Explore components</Button>
        </div>
        <Card className="mt-10 w-full">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>
            This is the content of the card. It can include text, images, or any
            other elements.
          </CardContent>
          <CardFooter>
            <Button variant="outline">Action 1</Button>
            <Button variant="outline">Action 2</Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}

export default App
