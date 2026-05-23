import { useState } from 'react'

import {
  Link,
} from 'react-router-dom'

import {
  Mail,
  Lock,
  LogIn,
  Eye,
  EyeOff,
} from 'lucide-react'

import API from '../api/axios'

const Login = () => {

  const [showPassword, setShowPassword] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [form, setForm] =
    useState({
      email: '',
      password: '',
    })

  /* Handle Input */

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    })
  }

  /* Handle Login */

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    try {

      /* Clear Old Data */

      localStorage.clear()

      /* Login API */

      const res = await API.post(
        '/auth/login',
        form
      )

      console.log(
        'Login Response:',
        res.data
      )

      /* Save Token */

      const token =
        res.data.access_token

      localStorage.setItem(
        'token',
        token
      )

      /* Decode JWT */

      const payload =
        JSON.parse(
          atob(
            token.split('.')[1]
          )
        )

      console.log(
        'Payload:',
        payload
      )

      /* Save User */

      localStorage.setItem(
        'user',
        JSON.stringify(payload)
      )

      alert(
        '🎉 Login Successful'
      )

      /* Redirect + Refresh */

      if (
        payload.role ===
        'candidate'
      ) {

        window.location.href =
          '/candidate-dashboard'

      } else if (
        payload.role ===
        'company_admin'
      ) {

        window.location.href =
          '/company-dashboard'

      } else if (
        payload.role ===
        'admin'
      ) {

        window.location.href =
          '/admin-dashboard'
      }

    } catch (error) {

      console.log(error)

      alert(
        error?.response?.data?.message ||
        '❌ Login Failed'
      )

    } finally {

      setLoading(false)
    }
  }

  return (

    <div
      className="
      min-h-screen
      flex
      justify-center
      items-center
      px-4
      py-10
      bg-black
      relative
      overflow-hidden
    "
    >

      {/* Background Glow */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      </div>

      {/* Login Card */}

      <form
        onSubmit={handleSubmit}
        className="
        relative
        z-10
        w-full
        max-w-md
        bg-white/5
        backdrop-blur-2xl
        border
        border-white/10
        shadow-[0_0_40px_rgba(0,255,255,0.15)]
        rounded-3xl
        p-8
        text-white
      "
      >

        {/* Icon */}

        <div className="flex justify-center mb-6">

          <div
            className="
            bg-cyan-500/10
            border
            border-cyan-400/20
            p-5
            rounded-full
          "
          >

            <LogIn
              size={40}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Heading */}

        <h2
          className="
          text-4xl
          font-extrabold
          text-center
          mb-2
        "
        >
          Welcome Back
        </h2>

        <p
          className="
          text-center
          text-gray-400
          mb-8
        "
        >
          Login to continue 🚀
        </p>

        {/* Email */}

        <div className="mb-5">

          <label
            className="
            block
            mb-2
            text-sm
            text-gray-300
          "
          >
            Email Address
          </label>

          <div
            className="
            flex
            items-center
            bg-white/5
            border
            border-gray-700
            rounded-2xl
            px-4
          "
          >

            <Mail
              size={20}
              className="text-cyan-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="
              w-full
              bg-transparent
              outline-none
              px-3
              py-4
              text-white
              placeholder-gray-500
            "
              required
            />

          </div>

        </div>

        {/* Password */}

        <div className="mb-7">

          <label
            className="
            block
            mb-2
            text-sm
            text-gray-300
          "
          >
            Password
          </label>

          <div
            className="
            flex
            items-center
            bg-white/5
            border
            border-gray-700
            rounded-2xl
            px-4
          "
          >

            <Lock
              size={20}
              className="text-cyan-400"
            />

            <input
              type={
                showPassword
                  ? 'text'
                  : 'password'
              }
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="
              w-full
              bg-transparent
              outline-none
              px-3
              py-4
              text-white
              placeholder-gray-500
            "
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >

              {
                showPassword
                  ? (
                    <EyeOff
                      size={20}
                      className="text-cyan-400"
                    />
                  )
                  : (
                    <Eye
                      size={20}
                      className="text-cyan-400"
                    />
                  )
              }

            </button>

          </div>

        </div>

        {/* Button */}

        <button
          type="submit"
          disabled={loading}
          className="
          w-full
          bg-cyan-400
          hover:bg-cyan-300
          text-black
          font-bold
          py-4
          rounded-2xl
          transition-all
          duration-300
          hover:scale-[1.02]
          shadow-lg
          shadow-cyan-500/30
        "
        >

          {
            loading
              ? 'Logging In...'
              : 'Login Now'
          }

        </button>

        {/* Footer */}

        <p
          className="
          text-center
          text-gray-400
          mt-6
        "
        >

          Don&apos;t have an account?

          <Link
            to="/register"
            className="
            ml-2
            text-cyan-400
            font-semibold
          "
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  )
}

export default Login