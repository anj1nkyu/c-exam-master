// 기말고사 8~13장 직전 1분 치트시트 (6개 탭: ch8 ~ ch13)
window.CHEATSHEET_DATA = {
  ch8: `
    <div class="cs-card">
      <h4>8장 함수 (Function) · 지역/전역/static · 재귀 · 난수</h4>
      <table class="cs-table">
        <thead><tr><th>핵심 개념</th><th>규칙 / 문법</th><th>시험 출제 포인트</th></tr></thead>
        <tbody>
          <tr><td><code>인수 vs 매개변수</code></td><td>호출 시 넘기는 값 = 인수(argument)<br/>받는 변수 = 매개변수(parameter)</td><td>인수는 여러 개 가능, <b>return 값은 딱 1개!</b></td></tr>
          <tr><td><code>반환형 자동 형변환</code></td><td><code>int f(void) { return 3.9; }</code></td><td>반환형이 <code>int</code>면 <code>3</code>으로 버림, <code>double</code>이면 실수 승급</td></tr>
          <tr><td><code>함수 원형(prototype)</code></td><td><code>int add(int, int);</code></td><td>세미콜론 <code>;</code> 필수! 매개변수 이름 생략 가능</td></tr>
          <tr><td><code>지역 vs 전역</code></td><td>지역: 블록 내부 / 미초기화=쓰레기값<br/>전역: 함수 바깥 / 자동 <b>0</b> 초기화</td><td>이름이 같으면 <b>지역 변수가 전역 변수를 가림(shadowing)!</b></td></tr>
          <tr><td><code>static 지역변수</code></td><td><code>static int cnt = 0;</code></td><td>선언된 함수 안에서만 접근, <b>프로그램 종료까지 값 유지!</b></td></tr>
          <tr><td><code>재귀 함수</code></td><td>자기 자신 호출 + <b>종료 조건(base case)</b></td><td>종료 조건 없으면 스택 오버플로우(무한 호출)</td></tr>
          <tr><td><code>수학 함수 &lt;math.h&gt;</code></td><td><code>ceil(3.2)=4.0</code>, <code>floor(3.9)=3.0</code><br/><code>fabs(-3.5)=3.5</code>, <code>pow(2,3)=8.0</code></td><td>대부분 반환형이 <b><code>double</code></b>! <code>sqrt(4.0)=2.0</code></td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px; padding:10px; background:var(--surface); border-radius:8px;">
        <strong>중간고사 복기 · 연쇄 나머지(mod) 범위 공식:</strong><br/>
        <code>rand() % A % B + C</code> 의 결과 범위는 <b><code>C</code> ~ <code>C + min(A, B) - 1</code></b>!<br/>
        예: <code>rand() % 8 % 5 + 3</code> → <code>%8</code> 결과는 0~7, 다시 <code>%5</code> 하면 0~4, <code>+3</code> 하면 <b><code>3 ~ 7</code></b>!
      </p>
    </div>
  `,
  ch9: `
    <div class="cs-card">
      <h4>9장 포인터 (Pointer) · 기말 최고 배점·핵심 승부처</h4>
      <table class="cs-table">
        <thead><tr><th>연산 / 표기</th><th>정확한 의미</th><th>주의사항</th></tr></thead>
        <tbody>
          <tr><td><code>&amp;x</code></td><td>변수 <code>x</code>의 메모리 주소</td><td>주소는 바이트(byte) 단위로 부여</td></tr>
          <tr><td><code>*p</code></td><td>포인터 <code>p</code>가 가리키는 곳의 값(역참조)</td><td><code>*p = 20;</code> 하면 원본 변수 값이 20으로 변경!</td></tr>
          <tr><td><code>p + k</code> / <code>++p</code></td><td><code>p + k * sizeof(*p)</code> 바이트 이동!</td><td><code>char*</code>:+1 / <code>short*</code>:+2 / <code>int*</code>:+4 / <code>double*</code>:+8</td></tr>
          <tr><td><code>*p++</code></td><td><b>① 현재 <code>*p</code> 사용 → ② 주소 <code>p</code> 증가</b></td><td><code>++</code>와 <code>*</code>는 우선순위 같고 <b>우결합</b>!</td></tr>
          <tr><td><code>(*p)++</code></td><td><b>① 현재 <code>*p</code> 사용 → ② 가리키는 값 증가</b></td><td>괄호 때문에 주소 <code>p</code>는 그대로!</td></tr>
          <tr><td><code>*++p</code></td><td><b>① 주소 <code>p</code> 먼저 증가 → ② 새 위치 값 사용</b></td><td>다음 칸으로 먼저 이동 후 읽기</td></tr>
          <tr><td><code>++*p</code></td><td><b>① 가리키는 값 먼저 +1 → ② 증가된 값 사용</b></td><td><code>++(*p)</code>와 동일, 주소 <code>p</code>는 그대로!</td></tr>
          <tr><td><code>Call-by-Value</code></td><td><code>swap(int x, int y)</code></td><td>복사본만 교환 → <b>호출측 원본 불변!</b></td></tr>
          <tr><td><code>Call-by-Ref</code></td><td><code>swap(int *px, int *py)</code></td><td>주소를 받아 <code>*px</code> 교환 → <b>원본 변경!</b></td></tr>
          <tr><td><code>포인터와 배열</code></td><td><code>a == &amp;a[0]</code>, <code>*(a + k) == a[k]</code></td><td><code>p = &amp;a[2];</code>이면 <code>p[-1] == a[1]</code>!</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px; padding:10px; background:var(--surface); border-radius:8px;">
        <strong>안전·오류 체크:</strong> 미초기화 포인터 역참조 금지 → <code>int *p = NULL;</code> /
        자료형 불일치 오류: <code>int i = 10; double *pd = &amp;i;</code> (타입 다르면 경고/오류)
      </p>
    </div>
  `,
  ch10: `
    <div class="cs-card">
      <h4>10장 문자열 (String) · &lt;string.h&gt; · 배열 vs 포인터</h4>
      <table class="cs-table">
        <thead><tr><th>함수 / 구문</th><th>동작</th><th>시험 출제 포인트</th></tr></thead>
        <tbody>
          <tr><td><code>'\\0'</code> (NULL)</td><td>문자열 끝 표시 (아스키 0)</td><td><code>"Hello"</code> 저장엔 최소 <b>6바이트</b>(5글자+<code>'\\0'</code>)</td></tr>
          <tr><td><code>strlen(s)</code></td><td><code>'\\0'</code> 직전까지의 글자 수</td><td><code>'\\0'</code> 미포함! <code>sizeof("Hi")=3</code> vs <code>strlen("Hi")=2</code></td></tr>
          <tr><td><code>strcpy(dst, src)</code></td><td><code>src</code>를 <code>dst</code>로 복사 (<code>'\\0'</code> 포함)</td><td>배열에 <code>s = "abc";</code> 대입 불가 → <code>strcpy</code> 사용</td></tr>
          <tr><td><code>strcat(s1, s2)</code></td><td><code>s1</code>의 <code>'\\0'</code> 자리에 <code>s2</code> 이어붙임</td><td><code>s1</code> 버퍼 크기 충분해야 함</td></tr>
          <tr><td><code>strcmp(s1, s2)</code></td><td>사전순(아스키값) 비교</td><td>같으면 <b><code>0</code></b>, s1&lt;s2면 음수, s1&gt;s2면 양수</td></tr>
          <tr><td><code>atoi / sscanf / sprintf</code></td><td>문자열 ↔ 정수 변환</td><td><code>atoi("123")=123</code>, <code>sprintf(buf, "%d", 7)</code></td></tr>
          <tr><td><code>getchar / _getch</code></td><td><code>getchar</code>: 버퍼 O, 에코 O (<code>int</code> 반환)<br/><code>_getch</code>: 버퍼 X, 에코 X (<code>&lt;conio.h&gt;</code>)</td><td><code>gets_s(buf, size)</code>는 공백 포함 1줄 입력</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px; padding:10px; background:var(--surface); border-radius:8px;">
        <strong>최빈 함정 2선:</strong><br/>
        1) <code>if (s == "abc")</code> → 주소 비교(거짓)! 반드시 <code>strcmp(s, "abc") == 0</code><br/>
        2) <code>char s[] = "Hi";</code>(수정 가능 <code>s[0]='B'</code> O, 재대입 <code>s="By"</code> X) vs
        <code>char *p = "Hi";</code>(읽기 전용 <code>p[0]='B'</code> X/크래시, 포인터 변경 <code>p="By"</code> O)
      </p>
    </div>
  `,
  ch11: `
    <div class="cs-card">
      <h4>11장 구조체 · 공용체 · 열거형 · typedef</h4>
      <table class="cs-table">
        <thead><tr><th>키워드</th><th>특징</th><th>시험 핵심</th></tr></thead>
        <tbody>
          <tr><td><code>struct</code></td><td>서로 다른 타입을 하나로 묶음</td><td>닫는 중괄호 뒤 <b>세미콜론 <code>;</code> 필수!</b></td></tr>
          <tr><td><code>대입 vs 비교</code></td><td><code>p2 = p1;</code> (<b>허용!</b> 멤버 전체 복사)<br/><code>p1 == p2</code> (<b>컴파일 오류!</b>)</td><td>두 구조체 비교는 멤버별로 직접 비교해야 함</td></tr>
          <tr><td><code>구조체 포인터</code></td><td><code>p-&gt;x</code> == <code>(*p).x</code></td><td><code>.</code>이 <code>*</code>보다 우선순위 높음! <code>*p.x</code>는 오류</td></tr>
          <tr><td><code>구조체 함수 전달</code></td><td><code>struct vec add(struct vec a, struct vec b)</code></td><td>배열과 달리 구조체는 <b>Call-by-Value (복사본 전달)!</b></td></tr>
          <tr><td><code>union (공용체)</code></td><td>모든 멤버가 <b>같은 메모리 공간 공유</b></td><td>크기 = <b>가장 큰 멤버 크기</b>! 하나 바꾸면 나머지 덮어씀</td></tr>
          <tr><td><code>enum (열거형)</code></td><td>이름 붙은 정수 상수 묶음</td><td>기본 0, 1, 2… 지정 시 다음 멤버는 <b>앞 값 + 1</b></td></tr>
          <tr><td><code>typedef</code></td><td>기존 자료형에 새 별명 부여</td><td><code>typedef struct { int x, y; } POINT;</code></td></tr>
        </tbody>
      </table>
    </div>
  `,
  ch12: `
    <div class="cs-card">
      <h4>12장 파일 입출력 (File I/O)</h4>
      <table class="cs-table">
        <thead><tr><th>구분 / 함수</th><th>시그니처 / 의미</th><th>주의사항</th></tr></thead>
        <tbody>
          <tr><td><code>표준 스트림 3종</code></td><td><code>stdin</code>(0, 키보드), <code>stdout</code>(1, 모니터), <code>stderr</code>(2, 모니터)</td><td><code>FILE *fp = NULL;</code> 열기 실패 시 <code>NULL</code> 반환</td></tr>
          <tr><td><code>열기 모드</code></td><td><code>"r"</code>(읽기), <code>"w"</code>(새로쓰기/기존내용삭제), <code>"a"</code>(이어쓰기)</td><td>이진 파일은 뒤에 <code>b</code> 부착 (<code>"rb"</code>, <code>"wb"</code>, <code>"ab"</code>)</td></tr>
          <tr><td><code>fgetc(fp)</code></td><td>파일에서 문자 1개 읽기</td><td>반환형은 반드시 <b><code>int</code></b>! (<code>EOF = -1</code> 판별용)</td></tr>
          <tr><td><code>fputc / fputs / fgets</code></td><td>문자 1개 쓰기 / 문자열 쓰기 / 한 줄 읽기</td><td><code>fputs</code>는 <code>puts</code>와 달리 자동 줄바꿈 안 함!</td></tr>
          <tr><td><code>fprintf / fscanf</code></td><td>서식 지정 파일 출력 / 입력</td><td>맨 앞 인자에 <code>fp</code>만 추가됨</td></tr>
          <tr><td><code>fwrite / fread</code></td><td><code>fwrite(ptr, size, count, fp);</code></td><td>인자 순서: <b>주소, 1개 크기, 개수, fp</b></td></tr>
          <tr><td><code>fseek / ftell</code></td><td><code>fseek(fp, offset, origin);</code></td><td><code>SEEK_SET=0</code>(처음), <code>SEEK_CUR=1</code>(현재), <code>SEEK_END=2</code>(끝)</td></tr>
        </tbody>
      </table>
      <p style="margin-top:10px; padding:10px; background:var(--surface); border-radius:8px;">
        <strong>텍스트 vs 이진:</strong> 텍스트 파일 줄바꿈 — Windows <code>\\r\\n</code>, Unix <code>\\n</code>, Mac <code>\\r</code>.
        <code>fseek(fp, 11, SEEK_SET); fputs("apple", fp);</code> 처럼 중간 위치를 덮어쓰면 그 자리 글자 수만큼 대체됨!
      </p>
    </div>
  `,
  ch13: `
    <div class="cs-card">
      <h4>13장 동적 메모리 할당 (malloc / free / padding)</h4>
      <table class="cs-table">
        <thead><tr><th>구분 / 함수</th><th>문법 / 특징</th><th>시험 출제 포인트</th></tr></thead>
        <tbody>
          <tr><td><code>정적 vs 동적</code></td><td>정적: 컴파일 시 크기 고정 (<code>int a[10];</code>)<br/>동적: 실행 중 필요한 만큼 할당 후 반납</td><td>동적 할당 헤더: <b><code>&lt;stdlib.h&gt;</code></b></td></tr>
          <tr><td><code>malloc</code></td><td><code>int *p = (int *)malloc(n * sizeof(int));</code></td><td>반환형 <code>void*</code>, 실패 시 <b><code>NULL</code></b> 반환! 쓰레기값 상태</td></tr>
          <tr><td><code>calloc</code></td><td><code>calloc(n, sizeof(int))</code></td><td>n개 할당 + <b>자동 0 초기화</b></td></tr>
          <tr><td><code>realloc</code></td><td><code>realloc(p, new_bytes)</code></td><td>기존 동적 메모리 크기 변경</td></tr>
          <tr><td><code>free(p)</code></td><td>할당한 힙 메모리 반납</td><td>안 하면 <b>메모리 누수(memory leak)</b>!</td></tr>
          <tr><td><code>동적 배열 접근</code></td><td><code>*(p + i)</code> == <code>p[i]</code></td><td>동적 구조체: <code>p[1].num</code> == <code>(*(p+1)).num</code> == <code>(p+1)-&gt;num</code></td></tr>
          <tr><td><code>구조체 패딩(padding)</code></td><td><code>struct movie { char title[100]; double rating; };</code></td><td>100+8=108이 아니라 8바이트 정렬 때문에 <b>112바이트!</b></td></tr>
        </tbody>
      </table>
    </div>
  `
};
