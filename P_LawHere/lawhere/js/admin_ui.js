$(document).ready(function() {

    $('.footer').load('a_footer.html');

    // 팝업(x버튼, 확인 버튼 클릭 시 창 닫힘)
    $('.modal_exit, .modal_btn').click(function(){
        $('#modalLoginFail, #modalLogout, #modalNewsAdd, #modalNewsDetail, #modalNewsDelete, #modalQnADelete, #modalQnAAdd, #modalCaseDetail, #modalCaseDetail').hide();
        $('body').removeClass('hiddenScroll');
    });

    
    // gnb 로그아웃 클릭 시
    $('.gnb_logout').click(function(){
        $('#modalLogout').show();
        $('body').addClass('hiddenScroll');        
    });
    // gnb 로그아웃 취소 클릭 시
    $('.btn_logout_cancle').click(function(){
        $('#modalLogout').hide();
        $('body').removeClass('hiddenScroll');    
    });
        
    // 언론보도 등록 클릭 시
    $('.btn_add').click(function(){
        $('#modalNewsAdd').show();
        $('body').addClass('hiddenScroll');  
    });

    // 언론보도 > table 클릭 시 
    $('.admin_news_table tr').click(function(){
        $('#modalNewsDetail').show();
        $('body').addClass('hiddenScroll');
    });

    // 언론보도 detail > 수정 버튼 클릭 시 
    $('.btn_edit').click(function(){
        $('#modalNewsAdd').show();
        $('body').addClass('hiddenScroll');
        $('#modalNewsDetail').hide();
    });

    // 언론보도 detail > 삭제 버튼 클릭 시 
    $('.btn_delete').click(function(){
        $('#modalNewsDelete').show();
        $('body').addClass('hiddenScroll');
        $('#modalNewsDetail').hide();
    });

    // 언론보도 detail > 삭제 > 취소 버튼 클릭 시 
    $('.btn_cancle').click(function(){
        $('#modalNewsDetail').show();
        $('body').addClass('hiddenScroll');
        $('#modalNewsDelete').hide();
    });

    // 법률 Q&A
    $(".admin_legal .item td").click(function() {
        var myArticle = $(this).parents().next("tr");
        if (myArticle.hasClass('con')) {
            if (myArticle.hasClass('active')) {
                // 이미 활성화된 경우, 닫습니다.
                myArticle.prev('tr').find('td').removeClass('active');
                myArticle.removeClass('active');
            } else {
                // 다른 모든 활성화된 아티클을 닫습니다.
                $('.admin_legal .item td').removeClass('active');
                $('.admin_legal .con').removeClass('active');
                // 선택한 아티클을 엽니다.
                myArticle.prev('tr').find('td').addClass('active');
                myArticle.addClass('active');
            }
        }
    });

    // 법률 Q&A > 수정 버튼 클릭 시 
    $('.btn_qna_edit, .btn_add').click(function(){
        $('#modalQnAAdd').show();
        $('body').addClass('hiddenScroll');
    });

    // 법률 Q&A > 삭제 버튼 클릭 시 
    $('.btn_qna_delete').click(function(){
        $('#modalQnADelete').show();
        $('body').addClass('hiddenScroll');
    });

    $('.btn_qna_cancle').click(function(){
        $('#modalQnADelete').hide();
        $('body').removeClass('hiddenScroll');
    });

    // 법률 Q&A > 등록 팝업 > 상단 고정 check box
    $('.top_fixed').click(function(){
        if ($(this).hasClass('active')) {
            $(this).removeClass('active');
        } else {
            $(this).siblings().removeClass('active');
            $(this).addClass('active');
        }
    });

    // 예약 및 문의 확인 탭
    $('.res_tab>button').click(function(){
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
        
        if ($('.res_tab>button:first-child').hasClass('active')) {
            $('.res_tab_01').addClass('active');
            $('.res_tab_02').removeClass('active');
            $('.view_tab').show();
        } else if($('.res_tab>button:last-child').hasClass('active')){
            $('.res_tab_02').addClass('active');
            $('.res_tab_01').removeClass('active');
            $('.view_tab').hide();
        }
    });

    
    // 예약 확인 타임테이블/리스트 탭
    $('.view_tab>div>button').click(function(){
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
        
        if ($('.view_tab>div>button:first-child').hasClass('active')) {
            $('.res_tab_01_01').addClass('active');
            $('.res_tab_01_02').removeClass('active');
        } else if($('.view_tab>div>button:last-child').hasClass('active')){
            $('.res_tab_01_02').addClass('active');
            $('.res_tab_01_01').removeClass('active');
        }
    });

    // 예약확인 > 리스트 table 클릭 시 
    $('.admin_law_table tr').click(function(){
        $('#modalReservationDetail').show();
        $('body').addClass('hiddenScroll');
    });

    // 오늘 예약 전체 체크박스
    $('.item_list_w>div').click(function(){
        // $((this)).removeClass('active');
        if ($((this)).hasClass('active')) {
            $((this)).removeClass('active');
        } else{
            $((this)).addClass('active');
        }
    });

    // 사건 문의 > table 클릭 시 
    $('.case_table tr').click(function(){
        $('#modalCaseDetail').show();
        $('body').addClass('hiddenScroll');
    });

    // 예약 확인 테이블 클릭 시 
    $('.time_top').click(function(){
        $('#modalResInfo').show();
        $('body').addClass('hiddenScroll');
    });




    // calendar
	$(".date").datepicker({
		dateFormat: 'yy.mm.dd',
		prevText: '이전 달',
		nextText: '다음 달',
		monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
		monthNamesShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
		dayNames: ['일', '월', '화', '수', '목', '금', '토'],
		dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
		dayNamesMin: ['일', '월', '화', '수', '목', '금', '토'],
		showMonthAfterYear: true,
		yearSuffix: '년',
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
		beforeShow: function(input, inst) {
		   $('#ui-datepicker-div').removeClass("yearpicker");
	    }
	});
    $(".date").each(function(e){
        $(this).on("propertychange change keyup paste input", function() {
            var week = new Array('일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일');
            var today = new Date( $('.date').eq(e).val()).getDay();
            var todayLabel = week[today];
            $(this).prev().children("span").text( todayLabel.split("요일")[0] );
        });
    })   
    
    $("#menu").formatTxt($("#box-txt"), null, null, function(cx, slc, exc){
		ShowMessage(cx, slc, exc);
	});
});

function resizeHeight()
{
    $(".scroll").each(function () {
        $(this).css("max-height", $(window).height() - 500);
    });

}