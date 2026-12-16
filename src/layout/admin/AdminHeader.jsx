import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function AdminHeader() {
  const nav = useNavigate();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const isLogin = AuthServices.getIsLogin();
  const userType = AuthServices.getUserType();
  const isAdmin = userType === "1";

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", mobileNavOpen);
    return () => {
      document.body.classList.remove("mobile-nav-active");
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    setMobileNavOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const closeMobileNav = () => {
    setMobileNavOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (e, name) => {
    e.preventDefault();
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const logout = () => {
    Swal.fire({
      title: "confirm Logout",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout"
    }).then((result) => {
      if (result.isConfirmed) {
        AuthServices.clearData();
        toast.info("Logout");
        closeMobileNav();
        nav("/login");
      }
    });
  };

  return (
    <>
      <header id="header" className="header d-flex align-items-center sticky-top">
        <div className="container-fluid container-xl position-relative d-flex align-items-center">
          <Link to="/admin" className="logo d-flex align-items-center me-auto" onClick={closeMobileNav}>
            {/* Uncomment the line below if you also wish to use an image logo */}
            {/* <img src="assets/img/logo.png" alt=""> */}
            <h1 className="sitename">Mentor</h1>
          </Link>
          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <Link to="/admin" className={location.pathname === "/admin" ? "active" : ""} onClick={closeMobileNav}>
                  Dashboard
                </Link>
              </li>

              {/* Category Dropdown */}
              {isAdmin && (
                <>
                  <li className="dropdown">
                    <a
                      href="#category"
                      className={openDropdown === "category" ? "active" : ""}
                      onClick={(e) => toggleDropdown(e, "category")}
                    >
                      <span>Category</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </a>

                    <ul className={openDropdown === "category" ? "dropdown-active" : ""}>
                      <li>
                        <Link to="/admin/addcategory" onClick={closeMobileNav}>Add Category</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageCategory" onClick={closeMobileNav}>Manage Category</Link>
                      </li>
                    </ul>
                  </li>

                  <li className="dropdown">
                    <a
                      href="#notes"
                      className={openDropdown === "notes" ? "active" : ""}
                      onClick={(e) => toggleDropdown(e, "notes")}
                    >
                      <span>Notes</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </a>

                    <ul className={openDropdown === "notes" ? "dropdown-active" : ""}>
                      <li>
                        <Link to="/admin/addnotes" onClick={closeMobileNav}>Add Notes</Link>
                      </li>
                      <li>
                        <Link to="/admin/managenotes" onClick={closeMobileNav}>Manage Notes</Link>
                      </li>
                    </ul>
                  </li>

                  <li className="dropdown">
                    <a
                      href="#group"
                      className={openDropdown === "group" ? "active" : ""}
                      onClick={(e) => toggleDropdown(e, "group")}
                    >
                      <span>Group</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </a>

                    <ul className={openDropdown === "group" ? "dropdown-active" : ""}>
                      <li>
                        <Link to="/admin/addgroup" onClick={closeMobileNav}>Add Group</Link>
                      </li>
                      <li>
                        <Link to="/admin/manageGroup" onClick={closeMobileNav}>Manage Group</Link>
                      </li>
                    </ul>
                  </li>

                  <li className="dropdown">
                    <a
                      href="#meetings"
                      className={openDropdown === "meetings" ? "active" : ""}
                      onClick={(e) => toggleDropdown(e, "meetings")}
                    >
                      <span>Meetings</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </a>

                    <ul className={openDropdown === "meetings" ? "dropdown-active" : ""}>
                      <li>
                        <Link to="/admin/addmeeting" onClick={closeMobileNav}>Add Meeting</Link>
                      </li>
                      <li>
                        <Link to="/admin/managemeeting" onClick={closeMobileNav}>Manage Meetings</Link>
                      </li>
                    </ul>
                  </li>

                  <li>
                    <Link
                      to="/admin/viewdoubt"
                      className={location.pathname === "/admin/viewdoubt" ? "active" : ""}
                      onClick={closeMobileNav}
                    >
                      Doubts
                    </Link>
                  </li>
                </>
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
export default AdminHeader;