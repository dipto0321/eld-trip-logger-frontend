import TripForm from '@/pages/Dashboard/components/TripForm'
import TripSummary from '@/pages/Dashboard/components/TripSummary'

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] p-4">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-3 space-y-4">
          <TripForm />
          <TripSummary />
        </div>
        <div className="col-span-9">
          <div>Map coming soon...</div>
        </div>
        <div className="col-span-12">trip table is coming soon...</div>
        <div className="col-span-12">ELD log coming soon...</div>
      </div>
    </div>
  )
}

export default Dashboard
