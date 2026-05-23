import { Link } from 'react-router-dom'

const JobCard = ({ job }) => {
  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-xl font-bold">
        {job.title}
      </h2>

      <p className="mt-2 text-gray-600">
        {job.location}
      </p>

      <p className="mt-2 text-blue-600 font-semibold">
        {job.salary_range}
      </p>

      <Link
        to={`/jobs/${job.id}`}
        className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Details
      </Link>
    </div>
  )
}

export default JobCard