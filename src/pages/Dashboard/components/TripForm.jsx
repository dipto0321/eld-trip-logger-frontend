import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Clock, MapPin, X } from 'lucide-react'

const ICON_TYPE = {
  location: 'location',
  cycle: 'cycle',
}

const LOCATION_ICON_COLORS = {
  current: 'text-blue-500',
  pickup: 'text-green-500',
  dropoff: 'text-red-500',
}

const InputField = ({
  label,
  id,
  placeholder = '',
  type = 'text',
  iconType = ICON_TYPE.location,
  locationIconColor,
}) => (
  <div className="flex flex-col gap-2">
    <Label htmlFor={id} className="text-[#1E293B]">
      {label}
    </Label>
    <InputGroup className="relative flex items-center border border-stone-200 rounded-lg overflow-hidden p-0 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-0">
      <InputGroupInput id={id} placeholder={placeholder} type={type} />
      <InputGroupAddon>
        {iconType === ICON_TYPE.location ? (
          <MapPin
            className={locationIconColor}
            strokeWidth={3}
            absoluteStrokeWidth
          />
        ) : (
          <Clock strokeWidth={3} absoluteStrokeWidth />
        )}
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        {iconType === ICON_TYPE.location ? (
          <InputGroupButton size="icon-xs">
            <X size={16} />
          </InputGroupButton>
        ) : (
          <InputGroupText className="text-[#64748B]">hrs</InputGroupText>
        )}
      </InputGroupAddon>
    </InputGroup>
  </div>
)

const TripForm = () => {
  return (
    <Card className="rounded-2xl border-stone-200 bg-white">
      <CardHeader>
        <CardTitle className="font-semibold text-lg text-eld-primary-blue">
          Trip details
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <InputField
          label="Current location"
          id="current-location"
          placeholder="Enter your current location"
          iconType={ICON_TYPE.location}
          locationIconColor={LOCATION_ICON_COLORS.current}
        />
        <InputField
          label="Pickup location"
          id="pickup-location"
          placeholder="Enter pickup location"
          iconType={ICON_TYPE.location}
          locationIconColor={LOCATION_ICON_COLORS.pickup}
        />
        <InputField
          label="Dropoff location"
          id="dropoff-location"
          placeholder="Enter dropoff location"
          iconType={ICON_TYPE.location}
          locationIconColor={LOCATION_ICON_COLORS.dropoff}
        />
        <InputField
          label="Cycle used (hrs)"
          id="cycle-used"
          placeholder="Enter cycle used"
          type="number"
          iconType={ICON_TYPE.cycle}
        />
      </CardContent>
      <CardFooter className="bg-white">
        <Button className="w-full">Plan trip</Button>
      </CardFooter>
    </Card>
  )
}
export default TripForm
