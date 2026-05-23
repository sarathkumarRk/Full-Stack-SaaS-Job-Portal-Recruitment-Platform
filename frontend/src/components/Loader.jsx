const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">

      <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

      <p className="mt-5 text-lg font-semibold text-gray-600">
        Loading...
      </p>

    </div>
  )
}

export default Loader