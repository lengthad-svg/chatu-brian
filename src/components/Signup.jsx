import { useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

const Signup = () => {
   // Adding the states for each input
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [tel, setTel] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // Function to post data in the database
    const submit = async (e) => {
        // preventing default reloading behaviour of the form
        e.preventDefault()
        // updating the loading message
        setLoading("please wait as we upload your data!")
        // Posting user inputs to the database
        try {
            // Storing user inputs into a data variable
            const data = new FormData()
            data.append("username", username)
            data.append("email", email)
            data.append("password", password)
            data.append("phone", tel)

            // posting the data to the database
            const response = await axios.post("http://brianchatu.alwaysdata.net/api/signup", data)
            // Updating loadin message to empty
            setLoading("")
            //   Updating success  message
            setSuccess(response.data.Success)
            // Clearing the inputs
            setUsername("")
            setEmail("")
            setPassword("")
            setTel("")
        } catch (error) {
            // Updating loading message to empty
            setLoading("")
            // Updating the error message
            setError(error.message)
        }
    }

    return (
    <div className='row mt-5 justify-content-center'>
      <div className='col-md-5 col-lg-4 card shadow p-5 '>
        <h2 className='text-center mb-4'>Create an Account</h2>
        <form onSubmit={submit}>
          {loading && <div className='text-center mb-3'>{loading}</div>}
          {success && <div className='alert alert-success'>{success}</div>}
          {error && <div className='alert alert-danger'>{error}</div>}
          
          <div className='mb-3'>
            <input type="text" placeholder='Full Name' className='form-control' value={username} onChange={(e) => setUsername(e.target.value)} required /> 
          </div>
          
          <div className='mb-3'>
            <input type="email" placeholder='Email address' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)} required /> 
          </div>

          <div className='mb-3'>
            <input type="password" placeholder='Password' className='form-control' value={password} onChange={(e) => setPassword(e.target.value)} required /> 
          </div>

          <div className='mb-4'>
            <input type="tel" placeholder='Phone number' className='form-control' value={tel} onChange={(e) => setTel(e.target.value)} required />
          </div>

          <button type='submit' className='btn btn-primary w-100 py-2'>Sign Up</button>
        </form>
      </div>
    </div>

    )
}

export default Signup