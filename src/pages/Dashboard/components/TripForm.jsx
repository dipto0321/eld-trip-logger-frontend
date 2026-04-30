import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const TripForm = () => {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 space-y-3">
        <h2 className="font-semibold text-lg">Trip details</h2>

        <Input placeholder="Current location" />
        <Input placeholder="Pickup location" />
        <Input placeholder="Dropoff location" />
        <Input placeholder="Cycle used (hrs)" type="number" />

        <Button className="w-full">Plan trip</Button>
      </CardContent>
    </Card>
  )
}
export default TripForm
