import { useEffect, useState } from 'react'

import {
  Briefcase,
  Search,
  ToggleLeft,
  ToggleRight,
  MapPin,
  IndianRupee,
} from 'lucide-react'

import API from '../api/axios'

const AdminJobs = () => {

  const [jobs, setJobs] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState('')

  /* Fetch Jobs */

  useEffect(() => {

    fetchJobs()

  }, [])

  const fetchJobs = async () => {

    try {

      const res = await API.get(
        '/admin/jobs'
      )

      setJobs(
        Array.isArray(res.data)
          ? res.data
          : []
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

  /* Toggle */

  const toggleJob = async (id) => {

    try {

      await API.put(
        `/admin/jobs/${id}/toggle`
      )

      fetchJobs()

    } catch (error) {

      console.log(error)

      alert(
        '❌ Failed To Toggle'
      )
    }
  }

  /* Filter */

  const filteredJobs =
    jobs.filter((job) =>
      job.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )

  return (

    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-slate-900
      to-black
      px-4
      py-10
      text-white
      relative
      overflow-hidden
    "
    >

      {/* Glow */}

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
        bg-white/5
        border
        border-white/10
        backdrop-blur-2xl
        rounded-3xl
        p-8
        shadow-[0_0_40px_rgba(0,255,255,0.15)]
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

            <h1
              className="
              text-5xl
              font-extrabold
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              bg-clip-text
              text-transparent
            "
            >
              Jobs
            </h1>

            <p className="text-gray-400 mt-3">
              Manage all posted jobs 🚀
            </p>

          </div>

          <div
            className="
            bg-cyan-500/10
            p-5
            rounded-3xl
          "
          >

            <Briefcase
              size={45}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Search */}

        <div
          className="
          flex
          items-center
          bg-white/5
          border
          border-gray-700
          rounded-2xl
          px-5
          mb-10
          focus-within:border-cyan-400
        "
        >

          <Search
            size={22}
            className="text-cyan-400"
          />

          <input
            type="text"
            placeholder="Search Job..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
            w-full
            bg-transparent
            outline-none
            px-4
            py-5
            text-white
            placeholder-gray-500
          "
          />

        </div>

        {/* Loading */}

        {
          loading ? (

            <div
              className="
              text-center
              py-20
              text-gray-400
              text-2xl
            "
            >
              Loading Jobs...
            </div>

          ) : filteredJobs.length === 0 ? (

            /* Empty */

            <div
              className="
              text-center
              py-20
            "
            >

              <Briefcase
                size={70}
                className="
                mx-auto
                text-gray-600
                mb-5
              "
              />

              <h2
                className="
                text-3xl
                font-bold
                text-gray-300
              "
              >
                No Jobs Found
              </h2>

              <p className="text-gray-500 mt-3">
                Try another search
              </p>

            </div>

          ) : (

            /* Grid */

            <div
              className="
              grid
              md:grid-cols-2
              gap-6
            "
            >

              {
                filteredJobs.map(
                  (job) => (

                    <div
                      key={job.id}
                      className="
                      bg-white/5
                      border
                      border-white/10
                      rounded-3xl
                      p-7
                      backdrop-blur-xl
                      hover:scale-[1.02]
                      transition
                      shadow-lg
                    "
                    >

                      {/* Top */}

                      <div
                        className="
                        flex
                        justify-between
                        items-start
                        gap-4
                        mb-6
                      "
                      >

                        <div>

                          <h2
                            className="
                            text-3xl
                            font-bold
                            text-white
                          "
                          >
                            {job.title}
                          </h2>

                          <div
                            className="
                            flex
                            items-center
                            gap-3
                            text-gray-400
                            mt-3
                          "
                          >

                            <MapPin size={18} />

                            <span>
                              {
                                job.location ||
                                'Remote'
                              }
                            </span>

                          </div>

                          <div
                            className="
                            flex
                            items-center
                            gap-3
                            text-gray-400
                            mt-2
                          "
                          >

                            <IndianRupee size={18} />

                            <span>
                              {
                                job.salary ||
                                'Not Mentioned'
                              }
                            </span>

                          </div>

                        </div>

                        {/* Status */}

                        <div
                          className={`
                          px-4
                          py-2
                          rounded-2xl
                          font-bold
                          ${
                            job.is_active
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }
                        `}
                        >
                          {
                            job.is_active
                              ? 'Active'
                              : 'Inactive'
                          }
                        </div>

                      </div>

                      {/* Description */}

                      <p
                        className="
                        text-gray-400
                        leading-relaxed
                        mb-8
                      "
                      >
                        {
                          job.description ||
                          'No Description'
                        }
                      </p>

                      {/* Button */}

                      <button
                        onClick={() =>
                          toggleJob(job.id)
                        }
                        className={`
                        w-full
                        py-4
                        rounded-2xl
                        font-bold
                        transition
                        flex
                        justify-center
                        items-center
                        gap-3
                        ${
                          job.is_active
                            ? 'bg-red-500 hover:bg-red-400 text-white'
                            : 'bg-green-500 hover:bg-green-400 text-white'
                        }
                      `}
                      >

                        {
                          job.is_active
                            ? (
                              <ToggleLeft size={24} />
                            )
                            : (
                              <ToggleRight size={24} />
                            )
                        }

                        {
                          job.is_active
                            ? 'Deactivate Job'
                            : 'Activate Job'
                        }

                      </button>

                    </div>
                  )
                )
              }

            </div>

          )
        }

      </div>

    </div>
  )
}

export default AdminJobs