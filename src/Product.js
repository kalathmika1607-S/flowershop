import ProductCard from './ProductCard';
import './Product.css';
const products = [
  { name: 'BirthDay Combo', price: 699, image: '/Images/bday.jpg',isBestSeller: true },
  { name: 'Wedding Combo', price: 599, image: '/Images/wedding combo.jpg',isBestSeller: true },
  { name: 'Wedding Bouquet', price: 399, image: '/Images/flower.jpg',isBestSeller: true  },
  { name: 'Single Rose', price: 299, image: '/Images/rosee.jpg',isBestSeller: true  },
];
const Product = () => {
  return (
    <section className="product-page">
      <h2 style={{color:'black'}}>Shop Our Bouquets 🌸</h2>
      <div className="product-grid">
        {products.map((prod, index) => (
          <ProductCard key={index} {...prod} />
        ))}
      </div>
    </section>
  );
};
export default Product;