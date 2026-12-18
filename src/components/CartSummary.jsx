import { useCart } from "../context/cartContextStore";

function CartSummary() {
  const { cart, coupon, setCoupon } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  let discount = 0;

  if (coupon.toUpperCase() === "SAVE10") {
    discount = subtotal * 0.10;
  }

  const priceAfterDiscount = subtotal - discount;

  const gst = priceAfterDiscount * 0.18;

  const grandTotal = priceAfterDiscount + gst;

  return (
    <div className="summary">

      <h2>Cart Summary</h2>

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

      <input
        type="text"
        placeholder="Enter coupon"
        value={coupon}
        onChange={e => setCoupon(e.target.value)}
      />

      <p>
        Coupon Discount: ₹{discount.toFixed(2)}
      </p>

      <p>
        GST (18%): ₹{gst.toFixed(2)}
      </p>

      <h2>
        Grand Total: ₹{grandTotal.toFixed(2)}
      </h2>

      <p>
        Coupon: <b>SAVE10</b> = 10% discount
      </p>

    </div>
  );
}

export default CartSummary;