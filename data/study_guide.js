// 📖 눈으로 읽는 핵심 개념서 (1~6장 전수 반영 · 36카드)
// 강의 PDF 50p 흐름 + 사용자 필기 질문 + 수업 Quiz #1~#5 + 바이트·범위 암기 특강
window.STUDY_GUIDE = [
  // ==================== 1장 프로그래밍 소개 (4카드) ====================
  {
    id: 'sg01', ch: 'ch1', hot: false,
    badge: '1장 p.18–22 · 개발 과정',
    title: '소스(.c) → 목적(.obj) → 실행(.exe) 4단계',
    analogy: '📚 번역 출판과 같아요! 한국어 원고(.c)를 번역가(컴파일러)가 기계어 초고(.obj)로 바꾸고, 제본소(링커)가 라이브러리와 묶어 완성 책(.exe)을 만듭니다.',
    points: [
      '<b>1. 편집 (Edit)</b>: 사람이 C 문법으로 텍스트 파일(<code>.c</code>) 작성',
      '<b>2. 컴파일 (Compile)</b>: 컴파일러가 0과 1의 목적 파일(<code>.obj</code>)로 번역 — <b>아직 단독 실행 불가!</b>',
      '<b>3. 링크 (Link)</b>: 링커가 라이브러리(<code>printf</code> 등)와 연결해 실행 파일(<code>.exe</code>) 완성',
      '<b>4. 실행 (Run) &amp; 디버깅</b>: <code>Ctrl + F5</code>로 실행하며 콘솔 출력 확인 및 오류 수정'
    ],
    code: `// test.c -> (컴파일) -> test.obj -> (링크) -> test.exe\n#include <stdio.h>\nint main(void) {\n    printf("C ready!");\n    return 0;\n}`,
    consoleOut: 'C ready!',
    trace: ['편집 단계에서 test.c 저장', '컴파일·링크(빌드)로 test.exe 생성', '실행 시 콘솔 창에 C ready! 출력'],
    miniQ: '컴파일러가 만든 목적 파일(.obj)에 대한 설명으로 맞는 것은?',
    choices: ['바로 더블클릭해 실행할 수 있다', '링커를 거쳐야 실행 파일(.exe)이 된다', '사람이 읽는 텍스트 파일이다', '오류 수정 도구(디버거)를 뜻한다'],
    ans: 1,
    exp: '.obj는 아직 printf 같은 라이브러리와 연결되지 않아 단독 실행이 불가능하며, 링커가 묶어야 .exe가 됩니다!'
  },
  {
    id: 'sg02', ch: 'ch1', hot: false,
    badge: '1장 p.34–39 · 필기 해결',
    title: 'main()은 집의 현관문, return 0;은 정상 퇴근 보고',
    analogy: '🏠 집 안에 방(일반 함수)은 여러 개 있어도 되지만, 컴퓨터가 처음 들어오는 현관문(main)은 프로젝트당 딱 1개여야 합니다!',
    points: [
      '프로그램은 항상 <code>main()</code> 첫 줄부터 실행 시작',
      '<code>return 0;</code>은 "출력이 없다(void)"가 아니라 <b>운영체제에 정상 종료(0) 보고!</b>',
      '0이 아닌 값 반환은 보통 오류 상태를 의미'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("Start");\n    return 0; // OS에 정상 종료 보고\n}`,
    consoleOut: 'Start',
    trace: ['OS가 main() 현관문 호출', '"Start" 화면 출력', 'return 0으로 정상 종료 알림'],
    miniQ: '한 프로젝트(실행 파일 1개) 안에 main() 함수는 몇 개여야 할까?',
    choices: ['0개여도 된다', '반드시 딱 1개', '2개까지 가능', 'printf 개수만큼'],
    ans: 1,
    exp: '어디서 시작해야 할지 컴퓨터가 헷갈리지 않도록 main()은 실행 파일 1개당 반드시 딱 1개여야 합니다!'
  },
  {
    id: 'sg03', ch: 'ch1', hot: false,
    badge: '1장 p.35–40 · 기초 규칙',
    title: '대소문자 엄격 구별 & 문장 끝 세미콜론(;)',
    analogy: '🔑 비밀번호처럼 대문자 A와 소문자 a는 완전히 다른 글자입니다. 그리고 마침표(.) 대신 세미콜론(;)을 찍어야 한 문장이 끝납니다!',
    points: [
      '<code>main</code> ≠ <code>Main</code>, <code>printf</code> ≠ <code>Printf</code> (키워드·표준함수는 대부분 소문자)',
      '<code>#include &lt;stdio.h&gt;</code>는 전처리기라 끝에 <code>;</code>을 붙이지 않음',
      'Visual Studio 오류 목록에서 <code>;</code> 누락은 흔히 <b>바로 다음 줄</b>에 <code>C2143</code>으로 표시됨'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("A");\n    printf("B");\n    return 0;\n}`,
    consoleOut: 'AB',
    trace: ['3행: A 출력 (세미콜론 필수)', '4행: 줄바꿈 없으므로 바로 옆에 B 출력', '5행: 정상 종료'],
    miniQ: '다음 중 컴파일 오류가 발생하는 코드는?',
    choices: ['int main(void)', 'printf("Hi");', 'Printf("Hi");', 'return 0;'],
    ans: 2,
    exp: 'C언어는 대소문자를 엄격히 구별하므로 Printf(대문자 P)는 알 수 없는 함수 오류입니다!'
  },
  {
    id: 'sg04', ch: 'ch1', hot: false,
    badge: '1장 p.15–17 & 2장 p.51–54',
    title: '순서도 핵심 도형 & 오류 3종류 구별',
    analogy: '🚦 요리 실패에도 3가지가 있어요: 레시피 글씨 틀림(컴파일 오류), 요리 중 냄비 태움(실행 시간 오류), 소금 대신 설탕 넣음(논리 오류)!',
    points: [
      '<b>순서도 도형</b>: 타원(시작/종료) · 직사각형(처리) · 마름모◇(판단/조건) · 평행사변형▱(입출력)',
      '<b>컴파일 오류</b>: 문법 위반 (<code>;</code> 누락, 오타, 괄호 짝 불일치) → <code>.exe</code> 안 만들어짐',
      '<b>실행 시간 오류</b>: 실행 중 강제 종료 (0으로 나누기, <code>scanf</code>에서 <code>&amp;</code> 누락)',
      '<b>논리 오류</b>: 실행은 끝까지 되는데 결과가 틀림 (<code>+</code> 써야 하는데 <code>-</code> 씀)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a = 10, b = 20;\n    printf("평균? %d", a + b / 2); // 논리 오류! (괄호 누락)\n    return 0;\n}`,
    consoleOut: '평균? 20',
    trace: ['b / 2 먼저 계산 = 10', '10 + 10 = 20 (진짜 평균 15가 아님!)', '실행은 되지만 답이 틀린 논리 오류'],
    miniQ: '평균을 구하려다 (a + b) / 2 대신 a + b / 2 라고 써서 답이 틀렸다. 어떤 오류?',
    choices: ['컴파일 오류', '링크 오류', '실행 시간 오류', '논리 오류'],
    ans: 3,
    exp: '문법은 정상이라 실행까지 되지만 의도한 값과 다르게 나오는 것은 논리 오류입니다!'
  },

  // ==================== 2장 기초 사항 (5카드) ====================
  {
    id: 'sg05', ch: 'ch2', hot: false,
    badge: '2장 p.3–14 & p.41 · 필수 헤더',
    title: '#include <stdio.h> 와 _CRT_SECURE_NO_WARNINGS',
    analogy: '🧰 #include는 요리 도구함(입출력 설명서) 꺼내오기! 맨 위 #define 줄은 Visual Studio의 "scanf 위험해요" 잔소리 끄기 스위치입니다.',
    points: [
      '<code>#define _CRT_SECURE_NO_WARNINGS</code>는 반드시 <b><code>#include &lt;stdio.h&gt;</code>보다 위!</b>',
      '맨 끝 복수형 <b><code>S</code></b> 누락 주의 (<code>WARNING</code> ❌ → <code>WARNINGS</code> ⭕)',
      '주석 <code>/* ... */</code>(여러 줄), <code>//</code>(한 줄)는 컴파일러가 완전히 무시'
    ],
    code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    // 한 줄 주석은 무시됩니다\n    printf("OK");\n    return 0;\n}`,
    consoleOut: 'OK',
    trace: ['1행: C4996 경고 해제 스위치 ON', '2행: printf/scanf 도구 포함', '5행: OK 출력'],
    miniQ: '#define _CRT_SECURE_NO_WARNINGS 를 써야 하는 정확한 위치는?',
    choices: ['main() 함수 안쪽', '#include <stdio.h> 바로 아래', '#include <stdio.h> 보다 위', 'return 0; 아래'],
    ans: 2,
    exp: 'stdio.h가 읽히기 전에 정의되어야 효과가 있으므로 반드시 맨 위(#include 위)에 씁니다!'
  },
  {
    id: 'sg06', ch: 'ch2', hot: true,
    badge: '2장 p.16–23 · 시험 콘솔 규칙!',
    title: 'printf는 자동 줄바꿈 없음! (\\n 유무 = 정답/오답)',
    analogy: '🖨️ 타자기처럼 엔터키(\\n)를 직접 눌러주지 않으면 커서가 멈춘 자리 바로 옆에 글자가 딱 붙어서 찍힙니다!',
    points: [
      '교수님 채점 기준: <b>콘솔 창 실행 화면 그대로!</b> 줄바꿈이 있으면 줄을 바꿔 적어야 정답',
      '<code>printf("A"); printf("B");</code> → 한 줄 <code>AB</code>',
      '<code>printf("A\\n"); printf("B");</code> → 두 줄 <code>A</code> / <code>B</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("One");\n    printf("Two\\n");\n    printf("Three");\n    return 0;\n}`,
    consoleOut: 'OneTwo\nThree',
    trace: ['3행: One (줄바꿈 없음)', '4행: 바로 옆에 Two 찍고 줄바꿈', '5행: 다음 줄에 Three 출력'],
    miniQ: 'printf("1"); printf("2\\n3"); 의 콘솔 출력은?',
    choices: ['1\\n2\\n3', '12 (첫줄) / 3 (둘째줄)', '1 (첫줄) / 23 (둘째줄)', '123'],
    ans: 1,
    exp: '"1"과 "2" 사이에는 \\n이 없어 붙어서 "12"가 되고, \\n 뒤의 "3"만 다음 줄로 내려갑니다!'
  },
  {
    id: 'sg07', ch: 'ch2', hot: false,
    badge: '2장 p.24–32 · 변수와 대입',
    title: 'C언어의 = 는 "같다"가 아니라 "오른쪽 값을 왼쪽 상자에 넣기"',
    analogy: '📦 수학에서는 x = x + 1이 말이 안 되지만, C언어에서는 "기존 x 상자 값을 꺼내 1을 더한 뒤 다시 x 상자에 덮어쓰기!"라는 아주 흔한 문장입니다.',
    points: [
      '<code>sum = 0;</code> (초기화) 후 <code>sum = sum + price;</code> 로 계속 누적',
      '대입 연산자 <code>=</code> 왼쪽에는 반드시 <b>변수 1개</b>만 가능 (<code>a + b = sum;</code> ❌)',
      '같은 변수(<code>price</code>)에 새 값을 대입하면 이전 값은 사라지고 덮어씌워짐'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int sum = 0, price = 1000;\n    sum = sum + price;\n    price = 500;\n    sum = sum + price * 2;\n    printf("%d", sum);\n    return 0;\n}`,
    consoleOut: '2000',
    trace: ['3행: sum=0, price=1000', '4행: sum = 0 + 1000 = 1000', '5행: price = 500 (덮어쓰기)', '6행: sum = 1000 + (500*2) = 2000'],
    miniQ: 'int a = 5; a = a + 3; a = 2; 실행 후 a의 최종 값은?',
    choices: ['8', '10', '2', '오류'],
    ans: 2,
    exp: '마지막 a = 2; 가 이전 값 8을 덮어쓰므로 최종 값은 2입니다!'
  },
  {
    id: 'sg08', ch: 'ch2', hot: false,
    badge: '2장 p.35–50 · scanf와 &',
    title: 'scanf는 택배기사 — 변수 앞 집 주소(&) 필수!',
    analogy: '📬 printf는 상자 안 값만 보여주면 되니 &가 필요 없지만, scanf는 상자에 물건(입력값)을 배달해야 해서 집 주소(&x)가 꼭 필요합니다!',
    points: [
      '<code>scanf("%d %lf", &amp;n, &amp;d);</code> → 지정자 개수 = 변수 개수 = 순서 일치!',
      '<b>실수 입력 핵심</b>: <code>float</code> → <code>%f</code> / <code>double</code> → <b><code>%lf</code></b>',
      '예외: 문자열 배열 <code>char name[10];</code> 은 <code>scanf("%s", name);</code> 처럼 <code>&amp;</code> 생략 (Quiz #2!)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int n = 3;\n    double d = 2.5;\n    printf("n=%d, d=%.1lf", n, d);\n    return 0;\n}`,
    consoleOut: 'n=3, d=2.5',
    trace: ['%d 자리에 정수 3 대입', '%.1lf 자리에 소수 첫째 자리까지 2.5 대입'],
    miniQ: 'double score; 에 키보드로 값을 입력받는 올바른 문장은?',
    choices: ['scanf("%f", &score);', 'scanf("%lf", score);', 'scanf("%lf", &score);', 'scanf("%d", &score);'],
    ans: 2,
    exp: 'double 입력에는 반드시 %lf와 주소 연산자 &를 함께 써야 합니다!'
  },
  {
    id: 'sg09', ch: 'ch2', hot: true,
    badge: '2장 p.55–58 + Quiz #1 여행 비용',
    title: '정수 나눗셈 버림(100/200=0) & 여행 비용 괄호 식',
    analogy: '🍕 피자 100판을 200명에게 정수로만(조각 안 자르고) 나눠주면 몫은 0판! C의 정수/정수는 소수점을 반올림 없이 싹둑 버립니다.',
    points: [
      '<code>100 / 200</code> → <code>0.5</code>가 아니라 <b><code>0</code></b>!',
      'Quiz #1 여행 비용: <code>sum = flight + (hotel + money) * nights;</code>',
      '<code>nights=3, flight=1000000, hotel=200000, money=50000</code> → <code>1750000</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int nights = 3, flight = 1000000;\n    int hotel = 200000, money = 50000;\n    int sum = flight + (hotel + money) * nights;\n    printf("%d %d", 100 / 200, sum);\n    return 0;\n}`,
    consoleOut: '0 1750000',
    trace: ['100 / 200 = 정수 0', '(200000 + 50000) * 3 = 750000', '1000000 + 750000 = 1750000'],
    miniQ: 'int a = 7, b = 10; 일 때 printf("%d", a / b); 의 출력은?',
    choices: ['0.7', '1', '0', '7'],
    ans: 2,
    exp: '정수 ÷ 정수는 소수점 아래를 무조건 버리므로 0입니다!'
  },

  // ==================== 3장 변수와 자료형 — 바이트·범위 암기 특강! (7카드) ====================
  {
    id: 'sg10', ch: 'ch3', hot: true,
    badge: '3장 p.14–17 · 🔥 바이트 암기 특강!',
    title: '자료형 바이트 크기 1초 암기 ("1-2-4-4-8" & "4-8")',
    analogy: '☕ 카페 컵 사이즈처럼 외우세요! 정수 컵 5개는 "1-2-4-4-8" (char 1, short 2, int 4, long 4, long long 8), 실수 컵 2개는 "4-8" (float 4, double 8)!',
    points: [
      '<b>1 byte (8 bit)</b>: <code>char</code> (문자 1개)',
      '<b>2 byte (16 bit)</b>: <code>short</code> (작은 정수)',
      '<b>4 byte (32 bit)</b>: <code>int</code>, <code>long</code> (VS 기준), <code>float</code>',
      '<b>8 byte (64 bit)</b>: <code>long long</code>, <code>double</code>',
      '<b>팁</b>: 1 byte = 8 bit 이므로 바이트에 8을 곱하면 비트 수! (예: <code>int</code> = 4B = 32bit)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("%zu %zu %zu %zu %zu\\n", sizeof(char), sizeof(short), sizeof(int), sizeof(long), sizeof(long long));\n    printf("%zu %zu", sizeof(float), sizeof(double));\n    return 0;\n}`,
    consoleOut: '1 2 4 4 8\n4 8',
    trace: ['정수형 5종 크기: char(1), short(2), int(4), long(4), long long(8)', '실수형 2종 크기: float(4), double(8)'],
    miniQ: 'Visual Studio(Windows) 기준, 1-2-4-4-8 순서에서 2바이트 정수형과 8바이트 정수형은?',
    choices: ['char / int', 'short / long long', 'short / long', 'int / long long'],
    ans: 1,
    exp: 'char(1) - short(2) - int(4) - long(4) - long long(8)! 꼭 입으로 세 번만 읽어두세요!'
  },
  {
    id: 'sg11', ch: 'ch3', hot: true,
    badge: '3장 p.14, 22–28 · 🔥 숫자 범위 & 오버플로우!',
    title: '숫자 범위 쉽게 외우기 + 오버플로우 시계 원리',
    analogy: '🕰️ 자동차 주행거리계가 99999 다음 00000으로 돌아가듯, 정수 상자도 최댓값을 1 넘기면 맨 앞 부호 비트가 뒤집혀 최솟값(음수)으로 한 바퀴 돕니다!',
    points: [
      '<b><code>char</code> (1B)</b>: <code>-128 ~ 127</code> (<code>unsigned char</code>: <code>0 ~ 255</code>)',
      '<b><code>short</code> (2B)</b>: <code>-32,768 ~ 32,767</code> (<code>unsigned short</code>: <code>0 ~ 65,535</code>)',
      '<b><code>int</code> (4B)</b>: 약 <b><code>-21억 ~ +21억</code></b> (100만×12×30년 = 3.6억 OK, 700만×12×30년 = 25.2억 넘침!)',
      '<b>암기 공식</b>: 음수 없음(<code>unsigned</code>)은 양수 최대치가 약 2배! 최댓값 + 1 = 최솟값!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    short s = 32767;\n    unsigned short u = 65535;\n    printf("%d %u", (short)(s + 1), (unsigned short)(u + 1));\n    return 0;\n}`,
    consoleOut: '-32768 0',
    trace: ['short: 32767 + 1 → 오버플로우로 -32768', 'unsigned short: 65535 + 1 → 오버플로우로 0'],
    miniQ: 'char c = 127; c = c + 1; 일 때 c에 저장되는 값은?',
    choices: ['128', '0', '-128', '-127'],
    ans: 2,
    exp: 'char 범위는 -128 ~ 127! 최댓값 127에서 +1하면 최솟값 -128로 한 바퀴 돌아갑니다!'
  },
  {
    id: 'sg12', ch: 'ch3', hot: true,
    badge: '3장 p.16, 30 & 6장 p.15 · 형식 지정자 총정리',
    title: '형식 지정자 짝꿍: %hi, %d, %lld, %lf, %#x, %05d',
    analogy: '🏷️ 우체국 택배 스티커! 상자 종류마다 전용 스티커가 다릅니다. 특히 %hi는 "half int(int의 절반 = short)"라고 외우면 절대 안 까먹어요!',
    points: [
      '정수: <code>char(%c)</code> · <code>short(%hi/%hd)</code> · <code>int(%d)</code> · <code>long(%ld)</code> · <code>long long(%lld)</code>',
      '실수: <code>float(%f)</code> · <code>double(scanf:%lf, printf:%f/%lf)</code> · <code>%.2lf</code>(셋째 자리 반올림)',
      '진법(⚠️ <b>16진수 이번 시험 제외!</b>): <code>%#x</code>(0x), <code>%#o</code>(0)',
      '칸 너비(6장 p.15): <code>%5d</code>(5칸 공백 오른쪽 정렬) / <code>%05d</code>(빈 앞자리 <code>0</code> 채움)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int n = 128;\n    printf("%d %#x %#o\\n", n, n, n);\n    printf("[%5d] [%05d]", 7, 7);\n    return 0;\n}`,
    consoleOut: '128 0x80 0200\n[    7] [00007]',
    trace: ['128 = 16진수 0x80, 8진수 0200', '%5d는 공백 4칸+7, %05d는 0 4개+7'],
    miniQ: 'printf("%#x %04d", 16, 5); 의 출력 결과는?',
    choices: ['10 0005', '0x10 0005', '0x16 5000', '#10    5'],
    ans: 1,
    exp: '16은 16진수로 10이며 # 때문에 0x10, %04d는 4자리 중 앞 빈칸을 0으로 채워 0005!'
  },
  {
    id: 'sg13', ch: 'ch3', hot: false,
    badge: '3장 p.10–12, 29–37 · 이름 규칙 & 교환',
    title: '변수명 규칙, #define 상수, tmp 3컵 교환(Swap)',
    analogy: '🥤 오렌지주스(a)와 콜라(b)를 서로 바꾸려면 반드시 빈 컵(tmp) 하나가 더 필요합니다! 그냥 a=b; b=a; 하면 주스가 날아가 버려요.',
    points: [
      '<b>변수명 규칙</b>: 영문/숫자/<code>_</code>만 가능 · <b>숫자로 시작 불가</b>(<code>2nd</code> ❌) · 공백/특수기호 불가 · 예약어(<code>double</code>) 불가 · 대소문자 구별',
      '<b><code>#define PI 3.14</code></b>: 끝에 <code>;</code>도, 중간에 <code>=</code>도 절대 쓰지 않음!',
      '<b>교환(Swap)</b>: <code>tmp = a; a = b; b = tmp;</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a = 10, b = 20, tmp;\n    tmp = a; a = b; b = tmp;\n    printf("%d %d", a, b);\n    return 0;\n}`,
    consoleOut: '20 10',
    trace: ['tmp=10 (a 보관)', 'a=20 (b를 a에 복사)', 'b=10 (tmp를 b에 복사) → 20 10'],
    miniQ: '다음 중 올바른 C언어 기호 상수 정의는?',
    choices: ['#define PI = 3.14;', '#define PI 3.14;', '#define PI 3.14', 'define PI 3.14'],
    ans: 2,
    exp: '#define 뒤에는 이름과 값만 공백으로 구분해 적으며, = 나 ; 을 붙이면 컴파일 오류!'
  },
  {
    id: 'sg14', ch: 'ch3', hot: false,
    badge: '3장 p.41–46 · 실수 버림 & 반올림',
    title: 'int에 실수 대입 = 무조건 버림 / %.2lf = 반올림!',
    analogy: '✂️ int 상자에 12.9를 억지로 넣으면 가위로 소수점을 싹둑 버려 12가 됩니다! 반올림해서 보여주기만 하는 건 printf("%.0lf", ...)입니다.',
    points: [
      '<code>int a = 12.9;</code> → <code>a</code>는 <code>13</code>이 아니라 <b><code>12</code></b> (절삭!)',
      '<code>printf("%.2lf", 2.346);</code> → 셋째 자리 반올림해서 <b><code>2.35</code></b>',
      '화씨→섭씨 함정: <code>(f - 32) * (5 / 9)</code> → <code>5/9=0</code>이라 무조건 <code>0</code>! <b><code>5.0 / 9.0</code></b> 필수'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a = 9.99;\n    double d = 2.346;\n    printf("%d %.2lf", a, d);\n    return 0;\n}`,
    consoleOut: '9 2.35',
    trace: ['int a = 9.99 → 소수점 버림으로 9', '%.2lf는 셋째 자리 6 반올림 → 2.35'],
    miniQ: 'int x = 3.9; printf("%d %.1lf", x, 3.96); 의 출력은?',
    choices: ['4 4.0', '3 3.9', '3 4.0', '4 3.9'],
    ans: 2,
    exp: 'x는 버림이라 3, %.1lf는 반올림이라 4.0이 출력됩니다!'
  },
  {
    id: 'sg15', ch: 'ch3', hot: true,
    badge: '3장 p.50–54 · 아스키코드 핵심!',
    title: '문자도 결국 숫자! NULL(0), BELL(7), \'0\'(48), \'A\'(65), \'a\'(97)',
    analogy: '🔢 컴퓨터는 한글·영어 모양을 몰라서 모든 글자에 출석번호(ASCII)를 붙여 저장합니다! 그래서 문자 \'A\'에 1을 더하면 \'B\'가 됩니다.',
    points: [
      '<b>필수 암기 5개</b>: <code>NULL=0</code> · <code>BELL(\\a)=7</code> · <code>\'0\'=48</code> · <code>\'A\'=65</code> · <code>\'a\'=97</code>',
      '<b>킬러 함정</b>: 정수 <code>1</code> (값 <code>1</code>) ≠ 문자 <b><code>\'1\'</code> (값 <code>49</code>)</b>!',
      '대문자 + <code>32</code> = 소문자 (<code>\'A\' + 32 == \'a\'</code>)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("%c %d %d", \'A\' + 2, \'1\', 1);\n    return 0;\n}`,
    consoleOut: 'C 49 1',
    trace: ['\'A\'(65) + 2 = 67 → %c로 출력 시 C', '\'1\'은 %d로 출력 시 ASCII 49', '정수 1은 그대로 1'],
    miniQ: 'printf("%c %d", \'B\' + 32, \'0\' + 2); 의 출력은?',
    choices: ['b 2', 'b 50', 'B 50', 'C 50'],
    ans: 1,
    exp: '\'B\'+32 = \'b\', \'0\'(48) + 2 = 50 입니다!'
  },
  {
    id: 'sg16', ch: 'ch3', hot: true,
    badge: '3장 p.56–59 + Quiz #2 이스케이프',
    title: '이스케이프 시퀀스(\\", \\\\, \\n, \\t) & getchar() 버퍼',
    analogy: '🛡️ 큰따옴표(") 안에 진짜 큰따옴표나 역슬래시(\\)를 글자로 찍고 싶을 때는 앞에 방패(\\)를 한 번 더 붙여 줍니다!',
    points: [
      '<code>\\"</code> → <code>"</code> 출력 / <code>\\\\</code> → <code>\\</code> 1개 출력 / <code>%%</code> → <code>%</code> 출력',
      '<b>Quiz #2 핵심</b>: <code>printf("학번 : \\"%d\\" \\\\\\\\ 이름 : \\"%s\\"", id, name);</code> → <code>\\\\\\\\</code>는 <code>\\\\</code> 2개로 출력!',
      '<code>\\n</code>, <code>\\t</code>, <code>\\a</code> 등은 역슬래시 포함 2글자처럼 보여도 <b>문자 1개(1 byte)</b> 취급',
      '숫자 <code>scanf("%d")</code> 바로 뒤 문자 <code>scanf("%c")</code> 전엔 <code>getchar();</code>로 엔터 비우기!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("\\"Hi\\" \\\\\\\\ %%");\n    return 0;\n}`,
    consoleOut: '"Hi" \\\\ %',
    trace: ['\\" → " , \\" → "', '\\\\\\\\ → \\\\ (두 개 출력)', '%% → % (한 개 출력)'],
    miniQ: 'printf("A\\\\B\\nC"); 를 콘솔에 출력하면?',
    choices: ['A\\\\B\\nC', 'A\\B (첫줄) / C (둘째줄)', 'A\\\\B (첫줄) / C (둘째줄)', 'AB / C'],
    ans: 1,
    exp: '\\\\는 역슬래시 1개로, \\n은 실제 줄바꿈으로 출력됩니다!'
  },

  // ==================== 4장 수식과 연산자 (6카드) ====================
  {
    id: 'sg17', ch: 'ch4', hot: true,
    badge: '4장 p.9–21 + Quiz #3 자동판매기',
    title: '산술 · 나머지(%) · 좌결합 · Quiz #3 자동판매기 패턴',
    analogy: '🪙 큰 지폐(1000원)로 먼저 거슬러 주고 <b>남은 잔돈(%)</b>을 다음 동전(500→100→10)으로 넘기는 계단식 계산입니다!',
    points: [
      '<code>5 % 7 = 5</code> (작은 수를 큰 수로 나누면 자기 자신이 나머지!)',
      '<code>%</code>와 <code>/</code>는 우선순위가 같아 <b>왼쪽 → 오른쪽(좌결합)</b> 순서로 계산',
      'Quiz #3 (`10000`, `2750` → 거스름돈 `7250`): 1000원 <b>7장</b>(남은 250) → 500원 <b>0개</b>(남은 250) → 100원 <b>2개</b>(남은 50) → 10원 <b>5개</b>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int c = 7250;\n    printf("%d ", c / 1000); c %= 1000;\n    printf("%d ", c / 500);  c %= 500;\n    printf("%d ", c / 100);  c %= 100;\n    printf("%d", c / 10);\n    return 0;\n}`,
    consoleOut: '7 0 2 5',
    trace: ['7250/1000=7, c=250', '250/500=0, c=250', '250/100=2, c=50', '50/10=5'],
    miniQ: '100원·10원만 있던 원래 코드(p.21)에 10000과 2750을 넣으면 100원 개수는?',
    choices: ['2개', '7개', '72개', '75개'],
    ans: 2,
    exp: '1000원·500원을 빼지 않으면 7250 / 100 = 72개가 나옵니다! (Quiz #3에서는 1000원 7장 먼저 빼서 2개)'
  },
  {
    id: 'sg18', ch: 'ch4', hot: true,
    badge: '4장 p.16–17 · 빨간펜 "상당히 중요"',
    title: '전위(++x) 먼저 올리고 쓰기 vs 후위(x++) 먼저 쓰고 올리기',
    analogy: '🎟️ 대기 번호표! ++x는 번호표를 먼저 한 장 넘긴 뒤 부르고, x++는 지금 번호를 먼저 부른 뒤 한 장 넘깁니다.',
    points: [
      '<code>y = ++x;</code> : ① <code>x</code> 1 증가 → ② 바뀐 <code>x</code>를 <code>y</code>에 대입',
      '<code>y = x++;</code> : ① 현재 <code>x</code>를 <code>y</code>에 먼저 대입 → ② 그다음 <code>x</code> 1 증가',
      '<code>printf("%d", x++);</code> 처럼 함수 인자에 써도 증가 전 값이 출력됨!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 1, y;\n    y = ++x;\n    printf("%d %d\\n", x, y);\n    y = x++;\n    printf("%d %d", x, y);\n    return 0;\n}`,
    consoleOut: '2 2\n3 2',
    trace: ['y = ++x → x=2 먼저 증가 후 y=2 대입', 'y = x++ → 현재 x(2)를 y=2에 먼저 대입 후 x=3 증가'],
    miniQ: 'int a = 4, b = 5; int r = a++ + --b; 직후 (a, b, r) 값은?',
    choices: ['5, 4, 8', '5, 4, 9', '4, 4, 8', '5, 5, 9'],
    ans: 0,
    exp: 'a++는 식에 4 사용 후 a=5, --b는 b=4 먼저 감소 후 식에 4 사용 → r = 4+4 = 8!'
  },
  {
    id: 'sg19', ch: 'ch4', hot: true,
    badge: '4장 p.23–28 · 우결합 & 복합 대입 괄호',
    title: '연속 대입 우결합(→←) & 복합 대입 우변 괄호 함정!',
    analogy: '🎁 복합 대입(x *= 식)은 오른쪽 식 전체를 선물상자(괄호)로 통째로 묶은 뒤 곱한다고 생각하면 절대 안 속습니다!',
    points: [
      '<code>x = y = z = 0;</code> → 오른쪽에서 왼쪽으로(<code>z=0</code> → <code>y=0</code> → <code>x=0</code>)',
      '<b>p.27 Quiz 핵심!</b> <code>x *= y + 1;</code> → <code>x = x * (y + 1);</code> (<code>x*y + 1</code> ❌)',
      '<code>x %= x + y;</code> → <code>x = x % (x + y);</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 3, y = 4;\n    x *= y + 1;\n    printf("%d", x);\n    return 0;\n}`,
    consoleOut: '15',
    trace: ['x *= y + 1 → x = x * (y + 1)', 'x = 3 * (4 + 1) = 3 * 5 = 15'],
    miniQ: 'int x = 2, y = 3; x *= y + 2; 실행 후 x는?',
    choices: ['8', '10', '12', '7'],
    ans: 1,
    exp: 'x = 2 * (3 + 2) = 10 입니다! (2 * 3 + 2 = 8은 대표 오답 함정!)'
  },
  {
    id: 'sg20', ch: 'ch4', hot: true,
    badge: '4장 p.31–33 · 빨간펜 "시험 출제 유형!"',
    title: '관계 연산자 결과는 숫자 1(참) / 0(거짓)!',
    analogy: '⚖️ 저울 판별기처럼 맞으면 1, 틀리면 0을 뱉어냅니다. 나온 숫자 1과 0은 그대로 +5 같은 덧셈에도 쓰일 수 있어요!',
    points: [
      '<code>(3 &gt;= 2) + 5</code> → <code>1 + 5 = 6</code>',
      '<b>괄호 없음 주의!</b> <code>3 &gt;= 2 + 5</code> → 산술(+) 우선! <code>3 &gt;= 7</code> → <b><code>0</code></b>!',
      '<code>(x == y)</code>는 비교, <code>(x = y)</code>는 대입!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("%d %d", (3 >= 2) + 5, 3 >= 2 + 5);\n    return 0;\n}`,
    consoleOut: '6 0',
    trace: ['(3 >= 2) 먼저 → 1, 다음 1 + 5 = 6', '2 + 5 먼저 → 7, 다음 3 >= 7 → 거짓(0)'],
    miniQ: '(5 != 3) + (4 == 2) * 10 의 값은?',
    choices: ['10', '1', '11', '0'],
    ans: 1,
    exp: '(5 != 3)은 1, (4 == 2)는 0 → 1 + 0 * 10 = 1!'
  },
  {
    id: 'sg21', ch: 'ch4', hot: false,
    badge: '4장 p.34–44, 61 · ⚠️ 비트연산 이번 시험 제외!',
    title: '비트 연산자는 패스! 거듭제곱은 pow()만 기억',
    analogy: '💡 비트는 2진수 스위치 한 줄! << 1은 왼쪽으로 밀어 ×2배, >> 1은 오른쪽으로 밀어 ÷2(버림) 효과입니다.',
    points: [
      '<code>9(1001)</code> &amp; <code>10(1010)</code> → AND <code>8</code> · OR <code>11</code> · XOR <code>3</code>',
      '<code>15 &lt;&lt; 2 = 60</code> (15×4), <code>15 &gt;&gt; 2 = 3</code> (15÷4 버림)',
      '<b>함정</b>: <code>2 ^ 3</code>은 8이 아니라 비트 XOR(<code>1</code>)! 거듭제곱은 <code>&lt;math.h&gt;</code>의 <b><code>pow(2.0, 3.0)</code></b>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("%d %d %d", 15 << 2, 15 >> 2, 2 ^ 3);\n    return 0;\n}`,
    consoleOut: '60 3 1',
    trace: ['15 << 2 = 15 * 4 = 60', '15 >> 2 = 15 / 4 = 3', '2(10) ^ 3(11) = 01 = 1'],
    miniQ: 'C언어에서 2의 3제곱(8)을 구하는 올바른 식은?',
    choices: ['2 ^ 3', 'pow(2.0, 3.0)', '2 ** 3', '2 << 3 (실수용)'],
    ans: 1,
    exp: '^는 비트 XOR이고, 거듭제곱은 #include <math.h> 후 pow(밑, 지수)를 사용합니다!'
  },
  {
    id: 'sg22', ch: 'ch4', hot: true,
    badge: '4장 p.45–57 · 빨간 별표 2개!',
    title: '우선순위 "단-산-관-논-삼-대-콤" & 형변환 괄호 3종',
    analogy: '🎭 형변환 (double)은 단항 연산자라 우선순위가 아주 높습니다! 그래서 (double)5 / 4는 5만 먼저 실수로 바꾸지만, (double)(5 / 4)는 이미 1로 잘린 뒤에 바꿉니다.',
    points: [
      '우선순위: <b>괄호 &gt; 단항(++, !, (타입)) &gt; 산술 &gt; 시프트 &gt; 관계 &gt; 비트 &gt; 논리(&amp;&amp;&gt;||) &gt; 삼항 &gt; 대입 &gt; 콤마</b>',
      '<code>(double)5 / 4 = 1.25</code> vs <code>(double)(5 / 4) = 1.0</code>',
      '<code>(int)1.3 + (int)1.8 = 2</code> vs <code>(int)(1.3 + 1.8) = 3</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    printf("%.2lf %.2lf\\n", (double)5 / 4, (double)(5 / 4));\n    printf("%d %d", (int)1.3 + (int)1.8, (int)(1.3 + 1.8));\n    return 0;\n}`,
    consoleOut: '1.25 1.00\n2 3',
    trace: ['(double)5 / 4 = 5.0 / 4 = 1.25', '(double)(5 / 4) = (double)1 = 1.00', '(int)1.3+(int)1.8 = 1+1 = 2 / (int)3.1 = 3'],
    miniQ: '(int)2.9 + (int)2.9 와 (int)(2.9 + 2.9) 의 결과는?',
    choices: ['4 와 4', '4 와 5', '5 와 5', '6 와 6'],
    ans: 1,
    exp: '앞은 2 + 2 = 4, 뒤는 (int)5.8 = 5 입니다!'
  },

  // ==================== 5장 조건문 (6카드) ====================
  {
    id: 'sg23', ch: 'ch5', hot: true,
    badge: '5장 p.8, 14 · 시험 필출 함정!',
    title: 'if/else 중괄호 {} 생략 & if(조건); 세미콜론 함정',
    analogy: '☔ 중괄호 {}는 우산! 우산이 없으면 바로 아래 1줄만 보호받고, 2번째 줄은 들여쓰기를 예쁘게 해놔도 비(무조건 실행)를 맞습니다.',
    points: [
      'C언어는 파이썬과 달리 <b>들여쓰기를 무시</b>함 → 2줄 이상은 반드시 <code>{ }</code> 필수',
      '<code>if (score &gt;= 60);</code> 처럼 끝에 <code>;</code>을 찍으면 빈 문장에서 if가 끝나 다음 줄 무조건 실행!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int score = 40;\n    if (score >= 60)\n        printf("A");\n        printf("B");\n    if (score >= 60);\n        printf("C");\n    return 0;\n}`,
    consoleOut: 'BC',
    trace: ['score=40 거짓 → "A" 건너뜀', '"B"는 중괄호 밖 → 무조건 출력', 'if(40>=60); 빈 문장 종료 → "C" 무조건 출력'],
    miniQ: 'int x = 1; if (x > 5) printf("1"); printf("2"); 의 출력은?',
    choices: ['12', '1', '2', '출력 없음'],
    ans: 2,
    exp: 'x > 5가 거짓이라 "1"만 건너뛰고, "2"는 무조건 출력됩니다!'
  },
  {
    id: 'sg24', ch: 'ch5', hot: true,
    badge: '5장 p.8, 32 & 킬러 함정',
    title: 'if (x = 0) 대입 함정 & dangling else(else 짝꿍)',
    analogy: '🤝 else는 언제나 "중괄호가 없는 상태에서 자기 바로 위 가장 가까운 if"와 짝을 맺습니다! 들여쓰기에 속지 마세요.',
    points: [
      '<code>if (x = 0)</code> → 비교가 아니라 0 대입(거짓) / <code>if (x = 5)</code> → 5 대입(참!)',
      '<code>if (a) if (b) X; else Y;</code> → <code>else</code>는 <b>안쪽 <code>if (b)</code></b>의 짝!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 10;\n    if (x = 0) printf("A");\n    else printf("B");\n    printf("%d", x);\n    return 0;\n}`,
    consoleOut: 'B0',
    trace: ['x = 0 대입 → x값이 0이 되고 조건식 값도 0(거짓)', 'else 실행 → B 출력', '바뀐 x값 0 출력 → B0'],
    miniQ: 'int a = 0, b = 1; if (a) if (b) printf("1"); else printf("2"); 출력은?',
    choices: ['1', '2', '12', '출력 없음'],
    ans: 3,
    exp: 'else는 가까운 if(b)의 짝! 바깥 if(a)가 거짓(0)이라 안쪽 if-else 전체를 건너뛰어 출력 없음!'
  },
  {
    id: 'sg25', ch: 'ch5', hot: true,
    badge: '5장 p.16–24 · 삼항 & 논리 & 윤년',
    title: '0 <= x <= 100 함정 & && 우선순위 & 삼항 연산자',
    analogy: '🚫 C언어에게 0 <= x <= 100은 "먼저 0<=x를 참(1)/거짓(0)으로 바꾼 뒤, 그 0이나 1이 100 이하인지 봐라!"라는 뜻이 되어버려 무조건 참이 됩니다!',
    points: [
      '범위 비교는 반드시 <b><code>x &gt;= 0 &amp;&amp; x &lt;= 100</code></b>',
      '논리 연산 우선순위: <b><code>! &gt; &amp;&amp; &gt; ||</code></b> (<code>1 || 0 &amp;&amp; 0 == 1</code>)',
      '윤년 공식: <code>(y%4==0 &amp;&amp; y%100!=0) || y%400==0</code> (1900년 평년, 2000년 윤년!)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 150;\n    printf("%d %d", (0 <= x <= 100), (x >= 0 && x <= 100));\n    return 0;\n}`,
    consoleOut: '1 0',
    trace: ['0 <= 150 = 1 → 1 <= 100 = 1 (무조건 참 함정!)', '150 >= 0 (1) && 150 <= 100 (0) = 0'],
    miniQ: '1 || 0 && 0 의 결과는?',
    choices: ['0', '1', '오류', '2'],
    ans: 1,
    exp: '&&가 ||보다 우선! 0 && 0 = 0 먼저 계산 후 1 || 0 = 1!'
  },
  {
    id: 'sg26', ch: 'ch5', hot: false,
    badge: '5장 p.29–35 · 중간점검 1, 2번',
    title: '연속 else if (1개만 실행) vs 독립 if 나열 (다 실행)',
    analogy: '🚪 else if는 "한 번 문 열면 나머지 문은 잠금!", 독립 if 여러 개는 "모든 문마다 따로 두드려 보기!"입니다.',
    points: [
      'p.35 중간점검 1번: <code>n==0 → A</code>, <code>else if(n&gt;3) → B</code>, <code>else → C</code> (<code>-1→C, 0→A, 5→B</code>)',
      'p.35 중간점검 2번 컵 사이즈: <code>&lt;100 small</code> / <code>&lt;200 medium</code> / <code>else large</code> (경계값 <code>100 → medium</code>!)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int n = 100;\n    if (n < 100) printf("small");\n    else if (n < 200) printf("medium");\n    else printf("large");\n    return 0;\n}`,
    consoleOut: 'medium',
    trace: ['100 < 100 거짓', '100 < 200 참 → medium 출력 후 종료'],
    miniQ: 'score = 95일 때 else if 대신 if (score>=90), if (score>=80)을 따로 쓰면?',
    choices: ['A만 출력', 'B만 출력', 'A와 B 모두 출력', '컴파일 오류'],
    ans: 2,
    exp: 'else if가 아니라 독립 if이면 90 이상도 참, 80 이상도 참이라 둘 다 출력됩니다!'
  },
  {
    id: 'sg27', ch: 'ch5', hot: true,
    badge: '5장 p.38–45 · break 누락(fall-through)',
    title: 'switch-case: break 없으면 아래로 폭포수 실행!',
    analogy: '🌊 switch는 엘리베이터 점프! 해당 층(case)으로 내려가서, 비상정지 버튼(break)을 만날 때까지 아래 층을 전부 쓸고 내려갑니다.',
    points: [
      '일치하는 <code>case</code>에서 <code>break;</code> 만날 때까지 아래 <code>case</code>·<code>default</code> 전부 실행',
      '달의 일수(<code>case 4: case 6: case 9: case 11:</code>)는 여러 케이스를 묶기 위해 의도적으로 생략',
      '문자 케이스는 반드시 <b>작은따옴표 + 콜론</b> (<code>case \'+\':</code>), <code>double</code>은 switch 불가!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int n = 2;\n    switch (n) {\n        case 1: printf("1"); break;\n        case 2: printf("2");\n        case 3: printf("3"); break;\n        default: printf("D");\n    }\n    return 0;\n}`,
    consoleOut: '23',
    trace: ['case 2 진입 → "2" 출력 (break 없음!)', 'case 3 실행 → "3" 출력 → break 탈출!'],
    miniQ: '위 코드에서 n = 5 일 때 출력은?',
    choices: ['23', '3', 'D', '출력 없음'],
    ans: 2,
    exp: '일치하는 case가 없으면 default로 점프해 "D"가 출력됩니다!'
  },
  {
    id: 'sg28', ch: 'ch5', hot: true,
    badge: '5장 p.46–50 + Quiz #4 가위바위보',
    title: '중첩 if & Quiz #4 계산기(%) · 가위바위보 승패 공식',
    analogy: '✂️🪨📄 가위(0), 바위(1), 보(2)를 원형으로 돌려보면 (내꺼 - 컴꺼 + 3) % 3 == 1 이면 무조건 내가 이기는 공식이 됩니다!',
    points: [
      'Quiz #4 계산기: <code>switch(op)</code>에서 <code>case \'%\':</code> 로 나머지 연산 지원 (<code>100 % 30 = 10</code>)',
      'Quiz #4 가위바위보: <code>user==comp</code>(무승부) / <code>(user - comp + 3) % 3 == 1</code>(승리) / <code>else</code>(패배)',
      '예: 가위(0) vs 보(2) → <code>(0 - 2 + 3) % 3 = 1</code> → 사용자 승리!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int user = 0, comp = 2;\n    if (user == comp) printf("무");\n    else if ((user - comp + 3) % 3 == 1) printf("승");\n    else printf("패");\n    return 0;\n}`,
    consoleOut: '승',
    trace: ['user=0, comp=2 → 같지 않음', '(0 - 2 + 3) % 3 = 1 % 3 = 1 → 참! "승" 출력'],
    miniQ: '가위(0), 바위(1), 보(2)에서 user=2(보), comp=0(가위)일 때 (user-comp+3)%3 값은?',
    choices: ['0', '1', '2', '3'],
    ans: 2,
    exp: '(2 - 0 + 3) % 3 = 5 % 3 = 2 → 1이 아니므로 컴퓨터 승리(패)!'
  },

  // ==================== 6장 반복문 — 가장 어렵고 중요! (8카드) ====================
  {
    id: 'sg29', ch: 'ch6', hot: true,
    badge: '6장 p.12–17 · 필기 질문 완벽 해결!',
    title: 'while 기본 & 왜 덧셈은 0, 곱셈(팩토리얼)은 1로 초기화?',
    analogy: '💰 저금통은 0원에서 시작해야 정확히 모이지만, 복리/곱셈 통장을 0으로 시작하면 아무리 5, 4, 3을 곱해도 영원히 0원입니다!',
    points: [
      '<b>덧셈 누적</b>: <code>sum = 0;</code> (0은 덧셈의 항등원)',
      '<b>곱셈·팩토리얼 누적</b>: <code>fact = 1;</code> (1은 곱셈의 항등원)',
      '<b>p.13 필기 질문 해결</b>: <code>while (i &gt;= 1) { fact *= i; i--; }</code> 탈출 시 <code>i</code>는 <b><code>0</code></b>!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i = 5, fact = 1;\n    while (i >= 1) {\n        fact *= i;\n        i--;\n    }\n    printf("%d %d", fact, i);\n    return 0;\n}`,
    consoleOut: '120 0',
    trace: ['fact: 1 → 5 → 20 → 60 → 120 → 120', 'i=1일 때 1>=1 참이라 한 번 더 돌아 i=0이 된 뒤 탈출!'],
    miniQ: 'int fact = 0; 으로 두고 1~5를 곱하면 최종 fact는?',
    choices: ['120', '15', '1', '0'],
    ans: 3,
    exp: '0 × 어떤 수 = 항상 0! 곱셈 누적은 반드시 1로 초기화해야 합니다!'
  },
  {
    id: 'sg30', ch: 'ch6', hot: true,
    badge: '6장 p.18 · while(1) vs (-1) vs (0)',
    title: 'while(1), while(-1)은 참(무한반복), while(0)만 거짓!',
    analogy: '🚦 C언어의 신호등은 딱 2색뿐! 숫자 0만 빨간불(정지/거짓)이고, 1이든 -1이든 0이 아닌 모든 숫자는 초록불(진행/참)입니다.',
    points: [
      '<code>while (0)</code> → 0회 실행 (절대 안 들어감)',
      '<code>while (1)</code>, <code>while (-1)</code> → 항상 참! (<code>break;</code> 없으면 영원히 반복)',
      '<code>while</code> 안에서 증감(<code>i++</code>)이 <code>printf</code> 위에 있는지 아래에 있는지 꼭 확인!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i = 0;\n    while (i < 3) {\n        i++;\n        printf("%d ", i);\n    }\n    return 0;\n}`,
    consoleOut: '1 2 3',
    trace: ['i=0 → i++(1) → 1 출력', 'i=1 → i++(2) → 2 출력', 'i=2 → i++(3) → 3 출력 → 종료'],
    miniQ: 'while (-5) { printf("A"); break; } 의 출력 결과는?',
    choices: ['출력 없음', 'A', '컴파일 오류', '무한 출력'],
    ans: 1,
    exp: '-5는 0이 아니므로 참! 진입해 "A" 출력 후 break로 1회만 돌고 끝납니다.'
  },
  {
    id: 'sg31', ch: 'ch6', hot: true,
    badge: '6장 p.21–22, 28 · 빨간 글씨 다수 출제!',
    title: 'do-while vs while (n=0 차이 · 메뉴 검증 · 자릿수 != 0)',
    analogy: '🍽️ while은 "맛보기 전 검사(0회 가능)", do-while은 "일단 한 입 먹고 검사(최소 1회 보장)"! 그래서 0을 입력해도 1자리로 세려면 do-while이 딱입니다.',
    points: [
      '<b>p.22 필기 핵심</b>: <code>n=0</code>일 때 <code>while(n&gt;0)</code>은 <b>출력 없음</b>, <code>do-while(n&gt;0);</code>은 <b>0 출력 후 n=-3</b>!',
      '<b>문법 필수</b>: <code>do { ... } while (조건);</code> 맨 끝 <b>세미콜론 <code>;</code></b>',
      '<b>p.21 메뉴</b>: <code>while (i &lt; 1 || i &gt; 3);</code> → 1~3 밖이면 계속 재입력 / <b>p.28 자릿수</b>: <code>num != 0</code> ("같지 않다")'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int n = 0;\n    do {\n        printf("%d\\n", n);\n        n = n - 3;\n    } while (n > 0);\n    printf("%d", n);\n    return 0;\n}`,
    consoleOut: '0\n-3',
    trace: ['일단 실행: "0" 출력 후 n = -3', '조건 검사: -3 > 0 거짓 → 탈출!', '탈출 후 n(-3) 출력'],
    miniQ: 'do-while 문법에서 반드시 세미콜론(;)이 있어야 하는 곳은?',
    choices: ['do; 바로 뒤', '{ 앞', '} while (조건); 끝', '붙이면 안 된다'],
    ans: 2,
    exp: 'do-while은 반드시 마지막 while (조건식); 끝에 세미콜론을 붙여야 합니다!'
  },
  {
    id: 'sg32', ch: 'ch6', hot: true,
    badge: '6장 p.31–33, 38 · for 실행 순서',
    title: 'for(①초기; ②조건; ④증감) { ③몸체 } — 순서 1→2→3→4→2',
    analogy: '🏃 운동장 트랙 달리기! ①출발선 서기(딱 1번) → ②바퀴 남았나 확인 → ③한 바퀴 뛰기 → ④카운터 +1 → 다시 ②확인!',
    points: [
      '①초기화는 맨 처음 <b>딱 1번만</b> 실행됨',
      '<b>탈출 직후 <code>i</code></b>는 조건이 거짓이 된 값! (예: <code>i &lt;= 5</code>면 종료 후 <code>i = 6</code>)',
      '<code>for ( ; ; )</code> 처럼 3칸 다 비우면 조건이 항상 참인 무한 반복!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 1; i <= 5; i++) {\n        if (i % 2 == 0) printf("%d ", i);\n    }\n    printf("\\n끝:%d", i);\n    return 0;\n}`,
    consoleOut: '2 4\n끝:6',
    trace: ['i=1..5 중 짝수 2, 4만 출력', 'i=5 후 i++로 i=6 → 6<=5 거짓 탈출', '끝:6 출력'],
    miniQ: 'for (i = 0; i < 10; i++) { } 가 끝난 직후 i의 값은?',
    choices: ['9', '10', '11', '0'],
    ans: 1,
    exp: 'i=9 실행 후 i++로 10이 되고, 10 < 10이 거짓이 되어 빠져나오므로 i=10!'
  },
  {
    id: 'sg33', ch: 'ch6', hot: true,
    badge: '6장 p.39, 41 · 빨간 글씨 "몇 번 반복되는가?"',
    title: '반복 횟수 정확히 세기 & for(...); 세미콜론 킬러 함정',
    analogy: '✋ 시험장에서 횟수를 물을 때는 절대 암산으로 찍지 말고, 종이에 i 값을 콤마로 쭉 적어서 개수를 세면 100% 맞힙니다!',
    points: [
      '<code>for (i = 10; i &gt; 0; i -= 3)</code> → <code>10, 7, 4, 1</code> (<b>4번!</b>, <code>-2</code>에서 탈출)',
      '<code>for (i = 10; i &gt; 0; i -= 2)</code> → <code>10, 8, 6, 4, 2</code> (<b>5번!</b>, p.41 중간점검)',
      '<b>세미콜론 함정</b>: <code>for (i=1; i&lt;=5; i++); sum += i;</code> → 공회전 후 <code>sum += 6</code> 딱 1회!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= 5; i++);\n        sum += i;\n    printf("%d %d", i, sum);\n    return 0;\n}`,
    consoleOut: '6 6',
    trace: ['4행 끝 ; 때문에 빈 루프 5회 후 i=6', '5행 sum += 6 딱 1회 → sum=6'],
    miniQ: 'for (i = 0; i <= 10; i += 2) 는 총 몇 번 반복할까?',
    choices: ['4번', '5번', '6번', '7번'],
    ans: 2,
    exp: '0, 2, 4, 6, 8, 10 → 직접 세어 보면 총 6번입니다! (<= 주의!)'
  },
  {
    id: 'sg34', ch: 'ch6', hot: true,
    badge: '6장 p.42–43 + Quiz #5 역삼각형·피라미드',
    title: '중첩 for문 (시침·분침) & Quiz #5 역삼각형·별 피라미드',
    analogy: '⏰ 바깥 for가 시침(줄), 안쪽 for가 분침(칸)! 시침 1칸당 분침이 한 바퀴 돕니다. 그래서 총 실행 횟수는 바깥 × 안쪽!',
    points: [
      '<b>직사각형</b>: 바깥 <code>0..4</code>(5) × 안쪽 <code>0..9</code>(10) = 50칸 (<code>\\n</code>은 안쪽 끝!)',
      '<b>삼각형</b>: 안쪽 조건이 <code>j &lt;= i</code> → 1+2+3+4 = <b>10회!</b>',
      '<b>Quiz #5 역삼각형</b>: <code>for(k=1; k&lt;=num-i; k++)</code> / <b>홀수 피라미드</b>: 공백 <code>(num-i)/2</code>, 별 <code>i</code>개'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int num = 4, i, k;\n    for (i = 0; i < num; i++) {\n        for (k = 1; k <= num - i; k++) printf("%d", k);\n        printf("\\n");\n    }\n    return 0;\n}`,
    consoleOut: '1234\n123\n12\n1',
    trace: ['i=0: k=1..4 → 1234', 'i=1: k=1..3 → 123', 'i=2: k=1..2 → 12', 'i=3: k=1..1 → 1'],
    miniQ: 'for(i=0; i<7; i++) 안에 for(j=0; j<3; j++) 이 있으면 안쪽 문장은 몇 번 실행?',
    choices: ['10번', '18번', '21번', '24번'],
    ans: 2,
    exp: '6장 p.42 필기! 7 × 3 = 21번 실행됩니다!'
  },
  {
    id: 'sg35', ch: 'ch6', hot: true,
    badge: '6장 p.45–46 · 필기 핵심 강조!',
    title: 'break; — 가장 가까운 안쪽 루프 딱 1개만 탈출!',
    analogy: '🚪 방(안쪽 for) 안에서 방문(break)을 열고 나와도 집(바깥 for) 밖까지 한 번에 순간이동하진 않습니다!',
    points: [
      '<code>break;</code>는 문장이므로 끝에 세미콜론 <code>;</code> 필수!',
      '중첩 for문 안쪽에서 <code>break;</code>를 만나면 <b>안쪽 for만 종료</b>되고 바깥 for는 계속 진행!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i, j;\n    for (i = 1; i <= 3; i++) {\n        for (j = 1; j <= 3; j++) {\n            if (j == 2) break;\n            printf("%d-%d ", i, j);\n        }\n    }\n    return 0;\n}`,
    consoleOut: '1-1 2-1 3-1',
    trace: ['i=1: j=1 출력, j=2에서 안쪽만 break', 'i=2: j=1 출력, j=2에서 안쪽만 break', 'i=3: j=1 출력, j=2에서 안쪽만 break'],
    miniQ: '위 코드에서 if (j == 2) break; 를 if (j == 2) continue; 로 바꾸면?',
    choices: ['1-1 2-1 3-1', '1-1 1-3 2-1 2-3 3-1 3-3', '1-1', '1-2 2-2 3-2'],
    ans: 1,
    exp: 'continue는 j=2일 때만 출력을 건너뛰고 j=3까지 계속 실행됩니다!'
  },
  {
    id: 'sg36', ch: 'ch6', hot: true,
    badge: '6장 p.49–51 · ★ 빨간 별표 시험 출제 형식!',
    title: 'continue; vs break; — 콘솔 줄바꿈 그대로 쓰기!',
    analogy: '🚇 break는 "종점 하차(운행 끝)", continue는 "이번 역만 무정차 통과(뒤 문장 무시하고 다음 회차로!)"!',
    points: [
      '<code>continue;</code>는 <code>for</code>에서 증감식(<code>i++</code>), <code>while</code>/<code>do-while</code>에서 조건식으로 점프',
      '<b>p.51 빨간 필기</b>: <code>if (i % 3 == 0)</code> 에서 <code>break</code> → <code>1\\n2</code> / <code>continue</code> → <code>1\\n2\\n4\\n5\\n7\\n8</code>',
      '<b>시험 팁</b>: <code>printf("%d\\n", i)</code>처럼 <code>\\n</code>이 있으면 답안지에도 반드시 줄을 바꿔 적기!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 1; i < 10; i++) {\n        if (i % 3 == 0) continue;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
    consoleOut: '1\n2\n4\n5\n7\n8',
    trace: ['i=1,2 출력', 'i=3 continue(무시)', 'i=4,5 출력', 'i=6 continue(무시)', 'i=7,8 출력', 'i=9 continue(무시) → 종료'],
    miniQ: '위 코드에서 printf("%d\\n", i)가 %d로 줄바꿈이 없다면 i=3,6,9 제외하고 어떻게 출력될까?',
    choices: ['124578', '1 2 4 5 7 8', '12', '1\\n2\\n4\\n5\\n7\\n8'],
    ans: 0,
    exp: '공백도 \\n도 없으면 숫자가 딱 붙어 124578 로 출력됩니다! 콘솔 기준을 꼭 챙기세요!'
  },

  // ==================== 7장 배열 & D-1 총정리 (8카드) ====================
  {
    id: 'sg37', ch: 'ch7', hot: true,
    badge: '7장 p.6–10, 14–16 · 녹음 3 핵심!',
    title: '1차원 배열 선언 크기 규칙 & 인덱스(0 ~ n-1)',
    analogy: '🏢 배열은 같은 크기 방이 나란히 붙은 아파트! 방 호수(인덱스)는 무조건 0호부터 시작하고, 건축 허가(선언 크기)는 양의 정수 상수나 #define만 가능합니다.',
    points: [
      '<b>선언 크기 오류(❌)</b>: 변수(<code>int s[size];</code>), 음수(<code>[-2]</code>), 실수(<code>[6.7]</code>), 0(<code>[0]</code>)',
      '<b>선언 크기 허용(⭕)</b>: 양의 정수 상수(<code>[10]</code>), <code>#define SIZE 10</code>, 초기화와 함께 생략(<code>int s[]={1,2};</code>)',
      '<b>인덱스</b>: 첫 번째 = <b><code>0</code></b>, 마지막 = <b><code>n - 1</code></b> (범위 초과 시 컴파일러가 안 막고 시스템 정지 가능!)',
      'p.10 빨간필기: <code>for(i=0; i&lt;5; i++)</code> 등호(<code>&lt;</code> vs <code>&lt;=</code>) 꼭 확인!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int s[3] = {10, 20, 30};\n    for (int i = 0; i < 3; i++)\n        printf("s[%d]=%d\\n", i, s[i]);\n    return 0;\n}`,
    consoleOut: 's[0]=10\ns[1]=20\ns[2]=30',
    trace: ['유효 인덱스: 0, 1, 2 (3은 범위 초과!)', '등호(=) 앞뒤 공백 없이 그대로 출력'],
    miniQ: 'int size = 5; 일 때 다음 중 컴파일 오류가 나지 않는 선언은?',
    choices: ['int a[size];', 'int a[-3];', 'int a[4.5];', 'int a[5];'],
    ans: 3,
    exp: '배열 선언 크기는 반드시 양의 정수 상수 또는 #define 기호 상수여야 합니다!'
  },
  {
    id: 'sg38', ch: 'ch7', hot: true,
    badge: '7장 p.17–23 · 녹음 4 (sizeof(배열명) 확정!)',
    title: '1차원 배열 초기화 4규칙 & sizeof(배열명)',
    analogy: '📦 상자 5개에 물건 2개만 넣으면 나머지 3칸은 깔끔하게 0으로 채워집니다! 단, 5개 상자에 6개를 구겨 넣으면 컴파일 오류!',
    points: [
      '초기값 &lt; 크기 → 나머지 <b>자동 <code>0</code></b> / <code>{ 0 }</code> → 전체 0 초기화',
      '초기값 &gt; 크기 → <b>컴파일 오류!</b> / 미초기화 지역 배열 → <b>쓰레기값!</b>',
      '<b>★ 녹음 4 확정 1문제</b>: <code>sizeof(배열명)</code> = <b>배열 전체 바이트 크기</b> (예: <code>int a[4]</code> → <b><code>16</code></b>!)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a[4] = {10, 20};\n    printf("%d\\n", (int)sizeof(a));\n    for (int i = 0; i < 4; i++) printf("%d ", a[i]);\n    return 0;\n}`,
    consoleOut: '16\n10 20 0 0',
    trace: ['sizeof(a) = 4개 × 4바이트 = 16', '나머지 a[2], a[3]은 자동 0'],
    miniQ: 'double d[3]; 일 때 sizeof(d) 의 출력값(바이트)은?',
    choices: ['3', '8', '12', '24'],
    ans: 3,
    exp: 'double(8바이트) × 3개 = 24바이트입니다!'
  },
  {
    id: 'sg39', ch: 'ch7', hot: true,
    badge: '7장 p.12 · 녹음 1 (★43명 중 2명만 맞힌 콤마 함정!)',
    title: '문자형 배열 (\'a\'+i) & 따옴표 안 콤마(,) 함정',
    analogy: '🖨️ printf는 기계적으로 큰따옴표 안의 모든 글자를 찍어냅니다! 마지막 글자 뒤라고 해서 콤마(,)를 알아서 빼주지 않아요!',
    points: [
      'p.12 학생 질문 해결: <code>\'a\' + i</code>는 아스키코드 97+i 정수 덧셈 → <code>%c</code>로 찍으면 <code>a, b, c...</code>!',
      '<b>녹음 1 경고</b>: 지난 학기 43명 중 2명만 맞춤! <code>printf("%c,", codes[i]);</code>면 마지막 콤마까지 <b><code>a,b,c,d,e,</code></b>!',
      '<code>scanf("%d", &amp;scores[i]);</code> — 개별 요소 입력 시 <b><code>&amp;</code> 필수!</b> (p.13)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    char c[4];\n    for (int i = 0; i < 4; i++) c[i] = 'a' + i;\n    for (int i = 0; i < 4; i++) printf("%c,", c[i]);\n    return 0;\n}`,
    consoleOut: 'a,b,c,d,',
    trace: ['c = {\'a\', \'b\', \'c\', \'d\'}', '마지막 d 뒤에도 콤마가 한 번 더 찍혀 a,b,c,d,!'],
    miniQ: 'printf("%c-", codes[i]); 로 a, b, c 3글자를 출력하면 정확한 콘솔 결과는?',
    choices: ['a-b-c', 'a-b-c-', 'a b c', '-a-b-c'],
    ans: 1,
    exp: '따옴표 안의 하이픈(-)이 매 반복마다 찍히므로 마지막 c 뒤에도 -가 붙어 a-b-c-!'
  },
  {
    id: 'sg40', ch: 'ch7', hot: true,
    badge: '7장 p.32 · 녹음 2 (★객관식 빈칸 100% 확정!)',
    title: '배열 두 요소 교환(swap) 빈칸 3단계',
    analogy: '🥤 오렌지주스(list[i])와 콜라(list[least])를 바꿀 땐 반드시 빈 컵(temp)에 먼저 덜어두세요!',
    points: [
      '<b>①</b> <code>temp = list[i];</code> (기존값 임시 보관)',
      '<b>②</b> <code>list[i] = list[least];</code> (덮어쓰기)',
      '<b>③</b> <code>list[least] = temp;</code> (보관값 복원)',
      '잘못된 코드(<code>list[i]=list[least]; list[least]=list[i];</code>)는 기존 <code>list[i]</code> 값이 파괴됨!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a[3] = {10, 20, 30}, temp;\n    temp = a[0]; a[0] = a[2]; a[2] = temp;\n    printf("%d %d %d", a[0], a[1], a[2]);\n    return 0;\n}`,
    consoleOut: '30 20 10',
    trace: ['temp=10 → a[0]=30 → a[2]=10', '출력: 30 20 10'],
    miniQ: 'temp = a[i]; 다음에 빈칸 (A), (B)에 들어갈 올바른 짝은?',
    choices: ['a[j]=a[i]; a[i]=temp;', 'a[i]=a[j]; a[j]=temp;', 'a[i]=temp; a[j]=a[i];', 'a[j]=temp; a[i]=a[j];'],
    ans: 1,
    exp: '보관 → 덮어쓰기 → 복원 순서! a[i]=a[j]; 다음에 a[j]=temp; 입니다.'
  },
  {
    id: 'sg41', ch: 'ch7', hot: false,
    badge: '7장 p.26–31 · 학생 헷갈림 완벽 해소!',
    title: '최솟값/최댓값 찾기 & 순차 탐색 3줄 공식',
    analogy: '🏆 달리기 선수 기록 비교! 첫 번째 선수(arr[0])를 일단 1등(minimum)으로 앉혀 두고, 2번째(i=1)부터 끝까지 비교해 더 작으면(&lt;) 자리를 바꿔 줍니다!',
    points: [
      '<b>최솟값</b>: <code>min = arr[0];</code> 후 <code>if (arr[i] &lt; min) min = arr[i];</code>',
      '<b>최댓값</b>: <code>max = arr[0];</code> 후 <code>if (arr[i] &gt; max) max = arr[i];</code> (p.28 파란펜!)',
      '<b>순차 탐색</b>: <code>if (list[i] == key) { printf("%d", i); break; }</code> (인덱스 0부터 확인!)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int p[5] = {12, 3, 19, 6, 8};\n    int min = p[0], max = p[0];\n    for (int i = 1; i < 5; i++) {\n        if (p[i] < min) min = p[i];\n        if (p[i] > max) max = p[i];\n    }\n    printf("%d %d", min, max);\n    return 0;\n}`,
    consoleOut: '3 19',
    trace: ['초기 min=12, max=12', '순회 후 최솟값 3, 최댓값 19'],
    miniQ: '최솟값을 찾을 때 min = 0; 으로 초기화하면 생기는 문제는?',
    choices: ['컴파일 오류', '모든 원소가 양수면 답이 0으로 틀린다', '무한 루프', '배열이 깨진다'],
    ans: 1,
    exp: '항상 배열의 첫 번째 원소(arr[0])로 초기화해야 어떤 값이 들어와도 정확합니다!'
  },
  {
    id: 'sg42', ch: 'ch7', hot: true,
    badge: '7장 p.19–20, 35, 37 · 녹음 3 (★2D 초기화 확정!)',
    title: '2차원 배열: 1겹 중괄호(⭕) vs 2겹 초과(❌) & = 오타 주의',
    analogy: '🍱 도시락 칸(3행 5열)! 안쪽 중괄호 { }는 "첫 번째 줄 칸"이라는 뜻이라 6개를 담으면 넘쳐서 오류! 중괄호를 한 겹만 쓰면 전체 도시락을 행 순서대로 쭉 채웁니다!',
    points: [
      '<b>❌ 컴파일 오류</b>: <code>int a[3][5] = { {1, 2, 3, 4, 5, 6} };</code> (열 5개 &lt; 안쪽 6개 → "이니셜라이저가 너무 많음")',
      '<b>⭕ 정상(행 우선 채움)</b>: <code>int a[3][5] = { 1, 2, 3, 4, 5, 6 };</code> → 0행 <code>1 2 3 4 5</code>, 1행 <code>6 0 0 0 0</code>, 2행 <code>0 0 0 0 0</code>',
      '<b>⚠️ p.37 학생 필기 오타 교정!</b>: <code>int a[3][2] {0};</code> (❌ <code>=</code> 누락!) → <b><code>int a[3][2] = { 0 };</code></b> (⭕)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a[3][5] = { 1, 2, 3, 4, 5, 6 };\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 5; j++) printf("%d ", a[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}`,
    consoleOut: '1 2 3 4 5\n6 0 0 0 0\n0 0 0 0 0',
    trace: ['0행: 1 2 3 4 5', '1행: 6 0 0 0 0 (나머지 자동 0)', '2행: 0 0 0 0 0'],
    miniQ: 'int a[2][3] = { 1, 2, 3, 4 }; 일 때 a[1][0] 과 a[1][1] 의 값은?',
    choices: ['4 와 0', '0 와 4', '컴파일 오류', '3 와 4'],
    ans: 0,
    exp: '0행은 {1,2,3}, 1행은 {4,0,0}이 되어 a[1][0]=4, a[1][1]=0!'
  },
  {
    id: 'sg43', ch: 'ch7', hot: false,
    badge: '7장 p.36–39 · 행렬 덧셈',
    title: '2차원 배열 요소 개수 & 행렬 덧셈 (A + B)',
    analogy: '➕ 같은 위치에 있는 두 엑셀 표를 겹쳐서 같은 칸(r, c) 숫자끼리 더하면 됩니다!',
    points: [
      '<code>int a[3][2];</code> → 총 원소 개수 = <code>3 × 2 = 6개</code> (p.37 중간점검 1번)',
      '행렬 덧셈: <code>C[r][c] = A[r][c] + B[r][c];</code>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int A[2][2] = {{1, 2}, {3, 4}};\n    int B[2][2] = {{5, 6}, {7, 8}};\n    for (int r = 0; r < 2; r++) {\n        for (int c = 0; c < 2; c++) printf("%d ", A[r][c] + B[r][c]);\n        printf("\\n");\n    }\n    return 0;\n}`,
    consoleOut: '6 8\n10 12',
    trace: ['0행: 1+5=6, 2+6=8', '1행: 3+7=10, 4+8=12'],
    miniQ: 'int a[3][2]; 배열은 총 몇 개의 int 요소를 가지며, 전체 바이트 크기는?',
    choices: ['5개 / 20B', '6개 / 24B', '6개 / 12B', '3개 / 12B'],
    ans: 1,
    exp: '3 × 2 = 6개 요소, int(4바이트) × 6 = 24바이트!'
  },
  {
    id: 'sg44', ch: 'ch7', hot: true,
    badge: 'D-1 시험장 철칙 · 녹음 1~7 총결산!',
    title: '내일(12/31) 감점 0점 철칙 6가지 + ❌ 제외 범위',
    analogy: '🛡️ 아는 문제를 실수로 날리지 않는 게 A+의 1순위! 부분점수가 없으니(35문제 35점) 아래 6가지만 시험지 받자마자 체크하세요.',
    points: [
      '<b>1. ANS 칸 필수</b>: 객관식 보기에 동그라미만 치면 0점! 반드시 오른쪽 <b><code>ANS</code> 칸</b>에 번호 기입',
      '<b>2. "모두 고르세요"</b>: 정답 1개 이상, <b>전부 정확히</b> 골라야 정답 (6지선다 주의!)',
      '<b>3. 그리드(격자) 1칸 1글자</b>: <code>63</code>→<code>[6][3]</code> / 맨 앞 <code>\\n\\n</code>이면 1·2행 비우고 <b>3행부터!</b>',
      '<b>4. printf 따옴표 그대로</b>: 콤마(<code>,</code>)·대괄호(<code>[ ]</code>)·줄바꿈(<code>\\n</code>) 1글자도 빼먹지 말 것!',
      '<b>5. 생략 ≠ 오류</b>: <code>#include</code>, <code>main()</code>, <code>return 0;</code> 빠져 있어도 정상 코드!',
      '<b>6. ❌ 이번 시험 제외 (공부 X)</b>: <b>비트 연산자(p.34~44) · 16진수(p.29~30) · <code>long double</code></b>'
    ],
    code: `// 시험장 최종 체크: 12/31 12:00 입실 · 60분 · 35문제\n// 신분증 지참, 폰·스마트워치 제출, 양손 책상 위!\nprintf("A+!");`,
    consoleOut: 'A+!',
    trace: ['1) 연필로 여백에 변수 변화 표 짧게 추적', '2) 답란·ANS 칸만 보고 채점하므로 최종 답만 깔끔히 기입', '3) printf 따옴표 안 콤마/줄바꿈 마지막 재검수!'],
    miniQ: '지난 학기 시험에서 43명 중 2명만 맞힌 실수 원인과, 0명만 맞힌 유형은?',
    choices: ['콤마 누락 / 복합수식 논리(&&, ||, !)', '세미콜론 / 주석', '16진수 / 비트연산', 'long double / 포인터'],
    ans: 0,
    exp: 'printf("%c,", ...)의 마지막 콤마와 (수식1) &&/|| (수식2) + ! 킬러, printf 삼항 연산자가 최다 오답이었습니다!'
  }
];
