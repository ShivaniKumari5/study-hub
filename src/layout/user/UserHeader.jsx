import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import { toast } from "react-toastify";

function UserHeader() {
  const nav = useNavigate();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  let isLogin = AuthServices.getIsLogin();

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileNavOpen);
    return () => {
      document.body.classList.remove("mobile-nav-active");
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  const closeMobileNav = () => setMobileNavOpen(false);

  const logout = () => {
    AuthServices.clearData();
    toast.info("Logout");
    closeMobileNav();
    nav("/login");
  };

  return (
    <>
      <header id="header" className="header d-flex align-items-center sticky-top">
        <div className="container-fluid container-xl position-relative d-flex align-items-center">
          <Link to="/" className="logo d-flex align-items-center me-auto" onClick={closeMobileNav}>
            {/* Uncomment the line below if you also wish to use an image logo */}
            {/* <img src="assets/img/logo.png" alt=""> */}
            <h1 className="sitename">Mentor</h1>
          </Link>
          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <Link to="/" className={location.pathname === "/" ? "active" : ""} onClick={closeMobileNav}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className={location.pathname === "/about" ? "active" : ""} onClick={closeMobileNav}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/ViewCategory" className={location.pathname.toLowerCase() === "/viewcategory" ? "active" : ""} onClick={closeMobileNav}>
                  ViewCategory
                </Link>
              </li>
              <li>
                <Link to="/ViewGroup" className={location.pathname.toLowerCase().startsWith("/viewgroup") ? "active" : ""} onClick={closeMobileNav}>
                  ViewGroup
                </Link>
              </li>
              <li>
                <Link to="/viewreply" className={location.pathname === "/viewreply" ? "active" : ""} onClick={closeMobileNav}>
                  ViewReply
                </Link>
              </li>
              <li>
                <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""} onClick={closeMobileNav}>
                  Contact
                </Link>
              </li>

              {!isLogin && (
                <li>
                  <Link to="/register" className="btn btn-getstarted" onClick={closeMobileNav}>
                    Register
                  </Link>
                </li>
              )}

              {isLogin ? (
                <li>
                  <button type="button" onClick={logout} className="btn btn-getstarted">
                    Logout
                  </button>
                </li>
              ) : (
                <li>
                  <Link to="/login" className="btn btn-getstarted" onClick={closeMobileNav}>
                    Login
                  </Link>
                </li>
              )}
            </ul>

            <i
              role="button"
              tabIndex={0}
              aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileNavOpen}
              className={`mobile-nav-toggle d-xl-none bi ${mobileNavOpen ? "bi-x" : "bi-list"}`}
              onClick={() => setMobileNavOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setMobileNavOpen((prev) => !prev);
                }
              }}
            />
          </nav>
        </div>
      </header>
    </>
  );
}
export default UserHeader;