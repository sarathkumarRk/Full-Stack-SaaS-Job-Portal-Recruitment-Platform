import { useState } from 'react'

import {
  Users,
  Search,
  CheckCircle,
  XCircle,
  Briefcase,
  UserCheck,
  Clock3,
} from 'lucide-react'

import API from '../api/axios'

const Applicants = () => {

  const [applications, setApplications] =
    useState([])

  const [jobId, setJobId] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  /* Fetch Applicants */

  const fetchApplicants =
    async () => {

      if (!jobId) {

        alert('Enter Job ID')

        return
      }

      setLoading(true)

      try {

        const res = await API.get(
          `/applications/job/${jobId}`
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
          '❌ Failed To Fetch Applicants'
        )

      } finally {

        setLoading(false)
      }
    }

  /* Update Status */

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await API.put(
        `/applications/status/${id}`,
        {
          status,
        }
      )

      alert(
        `✅ ${status} Updated`
      )

      fetchApplicants()

    } catch (error) {

      console.log(error)

      alert(
        '❌ Failed To Update'
      )
    }
  }

  /* Status Colors */

  const getStatusColor = (
    status
  ) => {

    switch (status) {

      case 'shortlisted':
        return 'text-yellow-400'

      case 'interview':
        return 'text-blue-400'

      case 'hired':
        return 'text-green-400'

      case 'rejected':
        return 'text-red-400'

      default:
        return 'text-gray-400'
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

      {/* Glow Effects */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      </div>

      {/* Main Card */}

      <div
        className="
        relative
        z-10
        max-w-6xl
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
              Applicants
            </h1>

            <p className="text-gray-400 mt-3">
              Manage candidates easily 🚀
            </p>

          </div>

          <div
            className="
            bg-cyan-500/10
            p-5
            rounded-3xl
          "
          >

            <Users
              size={45}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Search */}

        <div
          className="
          flex
          flex-col
          md:flex-row
          gap-4
          mb-10
        "
        >

          <div
            className="
            flex
            items-center
            bg-white/5
            border
            border-gray-700
            rounded-2xl
            px-5
            flex-1
            focus-within:border-cyan-400
          "
          >

            <Briefcase
              size={22}
              className="text-cyan-400"
            />

            <input
              type="number"
              placeholder="Enter Job ID"
              value={jobId}
              onChange={(e) =>
                setJobId(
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

          <button
            onClick={fetchApplicants}
            disabled={loading}
            className="
            bg-cyan-400
            hover:bg-cyan-300
            text-black
            font-bold
            px-8
            py-4
            rounded-2xl
            shadow-lg
            shadow-cyan-500/30
            transition
            flex
            items-center
            justify-center
            gap-3
          "
          >

            <Search size={22} />

            {
              loading
                ? 'Loading...'
                : 'Load Applicants'
            }

          </button>

        </div>

        {/* Empty */}

        {
          applications.length === 0 ? (

            <div
              className="
              text-center
              py-20
            "
            >

              <Users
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
                No Applicants Found
              </h2>

              <p className="text-gray-500 mt-3">
                Try another Job ID
              </p>

            </div>

          ) : (

            <div className="space-y-6">

              {
                applications.map(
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
                    "
                    >

                      {/* Top */}

                      <div
                        className="
                        flex
                        justify-between
                        items-center
                        flex-wrap
                        gap-4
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
                            {
                              app.candidate_name ||
                              app.candidate_email
                            }
                          </h2>

                          <p
                            className="
                            text-gray-400
                            mt-2
                          "
                          >
                            Applicant ID:
                            <span className="ml-2 text-cyan-400">
                              {app.id}
                            </span>
                          </p>

                        </div>

                        {/* Status */}

                        <div
                          className="
                          flex
                          items-center
                          gap-3
                          bg-black/30
                          px-5
                          py-3
                          rounded-2xl
                        "
                        >

                          <Clock3
                            size={20}
                            className={getStatusColor(
                              app.status
                            )}
                          />

                          <span
                            className={`
                            font-bold
                            capitalize
                            ${getStatusColor(
                              app.status
                            )}
                          `}
                          >
                            {app.status}
                          </span>

                        </div>

                      </div>

                      {/* Buttons */}

                      <div
                        className="
                        flex
                        flex-wrap
                        gap-4
                        mt-8
                      "
                      >

                        {/* Shortlist */}

                        <button
                          onClick={() =>
                            updateStatus(
                              app.id,
                              'shortlisted'
                            )
                          }
                          className="
                          bg-yellow-500
                          hover:bg-yellow-400
                          text-white
                          px-5
                          py-3
                          rounded-2xl
                          font-bold
                          transition
                          flex
                          items-center
                          gap-2
                        "
                        >

                          <UserCheck size={20} />

                          Shortlist

                        </button>

                        {/* Interview */}

                        <button
                          onClick={() =>
                            updateStatus(
                              app.id,
                              'interview'
                            )
                          }
                          className="
                          bg-blue-500
                          hover:bg-blue-400
                          text-white
                          px-5
                          py-3
                          rounded-2xl
                          font-bold
                          transition
                          flex
                          items-center
                          gap-2
                        "
                        >

                          <Clock3 size={20} />

                          Interview

                        </button>

                        {/* Hire */}

                        <button
                          onClick={() =>
                            updateStatus(
                              app.id,
                              'hired'
                            )
                          }
                          className="
                          bg-green-500
                          hover:bg-green-400
                          text-white
                          px-5
                          py-3
                          rounded-2xl
                          font-bold
                          transition
                          flex
                          items-center
                          gap-2
                        "
                        >

                          <CheckCircle size={20} />

                          Hire

                        </button>

                        {/* Reject */}

                        <button
                          onClick={() =>
                            updateStatus(
                              app.id,
                              'rejected'
                            )
                          }
                          className="
                          bg-red-500
                          hover:bg-red-400
                          text-white
                          px-5
                          py-3
                          rounded-2xl
                          font-bold
                          transition
                          flex
                          items-center
                          gap-2
                        "
                        >

                          <XCircle size={20} />

                          Reject

                        </button>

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
  )
}

export default Applicants