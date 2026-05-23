import { useState } from 'react'

import {
  Briefcase,
  MapPin,
  FileText,
  IndianRupee,
  Sparkles,
} from 'lucide-react'

import API from '../api/axios'

const PostJob = () => {

  const [loading, setLoading] =
    useState(false)

  const [form, setForm] =
    useState({
      title: '',
      description: '',
      location: '',
      salary_range: '',
    })

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)

    try {

      await API.post(
        '/jobs/create',
        form
      )

      alert(
        '🎉 Job Created Successfully'
      )

      setForm({
        title: '',
        description: '',
        location: '',
        salary_range: '',
      })

    } catch (error) {

      console.log(error)

      alert(
        error?.response?.data?.detail ||
        '❌ Failed to Create Job'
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
      relative
      overflow-hidden
    "
    >

      {/* Glow Effects */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 blur-3xl rounded-full"></div>

      </div>

      {/* Card */}

      <form
        onSubmit={handleSubmit}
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

            <Briefcase
              size={45}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Heading */}

        <h1
          className="
          text-5xl
          font-extrabold
          text-center
          bg-gradient-to-r
          from-cyan-400
          to-blue-500
          bg-clip-text
          text-transparent
          mb-3
        "
        >
          Create Job
        </h1>

        <p
          className="
          text-center
          text-gray-400
          mb-10
        "
        >
          Hire the best talent faster 🚀
        </p>

        {/* Job Title */}

        <div className="mb-7">

          <label
            className="
            block
            mb-3
            text-lg
            font-semibold
            text-gray-300
          "
          >
            Job Title
          </label>

          <div
            className="
            flex
            items-center
            bg-white/5
            border
            border-gray-700
            rounded-2xl
            px-5
            focus-within:border-cyan-400
            transition
          "
          >

            <Briefcase
              size={22}
              className="text-cyan-400"
            />

            <input
              type="text"
              name="title"
              placeholder="Frontend Developer"
              value={form.title}
              onChange={handleChange}
              className="
              w-full
              bg-transparent
              outline-none
              px-4
              py-5
              text-white
              placeholder-gray-500
            "
              required
            />

          </div>

        </div>

        {/* Description */}

        <div className="mb-7">

          <label
            className="
            block
            mb-3
            text-lg
            font-semibold
            text-gray-300
          "
          >
            Job Description
          </label>

          <div
            className="
            flex
            bg-white/5
            border
            border-gray-700
            rounded-2xl
            px-5
            py-4
            focus-within:border-cyan-400
            transition
          "
          >

            <FileText
              size={22}
              className="
              text-cyan-400
              mt-1
            "
            />

            <textarea
              name="description"
              placeholder="Enter Job Description"
              value={form.description}
              onChange={handleChange}
              rows="6"
              className="
              w-full
              bg-transparent
              outline-none
              px-4
              text-white
              placeholder-gray-500
              resize-none
            "
              required
            />

          </div>

        </div>

        {/* Two Columns */}

        <div
          className="
          grid
          md:grid-cols-2
          gap-6
          mb-8
        "
        >

          {/* Location */}

          <div>

            <label
              className="
              block
              mb-3
              text-lg
              font-semibold
              text-gray-300
            "
            >
              Location
            </label>

            <div
              className="
              flex
              items-center
              bg-white/5
              border
              border-gray-700
              rounded-2xl
              px-5
              focus-within:border-cyan-400
              transition
            "
            >

              <MapPin
                size={22}
                className="text-cyan-400"
              />

              <input
                type="text"
                name="location"
                placeholder="Chennai"
                value={form.location}
                onChange={handleChange}
                className="
                w-full
                bg-transparent
                outline-none
                px-4
                py-5
                text-white
                placeholder-gray-500
              "
                required
              />

            </div>

          </div>

          {/* Salary */}

          <div>

            <label
              className="
              block
              mb-3
              text-lg
              font-semibold
              text-gray-300
            "
            >
              Salary Range
            </label>

            <div
              className="
              flex
              items-center
              bg-white/5
              border
              border-gray-700
              rounded-2xl
              px-5
              focus-within:border-cyan-400
              transition
            "
            >

              <IndianRupee
                size={22}
                className="text-cyan-400"
              />

              <input
                type="text"
                name="salary_range"
                placeholder="5 LPA - 10 LPA"
                value={form.salary_range}
                onChange={handleChange}
                className="
                w-full
                bg-transparent
                outline-none
                px-4
                py-5
                text-white
                placeholder-gray-500
              "
                required
              />

            </div>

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

          <Sparkles size={22} />

          {
            loading
              ? 'Creating Job...'
              : 'Create Job'
          }

        </button>

      </form>

    </div>
  )
}

export default PostJob