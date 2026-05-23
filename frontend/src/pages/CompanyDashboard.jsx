import {
  Briefcase,
  Users,
  Building2,
  PlusCircle,
  FileText,
} from 'lucide-react'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

import {
  useEffect,
  useState,
} from 'react'

import API from '../api/axios'

const CompanyDashboard = () => {

  const navigate =
    useNavigate()

  const [stats, setStats] =
    useState({
      jobs: 0,
      applicants: 0,
      companies: 0,
    })

  useEffect(() => {

    fetchDashboard()

  }, [])

  const fetchDashboard = async () => {

    try {

      const jobsRes =
        await API.get('/jobs/')

      const companiesRes =
        await API.get('/company/my-company')

      setStats({

        jobs:
          jobsRes.data.total_jobs || 0,

        applicants:
          jobsRes.data.jobs?.reduce(
            (total, job) =>
              total + (
                job.applications_count || 0
              ),
            0
          ) || 0,

        companies:
          Array.isArray(companiesRes.data)
            ? companiesRes.data.length
            : 0,
      })

    } catch (error) {

      console.log(error)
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
      flex
    "
    >

      {/* Sidebar */}

      <div
        className="
        w-72
        bg-white/5
        backdrop-blur-xl
        border-r
        border-white/10
        p-6
        hidden
        md:block
      "
      >

        <h2
          className="
          text-3xl
          font-extrabold
          text-cyan-400
          mb-10
        "
        >
          Company Panel
        </h2>

        <div className="space-y-4">

          <Link
            to="/company-dashboard"
            className="
            flex
            items-center
            gap-3
            bg-cyan-500/10
            hover:bg-cyan-500/20
            border
            border-cyan-500/20
            px-5
            py-4
            rounded-2xl
            transition
          "
          >

            <Briefcase size={22} />

            Dashboard

          </Link>

          <Link
            to="/create-company"
            className="
            flex
            items-center
            gap-3
            hover:bg-white/10
            px-5
            py-4
            rounded-2xl
            transition
          "
          >

            <Building2 size={22} />

            Create Company

          </Link>

          <Link
            to="/post-job"
            className="
            flex
            items-center
            gap-3
            hover:bg-white/10
            px-5
            py-4
            rounded-2xl
            transition
          "
          >

            <PlusCircle size={22} />

            Post Job

          </Link>

          <Link
            to="/applicants"
            className="
            flex
            items-center
            gap-3
            hover:bg-white/10
            px-5
            py-4
            rounded-2xl
            transition
          "
          >

            <Users size={22} />

            Applicants

          </Link>

        </div>

      </div>

      {/* Main Content */}

      <div className="flex-1 p-8 overflow-hidden">

        {/* Header */}

        <div
          className="
          flex
          justify-between
          items-center
          flex-wrap
          gap-4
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
              Company Dashboard
            </h1>

            <p className="text-gray-400 mt-3">
              Manage jobs and applicants easily 🚀
            </p>

          </div>

          <button
            onClick={() =>
              navigate('/post-job')
            }
            className="
            bg-cyan-400
            hover:bg-cyan-300
            text-black
            font-bold
            px-6
            py-3
            rounded-2xl
            shadow-lg
            shadow-cyan-500/30
            transition
            hover:scale-105
          "
          >
            + New Job
          </button>

        </div>

        {/* Stats */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-6
          mb-10
        "
        >

          {/* Total Jobs */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
            shadow-lg
          "
          >

            <div
              className="
              flex
              justify-between
              items-center
            "
            >

              <div>

                <p className="text-gray-400">
                  Total Jobs
                </p>

                <h2
                  className="
                  text-5xl
                  font-extrabold
                  text-cyan-400
                  mt-4
                "
                >
                  {stats.jobs}
                </h2>

              </div>

              <div
                className="
                bg-cyan-500/10
                p-4
                rounded-2xl
              "
              >

                <Briefcase
                  size={40}
                  className="text-cyan-400"
                />

              </div>

            </div>

          </div>

          {/* Total Applicants */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
            shadow-lg
          "
          >

            <div
              className="
              flex
              justify-between
              items-center
            "
            >

              <div>

                <p className="text-gray-400">
                  Total Applicants
                </p>

                <h2
                  className="
                  text-5xl
                  font-extrabold
                  text-pink-400
                  mt-4
                "
                >
                  {stats.applicants}
                </h2>

              </div>

              <div
                className="
                bg-pink-500/10
                p-4
                rounded-2xl
              "
              >

                <Users
                  size={40}
                  className="text-pink-400"
                />

              </div>

            </div>

          </div>

          {/* Companies */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
            shadow-lg
          "
          >

            <div
              className="
              flex
              justify-between
              items-center
            "
            >

              <div>

                <p className="text-gray-400">
                  Companies
                </p>

                <h2
                  className="
                  text-5xl
                  font-extrabold
                  text-yellow-400
                  mt-4
                "
                >
                  {stats.companies}
                </h2>

              </div>

              <div
                className="
                bg-yellow-500/10
                p-4
                rounded-2xl
              "
              >

                <Building2
                  size={40}
                  className="text-yellow-400"
                />

              </div>

            </div>

          </div>

        </div>

        {/* Recent Activity */}

        <div
          className="
          bg-white/5
          border
          border-white/10
          backdrop-blur-xl
          rounded-3xl
          p-8
        "
        >

          <div
            className="
            flex
            items-center
            gap-3
            mb-6
          "
          >

            <FileText
              className="text-cyan-400"
            />

            <h2
              className="
              text-2xl
              font-bold
            "
            >
              Recent Activity
            </h2>

          </div>

          <div
            className="
            text-center
            py-20
            text-gray-400
          "
          >

            No recent activity yet 🚀

          </div>

        </div>

      </div>

    </div>
  )
}

export default CompanyDashboard
