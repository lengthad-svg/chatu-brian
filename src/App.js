import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function App() {
  
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>Alors Shoes Plaza</h1>
      </header>
      <div className="bg-dark d-flex justify-content-center py-3 custom-nav">
        <Link to="/" className="custom-nav-link">Home</Link>
          <Link to="/addproduct" className="custom-nav-link">Add Product</Link>
          <Link to="/signin" className="custom-nav-link">Sign In</Link>
          <Link to="/signup" className="custom-nav-link">Sign Up</Link>
      </div>




      <Routes>
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/addproduct' element={<Addproduct />} />
        <Route path='/' element={<Getproduct />} />
        <Route path='/makepayment' element={<Makepayment />} /> 
      </Routes>
    </div>
    </BrowserRouter>
  );
  
}

export default App;
