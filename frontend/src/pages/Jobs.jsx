import { useEffect, useState } from 'react'

import {
  Briefcase,
  Search,
  Sparkles,
} from 'lucide-react'

import API from '../api/axios'

import JobCard from '../components/JobCard'
import SearchBar from '../components/SearchBar'
import EmptyState from '../components/EmptyState'

const Jobs = () => {

  const [jobs, setJobs] =
    useState([])

  const [search, setSearch] =
    useState('')

  /* Pagination */

  const [page, setPage] =
    useState(1)

  const limit = 6

  const [loading, setLoading] =
    useState(true)

  /* Fetch Jobs */

  useEffect(() => {

    fetchJobs()

  }, [search, page])

  const fetchJobs = async () => {

    try {

      setLoading(true)

      const res = await API.get(
        `/jobs/?keyword=${search}&page=${page}&limit=${limit}`
      )

      console.log(res.data)

      setJobs(
        res.data.jobs || []
      )

    } catch (error) {

      console.log(error)

      alert(
        '❌ Failed To Load Jobs'
      )

    } finally {

      setLoading(false)
    }
  }

  return (

    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-slate-900
      to-black
      text-white
      relative
      overflow-hidden
      px-4
      py-10
    "
    >

      {/* Glow Effects */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      </div>

      {/* Main */}

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
      "
      >

        {/* Header */}

        <div
          className="
          flex
          justify-between
          items-center
          flex-wrap
          gap-5
          mb-10
        "
        >

          <div>

            <div
              className="
              inline-flex
              items-center
              gap-3
              bg-cyan-500/10
              border
              border-cyan-400/20
              px-5
              py-3
              rounded-2xl
              mb-5
            "
            >

              <Sparkles
                size={20}
                className="text-cyan-400"
              />

              <span
                className="
                text-cyan-300
                font-semibold
              "
              >
                Explore Careers
              </span>

            </div>

            <h1
              className="
              text-6xl
              font-extrabold
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              bg-clip-text
              text-transparent
            "
            >
              Find Your Dream Job
            </h1>

            <p
              className="
              text-gray-400
              text-lg
              mt-4
            "
            >
              Discover top opportunities from
              leading companies 🚀
            </p>

          </div>

          {/* Icon */}

          <div
            className="
            bg-cyan-500/10
            p-5
            rounded-3xl
          "
          >

            <Briefcase
              size={50}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Search */}

        <div
          className="
          bg-white/5
          border
          border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-5
          shadow-[0_0_40px_rgba(0,255,255,0.10)]
          mb-10
        "
        >

          <div
            className="
            flex
            items-center
            bg-black/20
            border
            border-gray-700
            rounded-2xl
            px-5
            focus-within:border-cyan-400
          "
          >

            <Search
              size={22}
              className="text-cyan-400"
            />

            <div className="w-full">

              <SearchBar
                search={search}
                setSearch={setSearch}
              />

            </div>

          </div>

        </div>

        {/* Loading */}

        {
          loading ? (

            <div
              className="
              text-center
              py-24
            "
            >

              <div
                className="
                w-16
                h-16
                border-4
                border-cyan-400
                border-t-transparent
                rounded-full
                animate-spin
                mx-auto
                mb-6
              "
              ></div>

              <h2
                className="
                text-3xl
                font-bold
                text-gray-300
              "
              >
                Loading Jobs...
              </h2>

            </div>

          ) : jobs.length === 0 ? (

            <div
              className="
              bg-white/5
              border
              border-white/10
              backdrop-blur-2xl
              rounded-3xl
              p-16
              text-center
            "
            >

              <EmptyState
                title="No Jobs Found"
              />

            </div>

          ) : (

            <>
              {/* Jobs Grid */}

              <div
                className="
                grid
                md:grid-cols-2
                lg:grid-cols-3
                gap-8
              "
              >

                {
                  jobs.map((job) => (

                    <div
                      key={job.id}
                      className="
                      hover:scale-[1.02]
                      transition-all
                      duration-300
                    "
                    >

                      <JobCard job={job} />

                    </div>
                  ))
                }

              </div>

              {/* Pagination */}

              <div className="flex justify-center gap-5 mt-12">

                <button
                  onClick={() =>
                    setPage(page - 1)
                  }
                  disabled={page === 1}
                  className="
                  bg-cyan-500
                  hover:bg-cyan-400
                  px-6
                  py-3
                  rounded-2xl
                  font-bold
                  disabled:opacity-50
                "
                >
                  Previous
                </button>

                <div
                  className="
                  flex
                  items-center
                  justify-center
                  bg-white/5
                  border
                  border-white/10
                  px-6
                  rounded-2xl
                  font-bold
                "
                >
                  Page {page}
                </div>

                <button
                  onClick={() =>
                    setPage(page + 1)
                  }
                  className="
                  bg-cyan-500
                  hover:bg-cyan-400
                  px-6
                  py-3
                  rounded-2xl
                  font-bold
                "
                >
                  Next
                </button>

              </div>

            </>
          )
        }

      </div>

    </div>
  )
}

export default Jobs