import React, { useState, useEffect } from 'react'

const Manager = () => {
  const [form, setForm] = useState({ site: '', username: '', password: '' })
  const [passwordArray, setPasswordArray] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [editId, setEditId] = useState(null)
  const [visibleRowId, setVisibleRowId] = useState(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('passwords')
    if (saved) {
      try {
        setPasswordArray(JSON.parse(saved))
      } catch (err) {
        console.log('Error reading passwords from localStorage', err)
      }
    }
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => {
      setToast('')
    }, 2000)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const savePassword = (e) => {
    e.preventDefault()

    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      showToast('Please fill all the fields!')
      return
    }

    if (editId) {
      const updated = passwordArray.map((item) =>
        item.id === editId ? { ...form, id: editId } : item
      )
      setPasswordArray(updated)
      localStorage.setItem('passwords', JSON.stringify(updated))
      setEditId(null)
      setForm({ site: '', username: '', password: '' })
      showToast('Password updated!')
    } else {
      const newEntry = {
        ...form,
        id: Date.now().toString()
      }
      const updated = [...passwordArray, newEntry]
      setPasswordArray(updated)
      localStorage.setItem('passwords', JSON.stringify(updated))
      setForm({ site: '', username: '', password: '' })
      showToast('Password saved!')
    }
  }

  const deletePassword = (id) => {
    const ok = window.confirm('Do you really want to delete this password?')
    if (ok) {
      const updated = passwordArray.filter((item) => item.id !== id)
      setPasswordArray(updated)
      localStorage.setItem('passwords', JSON.stringify(updated))
      if (editId === id) {
        setEditId(null)
        setForm({ site: '', username: '', password: '' })
      }
      showToast('Password deleted!')
    }
  }

  const editPassword = (id) => {
    const item = passwordArray.find((p) => p.id === id)
    if (item) {
      setForm({
        site: item.site,
        username: item.username,
        password: item.password
      })
      setEditId(id)
    }
  }

  const cancelEdit = () => {
    setEditId(null)
    setForm({ site: '', username: '', password: '' })
  }

  const copyText = (text) => {
    navigator.clipboard.writeText(text)
    showToast('Copied to clipboard!')
  }

  return (
    <>
      {toast && (
        <div className='fixed top-16 right-4 z-50 bg-slate-800 text-white px-4 py-2 rounded-md shadow-md border border-green-500 text-sm'>
          {toast}
        </div>
      )}

      <div className='bg-green-50 min-h-[85vh] py-6 px-4'>
        <div className='max-w-4xl mx-auto'>
          <h1 className='text-4xl font-bold text-center'>
            <span className='text-green-500'>&lt;</span>
            <span>Pass</span>
            <span className='text-green-500'>OP/&gt;</span>
          </h1>
          <p className='text-green-900 text-lg text-center mb-6'>
            Your own Password Manager
          </p>

          <form onSubmit={savePassword} className='flex flex-col gap-5 items-center'>
            <input
              value={form.site}
              onChange={handleChange}
              placeholder='Enter website URL'
              className='rounded-full border border-green-500 w-full p-4 py-1.5 bg-white outline-none focus:ring-2 focus:ring-green-400'
              type='text'
              name='site'
              id='site'
            />

            <div className='flex flex-col md:flex-row w-full justify-between gap-5'>
              <input
                value={form.username}
                onChange={handleChange}
                placeholder='Enter Username'
                className='rounded-full border border-green-500 w-full p-4 py-1.5 bg-white outline-none focus:ring-2 focus:ring-green-400'
                type='text'
                name='username'
                id='username'
              />

              <div className='relative w-full'>
                <input
                  value={form.password}
                  onChange={handleChange}
                  placeholder='Enter Password'
                  className='rounded-full border border-green-500 w-full p-4 py-1.5 pr-10 bg-white outline-none focus:ring-2 focus:ring-green-400'
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  id='password'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-2 cursor-pointer text-gray-600 hover:text-black'
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                      <path d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94' />
                      <path d='M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19' />
                      <line x1='1' y1='1' x2='23' y2='23' />
                    </svg>
                  ) : (
                    <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                      <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className='flex gap-3 items-center'>
              <button
                type='submit'
                className='flex justify-center items-center gap-2 bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900 font-medium cursor-pointer'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                  <path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z' />
                  <polyline points='17 21 17 13 7 13 7 21' />
                  <polyline points='7 3 7 8 15 8' />
                </svg>
                {editId ? 'Update' : 'Save'}
              </button>

              {editId && (
                <button
                  type='button'
                  onClick={cancelEdit}
                  className='bg-gray-200 hover:bg-gray-300 rounded-full px-5 py-2 border border-gray-500 text-sm cursor-pointer'
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className='passwords mt-8'>
            <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>

            {passwordArray.length === 0 ? (
              <div className='text-gray-600'>No passwords to show</div>
            ) : (
              <div className='overflow-x-auto'>
                <table className='table-auto w-full rounded-md overflow-hidden mb-10'>
                  <thead className='bg-green-800 text-white'>
                    <tr>
                      <th className='py-2 px-3 text-center'>Site</th>
                      <th className='py-2 px-3 text-center'>Username</th>
                      <th className='py-2 px-3 text-center'>Password</th>
                      <th className='py-2 px-3 text-center'>Actions</th>
                    </tr>
                  </thead>
                  <tbody className='bg-green-100'>
                    {passwordArray.map((item) => (
                      <tr key={item.id} className='border-b border-white'>
                        <td className='py-2 px-3 text-center'>
                          <div className='flex items-center justify-center gap-2'>
                            <a
                              href={
                                item.site.startsWith('http://') || item.site.startsWith('https://')
                                  ? item.site
                                  : `https://${item.site}`
                              }
                              target='_blank'
                              rel='noreferrer'
                              className='hover:underline text-slate-800'
                            >
                              {item.site}
                            </a>
                            <button
                              type='button'
                              onClick={() => copyText(item.site)}
                              className='cursor-pointer text-gray-700 hover:text-black'
                              title='Copy site'
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
                                <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
                              </svg>
                            </button>
                          </div>
                        </td>

                        <td className='py-2 px-3 text-center'>
                          <div className='flex items-center justify-center gap-2'>
                            <span>{item.username}</span>
                            <button
                              type='button'
                              onClick={() => copyText(item.username)}
                              className='cursor-pointer text-gray-700 hover:text-black'
                              title='Copy username'
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
                                <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
                              </svg>
                            </button>
                          </div>
                        </td>

                        <td className='py-2 px-3 text-center'>
                          <div className='flex items-center justify-center gap-2'>
                            <span>
                              {visibleRowId === item.id
                                ? item.password
                                : '•'.repeat(item.password.length)}
                            </span>
                            <button
                              type='button'
                              onClick={() =>
                                setVisibleRowId(visibleRowId === item.id ? null : item.id)
                              }
                              className='cursor-pointer text-gray-700 hover:text-black'
                              title={visibleRowId === item.id ? 'Hide' : 'Show'}
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                                <circle cx='12' cy='12' r='3' />
                              </svg>
                            </button>
                            <button
                              type='button'
                              onClick={() => copyText(item.password)}
                              className='cursor-pointer text-gray-700 hover:text-black'
                              title='Copy password'
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
                                <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
                              </svg>
                            </button>
                          </div>
                        </td>

                        <td className='py-2 px-3 text-center'>
                          <div className='flex items-center justify-center gap-3'>
                            <button
                              type='button'
                              onClick={() => editPassword(item.id)}
                              className='cursor-pointer text-slate-700 hover:text-green-700'
                              title='Edit'
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
                                <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
                              </svg>
                            </button>
                            <button
                              type='button'
                              onClick={() => deletePassword(item.id)}
                              className='cursor-pointer text-slate-700 hover:text-red-600'
                              title='Delete'
                            >
                              <svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                <polyline points='3 6 5 6 21 6' />
                                <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Manager
