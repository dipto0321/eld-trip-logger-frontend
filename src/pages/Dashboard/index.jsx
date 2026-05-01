import Legend from '@/pages/Dashboard/components/Legend'
import Summary from '@/pages/Dashboard/components/Summary'
import TripForm from '@/pages/Dashboard/components/TripForm'
import TripPlanTable from '@/pages/Dashboard/components/TripPlanTable'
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
          <div className="flex flex-col gap-4 xl:flex-row xl:items-stretch">
            <div className="min-w-0 self-stretch flex-[2_1_0%]">
              <TripPlanTable />
            </div>
            <div className="min-w-0 self-stretch flex-[0.85_1_0%] xl:max-w-90">
              <Summary />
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
