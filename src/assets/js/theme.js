

/*=========header============*/

$(".mobile-menu-icon").click(function(){
    $('.left-navbar-section').toggleClass('ad-lef-m');
 })


$(".mobile-menu").click(function(){
    $('.left-navbar-section').addClass('mobile-menu');
 })

$(".nav-bar-icon2").click(function(){
    $('.left-navbar-section').removeClass('mobile-menu');
 })


/*=========side-menu============*/

$("#menu-close").click(function(e) {
       e.stopPropagation();
       $("#sidebar-wrapper").toggleClass("active");
       $('.overlay').toggleClass('overlay-show')
 });
   $("#menu-toggle").click(function(e) {
       e.stopPropagation();
       $("#sidebar-wrapper").toggleClass("active");
       $('.overlay').toggleClass('overlay-show')
   });

$(document).click(function(){
    if($("#sidebar-wrapper").hasClass('active')){
        $("#sidebar-wrapper").removeClass("active");
        $('.overlay').removeClass('overlay-show')
    }
});






