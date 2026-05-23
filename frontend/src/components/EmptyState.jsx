const EmptyState = ({ title }) => {
  return (
    <div className="bg-white p-10 rounded shadow text-center">
      <h2 className="text-2xl font-bold text-gray-500">
        {title}
      </h2>
    </div>
  )
}

export default EmptyState