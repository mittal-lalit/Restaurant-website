import React from "react";

import Logo from "./../assets/images/logo.png";

const Header = () => {
  return (
    <>
      {/* <!--begin loader --> */}
      <div id="loader">
        <div className="sk-three-bounce">
          <div className="sk-child sk-bounce1"></div>
          <div className="sk-child sk-bounce2"></div>
          <div className="sk-child sk-bounce3"></div>
        </div>
      </div>
      {/* <!--end loader --> */}

      <header className="header">
        <nav className="navbar navbar-default navbar-fixed-top">
          <div className="container">
            <div className="navbar-header">
              <button
                data-target="#navbar-collapse-02"
                data-toggle="collapse"
                className="navbar-toggle"
                type="button"
              >
                <span className="sr-only">Toggle navigation</span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
              </button>

              <a href="/" className="navbar-brand brand scrool">
                <img src={Logo} alt="logo" className="width-100" />
              </a>
            </div>

            <div id="navbar-collapse-02" className="collapse navbar-collapse">
              <ul className="nav navbar-nav navbar-right">
                <li className="selected">
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Menu</a>
                </li>
                <li>
                  <a href="#">Reservations</a>
                </li>
                <li>
                  <a href="#">Gallery</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>

                <li className="social">
                  <a href="#" className="first">
                    <i className="fa fa-twitter"></i>
                  </a>
                </li>
                <li className="social">
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li className="social">
                  <a href="#" className="last">
                    <i className="fa fa-instagram"></i>
                  </a>
                </li>

                <li>
                  <a href="#" className="purchase">
                    Purchase
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
