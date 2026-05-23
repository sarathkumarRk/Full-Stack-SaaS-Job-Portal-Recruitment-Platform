import {
  Building2,
  Briefcase,
  Users,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const AdminDashboard = () => {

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
          mb-12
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

              <ShieldCheck
                size={24}
                className="text-cyan-400"
              />

              <span
                className="
                text-cyan-300
                font-semibold
              "
              >
                Admin Control Panel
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
              Admin Dashboard
            </h1>

            <p
              className="
              text-gray-400
              mt-4
              text-lg
            "
            >
              Manage platform users, jobs and companies 🚀
            </p>

          </div>

        </div>

        {/* Stats */}

        <div
          className="
          grid
          md:grid-cols-3
          gap-8
        "
        >

          {/* Companies */}

          <Link
            to="/admin/companies"
            className="
            group
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            hover:scale-[1.03]
            transition-all
            duration-300
            shadow-lg
            hover:shadow-cyan-500/20
          "
          >

            {/* Top */}

            <div
              className="
              flex
              justify-between
              items-center
              mb-8
            "
            >

              <div
                className="
                bg-cyan-500/10
                p-5
                rounded-2xl
              "
              >

                <Building2
                  size={40}
                  className="text-cyan-400"
                />

              </div>

              <ArrowRight
                size={24}
                className="
                text-gray-500
                group-hover:text-cyan-400
                transition
              "
              />

            </div>

            {/* Text */}

            <h2
              className="
              text-3xl
              font-bold
              text-white
              mb-3
            "
            >
              Companies
            </h2>

            <p className="text-gray-400">
              View and manage all companies
            </p>

          </Link>

          {/* Jobs */}

          <Link
            to="/admin/jobs"
            className="
            group
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            hover:scale-[1.03]
            transition-all
            duration-300
            shadow-lg
            hover:shadow-blue-500/20
          "
          >

            {/* Top */}

            <div
              className="
              flex
              justify-between
              items-center
              mb-8
            "
            >

              <div
                className="
                bg-blue-500/10
                p-5
                rounded-2xl
              "
              >

                <Briefcase
                  size={40}
                  className="text-blue-400"
                />

              </div>

              <ArrowRight
                size={24}
                className="
                text-gray-500
                group-hover:text-blue-400
                transition
              "
              />

            </div>

            {/* Text */}

            <h2
              className="
              text-3xl
              font-bold
              text-white
              mb-3
            "
            >
              Jobs
            </h2>

            <p className="text-gray-400">
              Manage all posted jobs
            </p>

          </Link>

          {/* Users */}

          <Link
            to="/admin/users"
            className="
            group
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            hover:scale-[1.03]
            transition-all
            duration-300
            shadow-lg
            hover:shadow-pink-500/20
          "
          >

            {/* Top */}

            <div
              className="
              flex
              justify-between
              items-center
              mb-8
            "
            >

              <div
                className="
                bg-pink-500/10
                p-5
                rounded-2xl
              "
              >

                <Users
                  size={40}
                  className="text-pink-400"
                />

              </div>

              <ArrowRight
                size={24}
                className="
                text-gray-500
                group-hover:text-pink-400
                transition
              "
              />

            </div>

            {/* Text */}

            <h2
              className="
              text-3xl
              font-bold
              text-white
              mb-3
            "
            >
              Users
            </h2>

            <p className="text-gray-400">
              Monitor all platform users
            </p>

          </Link>

        </div>

      </div>

    </div>
  )
}

export default AdminDashboard