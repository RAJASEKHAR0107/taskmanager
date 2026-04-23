import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

function PrivateRoute({ children }) {
  const [isAuth, setIsAuth] = useState(
    !!localStorage.getItem("token")
  );

  useEffect(() => {
    const syncAuth = () => {
      setIsAuth(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  if (!isAuth) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;