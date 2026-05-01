import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bed, Circle, Coffee, Fuel, MapPin, Moon, Truck } from 'lucide-react'

const legendItems = [
  {
    label: 'Driving',
    icon: Truck,
    iconClassName: 'text-eld-driving',
    swatchClassName: 'bg-eld-driving',
  },
  {
    label: 'On Duty (Not Driving)',
    icon: Circle,
    iconClassName: 'text-eld-on-duty',
    swatchClassName: 'bg-eld-on-duty',
    variant: 'swatch',
  },
  {
    label: 'Sleeper Berth',
    icon: Bed,
    iconClassName: 'text-eld-sleeper-berth',
    swatchClassName: 'bg-eld-sleeper-berth',
    variant: 'swatch',
  },
  {
    label: 'Off Duty',
    icon: Moon,
    iconClassName: 'text-eld-off-duty',
    swatchClassName: 'bg-eld-off-duty',
    variant: 'swatch',
  },
  {
    label: 'Fuel Stop',
    icon: Fuel,
    iconClassName: 'text-slate-700',
    variant: 'icon',
  },
  {
    label: 'Rest Stop / Break',
    icon: Coffee,
    iconClassName: 'text-slate-700',
    variant: 'icon',
  },
  {
    label: '10h Off Duty (Reset)',
    icon: Bed,
    iconClassName: 'text-slate-700',
    variant: 'icon',
  },
  {
    label: 'Pickup / Dropoff',
    icon: MapPin,
    iconClassName: 'text-eld-primary-blue',
    variant: 'dual-pin',
  },
]

const Legend = () => {
  return (
    <Card className="w-full rounded-2xl border-stone-200 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold tracking-wide text-eld-primary-blue uppercase">
          Legend
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <ul className="space-y-1">
          {legendItems.map((item) => {
            const Icon = item.icon
            let leadingElement

            if (item.variant === 'swatch') {
              leadingElement = (
                <span
                  className={`h-4 w-4 shrink-0 rounded-full ${item.swatchClassName}`}
                  aria-hidden="true"
                />
              )
            } else if (item.variant === 'dual-pin') {
              leadingElement = (
                <span
                  className="flex shrink-0 items-center gap-0.5"
                  aria-hidden="true"
                >
                  <MapPin
                    className="h-4 w-4 text-emerald-500"
                    strokeWidth={2.5}
                  />
                  <MapPin className="h-4 w-4 text-red-500" strokeWidth={2.5} />
                </span>
              )
            } else {
              leadingElement = (
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon
                    className={`h-4 w-4 ${item.iconClassName}`}
                    strokeWidth={2.4}
                  />
                </span>
              )
            }

            return (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-colors hover:bg-slate-50"
              >
                {leadingElement}
                <span>{item.label}</span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}

export default Legend
