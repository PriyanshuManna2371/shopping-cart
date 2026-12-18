import { useCart } from "../context/cartContextStore";

function Cart() {
  const { cart, dispatch } = useCart();

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map(item => (
          <div className="cart-item" key={item.id}>

            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>

            <div>
              <button
                onClick={() =>
                  dispatch({
                    type: "DECREASE",
                    id: item.id
                  })
                }
              >
                -
              </button>

              <span> {item.quantity} </span>

              <button
                onClick={() =>
                  dispatch({
                    type: "INCREASE",
                    id: item.id
                  })
                }
              >
                +
              </button>
            </div>

            <p>
              Total: ₹{item.price * item.quantity}
            </p>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE",
                  id: item.id
                })
              }
            >
              Remove
            </button>

          </div>
        ))
      )}
    </div>
  );
}

export default Cart;