import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ProfilePage from "./Pages/ProfilePage/ProfilePage";
import PostDetialsPage from "./Pages/PostDetialsPage/PostDetialsPage";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import FeadPage from "./Pages/FeadPage/FeadPage";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import AuthprotectedRoute from "./protectedRoute/AuthprotectedRoute";
import NotFound from "./components/NotFound/NotFound";
import PostDetails from "./Pages/PostDetails/PostDetails";
import Profile from "./Pages/profile/Profile";
const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <FeadPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profilePage"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post"
          element={
            <ProtectedRoute>
              <PostDetialsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <AuthprotectedRoute>
              <Login />
            </AuthprotectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthprotectedRoute>
              <Register />
            </AuthprotectedRoute>
          }
        />
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <NotFound />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-details/:postId"
          element={
            <ProtectedRoute>
              <PostDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            // <ProtectedRoute>
            <Profile />
            // </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
