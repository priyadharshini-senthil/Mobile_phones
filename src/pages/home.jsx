function Home() {
  return (
    <div className="container">
      <div className="card">
        <img 
          src="https://images.samsung.com/is/image/samsung/p6pim/in/sm-s918bzgcins/gallery/in-galaxy-s23-ultra-s918-sm-s918bzgcins-thumb-534863401"
          alt="Samsung"
        />
        <h2>Samsung Galaxy</h2>
        <p>₹ 89,999</p>
      </div>

      <div className="card">
        <img 
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-max"
          alt="iPhone"
        />
        <h2>iPhone 15 Pro</h2>
        <p>₹ 1,39,900</p>
      </div>

      <div className="card">
        <img 
          src="https://image.oppo.com/content/dam/oppo/product-asset-library/find-n3-flip"
          alt="Oppo"
        />
        <h2>Oppo Find</h2>
        <p>₹ 74,999</p>
      </div>
    </div>
  );
}

export default Home;