import React from "react";


const cookingSlides = [
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        thumbnail: "https://placehold.co/150x100",
    },
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/29666875/pexels-photo-29666875/free-photo-of-rustic-baking-scene-with-coffee-and-recipe-book.jpeg?auto=compress&cs=tinysrgb&w=600",
        thumbnail: "https://placehold.co/150x100",
    },
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/29666876/pexels-photo-29666876/free-photo-of-cozy-moment-woman-holding-coffee-and-book.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        thumbnail: "https://placehold.co/150x100",
    },
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/8175354/pexels-photo-8175354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        thumbnail: "https://placehold.co/150x100",
    },
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/31378003/pexels-photo-31378003/free-photo-of-gourmet-chocolate-cake-with-pistachios-and-strawberries.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        thumbnail: "https://placehold.co/150x100",
    },
    {
        dishName: "Strawberry Cheesecake",
        description:
            "Quis autem velis et reprehender etims quiste voluptate velit esse quam nihil etsa illum sit sedit consequatur quias voluptas nets.",
        ingredients: [
            "1 / 2 Cup of Mixed Herbs",
            "2 Pieces of Baguette",
            "3 Large Tomatoes",
            "4 Fresh Salads",
            "1 Red Chili",
        ],
        image: "https://images.pexels.com/photos/3296547/pexels-photo-3296547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        thumbnail: "https://placehold.co/150x100",
    },
];
  

const MenuSlides = () => {
  return (
    <section className="section-white no-padding-bottom">
    {/* <!--begin container--> */}
    <div className="container">
      {/* <!--begin row--> */}
      <div className="row">
        {/* <!--begin col-md-12--> */}
        <div className="col-md-12 text-center">
          <div className="text-center">
            <span className="comic-text">Chef's Pick</span>

            <h2 className="section-title no-margin">Cooking Recipes</h2>
          </div>
        </div>
        {/* <!--end col-md-12--> */}
      </div>
      {/* <!--end row--> */}

      {/* <!--begin row--> */}
      <div className="row">
        {/* <!--begin col-md-12--> */}
        <div className="col-md-12 text-center">
          {/* <!--begin rev_slider_108_1_wrapper--> */}
          <div
            id="rev_slider_108_1_wrapper"
            className="rev_slider_wrapper fullwidthbanner-container"
            data-alias="food-carousel80"
            style={{
              margin: "0px auto",
              padding: "0px",
              marginTop: "0px",
              marginBottom: "0px",
            }}
          >
            {/* <!-- START REVOLUTION SLIDER 5.0.7 fullwidth mode --> */}
            <div
              id="rev_slider_108_1"
              className="rev_slider fullwidthabanner"
              style={{ display: "none" }}
              data-version="5.0.7"
            >
              <ul>
                {/* <!-- SLIDE  --> */}
                {cookingSlides.map((item, index) => (
                <li
                 key={index}
                  data-index={`rs-${326 + index}`}
                  data-transition="fade"
                  data-slotamount="7"
                  data-easein="default"
                  data-easeout="default"
                  data-masterspeed="300"
                  data-thumb={item.thumbnail}
                  data-rotate="0"
                  data-saveperformance="off"
                  data-title="Cosmopolitan Cocktail"
                  data-description={item.description}
                >
                  {/* <!-- MAIN IMAGE --> */}
                  <img
                    src={item.image}
                    alt=""
                    data-bgposition="center center"
                    data-bgfit="contain"
                    data-bgrepeat="no-repeat"
                    className="rev-slidebg"
                    data-no-retina
                  />
                  {/* <!-- LAYERS --> */}

                  {/* <!-- LAYER NR. 1 --> */}
                  <div
                    className="tp-caption FoodCarousel-Content   tp-resizeme"
                    id="slide-326-layer-3"
                    data-x="center"
                    data-hoffset=""
                    data-y="center"
                    data-voffset=""
                    data-width="['420']"
                    data-height="['420']"
                    data-transform_idle="o:1;"
                    data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:800;e:Power3.easeInOut;"
                    data-transform_out="auto:auto;s:500;"
                    data-start="bytrigger"
                    data-splitin="none"
                    data-splitout="none"
                    data-responsive_offset="on"
                    data-end="bytrigger"
                    data-lasttriggerstate="reset"
                    style={{
                      zIndex: 5,
                      minWidth: "420px",
                      maxWidth: "420px",
                      whiteSpace: "normal",
                    }}
                  >
                    <span
                      className="foodcarousel-headline"
                      style={{
                        color: "#252525",
                        fontWeight: 700,
                        textDecoration: "underline",
                      }}
                    >
                      {item.dishName}
                    </span>
               
                    <br />
                    1 / 2 Cup of Mixed Herbs
                    <br />
                    1 / 2 Cup of Mixed Herbs
                    <br />
                    3 Large Tomatoes
                    <br />
                    4 Fresh Salads
                    <br />
                    1 Red Chili
                    <hr style={{ borderTop: "1px solid #292e31" }} />
                    Quis autem velis et reprehender etims quiste
                    <br />
                    voluptate velit esse quam nihil etsa illum sit sedit
                    consequatur quias voluptas nets.
                
                  </div>
                

                  {/* <!-- LAYER NR. 2 --> */}
                  <div
                    className="tp-caption FoodCarousel-Button rev-btn "
                    id="slide-326-layer-1"
                    data-x="center"
                    data-hoffset=""
                    data-y="bottom"
                    data-voffset="50"
                    data-width="['auto']"
                    data-height="['auto']"
                    data-transform_idle="o:1;"
                    data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                    data-style_hover="c:rgba(255, 255, 255, 1.00);bg:rgba(41, 46, 49, 1.00);cursor:pointer;"
                    data-transform_in="opacity:0;s:300;e:Power3.easeInOut;"
                    data-transform_out="opacity:0;s:300;s:300;"
                    data-start="0"
                    data-splitin="none"
                    data-splitout="none"
                    data-actions='[{"event":"click","action":"startlayer","layer":"slide-326-layer-3","delay":""},{"event":"click","action":"startlayer","layer":"slide-326-layer-5","delay":"200"},{"event":"click","action":"stoplayer","layer":"slide-326-layer-1","delay":""}]'
                    data-responsive_offset="on"
                    data-responsive="off"
                    data-lasttriggerstate="reset"
                    style={{
                      zIndex: 6,
                      whiteSpace: "nowrap",
                      outline: "none",
                      boxShadow: "none",
                      boxSizing: "border-box",
                      MozBoxSizing: "border-box",
                      WebkitBoxSizing: "border-box",
                    }}
                  >
                    <i
                      className="pe-7s-note2"
                      style={{
                        fontSize: "21px",
                        float: "left",
                        marginTop: "-6px",
                        marginRight: "10px",
                      }}
                    ></i>{" "}
                    VIEW RECIPE
                  </div>

                  {/* <!-- LAYER NR. 3 --> */}
                  <div
                    className="tp-caption FoodCarousel-CloseButton rev-btn  tp-resizeme"
                    id="slide-326-layer-5"
                    data-x="441"
                    data-y="110"
                    data-width="['auto']"
                    data-height="['auto']"
                    data-transform_idle="o:1;"
                    data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                    data-style_hover="c:rgba(255, 255, 255, 1.00);bg:rgba(41, 46, 49, 1.00);cursor:pointer;"
                    data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:800;e:Power3.easeInOut;"
                    data-transform_out="auto:auto;s:500;"
                    data-start="bytrigger"
                    data-splitin="none"
                    data-splitout="none"
                    data-actions='[{"event":"click","action":"stoplayer","layer":"slide-326-layer-3","delay":""},{"event":"click","action":"stoplayer","layer":"slide-326-layer-5","delay":""},{"event":"click","action":"startlayer","layer":"slide-326-layer-1","delay":""}]'
                    data-responsive_offset="on"
                    data-end="bytrigger"
                    data-lasttriggerstate="reset"
                    style={{
                      zIndex: 7,
                      whiteSpace: "nowrap",
                      outline: "none",
                      boxShadow: "none",
                      boxSizing: "border-box",
                      MozBoxSizing: "border-box",
                      WebkitBoxSizing: "border-box",
                    }}
                  >
                    <i className="fa fa-remove"></i>
                  </div>
                </li>
                     ))}

              </ul>

              <div
                className="tp-bannertimer tp-bottom"
                style={{ visibility: "hidden", important: true }}
              ></div>
            </div>
          </div>
          {/* <!--end rev_slider_108_1_wrapper--> */}
        </div>
        {/* <!--end col-md-12--> */}
      </div>
      {/* <!--end row--> */}
    </div>
    {/* <!--end container-->     */}
  </section>
  );
};
export default MenuSlides;