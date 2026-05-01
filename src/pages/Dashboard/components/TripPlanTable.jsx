import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Coffee, Fuel, MapPin } from 'lucide-react'

const tripStops = [
  {
    id: 1,
    type: 'Drive',
    typeClassName: 'bg-blue-100 text-blue-700 ring-blue-200',
    location: 'Dallas, TX → Kansas City, MO',
    distance: '467 mi',
    duration: '7h 47m',
    arrive: '—',
    depart: '06:00 AM',
  },
  {
    id: 2,
    type: 'Break',
    typeClassName: 'bg-orange-100 text-orange-700 ring-orange-200',
    icon: Coffee,
    location: '30 min Break (After 8h Driving)',
    distance: '—',
    duration: '30m',
    arrive: '01:47 PM',
    depart: '02:17 PM',
  },
  {
    id: 3,
    type: 'Drive',
    typeClassName: 'bg-blue-100 text-blue-700 ring-blue-200',
    location: 'Kansas City, MO → Fuel Stop',
    distance: '535 mi',
    duration: '8h 55m',
    arrive: '02:17 PM',
    depart: '—',
  },
  {
    id: 4,
    type: 'Fuel',
    typeClassName: 'bg-violet-100 text-violet-700 ring-violet-200',
    icon: Fuel,
    location: 'Fuel Stop (1,002 miles)',
    distance: '—',
    duration: '30m',
    arrive: '11:12 PM',
    depart: '11:42 PM',
  },
  {
    id: 5,
    type: 'Drive',
    typeClassName: 'bg-blue-100 text-blue-700 ring-blue-200',
    location: 'Fuel Stop → Chicago, IL',
    distance: '485 mi',
    duration: '8h 05m',
    arrive: '11:42 PM',
    depart: '—',
  },
  {
    id: 6,
    type: 'Dropoff',
    typeClassName: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
    icon: MapPin,
    location: 'Chicago, IL (Dropoff)',
    distance: '—',
    duration: '1h 00m',
    arrive: '07:47 AM',
    depart: '08:47 AM',
  },
]

const TripPlanTable = () => {
  return (
    <Card className="h-full w-full flex-[2_1_0%] rounded-2xl border-stone-200 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-wide text-eld-primary-blue uppercase">
          Trip Plan &amp; Stops
        </CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto pb-4">
        <table
          className="w-full border-collapse text-sm"
          style={{ minWidth: 820 }}
        >
          <thead>
            <tr className="border-b border-stone-200 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Location / Activity</th>
              <th className="px-3 py-2">Distance</th>
              <th className="px-3 py-2">Duration</th>
              <th className="px-3 py-2">Arrive</th>
              <th className="px-3 py-2">Depart</th>
            </tr>
          </thead>
          <tbody>
            {tripStops.map((item, index) => (
              <tr
                key={item.id}
                className={`border-b border-stone-100 text-slate-700 last:border-b-0 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'
                }`}
              >
                <td className="px-3 py-2 font-medium text-slate-500">
                  {item.id}
                </td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ${item.typeClassName}`}
                  >
                    {item.icon ? (
                      <item.icon className="h-3 w-3" strokeWidth={2.5} />
                    ) : null}
                    <span>{item.type}</span>
                  </span>
                </td>
                <td className="px-3 py-2 font-medium text-slate-800">
                  {item.location}
                </td>
                <td className="px-3 py-2">{item.distance}</td>
                <td className="px-3 py-2">{item.duration}</td>
                <td className="px-3 py-2">{item.arrive}</td>
                <td className="px-3 py-2">{item.depart}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

export default TripPlanTable
