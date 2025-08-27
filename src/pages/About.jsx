import React from "react";

import menu_logo from "./../assets/images/menu-logo.png";

const slides = [
  {
    slideTitle: "Real Webdesign",
    slideDescription: "",
    slideImage: "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    slideImageAlt: "slide1",
    slideThumbnail: "",
  },
  {
    slideTitle: "Real Webdesign",
    slideDescription: "",
    slideImage: "https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    slideImageAlt: "slide2",
    slideThumbnail: "",
  },
  {
    slideTitle: "Real Webdesign",
    slideDescription: "",
    slideImage: "https://images.pexels.com/photos/1581554/pexels-photo-1581554.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    slideImageAlt: "slide3",
    slideThumbnail: "",
  },
  {
    slideTitle: "Real Webdesign",
    slideDescription: "",
    slideImage: "https://images.pexels.com/photos/2159074/pexels-photo-2159074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    slideImageAlt: "slide4",
    slideThumbnail: "",
  },
];

const About = () => {
  return (
    <div id="about">
      {/* <!--begin about-hero-section --> */}
      <section id="hero-section" className="about-hero-section">
        {/* <!--begin image-overlay --> */}
        <div className="image-overlay"></div>
        {/* <!--end image-overlay --> */}

        {/* <!--begin container--> */}
        <div className="container image-section-inside">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-10--> */}
            <div className="col-md-10 col-md-offset-1 text-center">
              <span className="comic-text wow fadeIn" data-wow-delay="0.5s">
                True Passion
              </span>

              <h2
                className="section-title white wow bounceIn"
                data-wow-delay="1s"
              >
                Natural Flavours
              </h2>

              <p className="hero-text wow fadeInUp" data-wow-delay="2s">
                Opened in February 2016, La Cuisine is the largest restaurants
                in London.
                <br />A bustling atmospheric restaurant, with a huge open
                kitchen.
              </p>
            </div>
            {/* <!--end col-md-10--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container-->     */}
      </section>
      {/* <!--end about-hero-section --> */}

      {/* <!--begin section-white--> */}
      <section className="section-white">
        {/* <!--begin container--> */}
        <div className="container">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 wow slideInLeft">
              <img
                src="https://images.unsplash.com/photo-1542010589005-d1eacc3918f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZvb2QlMjByZWNpcGVzfGVufDB8fDB8fHww"
                alt="picture"
                className="width-100"
              />
            </div>
            {/* <!--end col-md-6--> */}

            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 text-center padding-top-40 padding-bottom-40 wow slideInRight">
              <span className="comic-text">Discover</span>

              <h2 className="section-title">Best Recipes</h2>

              <p>
                Curabitur quas nets lacus ets nulat iaculis loremis etis nisle
                varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif
                arcu sit aspernatur nets fugit, sed quia.
              </p>

              <a href="#" className="btn btn-lg btn-yellow scrool">
                OUR RECEIPES
              </a>
            </div>
            {/* <!--end col-md-6--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end section-white--> */}

      <div
        id="rev_slider_30_1_wrapper"
        className="rev_slider_wrapper fullwidthbanner-container"
        data-alias="media-carousel-autoplay30"
        style={{
          margin: "0px auto",
          backgroundColor: "#fff",
          padding: "0px",
          marginTop: "0px",
          marginBottom: "0px",
        }}
      >
        {/* <!-- START REVOLUTION SLIDER 5.0.7 fullwidth mode --> */}
        <div
          id="rev_slider_30_1"
          className="rev_slider fullwidthabanner"
          style={{ display: "none" }}
          data-version="5.0.7"
        >
          <ul>
            {/* <!-- SLIDE  --> */}
            {slides.map((slide, index) => (
              <li
                key={index}
                data-index={`rs-${122 + index}`}
                data-transition="fade"
                data-slotamount="7"
                data-easein="default"
                data-easeout="default"
                data-masterspeed="300"
                data-rotate="0"
                data-saveperformance="off"
                data-title={slide.slideTitle}
                data-param1="Regular Image"
                data-description=""
              >
                {/* <!-- MAIN IMAGE --> */}
                <img
                  src={slide.slideImage}
                  alt=""
                  data-bgposition="center center"
                  data-bgfit="cover"
                  data-bgrepeat="no-repeat"
                  className="rev-slidebg"
                  data-no-retina
                />
              </li>
            ))}
          </ul>

          <div
            className="tp-bannertimer tp-bottom"
            style={{ visibility: "hidden", important: true }}
          ></div>
        </div>
      </div>
      {/* <!-- END REVOLUTION SLIDER --> */}

      {/* <!--begin section-white--> */}
      <section className="section-white small-padding no-padding-bottom">
        {/* <!--begin container--> */}
        <div className="container">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 text-center padding-top-50 padding-bottom-50 wow slideInLeft">
              <span className="comic-text">Discover</span>

              <h2 className="section-title">Our Chefs</h2>

              <p>
                Curabitur quas nets lacus ets nulat iaculis loremis etis nisle
                varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif
                arcu sit aspernatur nets fugit, sedit quiadused fuscentinusad
                sagittis odio magna, in ultricies ex tincidunt.
              </p>

              <img src={menu_logo} alt="picture" />
            </div>
            {/* <!--end col-md-6--> */}

            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 wow slideInRight">
              <img
                src="https://images.unsplash.com/photo-1629407119384-d42320c3e576?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="picture"
                className="width-100"
              />
            </div>
            {/* <!--end col-md-6--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end section-white--> */}
    </div>
  );
};
export default About;
