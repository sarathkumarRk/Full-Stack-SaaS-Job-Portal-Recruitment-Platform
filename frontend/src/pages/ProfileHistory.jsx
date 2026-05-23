import { useEffect, useState } from 'react'

import {
  UserCircle2,
  Code2,
  Briefcase,
  History,
  CheckCircle,
  XCircle,
  Clock3,
  FileText,
} from 'lucide-react'

import API from '../api/axios'

const ProfileHistory = () => {

  const [profile, setProfile] =
    useState(null)

  const [applications, setApplications] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  /* Fetch Data */

  useEffect(() => {

    fetchProfile()

    fetchApplications()

  }, [])

  const fetchProfile = async () => {

    try {

      const res = await API.get(
        '/candidate/profile'
      )

      setProfile(res.data)

    } catch (error) {

      console.log(error)
    }
  }

  const fetchApplications =
    async () => {

      try {

        const res = await API.get(
          '/applications/my-applications'
        )

        setApplications(
          Array.isArray(res.data)
            ? res.data
            : res.data.applications || []
        )

      } catch (error) {

        console.log(error)

      } finally {

        setLoading(false)
      }
    }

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

              <History
                size={20}
                className="text-cyan-400"
              />

              <span
                className="
                text-cyan-300
                font-semibold
              "
              >
                Candidate Activity
              </span>

            </div>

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
              Profile History
            </h1>

            <p className="text-gray-400 mt-4">
              Track your profile & applications 🚀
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

            <UserCircle2
              size={50}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Profile Section */}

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

          <h2
            className="
            text-3xl
            font-bold
            mb-8
          "
          >
            Candidate Details
          </h2>

          <div
            className="
            grid
            md:grid-cols-2
            gap-8
          "
          >

            {/* Skills */}

            <div
              className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
            "
            >

              <div
                className="
                flex
                items-center
                gap-3
                mb-5
              "
              >

                <Code2
                  size={24}
                  className="text-cyan-400"
                />

                <h3
                  className="
                  text-2xl
                  font-bold
                "
                >
                  Skills
                </h3>

              </div>

              <p
                className="
                text-gray-300
                leading-7
              "
              >
                {
                  profile?.skills ||
                  'No Skills Added'
                }
              </p>

            </div>

            {/* Experience */}

            <div
              className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
            "
            >

              <div
                className="
                flex
                items-center
                gap-3
                mb-5
              "
              >

                <Briefcase
                  size={24}
                  className="text-cyan-400"
                />

                <h3
                  className="
                  text-2xl
                  font-bold
                "
                >
                  Experience
                </h3>

              </div>

              <p
                className="
                text-gray-300
                leading-7
              "
              >
                {
                  profile?.experience ||
                  'No Experience Added'
                }
              </p>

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

          <h2
            className="
            text-4xl
            font-bold
            mb-10
          "
          >
            Application History
          </h2>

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

            ) : applications.length === 0 ? (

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
                  Apply jobs to see history
                </p>

              </div>

            ) : (

              /* List */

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

                            <h3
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
                            </h3>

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

export default ProfileHistory