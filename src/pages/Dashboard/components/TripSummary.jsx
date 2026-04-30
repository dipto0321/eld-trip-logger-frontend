import { Card, CardContent } from '@/components/ui/card'

const TripSummaryListItem = ({ label, value }) => (
  <div className="text-sm flex justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
)

const TripSummary = () => {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 space-y-3">
        <h2 className="font-semibold text-lg text-eld-primary-blue mb-6">
          Trip summary
        </h2>
        <TripSummaryListItem label="Total distance" value="120 miles" />
        <TripSummaryListItem label="Driving time" value="2 hrs" />
        <TripSummaryListItem label="Rest time" value="2 hrs" />
      </CardContent>
    </Card>
  )
}
export default TripSummary
