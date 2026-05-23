import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

import {
  Briefcase,
  User,
  Building2,
  Shield,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

const Navbar = () => {

  const navigate = useNavigate()

  const [user, setUser] =
    useState(null)

  const [menuOpen, setMenuOpen] =
    useState(false)

  /* Load User */

  useEffect(() => {

    const storedUser =
      localStorage.getItem('user')

    if (storedUser) {

      setUser(
        JSON.parse(storedUser)
      )
    }

  }, [])

  /* Logout */

  const handleLogout = () => {

    localStorage.removeItem(
      'token'
    )

    localStorage.removeItem(
      'user'
    )

    setUser(null)

    navigate('/login')

    window.location.reload()
  }

  return (

    <nav
      className="
      bg-black/90
      backdrop-blur-xl
      border-b
      border-cyan-500/10
      sticky
      top-0
      z-50
      shadow-lg
    "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        justify-between
        items-center
      "
      >

        {/* Logo */}

        <Link
          to="/"
          className="
          text-4xl
          font-extrabold
          bg-gradient-to-r
          from-cyan-400
          to-blue-500
          bg-clip-text
          text-transparent
        "
        >
          JobPortal
        </Link>

        {/* Desktop Menu */}

        <div
          className="
          hidden
          md:flex
          items-center
          gap-6
        "
        >

          {/* Public */}

          <Link
            to="/jobs"
            className="
            text-gray-300
            hover:text-cyan-400
            transition
            font-medium
          "
          >
            Jobs
          </Link>

          {/* Candidate */}

          {
            user?.role ===
              'candidate' && (
              <>
                <Link
                  to="/candidate-dashboard"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Dashboard
                </Link>

                <Link
                  to="/profile"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Profile
                </Link>

                <Link
                  to="/profile-history"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  History
                </Link>
              </>
            )
          }

          {/* Company */}

          {
            user?.role ===
              'company_admin' && (
              <>
                <Link
                  to="/company-dashboard"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Dashboard
                </Link>

                <Link
                  to="/create-company"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Company
                </Link>

                <Link
                  to="/post-job"
                  className="
                  bg-cyan-400
                  hover:bg-cyan-300
                  text-black
                  px-5
                  py-2
                  rounded-2xl
                  font-bold
                  transition
                  shadow-lg
                "
                >
                  Create Job
                </Link>

                <Link
                  to="/applicants"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Applicants
                </Link>
              </>
            )
          }

          {/* Admin */}

          {
            user?.role ===
              'admin' && (
              <>
                <Link
                  to="/admin-dashboard"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Dashboard
                </Link>

                <Link
                  to="/admin/companies"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Companies
                </Link>

                <Link
                  to="/admin/jobs"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Jobs
                </Link>

                <Link
                  to="/admin/users"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
                >
                  Users
                </Link>
              </>
            )
          }

          {/* Guest */}

          {
            !user ? (
              <>
                <Link
                  to="/login"
                  className="
                  text-gray-300
                  hover:text-cyan-400
                  font-medium
                "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                  bg-cyan-400
                  hover:bg-cyan-300
                  text-black
                  px-5
                  py-2
                  rounded-2xl
                  font-bold
                  transition
                  shadow-lg
                "
                >
                  Register
                </Link>
              </>
            ) : (

              /* Logout */

              <button
                onClick={handleLogout}
                className="
                flex
                items-center
                gap-2
                bg-red-500
                hover:bg-red-600
                text-white
                px-5
                py-2
                rounded-2xl
                font-bold
                transition
                shadow-lg
              "
              >

                <LogOut size={18} />

                Logout

              </button>

            )
          }

        </div>

        {/* Mobile Button */}

        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="
          md:hidden
          text-cyan-400
        "
        >

          {
            menuOpen
              ? <X size={30} />
              : <Menu size={30} />
          }

        </button>

      </div>

      {/* Mobile Menu */}

      {
        menuOpen && (

          <div
            className="
            md:hidden
            px-6
            pb-6
            flex
            flex-col
            gap-4
            bg-black
          "
          >

            <Link
              to="/jobs"
              className="text-gray-300"
            >
              Jobs
            </Link>

            {
              !user ? (
                <>
                  <Link
                    to="/login"
                    className="text-gray-300"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="
                    bg-cyan-400
                    text-black
                    px-4
                    py-2
                    rounded-xl
                    font-bold
                    text-center
                  "
                  >
                    Register
                  </Link>
                </>
              ) : (

                <button
                  onClick={handleLogout}
                  className="
                  bg-red-500
                  text-white
                  px-4
                  py-2
                  rounded-xl
                  font-bold
                "
                >
                  Logout
                </button>

              )
            }

          </div>

        )
      }

    </nav>
  )
}

export default Navbar