import React, { useMemo, useState } from "react";
import { app_container, app_page_bg, app_page_padding, assets, screens, categories, mockOrders, products, referredOrders, adminUsers, adminInvoices } from "../public/data.json";
import Icon from "./components/Icon";
import Button from "./components/Button";
import PreviewImage from "./components/PreviewImage";
import ProductCard from "./components/ProductCard";
import FormField from "./components/FormField";
import TextAreaField from "./components/TextAreaField";
import PreviewToolbar from "./components/previewToolbar";
import AccountPage from "./components/AccountPage";
import AgreementPage from "./components/AgreementPage";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import ContractorPage from "./components/ContractorPage";
import FilterCheck from "./components/FilterCheck";
import Home from "./components/home";
import LegalAgreementText from "./components/LegalAgreementText";
import ProductPage from "./components/ProductPage";
import Shop from "./components/Shop";
import RegisterPage from "./components/RegisterPage";
import WhatsAppButton from "./components/whatsAppButton";
import Footer from "./components/footer";
import AdminPanel from "./components/adminPanel";
import PriceBox from "./components/priceBox";
import asserts from './asserts'

const formatUSD = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
const getSubtotal = (cart) => cart.reduce((sum, item) => sum + item.retailPrice * item.qty, 0);
const getWeight = (cart) => cart.reduce((sum, item) => sum + item.weight * item.qty, 0);
const getShipping = (cart) => (cart.length ? Math.ceil(getWeight(cart)) * 12 : 0);
const getCouponDiscount = (subtotal, couponCode) => {
  const code = couponCode.trim().toUpperCase();
  if (code === "JAWBONE10") return Math.round(subtotal * 0.1);
  if (code.startsWith("CONTRACTOR")) return Math.round(subtotal * 0.15);
  return 0;
};
const getStoreScoreEarnings = (purchaseAmount) => Math.round(purchaseAmount * 0.05);
const getStoreCreditToApply = (availableCredit, subtotalAfterDiscount) => Math.min(availableCredit, subtotalAfterDiscount);
const getPreviousScreen = (history, fallback = "shop") => history[history.length - 1] || fallback;
const createNavigation = (currentScreen, setScreen, setHistory) => ({
  goToScreen(nextScreen) {
    if (nextScreen === currentScreen) return;
    setHistory((items) => [...items, currentScreen].slice(-12));
    setScreen(nextScreen);
  },
  goBack(fallback = "shop") {
    setHistory((items) => {
      setScreen(getPreviousScreen(items, fallback));
      return items.slice(0, -1);
    });
  },
});

//print in console all the asserts
asserts.forEach((assert) => assert);
export default function App() {
  const [screen, setScreen] = useState("home");
  const [selected, setSelected] = useState(products[0]);
  const [cart, setCart] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [contractorStatus, setContractorStatus] = useState("none");
  const [favorites, setFavorites] = useState([]);
  const [showLoginFavoriteModal, setShowLoginFavoriteModal] = useState(false);
  const [useStoreCredit, setUseStoreCredit] = useState(false);
  const [, setHistory] = useState([]);

  const referredSales = 5840;
  const storeCredit = getStoreScoreEarnings(referredSales);

  const { goToScreen, goBack } = createNavigation(screen, setScreen, setHistory);

  const addToCart = (product, qty = 1) =>
    setCart((items) => {
      const exists = items.find((item) => item.id === product.id);
      if (exists)
        return items.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      return [...items, { ...product, qty }];
    });

  const login = (type = "consumer", nextScreen = "checkout", status = "approved") => {
    setIsLoggedIn(true);
    setUserType(type);
    setContractorStatus(type === "contractor" ? status : "none");
    setScreen(nextScreen);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setContractorStatus("none");
    setUseStoreCredit(false);
    if (screen === "checkout") setScreen("cart");
  };

  const isFavorite = (productId) =>
    favorites.some((item) => item.id === productId);

  const toggleFavorite = (product) => {
    if (!isLoggedIn) {
      setShowLoginFavoriteModal(true);
      return;
    }
    setFavorites((items) =>
      items.some((item) => item.id === product.id)
        ? items.filter((item) => item.id !== product.id)
        : [...items, product]
    );
  };

  const shareCoupon = () => {
    const text = "Use my Jawbone contractor coupon: CONTRACTOR-OREN";
    if (navigator?.clipboard?.writeText) navigator.clipboard.writeText(text);
    window.alert("Coupon copied: CONTRACTOR-OREN");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // 🔥 IMPORTANT: Separate ADMIN from WEB APP
  if (screen === "admin") {
    return (
      <div className="min-h-screen bg-white font-sans">
        <AdminPanel />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <PreviewToolbar
        screen={screen}
        setScreen={setScreen}
        login={login}
        logout={logout}
        isLoggedIn={isLoggedIn}
        userType={userType}
      />

      <Header
        screen={screen}
        setScreen={setScreen}
        cartCount={cartCount}
        favoritesCount={favorites.length}
        isLoggedIn={isLoggedIn}
        userType={userType}
        logout={logout}
      />

      {screen === "home" && <Home setScreen={setScreen} />}
      {screen === "shop" && (
        <Shop
          setSelected={setSelected}
          addToCart={addToCart}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
          goToScreen={goToScreen}
        />
      )}
      {screen === "product" && (
        <ProductPage
          product={selected}
          addToCart={addToCart}
          goBack={goBack}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      )}
      {screen === "cart" && (
        <CartPage
          cart={cart}
          setCart={setCart}
          setScreen={setScreen}
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          isLoggedIn={isLoggedIn}
          userType={userType}
          storeCredit={storeCredit}
          useStoreCredit={useStoreCredit}
        />
      )}
      {screen === "favorites" && (
        <FavoritesPage
          favorites={favorites}
          setScreen={setScreen}
          setSelected={setSelected}
          addToCart={addToCart}
          toggleFavorite={toggleFavorite}
          goToScreen={goToScreen}
        />
      )}
      {screen === "checkout" && (
        <CheckoutPage
          cart={cart}
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          isLoggedIn={isLoggedIn}
          setScreen={setScreen}
          userType={userType}
          storeCredit={storeCredit}
          useStoreCredit={useStoreCredit}
          setUseStoreCredit={setUseStoreCredit}
        />
      )}
      {screen === "account" && (
        <AccountPage
          onLogin={login}
          isLoggedIn={isLoggedIn}
          userType={userType}
          logout={logout}
          setScreen={setScreen}
          storeCredit={storeCredit}
          referredSales={referredSales}
          shareCoupon={shareCoupon}
          favorites={favorites}
          setSelected={setSelected}
          addToCart={addToCart}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
          goToScreen={goToScreen}
        />
      )}
      {screen === "orders" && <OrdersPage setScreen={setScreen} />}
      {screen === "contractor" && (
        <ContractorPage
          isLoggedIn={isLoggedIn}
          userType={userType}
          contractorStatus={contractorStatus}
          setScreen={setScreen}
          storeCredit={storeCredit}
          referredSales={referredSales}
          shareCoupon={shareCoupon}
        />
      )}
      {screen === "contact" && <FAQContactPage />}
      {screen === "privacy" && (
        <LegalPage type="privacy" setScreen={setScreen} />
      )}
      {screen === "terms" && (
        <LegalPage type="terms" setScreen={setScreen} />
      )}

      {showLoginFavoriteModal && (
        <LoginRequiredModal
          onClose={() => setShowLoginFavoriteModal(false)}
          onLogin={() => {
            setShowLoginFavoriteModal(false);
            setScreen("account");
          }}
        />
      )}

      <Footer setScreen={setScreen} />
      <WhatsAppButton />
    </div>
  );
}
