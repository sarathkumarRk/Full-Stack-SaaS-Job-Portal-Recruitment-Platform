import { useEffect, useState } from 'react'

import {
  Briefcase,
  Clock3,
  CheckCircle,
  XCircle,
  Search,
  FileText,
} from 'lucide-react'

import API from '../api/axios'

const CandidateDashboard = () => {

  const [applications, setApplications] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState('')

  /* Fetch Applications */

  useEffect(() => {

    fetchApplications()

  }, [])

  const fetchApplications =
    async () => {

      try {

        const res = await API.get(
          '/applications/my-applications'
        )

        console.log(res.data)

        setApplications(
          Array.isArray(res.data)
            ? res.data
            : res.data.applications || []
        )

      } catch (error) {

        console.log(error)

        alert(
          '❌ Failed To Load Applications'
        )

      } finally {

        setLoading(false)
      }
    }

  /* Search Filter */

  const filteredApplications =
    applications.filter((app) =>
      (
        app.job_title ||
        app.title ||
        ''
      )
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )

  /* Status Color */

  const getStatusColor = (
    status
  ) => {

    switch (status) {

      case 'shortlisted':
        return 'bg-yellow-500/20 text-yellow-400'

      case 'interview':
        return 'bg-blue-500/20 text-blue-400'

      case 'hired':
        return 'bg-green-500/20 text-green-400'

      case 'rejected':
        return 'bg-red-500/20 text-red-400'

      default:
        return 'bg-cyan-500/20 text-cyan-400'
    }
  }

  /* Status Icon */

  const getStatusIcon = (
    status
  ) => {

    switch (status) {

      case 'hired':
        return <CheckCircle size={18} />

      case 'rejected':
        return <XCircle size={18} />

      default:
        return <Clock3 size={18} />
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
      "
      >

        {/* Top Stats */}

        <div
          className="
          bg-white/5
          border
          border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-8
          shadow-[0_0_40px_rgba(0,255,255,0.15)]
          mb-10
        "
        >

          <div
            className="
            flex
            justify-between
            items-center
            flex-wrap
            gap-5
          "
          >

            {/* Left */}

            <div>

              {/* Top Badge */}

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

                <Briefcase
                  size={22}
                  className="text-cyan-400"
                />

                <span
                  className="
                  text-cyan-300
                  font-semibold
                "
                >
                  Candidate Control Panel
                </span>

              </div>

              {/* Heading */}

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
                Candidate Dashboard
              </h1>

              {/* Description */}

              <p
                className="
                text-gray-400
                mt-4
                text-lg
              "
              >
                Track your applications and
                manage your profile 🚀
              </p>

              {/* Applied Jobs Count */}

              <div className="mt-8">

                <p className="text-gray-400">
                  Applied Jobs
                </p>

                <h2
                  className="
                  text-6xl
                  font-extrabold
                  text-cyan-400
                  mt-3
                "
                >
                  {applications.length}
                </h2>

              </div>

            </div>

            {/* Right Icon */}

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

        </div>

        {/* Applications */}

        <div
          className="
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
                My Applications
              </h1>

              <p className="text-gray-400 mt-3">
                Track your application status 🚀
              </p>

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
              w-full
              md:w-96
              focus-within:border-cyan-400
            "
            >

              <Search
                size={20}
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
                py-4
                text-white
                placeholder-gray-500
              "
              />

            </div>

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
                Loading Applications...
              </div>

            ) : filteredApplications.length === 0 ? (

              /* Empty */

              <div
                className="
                text-center
                py-20
              "
              >

                <FileText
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
                  No Applications Found
                </h2>

                <p className="text-gray-500 mt-3">
                  Apply for jobs to see them here
                </p>

              </div>

            ) : (

              /* List */

              <div className="space-y-6">

                {
                  filteredApplications.map(
                    (app) => (

                      <div
                        key={app.id}
                        className="
                        bg-white/5
                        border
                        border-white/10
                        rounded-3xl
                        p-7
                        backdrop-blur-xl
                        hover:scale-[1.01]
                        transition
                        shadow-lg
                      "
                      >

                        <div
                          className="
                          flex
                          justify-between
                          items-center
                          flex-wrap
                          gap-5
                        "
                        >

                          {/* Left */}

                          <div>

                            <h2
                              className="
                              text-3xl
                              font-bold
                              text-white
                            "
                            >
                              {
                                app.job_title ||
                                app.title ||
                                'Job'
                              }
                            </h2>

                            <p
                              className="
                              text-gray-400
                              mt-3
                            "
                            >
                              Application ID:
                              <span className="ml-2 text-cyan-400 font-bold">
                                {app.id}
                              </span>
                            </p>

                          </div>

                          {/* Status */}

                          <div
                            className={`
                            flex
                            items-center
                            gap-3
                            px-5
                            py-3
                            rounded-2xl
                            font-bold
                            capitalize
                            ${getStatusColor(
                              app.status
                            )}
                          `}
                          >

                            {
                              getStatusIcon(
                                app.status
                              )
                            }

                            {app.status}

                          </div>

                        </div>

                      </div>
                    )
                  )
                }

              </div>

            )
          }

        </div>

      </div>

    </div>
  )
}

export default CandidateDashboard