import Layout from "./Layout";
import Home from "./Home";
import Shop from "./Shop";
import Product from "./Product";
import Blog from "./Blog";
import Contact from "./Contact";
import './index.css';
import './Layout.css';
import './Home.css';
import './Blog.css';
import './Product.css';
import './Contact.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';

 function App() {
  return (
    <>
    <Layout/>
    <section id="Home">
      <Home/>
    </section>
    <section id="Product">
      <Product/>
    </section>
    <section id="Shop">
      <Shop/>
    </section>
    <section id="Blog">
      <Blog/>
    </section>
    <section id="Contact">
      <Contact/>
    </section>
    {/*footer*/}
    <footer style={{ textAlign: "center", padding: "20px", backgroundColor:'#fddce8ff' }}>
  <img src="/Logo.png" alt="Website Logo" style={{ width: "100px" }} />
  <p style={{margin:'10px',fontSize:'14px',color:'black', fontFamily:'Bold'}}>
     &copy; 2025 bouquetly 💐 All rights reserved
  </p>
 </footer>

    </>
  );
}
export default App;
