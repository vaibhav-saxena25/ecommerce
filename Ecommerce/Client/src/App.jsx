import { Routes,Route } from "react-router-dom";
import AuthLogin from "./pages/auth/login";
import AuthRegister from "./pages/auth/Register";
import AuthLayout from './components/auth/layout';
import AdminLayout from "./components/admin-view/layout";
import AdminDashboard from "./pages/admin-view/Dashboard";
import AdminFeatures from "./pages/admin-view/Features";
import AdminOrders from "./pages/admin-view/Orders";
import AdminProducts from "./pages/admin-view/Products";
import ShoppinLayout from "./components/shopping-view/layout";
import NotFound from "./pages/not-found";
import ShoppingListing from "./pages/shopping-view/listing";
import ShoppingAccount from "./pages/shopping-view/Account";
import ShoppingCheckout from "./pages/shopping-view/Checkout";
import ShoppingHome from "./pages/shopping-view/Home";
import Unauthorized from "./pages/unauth-page";
import CheckAuth from "./components/common/check-auth";

function App() {
  const isAuthenticated = false;
  const user            = {
        role: 'admin',
        
  };
  return (
    <>
      <div className="flex flex-col overflow-hidden bg-white">
        <Routes>
          <Route path="/auth" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}><AuthLayout/></CheckAuth>}>
            <Route path="login" element={<AuthLogin />} />
            <Route path="register" element={<AuthRegister />} />
          </Route>
          <Route path = "/admin" element = {<CheckAuth isAuthenticated={isAuthenticated} user={user}><AdminLayout/></CheckAuth>}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="features" element={<AdminFeatures />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="products" element={<AdminProducts />} />
          </Route>
          <Route path = "/shop" element = {<CheckAuth isAuthenticated={isAuthenticated} user={user}><ShoppinLayout/></CheckAuth>}>
              <Route path = "home" element = {<ShoppingHome/>}/>
              <Route path = "listing" element = {<ShoppingListing/>}/>
              <Route path = "checkout" element = {<ShoppingCheckout/>}/>
              <Route path = "account" element = {<ShoppingAccount/>}/>
          </Route>  
           <Route path = "*" element = {<NotFound/>}/>
           <Route path = "/unauth/page" element = {<Unauthorized/>}/>
        </Routes>
      </div>
    </>
  );
}

export default App;
