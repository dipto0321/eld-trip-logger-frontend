import Legend from '@/pages/Dashboard/components/Legend'
import TripForm from '@/pages/Dashboard/components/TripForm'
import TripSummary from '@/pages/Dashboard/components/TripSummary'

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] p-4">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-2 space-y-4">
          <TripForm />
          <TripSummary />
          <Legend />
        </div>
        <div className="col-span-10 space-y-4">
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-400">
            Map coming soon...
          </div>
          <div className="flex gap-4">
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-400">
              Trip table
            </div>
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-400">
              Trip summary
            </div>
          </div>
          <div className="w-full rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-400">
            ELD log coming soon...
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
