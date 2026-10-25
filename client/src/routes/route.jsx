import { createBrowserRouter, Navigate } from "react-router-dom";
import Mainlayout from "../layouts/Mainlayout.jsx";
import Home from "../pages/Home.jsx";
import Authlayout from "../layouts/Authlayout.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import SignUpPage from "../pages/SignUpPage.jsx";
import Profile from "../features/Profile.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import ViewDetails from "../features/ViewDetails.jsx";
import CategoryWiseProduct from "../features/CategoryWiseProduct.jsx";
import SearchProduct from "../features/SearchProduct.jsx";
import Cart from "../features/Cart.jsx";
import Checkout from "../features/Checkout.jsx";
import Store from "../features/Store.jsx";
import BecomeaSeller from "../features/BecomeaSeller.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import AdminDashboard from "../features/AdminDashboard.jsx";
import AdminUsers from "../features/AdminUsers.jsx";
import AdminProducts from "../features/AdminProducts.jsx";
import AdminOrders from "../features/AdminOrders.jsx";
import AdminStores from "../features/AdminStores.jsx";
import AdminCategories from "../features/AdminCategories.jsx";
import AdminSellerAplications from "../features/AdminSellerAplications.jsx";
import SellerLayout from "../layouts/SellerLayout.jsx";
import SellerDashboard from "../features/SellerDashboard.jsx";
import SellerMyStore from "../features/SellerMyStore.jsx";
import SellerProducts from "../features/SellerProducts.jsx";
import SellerAddProducts from "../features/SellerAddProducts.jsx";
import SellerOrders from "../features/SellerOrders.jsx";
import SellerAnalytics from "../features/SellerAnalytics.jsx";
import SellerReviews from "../features/SellerReviews.jsx";
import SellerInventory from "../features/SellerInventory.jsx";
import OrderSuccessful from "../features/OrderSuccessful.jsx";
import OnlinePayment from "../features/OnlinePayment.jsx";
import TrackOrder from "../features/TrackOrder.jsx";
import ProductReview from "../features/ProductReview.jsx";


const router = createBrowserRouter([
    {
        path:'/',
        element: <Mainlayout />,
        children:[
            {
                path:'/',
                element: <Home />
            },
            {
                path:'/profile',
                element: <PrivateRoute><Profile /></PrivateRoute>
            },
            {
                path: '/:user/trackorder',
                element: <PrivateRoute><TrackOrder /></PrivateRoute>
            },
            {
                path:'/product/:id',
                element: <ViewDetails />
            },
            {
                path:'product/:id/reviews',
                element: <PrivateRoute><ProductReview /></PrivateRoute>
            },
            {
                path:'/category/:category',
                element: <CategoryWiseProduct />
            },
            {
                path:'/search/:query',
                element: <SearchProduct />
            },
            {
                path:'/:username/cart',
                element: <PrivateRoute><Cart /></PrivateRoute>
            },
            {
                path:'/:username/cart/checkout',
                element: <PrivateRoute><Checkout /></PrivateRoute>
            },
            {
                path:'/:username/order-successful',
                element: <PrivateRoute><OrderSuccessful /></PrivateRoute>
            },
            {
                path:'/:username/cart/checkout/payment',
                element: <PrivateRoute><OnlinePayment /></PrivateRoute>
            },
            {
                path:'/store/:id',
                element: <Store />
            }
        ]
    },
    {
        path:'/auth',
        element: <Authlayout />,
        children:[
            {
                path:'/auth/login',
                element: <LoginPage />
            },
            {
                path:'/auth/signup',
                element: <SignUpPage />
            },
            {
                path:'/auth/becomeaseller',
                element:<BecomeaSeller />
            }
        ]
    },
    {
        path:'/admin',
        element:<AdminLayout />,
        children:[
            {
                index: true,
                element: <Navigate to="/admin/dashboard" replace />
            },
            {
                path:'/admin/dashboard',
                element:<AdminDashboard />
            },
            {
               path:'/admin/users',
               element: <AdminUsers /> 
            },
            {
                path:'/admin/products',
                element: <AdminProducts />
            },
            {
                path:'/admin/orders',
                element: <AdminOrders />
            },
            {
                path:'/admin/stores',
                element: <AdminStores />
            },
            {
                path:'/admin/categories',
                element: <AdminCategories />
            },
            {
                path:'/admin/seller-applications',
                element: <AdminSellerAplications />
            }
        ]
    },
    {
        path:'/seller',
        element:<SellerLayout />,
        children:[
            {
                index: true,
                element: <Navigate to="/seller/dashboard" replace />
            },
            {
                path:'/seller/dashboard',
                element:<SellerDashboard />
            },
            {
                path:'/seller/store',
                element: <SellerMyStore />
            },
            {
                path:'/seller/products',
                element: <SellerProducts />
            },
            {
                path:'/seller/add-product',
                element: <SellerAddProducts />
            },
            {
                path:'/seller/orders',
                element: <SellerOrders />
            },
            {
                path:'/seller/analytics',
                element: <SellerAnalytics />
            },
            {
                path:'/seller/reviews',
                element: <SellerReviews />
            },
            {
                path:'/seller/inventory',
                element: <SellerInventory />
            }
        ]
    }
]);

export default router;
