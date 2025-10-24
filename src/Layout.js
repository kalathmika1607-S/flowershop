import 'bootstrap-icons/font/bootstrap-icons.css';
function Layout() {
   return (
    <>
      {/* Your Navbar here... */}
      <div className="fixed-top bg-white shadow-sm z-3">
      {/* Top Strip */}
      <div className="bg-light text-secondary px-4 py-1 d-flex justify-content-between align-items-center small">
        <div>
        <i className="bi bi-geo-alt-fill me-1"></i> Find Store
        </div>
        <div>
        <i className="bi bi-telephone me-1"></i> 0422-55607    
          </div>
        </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white  px-4 shadow-sm  ">
        <a className="navbar-brand fw-bold fs-4" href="#">
          Bouquetly <span role="img" aria-label="flower">💐</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
             <a className="nav-link" href="#Home">Home</a>
            </li>
            <li className="nav-item">
             <a className="nav-link" href="#Product">Product</a>
            </li>
            <li className="nav-item">
             <a className="nav-link" href="#Shop">Shop</a>
            </li>
            <li className="nav-item">
             <a className="nav-link" href="#Blog">Blog</a>
            </li>
            <li className="nav-item">
             <a className="nav-link" href="#Contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
      </div>
           <img src="./Images/bouque.jpg" alt='bouquet' width={1264} height={700} className='img1'/>
           <div className='Hero'>
           <h1>Fresh Flowers & Feelings 🌷</h1>
          <p>Bring happiness home with beautiful blooms</p>
          <div>
            <a href='#Shop'>
          <button style={{ padding: '10px 20px', marginTop: '10px', border: 'none', backgroundColor: '#ff5e78', color: '#fff', borderRadius: '5px' }} OnClick={()=>{document.getElementById('shop')?.scrollIntoView({behavior:"smooth"})}}>
              Shop Now
           </button>
           </a>
           </div>
      </div>
    </>
  );
};

export default Layout;



