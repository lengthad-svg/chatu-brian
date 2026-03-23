import axios from 'axios'
import React, { useState } from 'react'


const Addproduct = () => {
    const [productName, setProductName] = useState("")
  const [description, setDescription] = useState("")
  const [cost, setCost] = useState("")
  const [productPhoto, setProductPhoto] = useState("")
  const [loading, setLoading] = useState ("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const submit = async (e) => {
    e.preventDefault()
    setLoading("Please wait.....")
    try {
      const data = new FormData()
      data.append("product_name", productName)
      data.append("product_description", description)
      data.append("product_cost", cost)
      data.append("product_photo", productPhoto)

      const response = await axios.post("http://brianchatu.alwaysdata.net/api/add_product", data)
      setLoading("")
      setSuccess(response.data.Message)

      setProductName("")
      setDescription("")
      setCost("")
      setProductPhoto("")
    } catch (error) {
      setLoading("")

      setError(error.message)
      
    }

  }


  return (
     <div className='row mt-5 justify-content-center'>
      <div className='col-md-6 col-lg-5 card shadow p-5'>
        <h2 className='text-center mb-4'>Add New Product</h2>
        <form onSubmit={submit}>
            {loading && <div className='text-center mb-3'>{loading}</div>}
            {error && <div className='alert alert-danger'>{error}</div>}
            {success && <div className='alert alert-success'>{success}</div>}
          
          <div className='mb-3'>
            <input type="text" placeholder='Product Name' className='form-control' value={productName} onChange={(e) => setProductName(e.target.value)} required /> 
          </div>
          
          <div className='mb-3'>
            <textarea placeholder='Description' className='form-control' value={description} onChange={(e) => setDescription(e.target.value)} rows="3" required></textarea>
          </div>
          
          <div className='mb-3'>
            <input type="number" className='form-control' placeholder='Cost (Ksh)' value={cost} onChange={(e) => setCost(e.target.value)} required />
          </div>
          
          <div className='mb-4'>
            <input type="file" className='form-control' accept='image/*' onChange={(e) => setProductPhoto(e.target.files[0])} required /> 
          </div>
          
          <button type="submit" className='btn btn-primary w-100 py-2'>Add Product</button>
        </form>
      </div>
    </div>
  )
}

export default Addproduct