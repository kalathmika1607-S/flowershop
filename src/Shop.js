import "./Shop.css";

const products = [
  {
    id: 1,
    name: "Rose Bouquet",
    price: "₹499",
    image: "/Images/red.jpg",
  },
  {
    id: 2,
    name: "Lavender Bliss",
    price: "₹699",
    image: "/Images/lavendar.jpg",
  },
  {
    id: 3,
    name: "Sunflower Joy",
    price: "₹599",
    image: "/Images/sunflowerjoy.jpg",
  },
  {
    id: 4,
    name: "Tulip Delight",
    price: "₹399",
    image: "/Images/tulip.jpg",
  },
  {
    id: 5,
    name: "Lilium",
    price: "₹499",
    image: "/Images/lilies.jpg",
  },
  {
    id: 6,
    name: "Hibiscus Bouquet",
    price: "₹299",
    image: "/Images/hibiscus.jpg",
  },
  {
    id: 7,
    name: "Little Daisy",
    price: "₹399",
    image: "/Images/daisy.jpg",
  },
  {
    id: 8,
    name: "Lighten Marigold",
    price: "₹599",
    image: "/Images/marigold.jpg",
  },
  {
    id: 9,
    name: "Pentunia",
    price: "₹499",
    image: "/Images/pentunia.jpg",
  },
  {
    id: 10,
    name: "Yellow Daffodils",
    price: "₹599",
    image: "/Images/daffodils.jpg",
  },
  {
    id: 11,
    name: "Dusty Miller",
    price: "₹399",
    image: "/Images/DustyMiller.jpg",
  },
  {
    id: 12,
    name: "Orchids Bouquet",
    price: "₹699",
    image: "/Images/orchids.jpg",
  },
];
const Shop = () => {
  return (
<div className="container my-5">
  <h2 className="text-center mb-4 shop-heading">Our Flower Collection</h2>
    <div className="row">
      {products.map((product) => (
        <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
          <div className="card h-100 shadow product-card">
            <img
               src={product.image}
               className="card-img-top"
               alt={product.name}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-muted">{product.price}</p>
                <button className="btn btn-pink">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Shop;

