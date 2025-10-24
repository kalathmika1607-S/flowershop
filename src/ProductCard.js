
import './ProductCard.css';

const ProductCard = ({ name, price, image, isBestSeller }) => {
  return (
    <div className="product-card">
      {isBestSeller && <div className="best-seller-badge">Best Seller</div>}
      <img src={image} alt={name} className="product-img" />
      <h3>{name}</h3>
      <p className="price">₹{price}</p>
      <button className="add-to-cart">Add to Cart</button>
    </div>
  );
};


export default ProductCard;