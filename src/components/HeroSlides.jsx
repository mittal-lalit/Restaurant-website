import React from "react";

import logo1 from "../assets/images/logo.png";
import logo2 from "../assets/images/logo2.png";
import logo3 from "../assets/images/logo3.png";

const slides = [
  {
    slideTitle: "FRENCH CUISINE",
    slideDescription: "",
    slideImage: "https://img.freepik.com/free-photo/asian-ramen-noodles-with-eggs-sauces-placemat_23-2148123647.jpg?t=st=1743335017~exp=1743338617~hmac=5b0f4c2e6b04e3a8622fecd3d5ac5cf18fe773babc889f5541541328cc80183d&w=1380",
    slideImageAlt: "slide1",
    slideThumbnail: "https://placehold.co/150x100",
    layers: {
      layerTitle: "",
      layerDescription: "We're Known for Great French Cooking",
      layerLabel1: "FRENCH CUISINE",
      layerLabel2: "DISCOVER STORY",
      layerImage: logo1,
      layerImageAlt: "slide1",
      layerThumbnail: "",
    },
  },
  {
    slideTitle: "AWARDED CHEFS",
    slideDescription: "",
    slideImage: "https://img.freepik.com/free-photo/colorful-chopped-pepper-salad-with-cherry-tomatoes_114579-71386.jpg?t=st=1743335767~exp=1743339367~hmac=a0f42f32ebcddc6187126e7e49f07eca991d581c03f8f1922cee00d6c06fad32&w=1380",
    slideImageAlt: "slide2",
    slideThumbnail: "https://placehold.co/150x100",
    layers: {
      layerTitle: "",
      layerDescription: "We're Known for Great French Cooking",
      layerLabel1: "AWARDED CHEFS",
      layerLabel2: "MEET CHEFS",
      layerImage: logo2,
      layerImageAlt: "slide2",
      layerThumbnail: "",
    },
  },
  {
    slideTitle: "INGREDIENTS",
    slideDescription: "",
    slideImage: "https://img.freepik.com/free-photo/asian-style-food-bowls-with-chopsticks-copy-space-writing-text_23-2148123705.jpg?t=st=1743335825~exp=1743339425~hmac=6a3a9a2449db6fdc601282cfb74211920719296512d1834986c888c3d41ddbc5&w=1380",
    slideImageAlt: "slide3",
    slideThumbnail: "https://placehold.co/150x100",
    layers: {
      layerTitle: "",
      layerDescription: "We're Known for Great French Cooking",
      layerLabel1: "FRESH INGREDIENTS",
      layerLabel2: "THE INGREDIENTS",
      layerImage: logo3,
      layerImageAlt: "slide1",
      layerThumbnail: "",
    },
  },
];

const HeroSlides = () => {
  return (
    <div id="hero-section" className="home-hero-section">
      <div
        id="rev_slider_202_1_wrapper"
        className="rev_slider_wrapper fullscreen-container"
        data-alias="concept1"
        style={{
          backgroundColor: "#000000",
          padding: "0px",
        }}
      >
        {/* <!-- START REVOLUTION SLIDER 5.1.1RC fullscreen mode --> */}
        <div
          id="rev_slider_202_1"
          className="rev_slider fullscreenbanner"
          style={{
            display: "none",
          }}
          data-version="5.1.1RC"
        >
          <ul>
            {/* <!-- SLIDE  --> */}
            {slides.map((slide, index) => (
              <li
                key={index}
                data-index={`rs-${672 + index}`}
                data-transition="slidingoverlayhorizontal"
                data-slotamount="default"
                data-easein="default"
                data-easeout="default"
                data-masterspeed="default"
                data-thumb={slide.slideThumbnail}
                data-rotate="0"
                data-saveperformance="off"
                data-title={slide.slideTitle}
                data-description={slide.slideDescription}
              >
                {/* <!-- MAIN IMAGE --> */}
                <img
                  src={slide.slideImage}
                  alt={slide.slideImageAlt}
                  data-bgposition="top center"
                  data-bgfit="cover"
                  data-bgrepeat="no-repeat"
                  className="rev-slidebg"
                  data-no-retina
                />
                {/* <!-- LAYERS --> */}

                {/* <!-- LAYER NR. 1 --> */}
                <div
                  className="tp-caption tp-shape tp-shapewrapper"
                  id="slide-672-layer-1"
                  data-x="['center','center','center','center']"
                  data-hoffset="['0','0','0','0']"
                  data-y="['middle','middle','middle','middle']"
                  data-voffset="['0','0','0','0']"
                  data-width="full"
                  data-height="full"
                  data-whitespace="nowrap"
                  data-transform_idle="o:1;"
                  data-transform_in="opacity:0;s:1000;e:Power2.easeInOut;"
                  data-transform_out="opacity:0;s:1000;s:1000;"
                  data-start="0"
                  data-basealign="slide"
                  data-responsive_offset="off"
                  data-responsive="off"
                  style={{
                    zIndex: 5,
                    backgroundColor: "rgba(0, 0, 0, 0.35)",
                    borderColor: "rgba(0, 0, 0, 0)",
                  }}
                ></div>

                {/* <!-- LAYER NR. 2 --> */}
                <div
                  className="tp-caption Concept-SubTitle tp-resizeme"
                  id="slide-674-layer-15"
                  data-x="['center','center','center','center']"
                  data-hoffset="['0','0','0','0']"
                  data-y="['middle','middle','middle','middle']"
                  data-voffset="['-105','-105','-97','-114']"
                  data-width="none"
                  data-height="none"
                  data-whitespace="nowrap"
                  data-transform_idle="o:1;"
                  data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:1500;e:Power3.easeInOut;"
                  data-transform_out="x:left(R);s:1000;e:Power3.easeIn;s:1000;e:Power3.easeIn;"
                  data-start="1500"
                  data-splitin="none"
                  data-splitout="none"
                  data-responsive_offset="on"
                  style={{
                    zIndex: 6,
                    whiteSpace: "nowrap",
                    fontStyle: "italic",
                  }}
                >
                  <img
                    src={slide.layers.layerImage}
                    alt={slide.layers.layerImageAlt}
                    width="350"
                    height="175"
                    data-no-retina
                  />
                </div>

                {/* <!-- LAYER NR. 3 --> */}
                <div
                  className="tp-caption Concept-SubTitle tp-resizeme"
                  id="slide-672-layer-4"
                  data-x="['center','center','center','center']"
                  data-hoffset="['0','0','0','0']"
                  data-y="['middle','middle','middle','middle']"
                  data-voffset="['115','115','107','104']"
                  data-fontsize="['28','28','20','20']"
                  data-lineheight="['28','28','20','20']"
                  data-width="none"
                  data-height="none"
                  data-whitespace="nowrap"
                  data-transform_idle="o:1;"
                  data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:1500;e:Power3.easeInOut;"
                  data-transform_out="x:left(R);s:1000;e:Power3.easeIn;s:1000;e:Power3.easeIn;"
                  data-start="1500"
                  data-splitin="none"
                  data-splitout="none"
                  data-responsive_offset="on"
                  style={{
                    zIndex: 6,
                    whiteSpace: "nowrap",
                    fontStyle: "italic",
                  }}
                >
                  {slide.layers.layerDescription}
                </div>

                {/* <!-- LAYER NR. 4 --> */}
                <div
                  className="tp-caption Concept-Title tp-resizeme"
                  id="slide-672-layer-2"
                  data-x="['center','center','center','center']"
                  data-hoffset="['0','0','0','0']"
                  data-y="['middle','middle','middle','middle']"
                  data-voffset="['50','50','50','50']"
                  data-fontsize="['70','70','50','40']"
                  data-lineheight="['70','70','50','40']"
                  data-width="['none','none','none','400']"
                  data-height="none"
                  data-whitespace="['nowrap','nowrap','nowrap','normal']"
                  data-transform_idle="o:1;"
                  data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:1500;e:Power3.easeInOut;"
                  data-transform_out="x:left(R);s:1000;e:Power3.easeIn;s:1000;e:Power3.easeIn;"
                  data-start="1700"
                  data-splitin="none"
                  data-splitout="none"
                  data-responsive_offset="on"
                  style={{
                    zIndex: 7,
                    whiteSpace: "nowrap",
                    textAlign: "center",
                  }}
                >
                  {slide.layers.layerLabel1}
                </div>

                {/* <!-- LAYER NR. 5 --> */}
                <div
                  className="tp-caption Dining-BtnLight rev-btn"
                  id="slide-672-layer-7"
                  data-x="['center','center','center','center']"
                  data-hoffset="['0','0','0','0']"
                  data-y="['top','top','top','top']"
                  data-voffset="['612','552','641','500']"
                  data-width="none"
                  data-height="none"
                  data-whitespace="nowrap"
                  data-transform_idle="o:1;"
                  data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                  data-style_hover="c:rgba(255, 255, 255, 1.00);bg:rgba(255, 255, 255, 0.15);cursor:pointer;"
                  data-transform_in="z:0;rX:0;rY:0;rZ:0;sX:0.9;sY:0.9;skX:0;skY:0;opacity:0;s:1000;e:Power3.easeInOut;"
                  data-transform_out="auto:auto;s:2;"
                  data-start="2100"
                  data-splitin="none"
                  data-splitout="none"
                  data-actions='[{"event":"click","action":"startlayer","layer":"slide-672-layer-6","delay":""},{"event":"click","action":"scrollbelow","offset":"-76px"}]'
                  data-responsive_offset="on"
                  data-responsive="off"
                  data-end="bytrigger"
                  data-lasttriggerstate="reset"
                  style={{
                    zIndex: 9,
                    whiteSpace: "nowrap",
                    outline: "none",
                    boxShadow: "none",
                    boxSizing: "border-box",
                    MozBoxSizing: "border-box",
                    WebkitBoxSizing: "border-box",
                  }}
                >
                  {slide.layers.layerLabel2}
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
      {/* <!-- END REVOLUTION SLIDER --> */}
    </div>
  );
};

export default HeroSlides;
