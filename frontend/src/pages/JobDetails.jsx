import { useEffect, useState } from 'react'

import { useParams } from 'react-router-dom'

import {
  Briefcase,
  MapPin,
  IndianRupee,
  Upload,
  FileText,
  CheckCircle,
} from 'lucide-react'

import API from '../api/axios'

const JobDetails = () => {

  const { id } = useParams()

  const [job, setJob] =
    useState(null)

  const [resume, setResume] =
    useState(null)

  const [loading, setLoading] =
    useState(false)

  /* Fetch Job */

  useEffect(() => {

    fetchJob()

  }, [])

  const fetchJob = async () => {

    try {

      const res = await API.get(
        `/jobs/${id}`
      )

      setJob(res.data)

    } catch (error) {

      console.log(error)

      alert(
        '❌ Failed To Load Job'
      )
    }
  }

  /* Apply Job */

  const applyJob = async () => {

    if (!resume) {

      alert('Upload Resume')

      return
    }

    setLoading(true)

    try {

      const formData =
        new FormData()

      formData.append(
        'resume',
        resume
      )

      await API.post(
        `/applications/apply/${id}`,
        formData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data',
          },
        }
      )

      alert(
        '🎉 Applied Successfully'
      )

      setResume(null)

    } catch (error) {

      console.log(error)

      alert(
        error?.response?.data?.message ||
        '❌ Failed To Apply'
      )

    } finally {

      setLoading(false)
    }
  }

  /* Loading */

  if (!job) {

    return (

      <div
        className="
        min-h-screen
        bg-black
        flex
        justify-center
        items-center
        text-white
        text-3xl
      "
      >
        Loading Job...
      </div>

    )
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
        max-w-5xl
        mx-auto
        bg-white/5
        border
        border-white/10
        backdrop-blur-2xl
        rounded-3xl
        p-10
        shadow-[0_0_40px_rgba(0,255,255,0.15)]
      "
      >

        {/* Top */}

        <div
          className="
          flex
          justify-between
          items-start
          flex-wrap
          gap-6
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
              mb-6
            "
            >

              <Briefcase
                size={22}
                className="text-cyan-400"
              />

              <span
                className="
                text-cyan-300
                font-semibold
              "
              >
                Job Opening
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
              {job.title}
            </h1>

          </div>

          {/* Icon */}

          <div
            className="
            bg-cyan-500/10
            p-5
            rounded-3xl
          "
          >

            <Briefcase
              size={50}
              className="text-cyan-400"
            />

          </div>

        </div>

        {/* Description */}

        <div
          className="
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-8
          mb-8
        "
        >

          <h2
            className="
            text-3xl
            font-bold
            mb-5
          "
          >
            Job Description
          </h2>

          <p
            className="
            text-gray-300
            leading-8
            text-lg
          "
          >
            {job.description}
          </p>

        </div>

        {/* Details */}

        <div
          className="
          grid
          md:grid-cols-2
          gap-6
          mb-10
        "
        >

          {/* Location */}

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
              gap-4
            "
            >

              <div
                className="
                bg-cyan-500/10
                p-4
                rounded-2xl
              "
              >

                <MapPin
                  size={28}
                  className="text-cyan-400"
                />

              </div>

              <div>

                <p className="text-gray-400">
                  Location
                </p>

                <h3
                  className="
                  text-2xl
                  font-bold
                  mt-1
                "
                >
                  {job.location}
                </h3>

              </div>

            </div>

          </div>

          {/* Salary */}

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
              gap-4
            "
            >

              <div
                className="
                bg-green-500/10
                p-4
                rounded-2xl
              "
              >

                <IndianRupee
                  size={28}
                  className="text-green-400"
                />

              </div>

              <div>

                <p className="text-gray-400">
                  Salary
                </p>

                <h3
                  className="
                  text-2xl
                  font-bold
                  mt-1
                  text-green-400
                "
                >
                  {job.salary_range}
                </h3>

              </div>

            </div>

          </div>

        </div>

        {/* Resume Upload */}

        <div
          className="
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-8
        "
        >

          <h2
            className="
            text-3xl
            font-bold
            mb-8
          "
          >
            Apply For Job
          </h2>

          {/* Upload */}

          <label
            className="
            flex
            flex-col
            items-center
            justify-center
            border-2
            border-dashed
            border-cyan-400/30
            rounded-3xl
            p-10
            cursor-pointer
            hover:bg-cyan-500/5
            transition
          "
          >

            <Upload
              size={45}
              className="
              text-cyan-400
              mb-5
            "
            />

            <p
              className="
              text-xl
              font-semibold
            "
            >
              Upload Resume (PDF)
            </p>

            <p className="text-gray-400 mt-2">
              Click here to upload your file
            </p>

            <input
              type="file"
              accept="application/pdf"
              onChange={(e) =>
                setResume(
                  e.target.files[0]
                )
              }
              className="hidden"
            />

          </label>

          {/* File */}

          {
            resume && (

              <div
                className="
                mt-6
                bg-cyan-500/10
                border
                border-cyan-400/20
                rounded-2xl
                px-5
                py-4
                flex
                items-center
                gap-4
              "
              >

                <FileText
                  size={24}
                  className="text-cyan-400"
                />

                <span className="font-semibold">
                  {resume.name}
                </span>

              </div>

            )
          }

          {/* Button */}

          <button
            onClick={applyJob}
            disabled={loading}
            className="
            w-full
            mt-8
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

            <CheckCircle size={24} />

            {
              loading
                ? 'Applying...'
                : 'Apply Job'
            }

          </button>

        </div>

      </div>

    </div>
  )
}

export default JobDetails