import { useSelector } from "react-redux";
import { selectIsLoggedIn } from "../redux/auth/selectors";
import { Navigate } from "react-router-dom";

/**
 * - Якщо маршрут обмежено, а користувач увійшов у систему,
 * відобразити <Navigate> для перенаправлення
 * - В іншому випадку відобразити компонент
 */
export const RestrictedRoute = ({ component: Component, redirectTo = "/" }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  return isLoggedIn ? <Navigate to={redirectTo} /> : Component;
};
