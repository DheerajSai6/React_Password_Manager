import { useState, useEffect } from 'react'
import './App.css'
import { SecurityPasswordIcon, ViewIcon, ViewOffSlashIcon } from 'hugeicons-react'
import Navbar from './Components/Navbar'
import { height } from '@fortawesome/free-brands-svg-icons/fa11ty'

function App() {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])

  useEffect(() => {
    let passwords = localStorage.getItem('passwords')
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const savePassword = () => {
    if (!form.site || !form.username || !form.password) {
      alert('Please fill in all fields')
      return
    }
    const newPasswordArray = [...passwordArray, form]
    setPasswordArray(newPasswordArray)
    localStorage.setItem('passwords', JSON.stringify(newPasswordArray))

    setForm({ site: "", username: "", password: "" })
    setShowPassword(false)

    console.log(newPasswordArray)
  }

  // State to track which password rows are visible
  const [visibleRows, setVisibleRows] = useState([]);

  const togglePasswordVisibility = (index) => {
    setVisibleRows((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <>
      <div className="Container">
        <Navbar />

        <div className="inputSection">
          <h2>
            <span className='colorGreen'>&lt;</span>Pass
            <span className='colorGreen'>op</span>
            <span className='colorGreen'>&gt;</span>
          </h2>
          <p>Your Password Manager</p>

          <input style={{height:"45px"}}
            value={form.site}
            onChange={handleChange}
            id="site"
            type="text"
            name="site"
            placeholder="Enter your site url"
          />

          <div className="inputs">
            <input
              value={form.username}
              onChange={handleChange}
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
            />

            <div className="passwordWrapper">
              <input
                value={form.password}
                onChange={handleChange}
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
              />
              {showPassword ? (
                <ViewOffSlashIcon
                  className="viewIconInside"
                  onClick={() => setShowPassword(false)}
                  style={{ cursor: "pointer" }}
                />
              ) : (
                <ViewIcon
                  className="viewIconInside"
                  onClick={() => setShowPassword(true)}
                  style={{ cursor: "pointer" }}
                />
              )}
            </div>
          </div>

          <button className="saveme" onClick={savePassword}>
            Save <SecurityPasswordIcon className="savemeicon" />
          </button>
        </div>

        <div className="passwords">
          <h1>Your Saved Passwords</h1>
          <div className="table-container">
            {passwordArray.length === 0 ? (
              <div className="empty-state">
                <p>No passwords saved yet. Add your first password above!</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Site</th>
                    <th>Username</th>
                    <th>Password</th>
                  </tr>
                </thead>
                <tbody>
                  {passwordArray.map((password, index) => (
                    <tr key={index}>
                      <td>{password.site}</td>
                      <td>{password.username}</td>
                      <td style={{ position: 'relative' }}>
                        {visibleRows.includes(index)
                          ? password.password
                          : "*".repeat(password.password.length)}
                        {visibleRows.includes(index) ? (
                          <ViewOffSlashIcon
                            className="viewIconInside"
                            style={{ cursor: "pointer", marginLeft: 8 }}
                            onClick={() => togglePasswordVisibility(index)}
                          />
                        ) : (
                          <ViewIcon
                            className="viewIconInside"
                            style={{ cursor: "pointer", marginLeft: 8 }}
                            onClick={() => togglePasswordVisibility(index)}
                          />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default App