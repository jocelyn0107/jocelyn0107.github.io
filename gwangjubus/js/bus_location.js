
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
  { stopIndex: 6, number: '3982' },
  { stopIndex: 11, number: '3958' },
  { stopIndex: 18, number: '3970' },
  { stopIndex: 27, number: '6466' }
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
        style="cursor:pointer;"
      >

        ${
          isEndpoint
            ? `
              <rect
                x="${point.x - 28}"
                y="${point.y - 44}"
                width="56"
                height="20"
                rx="5"
                fill="#0051D9"
              />

              <text
                class="endpoint_label"
                x="${point.x}"
                y="${point.y - 30}"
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
          r="${isEndpoint ? 6 : 4.5}"
        />

        <text
          class="stop_number"
          x="${point.x}"
          y="${point.y + 30}"
        >
          ${point.no}
        </text>

        <text
          class="stop_name"
          x="${point.x}"
          y="${point.y + 50}"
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

        <circle
          class="bus_marker"
          cx="${point.x}"
          cy="${point.y}"
          r="12"
        />

        <text
          class="bus_text"
          x="${point.x}"
          y="${point.y}"
        >
          B
        </text>

        <text
          class="bus_number"
          x="${point.x}"
          y="${point.y - 15}"
        >
          ${bus.number}
        </text>

      </g>
    `;
  });


  svg.innerHTML = html;
  
  // 정류장 클릭 이벤트
  svg.querySelectorAll('.stop_item').forEach(item => {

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
