import { useCart } from "../context/cartContextStore";

function ProductList() {
  const { products, dispatch } = useCart();

  return (
    <div>
      <h2>Product List</h2>

      <div className="products">
        {products.map(product => (
          <div className="product" key={product.id}>
            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "ADD_TO_CART",
                  product: product
                })
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;