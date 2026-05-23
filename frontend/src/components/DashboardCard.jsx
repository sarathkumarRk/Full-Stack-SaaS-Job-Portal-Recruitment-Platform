const DashboardCard = ({
  title,
  value,
}) => {

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition duration-300">

      <h2 className="text-lg font-semibold text-gray-600">
        {title}
      </h2>

      <p className="text-5xl font-bold text-blue-600 mt-5">
        {value}
      </p>

    </div>
  )
}

export default DashboardCard