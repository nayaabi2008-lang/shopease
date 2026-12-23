import './App.css'

function App() {
  return (
    <div>
      <header>
        <h1>🛍️ ShopEase</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h2>Welcome to ShopEase!</h2>
        <p>Your favourite shopping destination.</p>
        <button onClick={() => document.getElementById('products').scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <section id="products">
        <h2>Our Products</h2>

        <div className="product-container">
          <div className="card">
            <h3>🎒 Backpack</h3>
            <p>₹799</p>
            <button>Add to Cart</button>
          </div>

          <div className="card">
            <h3>🎧 Headphones</h3>
            <p>₹999</p>
            <button>Add to Cart</button>
          </div>

          <div className="card">
            <h3>📚 Notebook</h3>
            <p>₹199</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      <footer id="about">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App