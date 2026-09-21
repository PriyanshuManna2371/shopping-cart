import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CartSummary from "./components/CartSummary";

import "./App.css";

function App() {
  return (
    <div className="app">

      <div className="container">

        <h1>Online Shopping Cart</h1>

        <ProductList />

        <hr />

        <Cart />

        <hr />

        <CartSummary />

      </div>

    </div>
  );
}

export default App;