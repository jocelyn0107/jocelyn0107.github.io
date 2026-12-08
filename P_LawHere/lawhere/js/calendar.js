var today = new Date(); // 오늘 날짜

function buildCalendar() { // 현재 달
    var nMonth = new Date(today.getFullYear(), today.getMonth(), 1); // 이번 달의 첫째 날
    var lastDate = new Date(today.getFullYear(), today.getMonth() + 1, 0); // 이번 달의 마지막 날
    var tblCalendar = document.getElementById("calendar"); // 테이블 달력을 만들 테이블
    var tblCalendarYM = document.getElementById("calendarYM"); // yyyy년 m월 출력할 곳
    tblCalendarYM.innerHTML = (today.getMonth() + 1) + "월, " + today.getFullYear(); // yyyy년 m월 출력
    // 기존 테이블에 뿌려진 줄, 칸 삭제

    while (tblCalendar.rows.length > 2) {
        tblCalendar.deleteRow(tblCalendar.rows.length - 1);
    }
    var row = null;
    row = tblCalendar.insertRow();
    var cnt = 0;
    // 1일이 시작되는 칸을 맞추어 줌
    for (i = 0; i < nMonth.getDay(); i++) {
        cell = row.insertCell();
        cnt = cnt + 1;
    }

    for (i = 1; i <= lastDate.getDate(); i++) {
        cell = row.insertCell();
        cell.innerHTML = i;
        cnt = cnt + 1;
        if (cnt % 7 == 0) // 1주일이 7일 이므로
            row = tblCalendar.insertRow(); // 줄 추가

        // 일요일
        var currentDate = new Date(today.getFullYear(), today.getMonth(), i);
        if (currentDate.getDay() === 0) {
            cell.classList.add("holiday");
            var holiDiv = document.createElement("div");
            holiDiv.classList.add("holi");
            holiDiv.textContent = "휴일";
            cell.appendChild(holiDiv);
        }
        // 토요일
        if (currentDate.getDay() === 6) {
            var holiDiv = document.createElement("div");
            holiDiv.classList.add("holi");
            holiDiv.textContent = "휴일";
            cell.appendChild(holiDiv);
        }

        // 오늘 이전의 날짜
        // if (currentDate < today) {
        //     var doneDiv = document.createElement("div");
        //     doneDiv.classList.add("done");
        //     doneDiv.textContent = "마감";
        //     cell.appendChild(doneDiv);
        // }

        // 날짜 클릭 시
        cell.onclick = function() {
            var clickedDate = parseInt(this.innerHTML);
            var formattedClickedDate = (today.getMonth() + 1) + "월 " + clickedDate + "일 " + ["일", "월", "화", "수", "목", "금", "토"][this.cellIndex] + "요일";
            $(".current_date").text(formattedClickedDate);
            
            
            buildCalendar();
        };
    }

    // 오늘
    var cells = tblCalendar.getElementsByTagName("td");
    
    for (var i = 0; i < cells.length; i++) {
        var cellDate = parseInt(cells[i].innerHTML);
        if (cellDate === today.getDate()) {
            cells[i].classList.add("today");
            // var doneDiv = cells[i].getElementsByClassName("done")[0];
            // if (doneDiv) {
            //     doneDiv.textContent = "";
            //     doneDiv.classList.remove("done");
            // }
        }
    }
    // 현재 달일 때 prev 버튼을 표시
    if (today.getMonth() === new Date().getMonth()) {
        $('#btn_prev_month').addClass('invisible');
    } else {
        $('#btn_prev_month').removeClass('invisible');
    }
}
buildCalendar(); // 초기 달력 생성

// "이전 달" 버튼 요소 선택
var btnPrevMonth = document.getElementById("btn_prev_month");

btnPrevMonth.addEventListener("click", function() {
    today.setMonth(today.getMonth() - 1);
    buildCalendar();
});

// "다음 달" 버튼 요소 선택
var btnNextMonth = document.getElementById("btn_next_month");

btnNextMonth.addEventListener("click", function() {
    today.setMonth(today.getMonth() + 1);
    buildCalendar();
    $('#btn_prev_month').addClass('visible');
});



var currentDate = new Date();
var months = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
var days = ["일", "월", "화", "수", "목", "금", "토"];
var formattedDate = months[currentDate.getMonth()] + "월 " + currentDate.getDate() + "일 " + days[currentDate.getDay()] + "요일";

$(".current_date").text(formattedDate);



