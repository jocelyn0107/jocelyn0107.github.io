$(document).ready(function() {
    // footer
    $('.footer').load('footer.html');
	
    $(window).on("resize load",function(){
        $(".mMain1 .swiper-slide").css("height", $(window).height());
        
        /* gnb */
        $(".btnMenu").on("click",function(){
            $(".mGnb").addClass("active");
            $("body").addClass("hiddenScroll");
        });
        $(".mGnb .modalBg, .mGnb > .list > .close").on("click",function(){
            $(".mGnb").removeClass("active");
            $("body").removeClass("hiddenScroll");
        });

        if( $(window).width() > 1024 ) 
        {
            $(".mGnb > .list > ul > li").on("mouseenter",function(e){
                $(".header").addClass("active");
                return false;
            });
            $(".mGnb > .list > ul > li").on("mouseleave",function(e){
                $(".header").removeClass("active");
                return false;
            });
        }
        else
        {
            $(".mGnb > .list > ul > li > a").on("click",function(){
                if( $(this).parent().hasClass("active") )
                {
                    $(this).parent().removeClass("active");
                }
                else
                {
                    $(".mGnb > .list > ul > li").removeClass("active");
                    $(this).parent().addClass("active");
                }
                return false;
            });
        }
        /* //gnb */

    });

    $(".btn_more").hover(function(){
        $(this).removeClass("nohover").stop().addClass("hover");
    }, function(){
        $(this).removeClass("hover").stop().addClass("nohover");
        setTimeout(function(){
            $(".btn_more").stop().removeClass("nohover"); 
        },1000);
    });

    /* scroll */
	$(window).scroll(function(){ 
		var winSc = $(document).scrollTop();
		if( winSc >= $(window).height() )
        {
            $("body").addClass("headerFixed");
        }
		else
        {
			$("body").removeClass("headerFixed");
        }
		
	});
	/* //scroll */

    // 인사말 숫자 애니메이션
    $('.nums').each(function () {
        const $this = $(this),
            countTo = $this.attr('data-count');
        $({
            countNum: $this.text()
        }).animate({
            countNum: countTo
        }, {
            duration: 2500,
            easing: 'linear',
            step: function () {
                $this.text(Math.floor(this.countNum));
            },
            complete: function () {
                $this.text(this.countNum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
                //3자리 마다 콤마 표시 적용
            }
        });
    });

    // 셀렉박스
    $(".select > .sel:not(.disable)").on("click",function () {
        $(this).parent().toggleClass("active");
	});
    $(".lSel button").on("click",function () {
        var selectedText = $(this).text();
        $(this).parent().parent().removeClass("active");
        var $selButton = $(this).parent().prev();
        $selButton.text(selectedText);
	});

    // 탭
    $('.tab_area>div').click(function(){
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
    });

    
    // 상담예약
    $('.reserv_tab_area > .tab_area > div').click(function() {
        var index = $(this).index() + 1;
        $('.reserv_tab_area > .reserv_contents').removeClass('active');
        $('.reserv_tab_area > .reserv_contents').eq(index - 1).addClass('active');
    });
    // 시간 선택
    
    $('.time>.time_scroll_area>div:not(.disable)').click(function(){
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
    });

    //팝업
    $('.modal_exit, .modal_btn_w .modal_btn:last-child').click(function(){
        $('#modalAllWrite, #modalCallReservaion, #modalChatlReservaion').hide();
    });

    $('.btn_popup').click(function() {
        var targetPopup = $(this).data('target');
        $(targetPopup).show();
        $('body').addClass('hiddenScroll');
    });

    // 상담예약 결제 버튼 클릭 시
    $('.btn_pay').click(function(){
        $('#modalCallReservaion').show();
    });
    $('.modal_exit, .modal_btn_w .modal_btn:last-child').click(function() {
        $('.modal_popup').hide();
        $('body').removeClass('hiddenScroll');
    });

    // 상담예약 유형 변호사 선택
    $('.reserv_type_select>div>div.reserv_type').on('click', function(){
        $('.reserv_type_select>div>div.reserv_type').removeClass('active');
        $(this).addClass('active');
        if ($('.reserv_type_01').hasClass('active')) {
            $('.lawyer_representative_price').text('70,000 원');
            $('.lawyer_partner_price').text('30,000 원');
            $('.lawyer_junior_price').text('30,000 원');
        } else if ($('.reserv_type_02').hasClass('active')) {
            $('.lawyer_representative_price').text('100,000 원');
            $('.lawyer_partner_price').text('50,000 원');
            $('.lawyer_junior_price').text('50,000 원');
        } else if ($('.reserv_type_03').hasClass('active')) {
            $('.lawyer_representative_price').text('150,000 원');
            $('.lawyer_partner_price').text('100,000 원');
            $('.lawyer_junior_price').text('100,000 원');
        }
    });
    $('.lawyer_type_select>div>div.lawyer_type').on('click', function(){
        $('.lawyer_type_select>div>div.lawyer_type').removeClass('active');
        $(this).addClass('active');
    });
   

    // 사건문의 문의 버튼 클릭 시
    $('.btn_inquiry').click(function(){
        $('#modalInquiry').show();
    })

    // 예약 및 문의 확인 예약취소 버튼 클릭 시
    $('.btn_reserv_cancel').click(function(){
        $('#modalReservCancel').show();
    });

    // 인증 버튼 클릭 시
    $('.btn_num_chk').click(function(){
        $('.chk_01').addClass('d-block');
    });

    $('.btn_inquiry').click(function(){
        $('.click_after').addClass('d-block');
    })

    $('.calendar_wrap table#calendar tbody tr td').click(function(){
        $(this).addClass('selected');
    });

    // qna
    $(".legal .item td").click(function() {
        var myArticle = $(this).parents().next("tr");
        if (myArticle.hasClass('con')) {
            if (myArticle.hasClass('active')) {
                // 이미 활성화된 경우, 닫습니다.
                myArticle.prev('tr').find('td').removeClass('active');
                myArticle.removeClass('active');
            } else {
                // 다른 모든 활성화된 아티클을 닫습니다.
                $('.legal .item td').removeClass('active');
                $('.legal .con').removeClass('active');
                // 선택한 아티클을 엽니다.
                myArticle.prev('tr').find('td').addClass('active');
                myArticle.addClass('active');
            }
        }
    });


    // 이용약관 보기 버튼
    $('.terms.01').click(function(){
        $('#modalTerms').show();
        $('body').addClass('hiddenScroll');
    });

    // 개인정보 수집 보기 버튼
    $('.terms.02').click(function(){
        $('#modalPersonalTerms').show();
        $('body').addClass('hiddenScroll');
    });
    
});
// 인증번호 확인 버튼 클릭 시
function numCheckClick() {
    var Num = document.getElementById('numCheck').value;
    var chk_02_elements = document.getElementsByClassName('chk_02');
    var chk_03_elements = document.getElementsByClassName('chk_03');

    if (Num === "1234") {
        for (var i = 0; i < chk_02_elements.length; i++) {
            chk_02_elements[i].classList.add('d-block');
            chk_03_elements[i].classList.remove('d-block');
        }
    } else {
        for (var i = 0; i < chk_03_elements.length; i++) {
            chk_03_elements[i].classList.add('d-block');
            chk_02_elements[i].classList.remove('d-block');
        }
    }
}