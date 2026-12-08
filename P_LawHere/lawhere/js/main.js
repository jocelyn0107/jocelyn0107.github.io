//메인 슬라이드
const swiperMain1 = new Swiper(".mMain1 .swiper", {
    loop:true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false
    },
    pagination: {
        el: ".mMain1 .swiper-pagination",
    },
    on: {
        slideChange : function() {
            var currentSlide = 1;
            if( this.activeIndex == "4" )
                currentSlide = 1;
            else
                currentSlide = this.activeIndex;

                // console.log( parseInt(currentSlide) - 1 );
            $(".mMain1 .swiper-pagination-bullets").eq( this.activeIndex ).addClass("filled");
            
        },
        slideChangeTransitionStart: function(){
            //$(".mMain1 .swiper-slide").eq( this.activeIndex ).addClass("animate");
        },
        slideChangeTransitionEnd: function(){
            $(".mMain1 .swiper-slide").removeClass("animate");
            $(".mMain1 .swiper-slide").eq( this.activeIndex ).addClass("animate");
        },
    },
});

//업무 분야
var swiperMain3 = new Swiper(".mMain3 .swiper", {
    slidesPerView: "auto",
    spaceBetween: 30,
    centeredSlides: true,
    mousewheel: {
        //releaseOnEdges: true,
    },
    breakpoints: {
        500: {
            slidesPerView: "auto",
            spaceBetween: 30,
        },
        600: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        768: {
            slidesPerView: 2.5,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: "auto"
        },
    },
});
$(window).on("resize",function(){
    $(".mMain3 .swiper").update();
})

/* animate */
function aniOnOff($ele){
    var scrollPos = $(window).scrollTop()+$(window).height();
    if (scrollPos > ($ele.offset().top + 100)) {
        $ele.addClass("animate");
    } else {
        $ele.removeClass("animate");
    }
}
$(window).on("scroll load", function(event){
    if ($(".jsAnimate2").length) {
        // 'jsAnimate2' 클래스를 가진 요소에 대해 애니메이션 함수를 호출합니다.
        aniOnOff($(".jsAnimate2"));
    }
});
/* //animate */

$(window).scroll(function(){
    /* main4 */
    var scrollPosition = window.scrollY || document.documentElement.scrollTop;
    var scrollPosition2 = (scrollPosition - $(".mMain4").offset().top) + 300;
    if( $(window).width() > 1024 ) 
        $(".mMain4 .marquee").css("transform", "translate3d( " + -(scrollPosition2*2.5) + "px , 0px, 0px)");
    else
        $(".mMain4 .marquee").css("transform", "translate3d( " + -(scrollPosition2*1.5) + "px , 0px, 0px)");
});