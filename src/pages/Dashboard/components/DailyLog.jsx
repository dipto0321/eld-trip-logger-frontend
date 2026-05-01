import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const dutyRows = [
  {
    label: '1. Off Duty',
    total: '10.00',
    bars: [{ start: 0, end: 5, color: 'bg-blue-900' }],
  },
  {
    label: '2. Sleeper\nBerth',
    total: '10.00',
    bars: [{ start: 5, end: 11, color: 'bg-violet-500' }],
  },
  {
    label: '3. Driving',
    total: '15.50',
    bars: [{ start: 6.5, end: 23.5, color: 'bg-blue-500' }],
  },
  {
    label: '4. On Duty\n(not driving)',
    total: '1.00',
    bars: [{ start: 11, end: 12, color: 'bg-orange-400' }],
  },
]

const recapBlocks = [
  {
    title: '70 Hour/ 8 Day\nComplete at end of day',
    items: [
      'A. Total hours on duty last 7 days, including today',
      'B. Total hours available tomorrow 70 hr. minus A',
      'C. Total hours on duty last 5 days, including today',
    ],
    values: ['28.3', '41.7', '24.1'],
  },
  {
    title: '60 Hour/ 7 Day Drivers',
    items: [
      'A. Total hours on duty last 7 days, including today',
      'B. Total hours available tomorrow 60 hr. minus A',
      'C. Total hours on duty last 7 days, including today',
    ],
    values: ['28.3', '31.7', '28.3'],
  },
  {
    title:
      'If you took 34 consecutive hours off duty\nyou have 60/70 hours available',
    items: ['34 consecutive hours off duty you have 60/70 hours available'],
    values: ['60.0'],
  },
]

const hourLabels = [
  'Mid-night',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  'Noon',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
]

const DailyLog = () => {
  return (
    <Card className="rounded-2xl border-stone-200 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-wide text-eld-primary-blue uppercase">
          Drivers Daily Log
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="grid gap-4 xl:grid-cols-[1fr_1fr] xl:items-start">
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 border-b border-slate-300 pb-3">
                <div>
                  <div className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    (24 HOURS)
                  </div>
                  <div className="mt-2 text-lg font-semibold text-slate-800">
                    From: <span className="font-normal">Dallas, TX</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-sm font-semibold text-slate-800">
                    Date
                  </div>
                  <div className="flex items-center justify-center gap-2 text-lg font-medium tracking-wider text-slate-900">
                    <span>05</span>
                    <span>/</span>
                    <span>21</span>
                    <span>/</span>
                    <span>2024</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    (month) (day) (year)
                  </div>
                </div>

                <div className="text-right text-[11px] leading-4 text-slate-700">
                  <div>Original - File at home terminal</div>
                  <div>
                    Duplicate - Driver retains in his/her possession for 8 days.
                  </div>
                </div>
              </div>

              <div className="grid gap-2 border-b border-slate-300 pb-3 sm:grid-cols-2">
                <div className="rounded border border-slate-300 px-4 py-1.5">
                  <div className="text-lg font-semibold text-slate-800">
                    934
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Total Miles Driving Today
                  </div>
                </div>
                <div className="rounded border border-slate-300 px-4 py-1.5">
                  <div className="text-lg font-semibold text-slate-800">
                    934
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Total Mileage Today
                  </div>
                </div>
              </div>

              <div className="grid gap-2 border-b border-slate-300 pb-3 xl:grid-cols-[1fr_1fr_0.45fr]">
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    Truck #: 101
                  </div>
                  <div className="text-[11px] text-slate-500">
                    License Plate(s)/State (if box won't start)
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    Trailer #: 5321
                  </div>
                </div>
                <div className="text-sm font-semibold text-slate-800">TX</div>
              </div>

              <div className="grid gap-3 border-b border-slate-300 pb-3 xl:grid-cols-[1fr_1fr]">
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    ABC Logistics Inc.
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Name of Carrier or Carriers
                  </div>
                </div>
                <div className="text-left xl:text-right">
                  <div className="text-sm font-semibold text-slate-800">
                    1234 Trucking Lane, Dallas, TX 75001
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Main Office Address
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-800">
                  Chicago, IL
                </div>
                <div className="text-[11px] text-slate-500">
                  Home Terminal Address
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  To:
                </div>
                <div className="mt-2 text-base font-semibold text-slate-800">
                  Chicago, IL
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-800">
                  ABC Logistics Inc.
                </div>
                <div className="text-[11px] text-slate-500">
                  Name of Carrier or Carriers
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-800">
                  1234 Trucking Lane, Dallas, TX 75001
                </div>
                <div className="text-[11px] text-slate-500">
                  Main Office Address
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-800">
                  Chicago, IL
                </div>
                <div className="text-[11px] text-slate-500">
                  Home Terminal Address
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-300">
          <div className="grid grid-cols-[76px_minmax(0,1fr)_72px] bg-blue-950 text-white">
            <div className="px-2 py-1 text-xs font-semibold">Mid-night</div>
            <div className="grid grid-cols-24 text-center text-[11px] font-semibold">
              {hourLabels.slice(1).map((hour, index) => (
                <div
                  key={`${hour}-${index}`}
                  className="border-l border-white/20 px-0.5 py-1"
                >
                  {hour}
                </div>
              ))}
            </div>
            <div className="px-2 py-1 text-right text-xs font-semibold">
              Total Hours
            </div>
          </div>

          <div className="bg-white">
            {dutyRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[76px_minmax(0,1fr)_72px] border-t border-slate-200"
              >
                <div className="flex items-center px-2 py-2 text-xs font-medium leading-4 text-slate-700 whitespace-pre-line">
                  {row.label}
                </div>
                <div className="relative h-9 bg-[linear-gradient(to_right,rgba(148,163,184,0.25)_1px,transparent_1px)] bg-size-[4.166%_100%]">
                  {row.bars.map((bar, barIndex) => (
                    <div
                      key={`${row.label}-${barIndex}`}
                      className={`absolute top-1/2 h-4 -translate-y-1/2 rounded-sm ${bar.color}`}
                      style={{
                        left: `${(bar.start / 24) * 100}%`,
                        width: `${((bar.end - bar.start) / 24) * 100}%`,
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-end px-2 text-sm text-slate-800">
                  {row.total}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[76px_minmax(0,1fr)_72px] bg-blue-950 text-white">
            <div className="px-2 py-1 text-xs font-semibold">
              Day 1 - 05/21/2024
            </div>
            <div className="px-2 py-1 text-center text-xs font-semibold">
              Day 2 - 05/22/2024
            </div>
            <div />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 px-3 py-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Remarks
          </div>
          <div className="mt-1 text-sm text-slate-700">No issues.</div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[165px_1fr]">
          <div className="space-y-2 text-sm text-slate-700">
            <div className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Shipping Documents:
            </div>
            <div>BOL: 123456789</div>
            <div>PO: 987654321</div>
            <div>Shipper: ABC Supply Co.</div>
            <div>Commodity: General Freight</div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <div className="grid grid-cols-1 divide-y divide-slate-200 xl:grid-cols-8 xl:divide-x xl:divide-y-0">
              {recapBlocks.map((block) => (
                <div key={block.title} className="p-2 text-center">
                  <div className="min-h-17 whitespace-pre-line text-[11px] font-semibold leading-4 text-slate-700">
                    {block.title}
                  </div>
                  <div className="mt-2 grid gap-2 text-[11px] text-slate-700">
                    {block.items.map((item, index) => (
                      <div key={`${block.title}-${index}`} className="px-1">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-slate-200 pt-2 text-lg text-slate-700">
                    {block.values[0]}
                  </div>
                </div>
              ))}

              <div className="p-2 text-center xl:col-span-1">
                <div className="min-h-17 whitespace-pre-line text-[11px] font-semibold leading-4 text-slate-700">
                  34
                  <br />
                  consecutive
                  <br />
                  hours off duty
                  <br />
                  you have
                  <br />
                  60/70 hours
                  <br />
                  available
                </div>
                <div className="mt-2 border-t border-slate-200 pt-2 text-lg text-slate-700">
                  60.0
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-2 text-sm text-slate-700 xl:flex-row xl:items-center">
          <div className="flex-1">
            <span className="mr-3 font-medium">Driver Signature</span>
            <span className="inline-block h-px w-[70%] align-middle bg-slate-400" />
          </div>
          <div className="flex-1">
            <span className="mr-3 font-medium">Co-Driver Signature</span>
            <span className="inline-block h-px w-[65%] align-middle bg-slate-400" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default DailyLog
