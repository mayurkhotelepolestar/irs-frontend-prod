

 $("#om-btn").hover(function() {
        $('.other-master').stop().slideDown();
  }, function() {
        $('.other-master').stop().slideUp();
  });


/*=========header============*/

$(".nav-bar-icon").click(function(){
    $('.left-navbar-section').toggleClass('ad-lef-m');
 })

$(".nav-bar-icon").click(function(){
    $('.right-content-section').toggleClass('add-right-m');
 })


$(".mobile-menu").click(function(){
    $('.left-navbar-section').addClass('mobile-menu');
 })

$(".nav-bar-icon2").click(function(){
    $('.left-navbar-section').removeClass('mobile-menu');
 })


 
/*=====User========*/

$("#admin-login").click(function(){
    $(".country-tab").slideToggle();

});

$(".country-tab ul li").click(function(){
    $(".country-tab").fadeOut("slow");

});

$("li#alert").click(function(){
    $(".custom-alert-y").slideToggle();

});

$(document).ready(function(){
    $('[data-toggle="tooltip"]').tooltip();   
});

/*====requisition=====*/

$(".custom-r-i").click(function(){
    $(".custom-tgl-section").fadeToggle("slow");
});




// $(document).ready(function(){
//   $(".create-btn").click(function(){
//     $("#first-approver").fadeIn();
//   });



// });
// $(document).ready(function(){
//   $(".create-btn").click(function(){
//     $("#second-approver").fadeIn();
//   });



// });
// $(document).ready(function(){
//   $(".create-btn").click(function(){
//     $("#third-approver").fadeIn();
//   });



// });

var x = 'first';
var a=1;
function showApprover(){
    var temp=x+a.toString();
    $(document).ready(function(){
        console.log('in jquery',temp)
     $('#'+temp).fadeIn();
 })
   a=a+1;
}



  $("#team-first1-RM").click(function(){
     $("#team-select1").fadeOut();
  });
   $("#team-first1-team").click(function(){
 
    $("#team-select1").fadeIn();
  });
 $("#team-first1-BU").click(function(){
    $("#team-select1").fadeOut();
  });


  $("#team-first2-RM").click(function(){
     $("#team-select2").fadeOut();
  });
   $("#team-first2-team").click(function(){
 
    $("#team-select2").fadeIn();
  });
 $("#team-first2-BU").click(function(){
    $("#team-select2").fadeOut();
  });

  $("#team-first3-RM").click(function(){
     $("#team-select3").fadeOut();
  });
   $("#team-first3-team").click(function(){
 
    $("#team-select3").fadeIn();
  });
 $("#team-first3-BU").click(function(){
    $("#team-select3").fadeOut();
  });



 $("#team-first4-RM").click(function(){
     $("#team-select4").fadeOut();
  });
   $("#team-first4-team").click(function(){
 
    $("#team-select4").fadeIn();
  });
 $("#team-first4-BU").click(function(){
    $("#team-select4").fadeOut();
  });
