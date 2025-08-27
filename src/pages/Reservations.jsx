import React from "react";
 
const Reservations = () => {
    return ( 
        <div id="reservation">
        {/* <!--begin reservation-hero-section --> */}
        <section id="hero-section" className="reservation-hero-section">
        
            {/* <!--begin image-overlay --> */}
            <div className="image-overlay"></div>
            {/* <!--end image-overlay --> */}
                
            {/* <!--begin container--> */}
            <div className="container image-section-inside">
    
                {/* <!--begin row--> */}
                <div className="row">
                
                    {/* <!--begin col-md-10--> */}
                    <div className="col-md-10 col-md-offset-1 text-center">
                    
                        <span className="comic-text wow fadeIn" data-wow-delay="0.5s">La Cuisine</span>
                        
                        <h2 className="section-title white wow bounceIn" data-wow-delay="1s">Special Moments</h2>
                        
                        <p className="hero-text wow fadeInUp" data-wow-delay="2s">An unforgettable dining experience in the heart of Covent Garden, London.<br/>Contemporary british menu, inspired by the traditions of Great Britain.</p>
                        
                    </div>
                    {/* <!--end col-md-10--> */}
                
                </div>
                {/* <!--end row--> */}
                
            </div>
            {/* <!--end container-->*/}
            
        </section>
        {/* <!--end reservation-hero-section --> */}

    {/* <!--begin section-white--> */}
    <section className="section-white small-padding no-padding-bottom">
    
      {/* <!--begin container--> */}
      <div className="container"> 

            {/* <!--begin row--> */}
            <div className="row">
            
                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow bounceInUp">
                                    
                    <img src="https://plus.unsplash.com/premium_photo-1726729343701-00ed5b8148b1?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="picture" className="width-100"/>
                                    
                </div>
                {/* <!--end col-md-6--> */}
                
                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 text-center register-inner padding-top-30">
            
                    <span className="comic-text">Reservations</span>
                    
                    <h2 className="section-title">Online Booking</h2>
                    
                    <p>Curabitur quas nets lacus ets nulat iaculis loremis etis nisle varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif arcu sit aspernatur nets fugit, sed quia.</p>                
                    
                    {/* <!--begin success message --> */}
                    <p className="register_success_box" style={{ display: "none" }}>We received your message and you'll hear from us soon. Thank You!</p>
                    {/* <!--end success message --> */}
                    
                    {/* <!--begin register form --> */}
                	<form id="register-form" className="contact" action="php/register.php" method="post">
                        
                        {/* <!--begin col-md-6--> */}
                		<div className="col-md-6">
                
                            <input className="register-input white-input" required="" name="register_names" placeholder="Full Name" type="text"/>
                            <input className="register-input white-input" required="" name="register_phone" placeholder="Phone Number" type="text"/>
                            <input className="register-input white-input" required="" name="register_date" type="date"/>
                                                       
                        </div>
                        {/* <!--end col-md-6--> */}
                        
                        {/* <!--begin col-md-6--> */}
                		<div className="col-md-6">
                        
                            <input className="register-input white-input" required="" name="register_email" placeholder="Email Adress" type="email"/>
                            <select className="register-input white-input" required="" name="register_ticket">
                                <option value="">How Many?</option>
                                <option value="1 Person">1 Person</option>
                                <option value="2 People">2 People</option>
                                <option value="3 People">3 People</option>
                                <option value="4 People">4 People</option>
                                <option value="5 People">5 People</option>
                                <option value="6 People">6 People</option>
                                <option value="7 People">7 People</option>
                                <option value="8 People">8 People</option>
                                <option value="9 People">9 People</option>
                                <option value="10 People">10 People</option>
                            </select>
                            <input className="register-input white-input" required="" name="register_time" placeholder="Booking Time" type="text"/>
                                                         
                        </div>
                        {/* <!--end col-md-6--> */}
                
                        {/* <!--begin col-md-12--> */}
                		<div className="col-md-12">
                        
                            <input value="Book Your Table" id="submit-button" className="register-submit" type="submit"/>
                                                         
                        </div>
                        {/* <!--end col-md-12--> */}
                                            
                    </form>
                    {/* <!--end register form --> */}
                                        
                </div>
                {/* <!--end col-md-6--> */}
                 
            </div>
            {/* <!--end row--> */}
            
        </div>
        {/* <!--end container--> */}
        
    </section>
    {/* <!--end section-white--> */}


    {/* <!-- begin revolution slider --> */}
    <div id="rev_slider_110_1_wrapper" className="rev_slider_wrapper fullscreen-container" data-alias="rotating-words82" style={{ backgroundColor: "#e5e5e5", padding: "0px" }}>
        {/* <!-- START REVOLUTION SLIDER 5.0.7 fullscreen mode --> */}
            <div id="rev_slider_110_1" className="rev_slider fullscreenbanner" style={{ display: "none" }} data-version="5.0.7">
                <ul>	
                
                	{/* <!-- SLIDE  --> */}
                    <li data-index="rs-333" data-transition="fade" data-slotamount="default"  data-easein="Power3.easeInOut" data-easeout="Power3.easeInOut" data-masterspeed="1500"  data-rotate="0"  data-saveperformance="off"  data-title="Intro" data-description="">
                        {/* <!-- MAIN IMAGE --> */}
                        <img src="https://placehold.co/1920x1280"  alt=""  data-bgposition="center center" data-bgfit="cover" data-bgrepeat="no-repeat" data-bgparallax="10" className="rev-slidebg" data-no-retina/>
                        {/* <!-- LAYERS --> */}

                        {/* <!-- BACKGROUND VIDEO LAYER --> */}
                        <div className="rs-background-video-layer" 
                            data-forcerewind="on" 
                            data-volume="mute" 
                            data-videowidth="100%" 
                            data-videoheight="100%" 
                            data-videomp4="videos/restaurant1.mp4" 
                            data-videopreload="preload" 
                            data-videoloop="loopandnoslidestop" 
                            data-forceCover="1" 
                            data-aspectratio="16:9" 
                            data-autoplay="true" 
                            data-autoplayonlyfirsttime="false" 
                            data-nextslideatend="true" 
                        ></div>
                        
                        {/* <!-- LAYER NR. 1 --> */}
                        <div className="tp-caption tp-shape tp-shapewrapper   rs-parallaxlevel-0" 
                             id="slide-333-layer-10" 
                             data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']" 
                             data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" 
                                        data-width="full"
                            data-height="full"
                            data-whitespace="nowrap"
                            data-transform_idle="o:1;"
                 
                             data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;" 
                             data-transform_out="s:300;s:300;" 
                            data-start="0" 
                            data-basealign="slide" 
                            data-responsive_offset="on" 
                            data-responsive="off"
                            
                            style={{
                                zIndex: 5,
                                backgroundColor: "rgba(41, 46, 49, 0.9)",
                                borderColor: "rgba(0, 0, 0, 0.50)",
                              }}> 
                        </div>

                        {/* <!-- LAYER NR. 2 --> */}
                        <div className="tp-caption RotatingWords-TitleWhite   tp-resizeme  toblur rs-parallaxlevel-0" 
                             id="slide-333-layer-1" 
                             data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']" 
                             data-y="['middle','middle','middle','middle']" data-voffset="['-50','-50','-152','-152']" 
                                        data-width="none"
                            data-height="none"
                            data-whitespace="nowrap"
                            data-transform_idle="o:1;"
                 
                             data-transform_in="x:-50px;opacity:0;s:1500;e:Power3.easeInOut;" 
                             data-transform_out="s:300;s:300;" 
                            data-start="750" 
                            data-splitin="none" 
                            data-splitout="none" 
                            data-responsive_offset="on" 

                            
                            style={{ zIndex: 6, whiteSpace: "nowrap" }}>WE LOVE <span style={{ color: "#F2B410" }}>OUR CLIENTS</span>
                        </div>

                        {/* <!-- LAYER NR. 3 --> */}
                        <div className="tp-caption RotatingWords-Button rev-btn  rs-parallaxlevel-0" 
                             id="slide-333-layer-7" 
                             data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']" 
                             data-y="['middle','middle','middle','middle']" data-voffset="['57','27','20','20']" 
                                        data-width="none"
                            data-height="none"
                            data-whitespace="nowrap"
                            data-transform_idle="o:1;"
                                data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                                data-style_hover="c:rgba(255, 255, 255, 1.00);bc:rgba(255, 255, 255, 1.00);cursor:pointer;"
                 
                             data-transform_in="y:100px;sX:1;sY:1;opacity:0;s:2000;e:Power3.easeInOut;" 
                             data-transform_out="y:50px;opacity:0;s:1000;e:Power2.easeInOut;s:1000;e:Power2.easeInOut;" 
                            data-start="750" 
                            data-splitin="none" 
                            data-splitout="none" 
                            data-actions='[{"event":"click","action":"scrollbelow","offset":"-76px"}]'
                            data-responsive_offset="on" 
                            data-responsive="off"
                            
                            style={{ zIndex: 11, whiteSpace: "nowrap", outline: "none", boxShadow: "none", boxSizing: "border-box", MozBoxSizing: "border-box", WebkitBoxSizing: "border-box" }}>Discover History
                        </div>

                    </li>
                </ul>
                <div className="tp-static-layers"></div>
                <div className="tp-bannertimer tp-bottom" style={{ visibility: "hidden" }}></div>	
            </div>
        </div>
    {/* <!-- end revolution slider --> */}

    {/* <!--begin section-white--> */}
    <section className="section-white">
    
      {/* <!--begin container--> */}
      <div className="container"> 

            {/* <!--begin row--> */}
            <div className="row">
            
                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 text-center padding-top-50 padding-bottom-50 wow slideInLeft">
            
                    <span className="comic-text">Relaxing</span>
                    
                    <h2 className="section-title">Atmosphere</h2>
                    
                    <p>Curabitur quas nets lacus ets nulat iaculis loremis etis nisle varius vitae seditum fugiatum ligula aliquam qui sequi. Lorem ipsum dolor sit amet, consectetur adipiscing elit rutrum eleif arcu sit aspernatur nets fugit, sed quia.</p>
                    
                    <a href="gallery.html" className="btn btn-lg btn-yellow">SEE GALLERY</a>
                
                </div>
                {/* <!--end col-md-6--> */}
                
                {/* <!--begin col-md-6--> */}
                <div className="col-md-6 wow slideInRight">
                                    
                    {/* <!--begin carousel1--> */}
                    <div id="myCarousel1" className="carousel carousel1 slide" data-interval="true">
                        
                        {/* <!--begin carousel-inner--> */}
                        <div className="carousel-inner">
                        
                            {/* <!--begin carousel item--> */}
                            <div className="item active">
                            
                                {/* <!--begin image-wrapper--> */}
                                <div className="image-wrapper">
                                    <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="picture" className="width-100"/>
                                </div>
                                {/* <!--end image-wrapper--> */}
                                
                            </div>
                            {/* <!--end carousel item--> */}
                            
                            {/* <!--begin carousel item--> */}
                            <div className="item">
                            
                                {/* <!--begin image-wrapper--> */}
                                <div className="image-wrapper">
                                    <img src="https://placehold.co/800x530" alt="picture" className="width-100"/>
                                </div>
                                {/* <!--end image-wrapper--> */}
                                
                            </div>
                            {/* <!--end carousel item--> */}
                                                       
                        </div>
                        {/* <!--end carousel-inner--> */}
                        
                        {/* <!-- begin carousel-indicators --> */}
                        <ol className="carousel-indicators">
                            <li data-target="#myCarousel1" data-slide-to="0" className="active"></li>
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

    </div>   
    );
};

export default Reservations;
