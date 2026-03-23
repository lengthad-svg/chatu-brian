import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const [loading, setLoading] = useState ("")
  const [error, setError] = useState ("")
  const [products, setProducts] = useState ([])
  const img_url = "http://brianchatu.alwaysdata.net/static/images/"
  const navigate = useNavigate ()

  // Function to get products from the database
  const getproducts = async () => {
    // update the loading message
    setLoading("Please wait, we are retrieving the products...")
    // Connecting axios to the flask end point
    try {
      // Fetching the products from the database
      const response = await axios.get("http://brianchatu.alwaysdata.net/api/get_product_details")
      setLoading("")
      setProducts(response.data)
      console.log(response)
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  } 
  useEffect(() => {
   getproducts() 
  }, [])


  return (
    <div className='row mt-4'>
      <h2 className='text-center mb-4'>Available Products</h2>
      {loading && <div className='text-center'>{loading}</div>}
      {error && <div className='alert alert-danger'>{error}</div>}
      {/* Mapping all the products to a card */}
      {products.map((product, index) => (
        <div className='col-md-4 col-lg-3 d-flex justify-content-center mb-5' key={index}>
          <div className='card shadow w-100'>
            <img src={img_url + product.product_photo} alt={product.product_name} className='product_img' />
            <div className='card-body d-flex flex-column'>
              <h5 className='card-title'>{product.product_name}</h5>
              <p className='card-text text-secondary flex-grow-1'>{product.product_description}</p>
              <p className='fw-bold fs-5 mb-3' style={{ color: 'var(--accent-purple)' }}>Ksh {product.product_cost}</p>
              <button className='custom-btn-purple w-100 mt-auto' onClick= {() => navigate('/makepayment', {state : {product}})}> Purchase now </button>
            </div>
          </div>
        </div>
       ))}

    </div>
  )
}

export default Getproduct