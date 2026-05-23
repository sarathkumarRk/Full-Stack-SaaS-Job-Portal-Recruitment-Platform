import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'

import Jobs from '../pages/Jobs'
import JobDetails from '../pages/JobDetails'

import CandidateDashboard from '../pages/CandidateDashboard'
import CompanyDashboard from '../pages/CompanyDashboard'
import AdminDashboard from '../pages/AdminDashboard'

import PostJob from '../pages/PostJob'
import Applicants from '../pages/Applicants'

import Profile from '../pages/Profile'
import ProfileHistory from '../pages/ProfileHistory'

import CreateCompany from '../pages/CreateCompany'

import AdminCompanies from '../pages/AdminCompanies'
import AdminJobs from '../pages/AdminJobs'
import AdminUsers from '../pages/AdminUsers'

import NotFound from '../pages/NotFound'

import ProtectedRoute from '../components/ProtectedRoute'
import RoleRoute from '../components/RoleRoute'

const AppRoutes = () => {

  return (
    <Routes>

      {/* Public Routes */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/jobs"
        element={<Jobs />}
      />

      <Route
        path="/jobs/:id"
        element={<JobDetails />}
      />

      {/* Candidate Routes */}

      <Route
        path="/candidate-dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute role="candidate">
              <CandidateDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <RoleRoute role="candidate">
              <Profile />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile-history"
        element={
          <ProtectedRoute>
            <RoleRoute role="candidate">
              <ProfileHistory />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Company Routes */}

      <Route
        path="/company-dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute role="company_admin">
              <CompanyDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-company"
        element={
          <ProtectedRoute>
            <RoleRoute role="company_admin">
              <CreateCompany />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/post-job"
        element={
          <ProtectedRoute>
            <RoleRoute role="company_admin">
              <PostJob />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/applicants"
        element={
          <ProtectedRoute>
            <RoleRoute role="company_admin">
              <Applicants />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}

      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute role="admin">
              <AdminDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/companies"
        element={
          <ProtectedRoute>
            <RoleRoute role="admin">
              <AdminCompanies />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/jobs"
        element={
          <ProtectedRoute>
            <RoleRoute role="admin">
              <AdminJobs />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <RoleRoute role="admin">
              <AdminUsers />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Not Found */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  )
}

export default AppRoutes