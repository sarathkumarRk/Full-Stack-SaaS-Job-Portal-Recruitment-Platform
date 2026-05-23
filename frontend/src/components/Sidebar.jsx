import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-6">

      <h1 className="text-2xl font-bold text-blue-600 mb-10">
        Company Panel
      </h1>

      <div className="space-y-5">

        <Link
          to="/company-dashboard"
          className="block text-lg hover:text-blue-600"
        >
          Dashboard
        </Link>

        <Link
          to="/create-company"
          className="block text-lg hover:text-blue-600"
        >
          Create Company
        </Link>

        <Link
          to="/post-job"
          className="block text-lg hover:text-blue-600"
        >
          Post Job
        </Link>

        <Link
          to="/applicants"
          className="block text-lg hover:text-blue-600"
        >
          Applicants
        </Link>

      </div>
    </div>
  )
}

export default Sidebar