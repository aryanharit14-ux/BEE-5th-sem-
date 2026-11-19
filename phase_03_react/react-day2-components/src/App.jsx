import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import ProductCard from './Components/ProductCard'

const App = () => {
  return (
    <div style={{
      height: "100vh",
      display : "flex",
      flexDirection : "column",
      justifyContent: "space-between",
      
    }}>
      <Navbar />
      <div style={{
        display:"flex",
        justifyContent:"space-between",
      }}>
        <ProductCard url = "https://www.dxomark.com/wp-content/uploads/medias/post-155689/Apple-iPhone-15-Pro-Max_-blue-titanium_featured-image-packshot-review.jpg"
        productTitle = "Iphone 15"
        productPrice = "999"/>
      <ProductCard 
      url = "https://www.dxomark.com/wp-content/uploads/medias/post-155689/Apple-iPhone-15-Pro-Max_-blue-titanium_featured-image-packshot-review.jpg"
        productTitle = "Iphone X"
        productPrice = "0.0001"
        />
      <ProductCard
      url = "https://www.dxomark.com/wp-content/uploads/medias/post-155689/Apple-iPhone-15-Pro-Max_-blue-titanium_featured-image-packshot-review.jpg"
        productTitle = "Iphone 20"
        productPrice = "455"
        />
      </div>
      <Footer />
      
    </div>
  )
}

export default App