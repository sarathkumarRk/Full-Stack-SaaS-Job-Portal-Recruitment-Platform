import { useEffect, useState } from 'react'

import {
  Users,
  Search,
  ShieldCheck,
  UserCircle2,
  Mail,
} from 'lucide-react'

import API from '../api/axios'

const AdminUsers = () => {

  const [users, setUsers] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState('')

  /* Fetch Users */

  useEffect(() => {

    fetchUsers()

  }, [])

  const fetchUsers = async () => {

    try {

      const res = await API.get(
        '/admin/users'
      )

      setUsers(
        Array.isArray(res.data)
          ? res.data
          : []
      )

    } catch (error) {

      console.log(error)

      alert(
        '❌ Failed To Load Users'
      )

    } finally {

      setLoading(false)
    }
  }

  /* Filter */

  const filteredUsers =
    users.filter((user) =>
      user.email
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )

  /* Role Color */

  const getRoleColor = (
    role
  ) => {

    switch (role) {

      case 'admin':
        return 'bg-red-500/20 text-red-400'

      case 'company_admin':
        return 'bg-cyan-500/20 text-cyan-400'

      case 'candidate':
        return 'bg-green-500/20 text-green-400'

      default:
        return 'bg-gray-500/20 text-gray-400'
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
              Users
            </h1>

            <p className="text-gray-400 mt-3">
              Manage all platform users 🚀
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
            placeholder="Search User Email..."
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
              Loading Users...
            </div>

          ) : filteredUsers.length === 0 ? (

            /* Empty */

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
                No Users Found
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
              lg:grid-cols-3
              gap-6
            "
            >

              {
                filteredUsers.map(
                  (user) => (

                    <div
                      key={user.id}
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

                      {/* Avatar */}

                      <div
                        className="
                        bg-cyan-500/10
                        w-16
                        h-16
                        flex
                        items-center
                        justify-center
                        rounded-2xl
                        mb-6
                      "
                      >

                        <UserCircle2
                          size={35}
                          className="text-cyan-400"
                        />

                      </div>

                      {/* Email */}

                      <div
                        className="
                        flex
                        items-center
                        gap-3
                        mb-5
                      "
                      >

                        <Mail
                          size={20}
                          className="text-cyan-400"
                        />

                        <h2
                          className="
                          text-lg
                          font-bold
                          text-white
                          break-all
                        "
                        >
                          {user.email}
                        </h2>

                      </div>

                      {/* Role */}

                      <div
                        className="
                        flex
                        items-center
                        gap-3
                      "
                      >

                        <ShieldCheck
                          size={20}
                          className="text-gray-400"
                        />

                        <span
                          className={`
                          px-4
                          py-2
                          rounded-2xl
                          font-bold
                          capitalize
                          ${getRoleColor(
                            user.role
                          )}
                        `}
                        >
                          {user.role}
                        </span>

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

export default AdminUsers