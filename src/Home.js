 import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';

 
 function Home(){
  return (
    <>
     
      <div className="text-center my-5">
        <h1 className="about-heading">About Us</h1>
        <p className="text-muted">KNOW ABOUT US</p>
      </div>

      <div className="about-section container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="/Images/pic.jpg"
              alt="Lavender flowers"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-md-6 text-md-start text-center">
            <h2 className="text-primary fw-bold">
              You Bring The Love. We'll Bring The Flowers.
            </h2>
            <p className="fw-semibold mt-3">
              We have the perfect floral arrangements to brighten someone's day
              because we only sell flowers that we pick ourselves.
            </p>
            <p className="text-muted">
              “Flowers don’t tell, they show.💕”
            </p>
            <div>
              <a href='#Contact'>
            <button className="btn btn-pink mt-3"> 
            Contact Us </button>
            </a>
          </div>
             </div>
            </div>
        </div>
      
    </>
  );
};
      
 export default Home;

 