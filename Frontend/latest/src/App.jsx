import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Collection from "./Collection/Collection";
 
import About from "./About/About";
import { Toaster } from "react-hot-toast";
import SinglePage from "./SinglePage/SinglePage";
import { CartProvider } from "./CartContext/CartContext"; // ✅ import your provider
import Cart from "./Cart/Cart"; // ✅ your cart page (later)
import Header from "./Header";
import Footer from "./Footer/Footer";
import SignupForm from "./pages/SignupForm";
import LoginForm from "./pages/LoginForm";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import Checkout from "./Checkout/Checkout";
import ThankYou from "./ThankYou";

function App() {
  return (
    <CartProvider>
      {" "}
      {/* ✅ wrap whole app inside */}
      <BrowserRouter>
        <Toaster position="top-right" />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<SinglePage />} />
          <Route path="/thank-you" element={<ThankYou />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
