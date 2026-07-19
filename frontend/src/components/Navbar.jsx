import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { Globe } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

  const navigate = useNavigate()

  // ✅ get userData also
  const { token, setToken, userData } = useContext(AppContext)

  const [language, setLanguage] = useState("English")
  const [showLang, setShowLang] = useState(false)

  // ✅ logout
  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400'>

      {/* LOGO */}
      <img
        onClick={() => navigate('/')}
        className='w-54 cursor-pointer'
        src={assets.logo}
        alt="logo"
      />

      {/* MENU */}
      <ul className='flex items-start gap-5 font-medium'>
        <NavLink to='/'><li className='py-1'>HOME</li></NavLink>
        <NavLink to='/doctors'><li className='py-1'>DOCTORS</li></NavLink>
        <NavLink to='/about'><li className='py-1'>ABOUT</li></NavLink>
        <NavLink to='/contact'><li className='py-1'>CONTACT</li></NavLink>
      </ul>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-6'>

        {/* LANGUAGE */}
        <div className='relative'>
          <div
            onClick={() => setShowLang(!showLang)}
            className='flex items-center gap-2 cursor-pointer text-gray-700 hover:text-blue-600'
          >
            <Globe size={18} />
            <span>{language}</span>
          </div>

          {showLang && (
            <div className='absolute right-0 mt-3 w-40 bg-white border shadow-lg rounded-md z-50'>
              {["English", "हिंदी", "తెలుగు", "தமிழ்"].map(lang => (
                <p
                  key={lang}
                  onClick={() => {
                    setLanguage(lang)
                    setShowLang(false)
                  }}
                  className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
                >
                  {lang}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* PROFILE / LOGIN */}
        {token ? (
          <div className='relative group cursor-pointer'>

            {/* HEADER */}
            <div className='flex items-center gap-2'>
              <img
                className='w-9 h-9 rounded-full object-cover border'
                src={userData?.image || assets.profile_pic}
                alt="profile"
              />

              <div className='flex items-center gap-1'>
                <p className='text-sm font-medium'>
                  {userData?.name || "User"}
                </p>
                <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              </div>
            </div>

            {/* DROPDOWN */}
            <div className='absolute top-full right-0 hidden group-hover:block pt-3 z-50'>
              <div className='min-w-52 bg-white shadow-xl rounded-xl p-4 flex flex-col gap-3 border'>

                {/* USER INFO */}
                <div className='border-b pb-2'>
                  <p className='font-semibold text-gray-800'>
                    {userData?.name || "User Name"}
                  </p>
                  <p className='text-xs text-gray-500'>
                    {userData?.email || "user@email.com"}
                  </p>
                </div>

                {/* MENU */}
                <button
                  onClick={() => navigate('/my-profile')}
                  className='text-left hover:text-blue-600'
                >
                  My Profile
                </button>

                <button
                  onClick={() => navigate('/my-appointments')}
                  className='text-left hover:text-blue-600'
                >
                  My Appointments
                </button>

                {/* LOGOUT */}
                <button
                  onClick={logout}
                  className='text-left text-red-500 hover:text-red-600'
                >
                  Logout
                </button>

              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='bg-blue-500 px-4 py-2 text-white rounded-full hover:bg-blue-600'
          >
            Create Account
          </button>
        )}

      </div>
    </div>
  )
}

export default Navbar