
/* ==================================
   s: bus location
================================== */

/* 1. 정류장 데이터 */
const routeStops = [
  { no: '07148', name: '광주역' },
  { no: '07435', name: '문화전당역' },
  { no: '07433', name: '충장로' },
  { no: '07347', name: '금남로상가' },
  { no: '07282', name: '전남대학교' },
  { no: '07367', name: '용봉동' },
  { no: '07297', name: '북구청' },
  { no: '07279', name: '광주역' },
  { no: '07278', name: '시청' },
  { no: '07277', name: '상무지구' },
  { no: '07273', name: '광천터미널' },
  { no: '07271', name: '광주역' },

  { no: '07209', name: '용봉마을' },
  { no: '07207', name: '용봉공원' },
  { no: '07205', name: '전남대후문' },
  { no: '07203', name: '북구청' },
  { no: '07200', name: '중흥동' },
  { no: '07198', name: '문화전당' },
  { no: '07315', name: '금남로' },
  { no: '07313', name: '충장로' },
  { no: '07311', name: '광주역' },
  { no: '07309', name: '시청' },
  { no: '07135', name: '상무지구' },
  { no: '07129', name: '신세계' },

  { no: '07211', name: '용봉마을' },
  { no: '05131', name: '중흥동' },
  { no: '05134', name: '대광교회' },
  { no: '05116', name: '대원여고' },
  { no: '05118', name: '신성시장' },
  { no: '05260', name: '중흥동' },
  { no: '05256', name: '아차산' },
  { no: '05257', name: '용봉초교' },
  { no: '05113', name: '중흥2동' },
  { no: '05108', name: '중흥1동' },
  { no: '05106', name: '중흥동' },
  { no: '05103', name: '전남고' }
];


/* 2. 버스 위치 데이터
   실제 API 연동 전까지 샘플 사용 */
const sampleBuses = [
  { stopIndex: 0, number: '3982', color: 'bus_blue' },
  { stopIndex: 6, number: '3982', color: 'bus_blue' },
  { stopIndex: 11, number: '3958', color: 'bus_green' },
  { stopIndex: 18, number: '3970', color: 'bus_green' },
  { stopIndex: 27, number: '6466', color: 'bus_blue' }
];


/* 3. 노선도 생성 */
function renderRoute() {

  const svg = document.getElementById('routeSvg');

  if (!svg) return;

  const columns = 8;
  const startX = 80;
  const endX = 1120;
  const gapX = (endX - startX) / (columns - 1);
  const gapY = 120;

  const points = routeStops.map((stop, index) => {

    const row = Math.floor(index / columns);
    const col = index % columns;

    const x = row % 2 === 0
      ? startX + col * gapX
      : endX - col * gapX;

    const y = 80 + row * gapY;

    return {
      ...stop,
      x,
      y,
      index
    };
  });


 /* 노선 연결선 */
  let path = '';

  points.forEach((point, index) => {

    if (index === 0) {
      path += `M ${point.x} ${point.y}`;
      return;
    }

    const prev = points[index - 1];

    if (prev.y !== point.y) {

      // 반원의 반지름
      const radius = Math.abs(point.y - prev.y) / 2;

      // 오른쪽 끝인지 왼쪽 끝인지 구분
      const isRight = prev.x > (startX + endX) / 2;

      // 오른쪽은 오른쪽으로, 왼쪽은 왼쪽으로 볼록
      const sweep = isRight ? 1 : 0;

      path += ` A ${radius} ${radius} 0 0 ${sweep} ${point.x} ${point.y}`;

    } else {

      // 같은 행은 직선
      path += ` L ${point.x} ${point.y}`;

    }
  });

  let html = `
    <path class="route_line" d="${path}" />
  `;


  /* 4. 정류장 표시 */
  points.forEach((point, index) => {

    const isStart = index === 0;
    const isEnd = index === points.length - 1;
    const isEndpoint = isStart || isEnd;

    html += `
      <g
        class="stop_item"
        data-index="${index}"
      >

        ${
          isEndpoint
            ? `
              <rect
                x="${point.x - 18}"
                y="${point.y + 54}"
                width="38"
                height="20"
                rx="5"
                fill="#fbeeec"
              />

              <text
                class="endpoint_label"
                x="${point.x}"
                y="${point.y + 68}"
              >
                ${isStart ? '기점' : '종점'}
              </text>
            `
            : ''
        }

        <circle
          class="${isEndpoint ? 'route_endpoint' : 'stop_circle'}"
          cx="${point.x}"
          cy="${point.y}"
          r="${isEndpoint ? 7.5 : 6}"
        />

        <text
          class="stop_number"
          x="${point.x}"
          y="${point.y + 28}"
        >
          ${point.no}
        </text>

        <text
          class="stop_name"
          x="${point.x}"
          y="${point.y + 44}"
        >
          ${point.name}
        </text>

      </g>
    `;
  });


  /* 5. 버스 위치 표시 */
  sampleBuses.forEach(bus => {

    const point = points[bus.stopIndex];

    if (!point) return;

    html += `
      <g>

        <rect
          class="bus_marker ${bus.color || ''}"
          x="${point.x - 15}"
          y="${point.y - 15}"
          width="30"
          height="30"
          rx="6"
        />

        <g
          class="bus_icon"
          transform="translate(${point.x - 10}, ${point.y - 10})"
        >
          <path d="M6 2C4.34375 2 3 3.34375 3 5V14C3 14.9312 3.6375 15.7156 4.5 15.9375V17C4.5 17.5531 4.94687 18 5.5 18H6C6.55312 18 7 17.5531 7 17V16H13V17C13 17.5531 13.4469 18 14 18H14.5C15.0531 18 15.5 17.5531 15.5 17V15.9375C16.3625 15.7156 17 14.9312 17 14V5C17 3.34375 15.6562 2 14 2H6ZM5 6C5 5.44688 5.44688 5 6 5H14C14.5531 5 15 5.44688 15 6V9C15 9.55312 14.5531 10 14 10H6C5.44688 10 5 9.55312 5 9V6ZM6 12C6.55312 12 7 12.4469 7 13C7 13.5531 6.55312 14 6 14C5.44688 14 5 13.5531 5 13C5 12.4469 5.44688 12 6 12ZM14 12C14.5531 12 15 12.4469 15 13C15 13.5531 14.5531 14 14 14C13.4469 14 13 13.5531 13 13C13 12.4469 13.4469 12 14 12Z" />
        </g>

        <text
          class="bus_number"
          x="${point.x}"
          y="${point.y - 19}"
        >
          ${bus.number}
        </text>

      </g>
    `;
  });

  svg.innerHTML = html;
  
  // 정류장 클릭 이벤트
  svg.querySelectorAll('.stop_circle').forEach(item => {

    item.addEventListener('click', function () {


    });

  });
  // SVG 높이 자동 계산
  const totalRows = Math.ceil(routeStops.length / columns);
  const svgHeight = 80 + (totalRows - 1) * gapY + 100;

  svg.setAttribute('viewBox', `0 0 1200 ${svgHeight}`);

}


/* 6. 실행 */
document.addEventListener('DOMContentLoaded', function () {

  renderRoute();

  const refreshBtn = document.getElementById('refreshBtn');

  if (refreshBtn) {
    refreshBtn.addEventListener('click', renderRoute);
  }

});


/* ==================================
   e: bus location
================================== */
