import {
  Briefcase,
  Users,
  Building2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const Home = () => {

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
    "
    >

      {/* Glow Effects */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500 opacity-10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>

      </div>

      {/* Hero */}

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-4
        py-24
      "
      >

        {/* Top Badge */}

        <div className="flex justify-center mb-8">

          <div
            className="
            inline-flex
            items-center
            gap-3
            bg-cyan-500/10
            border
            border-cyan-400/20
            px-6
            py-3
            rounded-full
            backdrop-blur-xl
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
              Next Generation Recruitment Platform
            </span>

          </div>

        </div>

        {/* Heading */}

        <div className="text-center">

          <h1
            className="
            text-6xl
            md:text-8xl
            font-extrabold
            leading-tight
          "
          >

            <span
              className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
            "
            >
              Recruitment
            </span>

            <br />

            SaaS Platform

          </h1>

          <p
            className="
            mt-8
            text-xl
            md:text-2xl
            text-gray-400
            max-w-3xl
            mx-auto
            leading-relaxed
          "
          >
            Find your dream job, hire top talent,
            and manage recruitment workflows
            smarter and faster 🚀
          </p>

        </div>

        {/* Buttons */}

        <div
          className="
          mt-12
          flex
          justify-center
          gap-5
          flex-wrap
        "
        >

          <Link
            to="/jobs"
            className="
            bg-cyan-400
            hover:bg-cyan-300
            text-black
            px-8
            py-4
            rounded-2xl
            font-bold
            text-lg
            transition-all
            duration-300
            hover:scale-105
            shadow-lg
            shadow-cyan-500/30
            flex
            items-center
            gap-3
          "
          >

            <Briefcase size={22} />

            Browse Jobs

            <ArrowRight size={20} />

          </Link>

          <Link
            to="/register"
            className="
            bg-white/10
            hover:bg-white/20
            border
            border-white/10
            text-white
            px-8
            py-4
            rounded-2xl
            font-bold
            text-lg
            transition-all
            duration-300
            hover:scale-105
            backdrop-blur-xl
          "
          >
            Get Started
          </Link>

        </div>

        {/* Stats */}

        <div
          className="
          grid
          md:grid-cols-3
          gap-8
          mt-24
        "
        >

          {/* Jobs */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            text-center
            hover:scale-[1.03]
            transition
            shadow-lg
          "
          >

            <div
              className="
              bg-cyan-500/10
              w-20
              h-20
              flex
              items-center
              justify-center
              rounded-3xl
              mx-auto
              mb-6
            "
            >

              <Briefcase
                size={40}
                className="text-cyan-400"
              />

            </div>

            <h2
              className="
              text-5xl
              font-extrabold
              text-cyan-400
            "
            >
              100+
            </h2>

            <p
              className="
              mt-4
              text-gray-400
              text-lg
            "
            >
              Active Jobs
            </p>

          </div>

          {/* Companies */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            text-center
            hover:scale-[1.03]
            transition
            shadow-lg
          "
          >

            <div
              className="
              bg-blue-500/10
              w-20
              h-20
              flex
              items-center
              justify-center
              rounded-3xl
              mx-auto
              mb-6
            "
            >

              <Building2
                size={40}
                className="text-blue-400"
              />

            </div>

            <h2
              className="
              text-5xl
              font-extrabold
              text-blue-400
            "
            >
              50+
            </h2>

            <p
              className="
              mt-4
              text-gray-400
              text-lg
            "
            >
              Companies
            </p>

          </div>

          {/* Users */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-2xl
            rounded-3xl
            p-8
            text-center
            hover:scale-[1.03]
            transition
            shadow-lg
          "
          >

            <div
              className="
              bg-purple-500/10
              w-20
              h-20
              flex
              items-center
              justify-center
              rounded-3xl
              mx-auto
              mb-6
            "
            >

              <Users
                size={40}
                className="text-purple-400"
              />

            </div>

            <h2
              className="
              text-5xl
              font-extrabold
              text-purple-400
            "
            >
              1K+
            </h2>

            <p
              className="
              mt-4
              text-gray-400
              text-lg
            "
            >
              Candidates
            </p>

          </div>

        </div>

        {/* Bottom Banner */}

        <div
          className="
          mt-24
          bg-white/5
          border
          border-white/10
          backdrop-blur-2xl
          rounded-3xl
          p-10
          text-center
        "
        >

          <ShieldCheck
            size={60}
            className="
            text-cyan-400
            mx-auto
            mb-6
          "
          />

          <h2
            className="
            text-4xl
            font-extrabold
            mb-5
          "
          >
            Trusted Recruitment Solution
          </h2>

          <p
            className="
            text-gray-400
            text-lg
            max-w-3xl
            mx-auto
            leading-relaxed
          "
          >
            Powerful hiring workflows, smart
            candidate tracking, secure access,
            and modern recruitment management —
            all in one platform.
          </p>

        </div>

      </div>

    </div>
  )
}

export default Home