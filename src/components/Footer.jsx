import React from "react";

const FeaturedPlates = [
  {
  image:"https://images.pexels.com/photos/1537635/pexels-photo-1537635.jpeg",
  imageAlt:"instagram",
  thumbnail:"https://placehold.co/800x600",
   }, 
   {
    image:"https://images.pexels.com/photos/3937888/pexels-photo-3937888.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    imageAlt:"instagram",
    thumbnail:"https://placehold.co/800x600",
     }, 
     {
      image:"https://images.pexels.com/photos/6954052/pexels-photo-6954052.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      imageAlt:"instagram",
      thumbnail:"https://placehold.co/800x600",
       }, 
       {
        image:"https://images.pexels.com/photos/1322184/pexels-photo-1322184.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        imageAlt:"instagram",
        thumbnail:"https://placehold.co/800x600",
         }, 
         {
          image:"https://images.pexels.com/photos/1383776/pexels-photo-1383776.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
          imageAlt:"instagram",
          thumbnail:"https://placehold.co/800x600",
           }, 
           {
            image:"https://images.pexels.com/photos/7692226/pexels-photo-7692226.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            imageAlt:"instagram",
            thumbnail:"https://placehold.co/800x600",
             }, 
 ];


const Footer = () => {
  return (
    <div className="footer">
      <div className="container">
        <div className="row footer-top">
          <div className="col-md-3 padding-bottom-50">
            <h4>ABOUT US</h4>

            <p>
              Quis autem velis et reprehender etims quiste voluptate velit esse
              quam nihil etsa illum sedit consequatur quias.
            </p>

            <a href="about.html" className="btn btn-lg btn-yellow-x-small scrool">
              OUR STORY
            </a>
          </div>

          <div className="col-md-3 padding-bottom-50">
            <h4>LATEST RECIPES</h4>

            <ul className="footer-list">
              <li className="first">
                <a href="#" target="blank">
                  Cheddar Cheese Cauliflower Tots
                </a>
              </li>

              <li>
                <a href="#" target="blank">
                  Garlic Chicken &amp; White Wine Sauce
                </a>
              </li>

              <li>
                <a href="#" target="blank">
                  Spinach Mozzarella Grilled Cheese
                </a>
              </li>

              <li>
                <a href="#" target="blank">
                  Mini Chicken Roasted Cups
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-3 padding-bottom-50">
            <h4>FEATURED PLATES</h4>

            <ul className="footer-gallery">

            {FeaturedPlates.map((item, index) => (
              <li className="popup-gallery">
                   key={index}
                <a className="popup2" href={item.thumbnail}>
                  <img src={item.image} 
                  alt={item.imageAlt}
                  />
                </a>
              </li>
                ))}
{/* 
              <li className="popup-gallery">
                <a className="popup2" href="https://placehold.co/800x600">
                  <img src="https://placehold.co/100x100" alt="instagram" />
                </a>
              </li>

              <li className="popup-gallery">
                <a className="popup2" href="https://placehold.co/800x600">
                  <img src="https://placehold.co/100x100" alt="instagram" />
                </a>
              </li>

              <li className="popup-gallery">
                <a className="popup2" href="https://placehold.co/800x600">
                  <img src="https://placehold.co/100x100" alt="instagram" />
                </a>
              </li>

              <li className="popup-gallery">
                <a className="popup2" href="https://placehold.co/800x600">
                  <img src="https://placehold.co/100x100" alt="instagram" />
                </a>
              </li>

              <li className="popup-gallery">
                <a className="popup2" href="https://placehold.co/800x600">
                  <img src="https://placehold.co/100x100" alt="instagram" />
                </a>
              </li> */}
            </ul>
          </div>

          <div className="col-md-3 padding-bottom-50">
            <h4>CONTACT DETAILS</h4>

            <p>
              Quis autem velis eti reprehender etimes quiste volupta velit esse
              quam nihil.
            </p>

            <p className="contact_info">
              <i className="fa fa-map-marker"></i> Oxford Street, London, UK, N1 1ED
            </p>

            <p className="contact_info">
              <i className="fa fa-phone"></i> +44 987 654 321 / +44 123 456 789
            </p>

            <p className="contact_info">
              <i className="fa fa-envelope-square"></i>
              <a href="mailto:contact@restaurant.com">contact@restaurant.com</a>
            </p>
          </div>
        </div>

        <div className="row">
          <div className="footer-bottom">
            <div className="col-md-5">
              <div className="copyright">
                <p>
                  © 2016 Fable. Designed by
                  <a
                    href="https://linkedin.com/in/kunaalmangal"
                    target="_blank"
                  >
                    {" "}KUNAAL MANGAL
                  </a>
                </p>
              </div>
            </div>
            <div className="col-md-2 text-center">
              <a href="#hero-section" className="scrool top-scroll">
                <i className="fa fa-angle-double-up"></i>
              </a>
            </div>

            <div className="col-md-5">
              <ul className="footer_social">
                <li>Follow Us:</li>
                <li>
                  <a href="#">
                    <i className="fa fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-pinterest"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-youtube"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
