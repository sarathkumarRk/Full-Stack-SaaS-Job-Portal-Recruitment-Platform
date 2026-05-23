import { useEffect, useState } from 'react'

import {
  UserCircle2,
  Code2,
  Briefcase,
  Save,
  Sparkles,
} from 'lucide-react'

import API from '../api/axios'

const Profile = () => {

  const [loading, setLoading] =
    useState(false)

  const [profile, setProfile] =
    useState({
      skills: '',
      experience: '',
    })

  /* Fetch Profile */

  useEffect(() => {

    fetchProfile()

  }, [])

  const fetchProfile =
    async () => {

      try {

        const res = await API.get(
          '/candidate/profile'
        )

        if (res.data) {

          setProfile({
            skills:
              res.data.skills || '',
            experience:
              res.data.experience || '',
          })
        }

      } catch (error) {

        console.log(error)
      }
    }

  /* Input */

  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]:
        e.target.value,
    })
  }

  /* Submit */

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    try {

      await API.post(
        '/candidate/profile',
        profile
      )

      alert(
        '🎉 Profile Saved Successfully'
      )

    } catch (error) {

      console.log(error)

      alert(
        error?.response?.data?.message ||
        '❌ Failed To Save Profile'
      )

    } finally {

      setLoading(false)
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
      flex
      justify-center
      items-center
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

      {/* Main Card */}

      <div
        className="
        relative
        z-10
        w-full
        max-w-4xl
        bg-white/5
        border
        border-white/10
        backdrop-blur-2xl
        rounded-3xl
        p-10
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
                Candidate Profile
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
              My Profile
            </h1>

            <p className="text-gray-400 mt-4">
              Showcase your skills & experience 🚀
            </p>

          </div>

          {/* Avatar */}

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

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* Skills */}

          <div>

            <label
              className="
              flex
              items-center
              gap-3
              text-xl
              font-bold
              mb-4
            "
            >

              <Code2
                size={24}
                className="text-cyan-400"
              />

              Skills

            </label>

            <textarea
              name="skills"
              rows="5"
              value={profile.skills}
              onChange={handleChange}
              placeholder="React, FastAPI, SQL, Tailwind CSS..."
              className="
              w-full
              bg-white/5
              border
              border-gray-700
              rounded-3xl
              p-5
              outline-none
              focus:border-cyan-400
              text-white
              placeholder-gray-500
              resize-none
            "
            />

          </div>

          {/* Experience */}

          <div>

            <label
              className="
              flex
              items-center
              gap-3
              text-xl
              font-bold
              mb-4
            "
            >

              <Briefcase
                size={24}
                className="text-cyan-400"
              />

              Experience

            </label>

            <textarea
              name="experience"
              rows="5"
              value={profile.experience}
              onChange={handleChange}
              placeholder="2 Years Experience in Full Stack Development..."
              className="
              w-full
              bg-white/5
              border
              border-gray-700
              rounded-3xl
              p-5
              outline-none
              focus:border-cyan-400
              text-white
              placeholder-gray-500
              resize-none
            "
            />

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
            py-5
            rounded-2xl
            transition-all
            duration-300
            hover:scale-[1.02]
            shadow-lg
            shadow-cyan-500/30
            disabled:opacity-70
            flex
            justify-center
            items-center
            gap-3
          "
          >

            <Save size={24} />

            {
              loading
                ? 'Saving Profile...'
                : 'Save Profile'
            }

          </button>

        </form>

      </div>

    </div>
  )
}

export default Profile