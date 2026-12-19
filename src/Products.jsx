function ProductCard({ name, price, inStock, onAdd }) {
  return (
    <div>
      {/* Step 1: the name (h3) and the price (p) */}
      <h3>{name}</h3>
<p>GH₵ {price}</p>
      {/* Step 2: In stock or Out of stock */}
      <p>{inStock ? "In stock" : "Out of stock"}</p>
      {/* Step 3: the Add button */}
      <button onClick={() => onAdd(name)}>Add</button>
    </div>
  );
}

function ProductList({ products, onAdd }) {
  if (products.length === 0) {
  return <p>No products</p>;
}
  {products.map(product => (
  <li key={product.id}>
    <ProductCard
      name={product.name}
      price={product.price}
      inStock={product.inStock}
      onAdd={onAdd}
    />
  </li>
))}
  // Step 5: if there are no products, show "No products"
  return (
    <ul>
      {/* Step 4: one li with a ProductCard for each product */}
      {products.map(product => (
        <li key={product.id}>
          <ProductCard
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            onAdd={onAdd}
          />
        </li>
      ))}
    </ul>
  );
}

export { ProductCard, ProductList };
