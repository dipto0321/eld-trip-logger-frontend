import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const summaryRows = [
  { label: 'Total Driving Time', value: '15h 34m' },
  { label: 'Total Break Time', value: '1h 00m' },
  { label: 'Total Rest Time (10h)', value: '10h 00m' },
  { label: 'Total On Duty Time', value: '26h 34m' },
  { label: 'Days Required', value: '2' },
]

const Summary = () => {
  return (
    <Card className="h-full w-full rounded-2xl border-stone-200 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-wide text-eld-primary-blue uppercase">
          Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pb-4">
        <div className="space-y-3 text-sm text-slate-800">
          {summaryRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-slate-700">{row.label}</span>
              <span className="font-medium text-slate-900">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">
          After this trip, you will have 46.3 hrs remaining in your 70/8 cycle.
        </div>
      </CardContent>
    </Card>
  )
}

export default Summary
