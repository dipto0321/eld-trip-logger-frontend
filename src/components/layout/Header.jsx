import { colors } from '@/lib/colors'
import { Truck } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white border-b shadow-sm px-6 py-3 flex items-center justify-between">
      <div className="flex items-center">
        <Truck
          color={colors.primary.blue}
          className="mr-2 scale-x-[-1]"
          size={48}
          strokeWidth={3}
        />
        <div className="flex flex-col">
          <h1 className="text-eld-text-primary text-xl font-bold">
            Fleet Trip Logger
          </h1>
          <p className="text-sm text-eld-text-muted">
            Track and manage your fleet trips with ease
          </p>
        </div>
      </div>
    </header>
  )
}
export default Header
