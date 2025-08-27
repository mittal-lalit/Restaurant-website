import React from "react";
import HeroSlides from "../components/HeroSlides";
import RecipeSlide from "../components/Recipeslide";

const Home = () => {
  return (
    <div id="home">
      {/* <!--begin home-hero-section --> */}
      <HeroSlides />
      {/* <!--end home-hero-section -->
  
    <!--begin section-white--> */}
      <section className="section-white">
        {/* <!--begin container--> */}
        <div className="container">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 text-center padding-top-50 padding-bottom-50 wow slideInLeft">
              <span className="comic-text">Discover</span>

              <h2 className="section-title">Our Story</h2>

              <p>
                Curabitur quas nets lacus ets nulat iaculis loremis etis nisle
                varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif
                arcu sit aspernatur nets fugit, sed quia.
              </p>

              <a href="#" className="btn btn-lg btn-yellow">
                OUR RECEIPES
              </a>
            </div>
            {/* <!--end col-md-6-->

          <!--begin col-md-6--> */}
            <div className="col-md-6 wow slideInRight">
              {/* <!--begin carousel1--> */}
              <div
                id="myCarousel1"
                className="carousel carousel1 slide"
                data-interval="true"
              >
                {/* <!--begin carousel-inner--> */}
                <div className="carousel-inner">
                  {/* <!--begin carousel item--> */}
                  <div className="item active">
                    {/* <!--begin image-wrapper--> */}
                    <div className="image-wrapper">
                      <img
                        src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        alt="picture"
                        className="width-100"
                      />
                    </div>
                    {/* <!--end image-wrapper--> */}
                  </div>
                  {/* <!--end carousel item--> */}

                  {/* <!--begin carousel item--> */}
                  <div className="item">
                    {/* <!--begin image-wrapper--> */}
                    <div className="image-wrapper">
                      <img
                        src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        alt="picture"
                        className="width-100"
                      />
                    </div>
                    {/* <!--end image-wrapper--> */}
                  </div>
                  {/* <!--end carousel item--> */}
                </div>
                {/* <!--end carousel-inner--> */}

                {/* <!-- begin carousel-indicators --> */}
                <ol className="carousel-indicators">
                  <li
                    data-target="#myCarousel1"
                    data-slide-to="0"
                    className="active"
                  ></li>
                  <li data-target="#myCarousel1" data-slide-to="1"></li>
                </ol>
                {/* <!-- end carousel-indicators --> */}
              </div>
              {/* <!--end carousel1--> */}
            </div>
            {/* <!--end col-md-6--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end section-white--> */}

      {/* <!--begin image-section --> */}
      <section className="image-section">
        {/* <!--begin image-overlay --> */}
        <div className="image-overlay"></div>
        {/* <!--end image-overlay --> */}

        {/* <!--begin container--> */}
        <div className="container image-section-inside">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-10--> */}
            <div className="col-md-10 col-md-offset-1 text-center">
              <span className="comic-text wow fadeIn">True Passion</span>

              <h3 className="section-title white wow bounceIn">
                Natural Flavours
              </h3>
            </div>
            {/* <!--end col-md-6--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end image-section --> */}

      {/* <!--begin section-white--> */}
      <section className="section-white">
        {/* <!--begin container--> */}
        <div className="container">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 wow slideInLeft">
              {/* <!--begin carousel1--> */}
              <div
                id="myCarousel2"
                className="carousel carousel1 slide"
                data-interval="true"
              >
                {/* <!--begin carousel-inner--> */}
                <div className="carousel-inner">
                  {/* <!--begin carousel item--> */}
                  <div className="item active">
                    {/* <!--begin image-wrapper--> */}
                    <div className="image-wrapper">
                      <img
                        src="https://images.pexels.com/photos/2696064/pexels-photo-2696064.jpeg"
                        alt="picture"
                        className="width-100"
                      />
                    </div>
                    {/* <!--end image-wrapper--> */}
                  </div>
                  {/* <!--end carousel item--> */}

                  {/* <!--begin carousel item--> */}
                  <div className="item">
                    {/* <!--begin image-wrapper--> */}
                    <div className="image-wrapper">
                      <img
                        src="https://images.pexels.com/photos/6937464/pexels-photo-6937464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        alt="picture"
                        className="width-100"
                      />
                    </div>
                    {/* <!--end image-wrapper--> */}
                  </div>
                  {/* <!--end carousel item--> */}
                </div>
                {/* <!--end carousel-inner--> */}

                {/* <!-- begin carousel-indicators --> */}
                <ol className="carousel-indicators">
                  <li
                    data-target="#myCarousel2"
                    data-slide-to="0"
                    className="active"
                  ></li>
                  <li data-target="#myCarousel2" data-slide-to="1"></li>
                </ol>
                {/* <!-- end carousel-indicators --> */}
              </div>
              {/* <!--end carousel1--> */}
            </div>
            {/* <!--end col-md-6--> */}

            {/* <!--begin col-md-6--> */}
            <div className="col-md-6 text-center padding-top-50 padding-bottom-50 wow slideInRight">
              <span className="comic-text">Discover</span>

              <h2 className="section-title">Our Chefs</h2>

              <p>
                Curabitur quas nets lacus ets nulat iaculis loremis etis nisle
                varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif
                arcu sit aspernatur nets fugit, sed quia.
              </p>

              <a href="#" className="btn btn-lg btn-yellow scrool">
                MEET CHEFS
              </a>
            </div>
            {/* <!--end col-md-6--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end section-white--> */}

      {/* <!--begin home-menu-section --> */}
      <section className="home-menu-section">
        {/* <!--begin image-overlay --> */}
        <div className="image-overlay"></div>
        {/* <!--end image-overlay --> */}

        {/* <!--begin container--> */}
        <div className="container image-section-inside">
          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-7--> */}
            <div className="col-md-7">
              <div className="text-center margin-bottom-30">
                <span className="comic-text wow fadeIn">Best Recipes</span>

                <h3 className="section-title white wow bounceIn">
                  AWARDED CHEFS
                </h3>
              </div>

              {/* <!--begin row--> */}
              <div className="row">
                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow fadeInUp">
                  {/* <!--begin menu-wrapper--> */}
                  <div className="menu-wrapper">
                    {/* <!--begin home-menu-list--> */}
                    <div className="home-menu-list">
                      <h5 className="white">English Breakfast</h5>

                      <p className="price">$12.95</p>

                      <span className="dot-line"></span>
                    </div>
                    {/* <!--end home-menu-list--> */}

                    <p className="home-menu-ingredients">
                      Scrambled eggs with crispy bacon, sausage, black pudding,
                      tomato &amp; mushroom.
                    </p>
                  </div>
                  {/* <!--end menu-wrapper--> */}
                </div>
                {/* <!--end col-md-6--> */}

                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow fadeInUp">
                  {/* <!--begin menu-wrapper--> */}
                  <div className="menu-wrapper">
                    {/* <!--begin home-menu-list--> */}
                    <div className="home-menu-list">
                      <h5 className="white">Lasagna Classica</h5>

                      <p className="price">$19.55</p>

                      <span className="dot-line"></span>
                    </div>
                    {/* <!--end home-menu-list--> */}

                    <p className="home-menu-ingredients">
                      Broccoli rabe, ittalian sausage, peperoncino, tomates,
                      flour and roasted garlic.
                    </p>
                  </div>
                  {/* <!--end menu-wrapper--> */}
                </div>
                {/* <!--end col-md-6--> */}

                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow fadeInUp">
                  {/* <!--begin menu-wrapper--> */}
                  <div className="menu-wrapper">
                    {/* <!--begin home-menu-list--> */}
                    <div className="home-menu-list">
                      <h5 className="white">Vegetables Soup</h5>

                      <p className="price">$9.95</p>

                      <span className="dot-line"></span>
                    </div>
                    {/* <!--end home-menu-list--> */}

                    <p className="home-menu-ingredients">
                      Papaya salsa, sliced red radishes, avocado, corn tortilla,
                      spicy tomato ketchup.
                    </p>
                  </div>
                  {/* <!--end menu-wrapper--> */}
                </div>
                {/* <!--end col-md-6--> */}

                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow fadeInUp">
                  {/* <!--begin menu-wrapper--> */}
                  <div className="menu-wrapper">
                    {/* <!--begin home-menu-list--> */}
                    <div className="home-menu-list">
                      <h5 className="white">Toffee Pudding</h5>

                      <p className="price">$10.50</p>

                      <span className="dot-line"></span>
                    </div>
                    {/* <!--end home-menu-list--> */}

                    <p className="home-menu-ingredients">
                      Baked caramel colored sponge cake with raisins, ladled
                      with warm toffee sauce.
                    </p>
                  </div>
                  {/* <!--end menu-wrapper--> */}
                </div>
                {/* <!--end col-md-6--> */}
              </div>
              {/* <!--end row--> */}

              {/* <!--begin row--> */}
              <div className="row text-center margin-top-20 wow bounceIn">
                <a href="#" className="btn btn-lg btn-white-transparent scrool">
                  <i
                    className="pe-7s-note2"
                    style={{
                      fontSize: "20px",
                      float: "left",
                      marginTop: "-3px",
                      marginRight: "10px",
                      color: "#f8bf2c",
                    }}
                  ></i>
                  FULL MENU
                </a>
              </div>
              {/* <!--end row--> */}
            </div>
            {/* <!--end col-md-7--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end home-menu-section --> */}

      {/* <!--begin section-white--> */}
      <section className ="section-white small-padding-bottom">
        {/* <!--begin container--> */}
        <div className="container">
          {/* <!--begin row--> */}
          <div className="row margin-bottom-40">
            {/* <!--begin col-md-12--> */}
            <div className="col-md-12 text-center">
              <div className="text-center">
                <span className="comic-text wow fadeIn">Latest News</span>

                <h2 className="section-title wow bounceIn">
                  Delicious Recipes
                </h2>
              </div>
            </div>
            {/* <!--end col-md-12--> */}
          </div>
          {/* <!--end row--> */}

          {/* <!--begin row--> */}
          <div className="row">
            {/* <!--begin col-md-4 --> */}
            <div className="col-md-4 wow bounceInUp">
              {/* <!--begin blog-item --> */}
              <div className="blog-item">
                {/* <!--begin popup image --> */}
                <div className="popup-wrapper">
                  <div className="popup-gallery">
                    <a href="#" className="blog-item-pic">
                      <img
                        src="https://images.pexels.com/photos/3734026/pexels-photo-3734026.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        className="width-100"
                        alt="pic"
                      />
                      <span className="eye-wrapper">
                        <i className="pe-7s-link eye-icon"></i>
                      </span>
                    </a>
                  </div>
                </div>
                {/* <!--begin popup image --> */}

                {/* <!--begin blog-item_inner --> */}
                <div className="blog-item-inner">
                  <h3 className="blog-title">
                    <a href="#">Brownies and Coffee</a>
                  </h3>

                  <p>
                    Quis autem velis et reprehender etims quiste voluptate velit
                    esse quam nihil etsa illum sedit consequatur quias voluptas
                    sit netsum.
                  </p>

                  <a href="#" className="btn btn-lg btn-yellow-small scrool">
                    DISCOVER MORE
                  </a>
                </div>
                {/* <!--end blog-item-inner --> */}
              </div>
              {/* <!--end blog-item --> */}
            </div>
            {/* <!--end col-md-4--> */}

            {/* <!--begin col-md-4 --> */}
            <div className="col-md-4 wow bounceInUp">
              {/* <!--begin blog-item --> */}
              <div className="blog-item">
                {/* <!--begin popup image --> */}
                <div className="popup-wrapper">
                  <div className="popup-gallery">
                    <a href="#" className="blog-item-pic">
                      <img
                        src="https://images.pexels.com/photos/2835547/pexels-photo-2835547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        className="width-100"
                        alt="pic"
                      />
                      <span className="eye-wrapper">
                        <i className="pe-7s-link eye-icon"></i>
                      </span>
                    </a>
                  </div>
                </div>
                {/* <!--begin popup image --> */}

                {/* <!--begin blog-item_inner --> */}
                <div className="blog-item-inner">
                  <h3 className="blog-title">
                    <a href="#">Oldest London Pub</a>
                  </h3>

                  <p>
                    Quis autem velis et reprehender etims quiste voluptate velit
                    esse quam nihil etsa illum sedit consequatur quias voluptas
                    sit netsum.
                  </p>

                  <a href="#" className="btn btn-lg btn-yellow-small scrool">
                    DISCOVER MORE
                  </a>
                </div>
                {/* <!--end blog-item-inner --> */}
              </div>
              {/* <!--end blog-item --> */}
            </div>
            {/* <!--end col-md-4--> */}

            {/* <!--begin col-md-4 --> */}
            <div className="col-md-4 wow bounceInUp">
              {/* <!--begin blog-item --> */}
              <div className="blog-item">
                {/* <!--begin popup image --> */}
                <div className="popup-wrapper">
                  <div className="popup-gallery">
                    <a href="#" className="blog-item-pic">
                      <img
                        src="https://images.pexels.com/photos/31326931/pexels-photo-31326931/free-photo-of-gourmet-kebabs-and-seafood-platter-on-rustic-table.jpeg?auto=compress&cs=tinysrgb&w=600"
                        className="width-100"
                        alt="pic"
                      />
                      <span className="eye-wrapper">
                        <i className="pe-7s-link eye-icon"></i>
                      </span>
                    </a>
                  </div>
                </div>
                {/* <!--begin popup image --> */}

                {/* <!--begin blog-item_inner --> */}
                <div className="blog-item-inner">
                  <h3 className="blog-title">
                    <a href="#">New Cooking Recipes</a>
                  </h3>

                  <p>
                    Quis autem velis et reprehender etims quiste voluptate velit
                    esse quam nihil etsa illum sedit consequatur quias voluptas
                    sit netsum.
                  </p>

                  <a href="#" className="btn btn-lg btn-yellow-small scrool">
                    DISCOVER MORE
                  </a>
                </div>
                {/* <!--end blog-item-inner --> */}
              </div>
              {/* <!--end blog-item --> */}
            </div>
            {/* <!--end col-md-4--> */}
          </div>
          {/* <!--end row--> */}
        </div>
        {/* <!--end container--> */}
      </section>
      {/* <!--end section-white--> */}

      {/* <!--begin instagram feed --> */}
      <div id="instafeed">
        {/* <!--begin iinstagram-text --> */}
        <div className="instagram-text">
          <a href="#" target="_blank" className="instagram-icon">
            <i className="fa fa-instagram"></i>
          </a>

          <p>
            Please follow on Instagram
            <br />
            for latest recipes.
          </p>
        </div>
        {/* <!--end instagram-text --> */}
      </div>
      {/* <!--end instagram feed --> */}

      {/* <!--begin slideshow section --> */}
      <RecipeSlide />
      {/* <!--end slideshow section --> */}
    </div>
  );
};

export default Home;
