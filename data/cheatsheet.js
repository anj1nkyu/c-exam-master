// 시험 직전 1분 치트시트 & 왕초보 용어 1초 번역기
window.CHEATSHEET_DATA = {
  glossary: `
    <div class="cs-card">
      <h4>🗣️ 외계어처럼 느껴지는 C언어 용어 1초 번역기</h4>
      <table class="cs-table">
        <thead><tr><th>용어 / 기호</th><th>왕초보 1초 번역</th><th>시험 핵심 포인트</th></tr></thead>
        <tbody>
          <tr><td><code>변수 (Variable)</code></td><td>값을 담는 이름표 붙은 상자</td><td>초기화 안 하면 쓰레기값(garbage value)</td></tr>
          <tr><td><code>자료형 (Type)</code></td><td>상자의 종류와 크기 (정수/실수/문자)</td><td>정수 상자에 실수 넣으면 소수점 버림</td></tr>
          <tr><td><code>printf</code></td><td>화면에 찍어주는 프린터</td><td><code>&amp;</code> 안 붙임! <code>%</code> 개수 = 뒤 변수 개수</td></tr>
          <tr><td><code>scanf</code></td><td>키보드 입력을 상자에 배달하는 택배기사</td><td>변수 앞에 주소 <code>&amp;</code> 필수! VS에선 <code>#define _CRT_SECURE_NO_WARNINGS</code></td></tr>
          <tr><td><code>%d, %lf, %c</code></td><td>"여기에 변수 값 끼워 넣어!" 빈칸 도장</td><td>scanf에서 float=<code>%f</code>, double=<code>%lf</code> 엄격 구분</td></tr>
          <tr><td><code>&amp;x</code> (scanf)</td><td>변수 x의 집 주소(메모리 주소)</td><td>비트 연산자 <code>x &amp; y</code>와는 다른 용도!</td></tr>
          <tr><td><code>=</code> vs <code>==</code></td><td><code>=</code>는 대입(←), <code>==</code>는 같은지 비교</td><td>비교 결과는 참=<code>1</code>, 거짓=<code>0</code></td></tr>
          <tr><td><code>형변환 (Casting)</code></td><td>상자 종류를 강제로 바꿔서 계산</td><td><code>(double)5/4 = 1.25</code> vs <code>(double)(5/4) = 1.0</code></td></tr>
          <tr><td><code>오버플로우</code></td><td>상자 최대치를 넘쳐 최솟값으로 한 바퀴 돎</td><td><code>short</code>: <code>32767 + 1 = -32768</code></td></tr>
          <tr><td><code>return 0;</code></td><td>OS에 "정상 종료했습니다" 보고</td><td>"출력 없음(void)"과 다름!</td></tr>
        </tbody>
      </table>
    </div>
  `,
  types: `
    <div class="cs-card">
      <h4>📦 자료형 크기 & 범위표 (Visual Studio 기준 — 3장 p.14 별표 암기!)</h4>
      <table class="cs-table">
        <thead><tr><th>자료형</th><th>크기</th><th>표현 범위</th><th>형식 지정자</th></tr></thead>
        <tbody>
          <tr><td><code>char</code></td><td>1 byte</td><td>-128 ~ 127 (문자 1개)</td><td><code>%c</code> (숫자로 보면 <code>%d</code>)</td></tr>
          <tr><td><code>short</code></td><td>2 byte</td><td>-32,768 ~ 32,767</td><td><code>%hi</code> (half int) / <code>%hd</code></td></tr>
          <tr><td><code>int</code></td><td>4 byte</td><td>약 -21억 ~ +21억 (정수 기본)</td><td><code>%d</code></td></tr>
          <tr><td><code>long</code></td><td>4 byte</td><td>약 -21억 ~ +21억 (VS 기준)</td><td><code>%ld</code></td></tr>
          <tr><td><code>long long</code></td><td>8 byte</td><td>매우 큰 정수</td><td><code>%lld</code></td></tr>
          <tr><td><code>float</code></td><td>4 byte</td><td>실수 (소수점 약 6자리)</td><td><code>%f</code></td></tr>
          <tr><td><code>double</code></td><td>8 byte</td><td>실수 기본 (소수점 약 15자리)</td><td><code>%lf</code> (printf는 <code>%f</code>도 OK)</td></tr>
        </tbody>
      </table>
      <p><strong>💡 진법 출력:</strong> <span style="color:#e11d48;font-weight:800;">❌ 16진수(%#x 등, p.29–30)는 이번 중간고사 출제 제외!</span></p>
      <p><strong>💡 변수 명명 규칙(3장 p.12, 녹음4):</strong> 공백 X, <b>첫 글자는 영문자 또는 <code>_</code></b>, 숫자 시작 불가, 키워드 단독 불가(<b>단 <code>_for_</code>, <code>for_while</code>은 O!</b>)</p>
    </div>
  `,
  precedence: `
    <div class="cs-card">
      <h4>⚖️ 연산자 우선순위 1초 공식 (4장 p.45–46 빨간 별표 2개!)</h4>
      <p style="font-size:15px; font-weight:800; color:var(--primary); text-align:center; padding:8px; background:var(--surface); border-radius:8px;">
        괄호 () &gt; 단항 (++, --, !, ~, (형변환)) &gt; 산술 (*, /, % &gt; +, -) &gt; 시프트 (&lt;&lt;, &gt;&gt;) &gt; 관계 (&lt;, &gt;, ==, !=) &gt; 비트 (&amp;, ^, |) &gt; 논리 (&amp;&amp; &gt; ||) &gt; 삼항 (?:) &gt; 대입 (=, +=) &gt; 콤마 (,)
      </p>
      <ul>
        <li><b>우결합(오른쪽 → 왼쪽)</b> : 단항 연산자, <b>대입 연산자(<code>a = b = 1</code>)</b>, 삼항 연산자</li>
        <li><b>좌결합(왼쪽 → 오른쪽)</b> : 산술·관계·논리 등 대부분의 이항 연산자 (예: <code>a % b / c</code>는 <code>(a % b) / c</code>)</li>
        <li><b>복합 대입 전개</b> : <code>x *= y + 1</code> → 반드시 우변 전체 괄호! <code>x = x * (y + 1)</code></li>
        <li><b>자동 형변환(승급)</b> : 서로 다른 자료형 연산 시 더 크고 넓은 쪽(<code>int → double</code>)으로 자동 변환</li>
        <li><b>명시적 형변환 괄호</b> : <code>(double)5 / 4 = 1.25</code> / <code>(double)(5 / 4) = 1.0</code> / <code>(int)1.3 + (int)1.8 = 2</code></li>
      </ul>
    </div>
  `,
  traps: `
    <div class="cs-card">
      <h4>🚨 5장 조건문 & 4장 킬러 함정 5선</h4>
      <ol>
        <li><b><code>if / else</code> 중괄호 <code>{ }</code> 생략 함정 (5장 p.14)</b><br/>중괄호가 없으면 바로 아래 <b>딱 1줄만</b> 조건에 종속! 들여쓰기가 되어 있어도 2번째 줄은 무조건 출력됩니다.</li>
        <li><b><code>switch</code>에서 <code>break;</code> 누락 (fall-through, 5장 p.40)</b><br/>일치하는 <code>case</code>로 점프한 뒤 <code>break;</code>를 만날 때까지 아래 <code>case</code>와 <code>default</code>까지 줄줄이 전부 실행됩니다.</li>
        <li><b>전위(<code>++x</code>) vs 후위(<code>x++</code>) (4장 p.16–17)</b><br/><code>y = ++x</code>는 먼저 증가 후 대입 / <code>y = x++</code>는 먼저 대입 후 나중에 증가!</li>
        <li><b>관계 연산자 섞인 수식 (4장 p.33 시험 유형!)</b><br/><code>(3 &gt;= 2) + 5</code> → 참은 숫자 <code>1</code>이므로 <code>1 + 5 = 6</code>!</li>
        <li><b><code>if (조건);</code> 뒤에 세미콜론 함정 (5장 p.8)</b><br/><code>if (score &gt;= 60);</code> 처럼 세미콜론을 붙이면 조건문이 거기서 끝나버려 다음 줄이 무조건 실행됩니다.</li>
      </ol>
    </div>
  `,
  ascii: `
    <div class="cs-card">
      <h4>🔤 아스키코드 & 이스케이프 시퀀스 (3장 p.50–58)</h4>
      <table class="cs-table">
        <thead><tr><th>문자 / 기호</th><th>값 / 의미</th><th>비고</th></tr></thead>
        <tbody>
          <tr><td><code>NULL</code></td><td>0</td><td>3장 p.51 형광펜 강조</td></tr>
          <tr><td><code>'\\a'</code> (BELL)</td><td>7</td><td>경고음(삐 소리), 3장 p.51 형광펜</td></tr>
          <tr><td><code>'0'</code> ~ <code>'9'</code></td><td>48 ~ 57</td><td>숫자 <code>1</code>(값 1) ≠ 문자 <code>'1'</code>(값 49)</td></tr>
          <tr><td><code>'A'</code> ~ <code>'Z'</code></td><td>65 ~ 90</td><td><code>'A' + 1</code> = <code>'B'</code> (66)</td></tr>
          <tr><td><code>'a'</code> ~ <code>'z'</code></td><td>97 ~ 122</td><td>소문자 = 대문자 + 32</td></tr>
          <tr><td><code>'\\n'</code> / <code>'\\t'</code> / <code>'\\b'</code></td><td>줄바꿈 / 탭 / 백스페이스</td><td>이스케이프 시퀀스는 <b>문자 1개</b> 취급!</td></tr>
          <tr><td><code>%%</code> (printf 안)</td><td><code>%</code> 기호 자체 출력</td><td>4장 p.9 예제</td></tr>
        </tbody>
      </table>
      <p><strong>💡 입력 버퍼 주의 (3장 p.59):</strong> 숫자 <code>scanf("%d", &amp;n)</code> 뒤 곧바로 문자 <code>scanf("%c", &amp;c)</code>를 쓰면 엔터키(<code>'\\n'</code>)가 먹혀버립니다 → 중간에 <code>getchar();</code>로 버퍼를 비워야 함!</p>
    </div>
  `,
  loops: `
    <div class="cs-card">
      <h4>🔄 6장 반복문 3총사 비교 (필기 핵심 총정리!)</h4>
      <table class="cs-table">
        <thead><tr><th>종류</th><th>최소 실행</th><th>특징 &amp; 용도</th><th>주의 포인트</th></tr></thead>
        <tbody>
          <tr><td><code>while (조건)</code></td><td><b>0회</b></td><td>조건 먼저 검사 (횟수 모를 때)</td><td><code>while(1)</code>·<code>while(-1)</code>은 참(무한), <code>while(0)</code>은 거짓</td></tr>
          <tr><td><code>do { ... } while (조건);</code></td><td><b>1회</b></td><td>일단 실행 후 조건 검사 (메뉴·자릿수)</td><td><b>끝에 세미콜론 <code>;</code> 필수!</b></td></tr>
          <tr><td><code>for (초기; 조건; 증감)</code></td><td><b>0회</b></td><td>횟수 정해졌을 때</td><td><code>for(;;)</code>는 무한 반복</td></tr>
        </tbody>
      </table>
      <ul>
        <li><b><code>for</code> 실행 순서 (p.31)</b> : <b>①초기화(1회) → ②조건 → ③몸체 → ④증감 → ②조건</b> (탈출 직후 <code>i</code>는 경계값 +1!)</li>
        <li><b>초기화 공식 (p.13, 17)</b> : 덧셈 누적 <code>sum = 0</code> / 곱셈·팩토리얼 누적 <code>fact = 1</code></li>
        <li><b><code>for (...);</code> 함정</b> : 세미콜론 붙이면 공회전만 하고 종료! (다음 줄이 1번만 실행됨)</li>
        <li><b>중첩 루프 (p.42–43)</b> : 총 실행 횟수 = <code>바깥 × 안쪽</code>, <code>printf("\\n")</code>은 바깥 루프 안(안쪽 루프 끝)에 배치</li>
        <li><b><code>break;</code> (p.45–46)</b> : 자신이 속한 <b>가장 가까운 루프 딱 1개만</b> 즉시 탈출! (바깥 루프는 계속 실행)</li>
        <li><b><code>continue;</code> (p.49–51)</b> : 뒤 문장 무시하고 다음 반복(<code>for</code>는 증감식 <code>i++</code>)으로 점프!</li>
        <li><b>형식 지정자 엄격 채점 (녹음4)</b> : <code>float=%f</code>, <code>double=%lf</code> (<code>printf</code>·<code>scanf</code> 모두 정석!) · <code>printf("%d", 3.4)</code>는 <b>쓰레기값!</b></li>
        <li><b>❌ 이번 시험 제외 (녹음4)</b> : <b>비트 연산자(p.34~44) · 16진수(p.29~30) · <code>long double</code></b></li>
        <li><b>서식 &amp; 난수</b> : <code>%5d</code>(공백 오른쪽 정렬), <code>%05d</code>(앞자리 <code>0</code> 채움), 난수는 <code>srand(time(NULL));</code> (<code>&lt;stdlib.h&gt;</code>, <code>&lt;time.h&gt;</code>)</li>
      </ul>
    </div>
  `,
  arrays: `
    <div class="cs-card">
      <h4>📦 7장 배열 &amp; D-1 시험장 철칙 (녹음 1~7 총결산!)</h4>
      <table class="cs-table">
        <thead><tr><th>핵심 항목</th><th>정답 공식</th><th>출제 형태</th></tr></thead>
        <tbody>
          <tr><td>인덱스 범위 (p.16)</td><td>첫 <b><code>0</code></b> ~ 마지막 <b><code>n - 1</code></b></td><td>범위 초과 시 컴파일러 미검사</td></tr>
          <tr><td>선언 크기 (p.8)</td><td>⭕ 양의 정수, <code>#define</code> / ❌ 변수, 음수, 실수, 0</td><td>6지선다 모두 고르세요</td></tr>
          <tr><td><code>sizeof(배열명)</code></td><td><b>전체 바이트</b> (예: <code>int a[4]</code> → <b><code>16</code></b>)</td><td>출력값 주관식 확정!</td></tr>
          <tr><td>1차원 초기화</td><td>부족분 <b><code>0</code></b> / 초과분 <b>오류</b> / 미초기화 <b>쓰레기값</b></td><td>객관식 + 출력값</td></tr>
          <tr><td>2차원 초기화 (p.19)</td><td>⭕ <code>{1,2,3,4,5,6}</code> (행우선) / ❌ <code>{{1,2,3,4,5,6}}</code></td><td>오류 판별 + 출력값 확정!</td></tr>
          <tr><td>0 초기화 (p.37)</td><td><code>int a[3][2] = { 0 };</code> (<b><code>=</code> 필수!</b>)</td><td>학생 필기 오타 교정</td></tr>
          <tr><td>교환 swap (p.32)</td><td><code>temp=a[i]; a[i]=a[j]; a[j]=temp;</code></td><td>객관식 빈칸 (A)(B) 확정!</td></tr>
          <tr><td>콤마 함정 (p.12)</td><td><code>printf("%c,", c[i]);</code> → <b><code>a,b,c,d,e,</code></b></td><td>43명 중 2명 정답!</td></tr>
        </tbody>
      </table>
      <ul>
        <li><b>시험 규정</b> : 12/31 12:00 입실 · <b>60분 · 35문제(35점, 부분점수 X)</b> · 신분증 지참 · 폰/스마트워치 제출 · 양손 책상 위</li>
        <li><b>ANS &amp; 그리드</b> : 객관식은 반드시 <b><code>ANS</code> 칸</b>! 그리드는 1칸 1글자, 맨 앞 <code>\\n\\n</code>이면 <b>3행부터!</b></li>
        <li><b>생략 ≠ 오류</b> : <code>#include</code>, <code>main()</code>, <code>return 0;</code> 빠져 있어도 정상 코드!</li>
      </ul>
    </div>
  `
};
