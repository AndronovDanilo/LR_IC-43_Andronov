export function Product(props) {
  return (
    <article className="product">
      <h2>{props.title}</h2>
      <p className="price">${props.price}</p>
      <p>{props.description}</p>
    </article>
  );
}

export default function App() {
  return (
    <div>
      <h1>My Demo Shop</h1>
      <Product title="Product 1" price="10" description="First product" />
      <Product title="Product 2" price="20" description="Second product" />
    </div>
  );
}
