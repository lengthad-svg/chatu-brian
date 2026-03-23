import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'


const Makepayment = () => {
 const [phone, setPhone] = useState ("")
    const [message, setMessage] = useState ("")
    const [error, setError] = useState ("")
    const {product} = useLocation().state || {}
    const img_url = "http://brianchatu.alwaysdata.net/static/images/"

    // Function to make payment
    const submit = async (e) => {
        // preventing the default loading
        e.preventDefault()
        // Updating loading message
        setMessage("Please wait as we process....")
        // Attatching user inputs to the data variable
        const data = new FormData()
        data.append("phone", phone)
        data.append ("amount", product.product_cost)
        // connecting to the database
        try {
          const response = await axios.post ("http://brianchatu.alwaysdata.net/api/mpesa_payment", data)  
          setMessage("Please complete payment on your phone")
        } catch (error) {
            setError(error.message)
        }
    

    }

  return (
    <div className='row justify-content-center'>
        <h1>Make payment - Lipa na Mpesa</h1>
        <div className='col-md-6 justify-content-center mb-4'>
            <div className='card shadow'>
        {/* Binding the product information tp makepayment page */}
        <img src={img_url + product.product_photo} alt="" />
        <div className='card-body p-3'>
        <p>Product Name: {product.product_name}</p>
        <p>Product Description : {product.product_description}</p>
        <p>Product Cost : {product.product_cost}</p>
        <form onSubmit={submit}>
            {message}
            {error}
            <input type="tel" placeholder='Enter phone 254XXXX' value={phone} onChange={(e) => setPhone(e.target.value)} /> <br /> <br />
            <button type='submit' className='btn btn-secondary'>Make Payment</button>
        </form>
        </div>
        </div>
        </div>
    </div>
  )
}

export default Makepayment