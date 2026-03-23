import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  // Function to host data to the database
  const submit = async (e) => {
    // Prevent the default behaviour of form reloading
    e.preventDefault()
    // Updating the loading message
    setLoading("Please wait as we log you in")
    // Uploading data to the database
    try {
      // Adding user inputs to te variable data
      const data = new FormData()
      data.append("email", email)
      data.append("password", password)
      // connecting to the backend
      const response = await axios.post("http://brianchatu.alwaysdata.net/api/signin", data)
      // Updating the loading message to empty
      setLoading("")
      // Checking if a user exists
      if (response.data.user) {
        // Adding the user in the browser local storage
        localStorage.setItem("user", JSON.stringify(response.data.user))
        // Redirecting the user to the landing page
        navigate("/")
      }
      else {
        // When the user inputs wrong email or password
        setError(response.data.Message)
      }
      
      
    } catch (error) {
      // Making loading empty
      setLoading("")
      // Updating the error message
      setError(error.response.data.message)
      
    }

  }

  return (
    <div className='row mt-5 justify-content-center'>
      <div className='col-md-5 col-lg-4 card shadow p-5'>
        <h2 className='text-center mb-4'>Sign In</h2>
        <form onSubmit={submit}>
          {error && <div className='alert alert-danger'>{error}</div>}
          {loading && <div className='text-center mb-3'>{loading}</div>}
          
          <div className='mb-4'>
            <input type="email" placeholder='Email address' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)} required /> 
          </div>
          <div className='mb-4'>
            <input type="password" placeholder='Password' className='form-control' value={password} onChange={(e) => setPassword(e.target.value)} required /> 
          </div>
          
          <button type="submit" className='btn btn-primary w-100 py-2'>Sign In</button>
        </form>
      </div>
    </div>
  )
}

export default Signin