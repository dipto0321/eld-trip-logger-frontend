import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const data = {
  distance: '1,250 mi',
  drivingTime: '20 hrs',
  totalTime: '24 hrs',
  days: '2 days',
  cycleUsed: '40 hrs',
  cycleRemaining: '30 hrs',
}

const TripSummaryListItem = ({ label, value, highlightColor }) => (
  <div className="text-sm flex justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className={`font-medium ${highlightColor}`}>{value}</span>
  </div>
)

const TripSummary = () => {
  return (
    <Card className="rounded-2xl border-stone-200 bg-white">
      <CardHeader>
        <CardTitle className="font-semibold text-lg text-eld-primary-blue">
          Trip summary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <TripSummaryListItem label="Total distance" value={data.distance} />
        <TripSummaryListItem label="Driving time" value={data.drivingTime} />
        <TripSummaryListItem label="Total time" value={data.totalTime} />
        <TripSummaryListItem label="Days" value={data.days} />
        <TripSummaryListItem label="Cycle used" value={data.cycleUsed} />
        <TripSummaryListItem
          label="Cycle remaining"
          value={data.cycleRemaining}
          highlightColor="text-green-600"
        />
      </CardContent>
    </Card>
  )
}
export default TripSummary
