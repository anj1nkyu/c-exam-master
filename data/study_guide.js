// 눈으로 읽는 기말고사 핵심 개념서 (8~13장 · 24카드: fg01 ~ fg24)
// Ch.8=4, Ch.9=6, Ch.10=4, Ch.11=4, Ch.12=3, Ch.13=3
window.STUDY_GUIDE = [
  // ==================== 8장 함수 (4카드) ====================
  {
    id: 'fg01', ch: 'ch8', hot: false,
    badge: '8장 · 함수 정의 · 원형 · 반환형',
    title: '인수(argument) vs 매개변수(parameter) & 반환형 형변환',
    analogy: '함수 호출은 주방에 주문서를 넣는 것과 같아요! 넘기는 재료가 인수, 주방이 받는 빈 그릇이 매개변수, 완성해서 내놓는 접시는 무조건 딱 1개(return)!',
    points: [
      '인수는 여러 개 넘길 수 있지만 <b><code>return</code> 값은 최대 1개</b> (<code>void</code>는 0개)',
      '함수 원형(prototype)은 <code>int add(int, int);</code> — 매개변수 이름 생략 가능, <b>끝 <code>;</code> 필수</b>',
      '반환형이 <code>int</code>인데 <code>3.9</code>를 리턴하면 <b><code>3</code></b>으로 소수점 버림!'
    ],
    code: `#include <stdio.h>\nint cut(double x);\nint main(void) {\n    printf("%d", cut(4.9) + cut(2.8));\n    return 0;\n}\nint cut(double x) {\n    return x;\n}`,
    consoleOut: '6',
    trace: ['cut(4.9) → 반환형 int → 4', 'cut(2.8) → 반환형 int → 2', '4 + 2 = 6 출력'],
    miniQ: '다음 중 함수 원형(prototype)으로 올바른 문장은?',
    choices: ['int f(int x)', 'int f(int);', 'f(int x);', 'void f(int x):'],
    ans: 1,
    exp: '반환형 + 함수명 + (매개변수 자료형) + 세미콜론(;)이 있어야 정상 원형 선언입니다!'
  },
  {
    id: 'fg02', ch: 'ch8', hot: true,
    badge: '8장 · 지역 vs 전역 vs static',
    title: 'shadowing(이름 가림)과 static 지역 변수의 영구 기억',
    analogy: '전역 변수는 거실 벽 공지(초기값 0), 지역 변수는 내 방 메모(쓰레기값), static 지역 변수는 내 방에만 있는데 지우개가 없는 숫자판입니다!',
    points: [
      '전역 변수와 지역 변수 이름이 같으면 블록 안에서는 <b>지역 변수가 우선</b> (shadowing)',
      '<code>static</code> 지역 변수는 <b>함수가 끝나도 값이 살아남고</b>, 초기화는 딱 1번(자동 0)',
      '매개변수도 함수 안에서만 사는 <b>지역 변수</b>입니다!'
    ],
    code: `#include <stdio.h>\nint g = 100;\nint step(void) {\n    static int s = 0;\n    int a = 0;\n    s++; a++;\n    return s * 10 + a;\n}\nint main(void) {\n    int g = 7;\n    int r1 = step();\n    int r2 = step();\n    printf("%d %d %d", g, r1, r2);\n    return 0;\n}`,
    consoleOut: '7 11 21',
    trace: ['지역 g=7이 전역 g=100을 가림 → 7', '첫 step()(r1): s=1, a=1 → 11', '둘째 step()(r2): s=2(유지!), a=1(리셋!) → 21'],
    miniQ: 'static int count = 0; 으로 선언된 지역 변수가 든 함수를 3번 호출하면 count는?',
    choices: ['매번 0', '매번 1', '1, 2, 3으로 누적', '컴파일 오류'],
    ans: 2,
    exp: 'static 지역 변수는 프로그램이 끝날 때까지 값을 유지하므로 호출할 때마다 값이 이어집니다!'
  },
  {
    id: 'fg03', ch: 'ch8', hot: true,
    badge: '8장 · 재귀 함수(Recursion)',
    title: '재귀 호출 순서 추적: 내려갈 때 vs 올라올 때',
    analogy: '마트료시카 인형을 여는 과정이 "재귀 호출", 다시 닫으며 숫자를 찍는 과정이 "복귀(unwind)"입니다! 출력 위치가 호출 앞인지 뒤인지 꼭 보세요.',
    points: [
      '<code>printf</code>가 재귀 호출 <b>앞</b> → 큰 수부터 출력 (내려가며)',
      '<code>printf</code>가 재귀 호출 <b>뒤</b> → 작은 수부터 출력 (되돌아오며)',
      '종료 조건(base case)이 없으면 <b>스택 오버플로우</b> 발생!'
    ],
    code: `#include <stdio.h>\nvoid show(int n) {\n    if (n <= 0) return;\n    show(n - 1);\n    printf("%d ", n);\n}\nint main(void) {\n    show(3);\n    return 0;\n}`,
    consoleOut: '1 2 3',
    trace: ['show(3) → show(2) → show(1) → show(0) 즉시 복귀', '되돌아오며 1, 2, 3 순서로 출력!'],
    miniQ: 'printf("%d ", n); 가 show(n - 1); 보다 앞에 있으면 show(3) 출력은?',
    choices: ['1 2 3', '3 2 1', '0 1 2 3', '무한 출력'],
    ans: 1,
    exp: '호출 전에 출력하므로 show(3)의 3부터 먼저 출력되고 2, 1 순서로 찍힙니다!'
  },
  {
    id: 'fg04', ch: 'ch8', hot: true,
    badge: '8장 · 난수(rand) & 수학 함수 (중간고사 복기!)',
    title: '연쇄 나머지 rand() % A % B + C 범위 완벽 마스터',
    analogy: '중간고사에서 강의자료 그대로 안 나오고 %8%5+3이 출제됐죠! 나머지 연산을 체(거름망)라고 생각하고 왼쪽부터 하나씩 통과시키면 끝입니다.',
    points: [
      '<code>rand() % A</code> 결과는 항상 <b><code>0 ~ A - 1</code></b>',
      '<code>rand() % A % B + C</code> 는 왼쪽부터 <code>0~min(A,B)-1</code> → <b><code>C ~ C + min(A,B) - 1</code></b>',
      '<code>&lt;math.h&gt;</code>: <code>ceil(3.2)=4.0</code>, <code>floor(3.8)=3.0</code>, <code>fabs(-2.5)=2.5</code>, <code>pow(2,3)=8.0</code>'
    ],
    code: `#include <stdio.h>\n#include <math.h>\nint main(void) {\n    int x = 7;\n    printf("%d %.1f %.1f", x % 8 % 5 + 3, ceil(2.1), floor(2.9));\n    return 0;\n}`,
    consoleOut: '5 3.0 2.0',
    trace: ['7 % 8 = 7', '7 % 5 = 2', '2 + 3 = 5 (가능한 전체 범위는 3~7)', 'ceil(2.1)=3.0, floor(2.9)=2.0'],
    miniQ: 'rand() % 6 % 9 + 4 가 만들어낼 수 있는 정수 범위는?',
    choices: ['4 ~ 12', '4 ~ 9', '4 ~ 13', '0 ~ 9'],
    ans: 1,
    exp: '%6이 먼저 0~5로 줄여버리므로 다시 %9해도 그대로 0~5! +4 하면 4 ~ 9입니다!'
  },

  // ==================== 9장 포인터 (6카드 — 최중요!) ====================
  {
    id: 'fg05', ch: 'ch9', hot: true,
    badge: '9장 · 포인터 기초 (&, *)',
    title: '주소(&)와 역참조(*) — 같은 집을 다른 열쇠로 열기',
    analogy: '변수 x가 사물함이라면, 포인터 p는 그 사물함 번호가 적힌 메모지입니다. *p = 20; 하면 메모지를 보고 찾아가 사물함 안의 숫자를 직접 바꿉니다!',
    points: [
      '<code>int *p = &amp;x;</code> 에서 <code>p</code>는 주소, <code>*p</code>는 <code>x</code>의 값 그 자체',
      '<code>*p = 20;</code> 을 실행하면 <code>x</code>도 <code>20</code>으로 함께 바뀜',
      '미초기화 포인터 사용 금지! 안전하게 <b><code>NULL</code></b>로 초기화'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 10;\n    int *p = &x;\n    *p = *p + 5;\n    printf("%d %d", x, *p);\n    return 0;\n}`,
    consoleOut: '15 15',
    trace: ['p는 x의 주소를 가리킴', '*p = 10 + 5 → x가 직접 15로 변경', 'x와 *p 모두 15 출력'],
    miniQ: 'int a = 5, *p = &a; *p = 99; 이후 a의 값은?',
    choices: ['5', '99', 'a의 주소', '컴파일 오류'],
    ans: 1,
    exp: '*p는 a 자체를 가리키므로 *p에 대입하면 원본 변수 a가 99로 바뀝니다!'
  },
  {
    id: 'fg06', ch: 'ch9', hot: true,
    badge: '9장 · 포인터 산술 연산',
    title: 'p + k 는 +k 바이트가 아니라 +k × sizeof(*p) 바이트!',
    analogy: '아파트 호수(101, 102)처럼 자료형마다 한 칸 폭이 다릅니다! char는 1m, short는 2m, int는 4m, double은 8m씩 점프합니다.',
    points: [
      '<code>char*</code>: +1 / <code>short*</code>: +2 / <code>int*</code>·<code>float*</code>: +4 / <code>double*</code>: +8',
      '교재 슬라이드 p.18: 10000번지에서 <code>p++</code> 후 <code>p+2</code> → <b>총 +3칸</b> 이동!',
      '포인터끼리 뺄셈(<code>p2 - p1</code>)은 바이트 차가 아니라 <b>원소 개수 차이</b>!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    char *pc = (char *)1000;\n    int *pi = (int *)1000;\n    double *pd = (double *)1000;\n    pc++; pi++; pd++;\n    printf("%d %d %d", (int)(long long)(pc + 2), (int)(long long)(pi + 2), (int)(long long)(pd + 2));\n    return 0;\n}`,
    consoleOut: '1003 1012 1024',
    trace: ['pc: 1000 → 1001 → +2 = 1003', 'pi: 1000 → 1004 → +8 = 1012', 'pd: 1000 → 1008 → +16 = 1024'],
    miniQ: 'int a[5]; int *p = &a[1], *q = &a[4]; 일 때 q - p 의 값은?',
    choices: ['12', '3', '4', '오류'],
    ans: 1,
    exp: '같은 배열 내 포인터 뺄셈은 바이트(12)가 아니라 자료형 크기(4)로 나눈 원소 개수 차이 3입니다!'
  },
  {
    id: 'fg07', ch: 'ch9', hot: true,
    badge: '9장 · 4대 천왕 (*p++, (*p)++, *++p, ++*p)',
    title: '단항 * 와 ++ 의 우선순위·우결합 완벽 정리',
    analogy: '기호 순서대로 읽지 말고 "괄호 → 오른쪽에서 왼쪽" 규칙으로 ① 값 먼저 쓰는지 ② 주소가 움직이는지 두 가지만 체크하세요!',
    points: [
      '<code>*p++</code> : 현재 <code>*p</code> 사용 후 <b>주소 p 증가</b>',
      '<code>(*p)++</code> : 현재 <code>*p</code> 사용 후 <b>가리키는 값 +1</b> (p 불변)',
      '<code>*++p</code> : <b>주소 p 먼저 증가</b> 후 새 위치 값 사용',
      '<code>++*p</code> : <b>가리키는 값 먼저 +1</b> 후 증가값 사용 (p 불변)'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a[3] = {10, 20, 30};\n    int *p = a;\n    int v1 = *p++;\n    int v2 = (*p)++;\n    int v3 = ++*p;\n    printf("%d %d %d %d", v1, v2, v3, a[1]);\n    return 0;\n}`,
    consoleOut: '10 20 22 22',
    trace: ['v1 = *p++ → v1=10, p는 a[1](20) 가리킴', 'v2 = (*p)++ → v2=20, a[1]은 21', 'v3 = ++*p → a[1]이 22, v3=22'],
    miniQ: 'int a[2] = {5, 10}, *p = a; int v = *++p; 실행 후 v는?',
    choices: ['5', '6', '10', '11'],
    ans: 2,
    exp: '주소 p가 먼저 a[1]로 이동한 뒤 역참조하므로 v = 10입니다!'
  },
  {
    id: 'fg08', ch: 'ch9', hot: true,
    badge: '9장 · Call-by-Value vs Call-by-Reference',
    title: 'swap()이 왜 안 바뀔까? — 값 복사 vs 주소 전달',
    analogy: '문서 복사본(Call-by-Value)에 줄 그어봐야 원본은 그대로! 원본 파일 위치(Call-by-Reference, 주소 &)를 넘겨줘야 진짜 수정됩니다.',
    points: [
      '<code>void f(int x)</code> → 복사본만 변경, 호출측 원본 불변',
      '<code>void f(int *p)</code> → <code>*p</code>를 수정하면 <b>원본 변경!</b>',
      '<code>int *p = NULL;</code>처럼 빈 주소가 들어오면 역참조 금지'
    ],
    code: `#include <stdio.h>\nvoid val(int x) { x += 10; }\nvoid ref(int *p) { *p += 10; }\nint main(void) {\n    int a = 5, b = 5;\n    val(a);\n    ref(&b);\n    printf("%d %d", a, b);\n    return 0;\n}`,
    consoleOut: '5 15',
    trace: ['val(a): 복사본 x만 15, 원본 a는 여전히 5', 'ref(&b): b의 주소 받아 *p += 10 → b=15'],
    miniQ: '다음 중 두 변수 a, b의 값을 실제로 교환할 수 있는 호출 방식은?',
    choices: ['swap(a, b)', 'swap(&a, &b) with int *px, int *py', 'swap(*a, *b)', '모두 가능하다'],
    ans: 1,
    exp: '반드시 주소(&a, &b)를 넘기고 포인터 매개변수(*px, *py)로 역참조해야 원본이 바뀝니다!'
  },
  {
    id: 'fg09', ch: 'ch9', hot: true,
    badge: '9장 · 포인터와 배열의 동치 관계',
    title: 'a[i] == *(a + i) 그리고 음수 인덱스 p[-1]',
    analogy: '대괄호 [i]는 사실 "거기서 i칸 옆으로 가서 열어봐!"라는 *( + i)의 줄임말입니다. 그래서 가운데를 가리키면 p[-1]도 앞 칸을 멀쩡히 읽어요!',
    points: [
      '배열 이름 <code>a</code>는 첫 원소 주소 <code>&amp;a[0]</code>와 같다 (단, <code>a++</code>는 불가!)',
      '<code>p = &amp;a[2];</code> 이면 <code>p[0]==a[2]</code>, <b><code>p[-1]==a[1]</code></b>, <code>p[1]==a[3]</code>',
      '배열을 함수에 넘기면 주소가 전달되므로 함수 안 수정이 <b>원본 배열에 반영!</b>'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int a[5] = {10, 20, 30, 40, 50};\n    int *p = &a[2];\n    printf("%d %d %d", p[-1], *p, *(p + 2));\n    return 0;\n}`,
    consoleOut: '20 30 50',
    trace: ['p는 a[2](30)을 가리킴', 'p[-1] == a[1] == 20', '*(p + 2) == a[4] == 50'],
    miniQ: 'int a[4] = {1, 2, 3, 4}; 에서 컴파일 오류가 발생하는 문장은?',
    choices: ['int *p = a;', 'printf("%d", *(a + 1));', 'a++;', 'printf("%d", a[2]);'],
    ans: 2,
    exp: '배열 이름 a는 주소를 바꿀 수 없는 상수 포인터이므로 a++는 컴파일 오류입니다!'
  },
  {
    id: 'fg10', ch: 'ch9', hot: false,
    badge: '9장 · 포인터 안전 & 자료형 불일치',
    title: 'double *pd = &i; 금지와 포인터의 크기',
    analogy: '주소의 길이(우편번호 자릿수)는 자료형이 뭐든 똑같습니다! 하지만 집 안을 읽는 방법(int 4칸 vs double 8칸)이 다르기 때문에 타입을 꼭 맞춰야 해요.',
    points: [
      '<code>sizeof(char*) == sizeof(int*) == sizeof(double*)</code> (64비트 환경은 모두 8바이트)',
      '하지만 <code>int x = 10; double *pd = &amp;x;</code>는 <b>자료형 불일치 오류!</b>',
      '포인터 변수 <code>p</code> 자체에 <code>100</code> 같은 임의 숫자를 넣거나 미초기화 역참조 금지'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int x = 5;\n    int *p = &x;\n    printf("%d", (int)(sizeof(int *) == sizeof(double *)));\n    return 0;\n}`,
    consoleOut: '1',
    trace: ['모든 데이터 포인터의 크기는 플랫폼에서 동일(64비트 8B)', '비교 결과 참(1) 출력'],
    miniQ: '64비트 환경에서 sizeof(char*) 와 sizeof(double*) 의 크기는?',
    choices: ['1바이트와 8바이트', '4바이트와 8바이트', '둘 다 8바이트로 같다', '컴파일러가 정할 수 없다'],
    ans: 2,
    exp: '포인터 자체는 메모리 주소만 저장하므로 가리키는 자료형과 무관하게 크기가 같습니다!'
  },

  // ==================== 10장 문자열 (4카드) ====================
  {
    id: 'fg11', ch: 'ch10', hot: true,
    badge: '10장 · NULL 문자(\'\\0\') & strlen vs sizeof',
    title: '문자열은 \'\\0\'에서 무조건 끝난다!',
    analogy: 'C 문자열에서 \'\\0\'(값 0)은 문장 끝 마침표입니다. 배열 중간에 \'\\0\'을 끼워 넣으면 뒤에 글자가 아무리 남아 있어도 %s는 거기서 딱 멈춥니다!',
    points: [
      '<code>"Hello"</code>는 5글자지만 <code>\'\\0\'</code> 포함 <b>6바이트</b> 필요',
      '<code>strlen(s)</code>: <code>\'\\0\'</code> <b>제외</b> 글자 수 / <code>sizeof(s)</code>: 배열 전체 바이트',
      '중간에 <code>s[2] = \'\\0\';</code> 넣으면 출력과 <code>strlen</code> 모두 길이 2로 절단!'
    ],
    code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = "ABCDE";\n    s[2] = '\\0';\n    printf("%s %d %d", s, (int)strlen(s), (int)sizeof(s));\n    return 0;\n}`,
    consoleOut: 'AB 2 6',
    trace: ['원래 s는 {\'A\',\'B\',\'C\',\'D\',\'E\',\'\\0\'} (6바이트)', 's[2]=\'\\0\'으로 변경', '%s는 AB까지만 출력, strlen=2, sizeof는 그대로 6'],
    miniQ: 'char str[] = "Hi!"; 일 때 strlen(str) 과 sizeof(str) 은?',
    choices: ['3, 3', '3, 4', '4, 4', '4, 3'],
    ans: 1,
    exp: 'strlen은 NULL 제외 3, sizeof는 NULL 포함 4바이트입니다!'
  },
  {
    id: 'fg12', ch: 'ch10', hot: true,
    badge: '10장 · strcpy · strcat · strcmp',
    title: '== 주소 비교 함정과 strcmp()의 0/양수/음수 반환',
    analogy: 'strcmp는 두 단어를 사전에서 비교해 "차이"를 돌려줍니다. 완전히 똑같으면 차이가 없으니 0! (if문에 바로 넣으면 0이 거짓이라 반대 결과가 됩니다!)',
    points: [
      '<code>if (s1 == s2)</code> 는 글자가 아니라 <b>주소 비교</b> (거의 항상 거짓!)',
      '<code>strcmp(s1, s2) == 0</code> 이어야 "두 문자열이 같다"',
      '<code>strcat(s1, s2)</code>는 <code>s1</code>의 <code>\'\\0\'</code> 자리를 덮어쓰고 이어붙임'
    ],
    code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[20] = "Hi";\n    strcat(a, "!");\n    printf("%s %d", a, strcmp("abc", "abd") < 0);\n    return 0;\n}`,
    consoleOut: 'Hi! 1',
    trace: ['strcat(a, "!") → "Hi!"', '"abc"는 "abd"보다 사전순 앞 → strcmp 음수(< 0) → 1'],
    miniQ: 'if (strcmp("C", "C")) printf("SAME"); else printf("DIFF"); 의 출력은?',
    choices: ['SAME', 'DIFF', '0', '컴파일 오류'],
    ans: 1,
    exp: '같을 때 strcmp는 0(거짓)을 반환하므로 else 분기인 "DIFF"가 출력됩니다!'
  },
  {
    id: 'fg13', ch: 'ch10', hot: true,
    badge: '10장 · char s[] vs char *p',
    title: '수정 가능한 배열 vs 읽기 전용 문자열 포인터',
    analogy: 'char s[]는 내 공책에 직접 베껴 쓴 글(글자 지우고 고치기 OK, 공책 자체 바꾸기 X). char *p는 박물관 유리창에 걸린 포스터(손대면 크래시, 다른 포스터 가리키기 OK)!',
    points: [
      '<code>char s[] = "Hi";</code> → <code>s[0] = \'B\';</code> OK / <code>s = "Bye";</code> 오류',
      '<code>char *p = "Hi";</code> → <code>p[0] = \'B\';</code> <b>크래시!</b> / <code>p = "Bye";</code> OK',
      '부분 문자열 출력: <code>printf("%s", s + 2);</code> → 인덱스 2부터 출력!'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    char s[] = "Hello";\n    s[0] = 'J';\n    printf("%s", s + 2);\n    return 0;\n}`,
    consoleOut: 'llo',
    trace: ['s는 수정 가능한 배열 → "Jello"', 's + 2는 &s[2]이므로 "llo"부터 출력'],
    miniQ: 'char *p = "Hello"; 이후 안전하게 실행되는 문장은?',
    choices: ['p[0] = \'J\';', 'strcpy(p, "Bye");', 'p = "Bye";', 'strcat(p, "!");'],
    ans: 2,
    exp: '포인터 p가 가리키는 대상 자체를 다른 문자열 리터럴("Bye") 주소로 바꾸는 것은 안전합니다!'
  },
  {
    id: 'fg14', ch: 'ch10', hot: false,
    badge: '10장 · 문자·문자열 입출력 & 변환',
    title: 'getchar / _getch / gets_s / atoi · sscanf · sprintf',
    analogy: '문자열 "123"은 숫자 123이 아니라 글자 \'1\', \'2\', \'3\'입니다! 계산하려면 atoi()로 진짜 숫자로 바꿔야 해요.',
    points: [
      '<code>getchar()</code>: 버퍼 O·에코 O(<code>int</code> 반환) / <code>_getch()</code>: 버퍼 X·에코 X',
      '<code>gets_s(buf, size)</code>는 공백 포함 한 줄 읽기 (위험한 <code>gets()</code> 금지)',
      '<code>atoi("100")</code> → <code>100</code>, <code>sscanf(s, "%d", &amp;i)</code>, <code>sprintf(t, "%d", i)</code>'
    ],
    code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    printf("%d", atoi("12") + atoi("30"));\n    return 0;\n}`,
    consoleOut: '42',
    trace: ['atoi("12") = 12', 'atoi("30") = 30', '12 + 30 = 42'],
    miniQ: '문자열 "100"을 정수 100으로 변환하는 <stdlib.h> 함수는?',
    choices: ['strlen', 'atoi', 'strcmp', 'gets_s'],
    ans: 1,
    exp: 'atoi(ASCII to Integer)가 문자열을 정수로 바꿉니다!'
  },

  // ==================== 11장 구조체·공용체·열거형 (4카드) ====================
  {
    id: 'fg15', ch: 'ch11', hot: true,
    badge: '11장 · struct 정의 · 대입 · 비교 함정',
    title: 'p2 = p1; 은 허용! p1 == p2 는 컴파일 오류!',
    analogy: '구조체는 서류철 묶음이에요. 복사기(p2 = p1)로 통째로 복사하는 건 되지만, 두 서류철 내용이 똑같은지(==)는 항목별로 직접 비교해야 합니다!',
    points: [
      '구조체 정의 끝 닫는 중괄호 뒤 <b>세미콜론 <code>;</code> 필수</b>',
      '같은 구조체 변수끼리 <b>대입(<code>=</code>) 가능</b>, <b>관계 비교(<code>==</code>) 오류!</b>',
      '함수에 넘길 때는 배열과 달리 <b>Call-by-Value (복사본 전달)</b>'
    ],
    code: `#include <stdio.h>\nstruct pt { int x, y; };\nvoid bump(struct pt p) { p.x += 10; }\nint main(void) {\n    struct pt a = {1, 2}, b;\n    b = a;\n    bump(b);\n    printf("%d %d", b.x, b.y);\n    return 0;\n}`,
    consoleOut: '1 2',
    trace: ['b = a로 {1, 2} 복사 성공', 'bump(b)는 Call-by-Value라 복사본만 수정', '원본 b.x는 여전히 1 → 출력: 1 2'],
    miniQ: 'struct point p1 = {1, 2}, p2 = {1, 2}; 에서 컴파일 오류가 나는 문장은?',
    choices: ['p2 = p1;', 'if (p1 == p2)', 'if (p1.x == p2.x)', 'struct point p3 = p1;'],
    ans: 1,
    exp: '구조체 통째 비교(p1 == p2)는 C언어에서 허용되지 않아 컴파일 오류입니다!'
  },
  {
    id: 'fg16', ch: 'ch11', hot: true,
    badge: '11장 · 구조체 포인터 (-> vs (*p).)',
    title: 'p->x 는 (*p).x 의 줄임말 — *p.x 는 컴파일 오류!',
    analogy: '점(.)이 별(*)보다 힘(우선순위)이 셉니다! 괄호 없이 *p.x 쓰면 컴퓨터가 *(p.x)로 오해하니 꼭 (*p).x 또는 p->x 를 쓰세요.',
    points: [
      '구조체 변수: <code>s.num</code> / 구조체 포인터: <code>p-&gt;num</code> 또는 <code>(*p).num</code>',
      '<code>struct student *p = &amp;s;</code> 로 넘기면 함수 안에서 원본 수정 가능!'
    ],
    code: `#include <stdio.h>\nstruct box { int w, h; };\nvoid grow(struct box *p) { p->w *= 2; (*p).h += 3; }\nint main(void) {\n    struct box b = {4, 5};\n    grow(&b);\n    printf("%d %d", b.w, b.h);\n    return 0;\n}`,
    consoleOut: '8 8',
    trace: ['p는 b를 가리킴', 'p->w = 4*2 = 8', '(*p).h = 5+3 = 8'],
    miniQ: '구조체 포인터 p로 멤버 score에 접근하는 올바른 표기는?',
    choices: ['*p.score', 'p->score', 'p.score', '&p->score'],
    ans: 1,
    exp: '구조체 포인터는 화살표 연산자 p->score 또는 괄호를 쓴 (*p).score로 접근합니다!'
  },
  {
    id: 'fg17', ch: 'ch11', hot: true,
    badge: '11장 · union(공용체)',
    title: '모든 멤버가 방 1개를 공유 — 마지막에 쓴 값이 덮어쓴다!',
    analogy: '구조체가 1인실 여러 개를 이어 붙인 펜션이라면, 공용체(union)는 가장 큰 방 1개를 멤버 여러 명이 번갈아 쓰는 셰어하우스입니다!',
    points: [
      '크기 = <b>가장 큰 멤버의 크기</b> (패딩 기준)',
      '다른 멤버에 값을 쓰면 <b>기존 멤버 값이 덮어씌워짐!</b>'
    ],
    code: `#include <stdio.h>\nunion data { int i; char c; };\nint main(void) {\n    union data d;\n    d.i = 65;\n    printf("%c %d", d.c, (int)sizeof(d));\n    return 0;\n}`,
    consoleOut: 'A 4',
    trace: ['리틀엔디안 x86 기준 하위 1바이트 = 65(\'A\')', 'union 크기는 큰 멤버(int) = 4바이트'],
    miniQ: 'union u { char c; short s; int i; }; 의 sizeof(u)는?',
    choices: ['1', '2', '4', '7'],
    ans: 2,
    exp: '공용체는 메모리를 공유하므로 가장 큰 멤버인 int(4바이트) 크기입니다!'
  },
  {
    id: 'fg18', ch: 'ch11', hot: false,
    badge: '11장 · enum(열거형) & typedef',
    title: 'enum 자동 번호표(+1 규칙)와 typedef 자료형 별명',
    analogy: 'enum은 "월=0, 화=1…"처럼 숫자에 읽기 좋은 이름표를 붙여주는 것이고, typedef는 긴 타입 이름에 짧은 닉네임을 달아주는 것입니다!',
    points: [
      '지정 안 하면 0부터 시작, 지정하면 그 뒤는 <b>앞 값 + 1</b>',
      '<code>typedef struct { int x, y; } POINT;</code> 로 짧게 선언'
    ],
    code: `#include <stdio.h>\ntypedef enum { LOW = 1, MID, HIGH = 10, TOP } LV;\nint main(void) {\n    printf("%d %d", MID, TOP);\n    return 0;\n}`,
    consoleOut: '2 11',
    trace: ['LOW=1 → MID=2', 'HIGH=10 → TOP=11'],
    miniQ: 'enum { A, B = 5, C }; 에서 A와 C의 값은?',
    choices: ['0, 6', '1, 6', '0, 2', '5, 6'],
    ans: 0,
    exp: '첫 원소 A는 지정 없으므로 0, B가 5이므로 바로 다음 C는 6입니다!'
  },

  // ==================== 12장 파일 입출력 (3카드) ====================
  {
    id: 'fg19', ch: 'ch12', hot: false,
    badge: '12장 · 스트림 · fopen 모드',
    title: '표준 스트림 3종과 "r" / "w" / "a" 모드 차이',
    analogy: '"w"는 공책 기존 글씨를 지우개로 싹 지우고 새로 쓰기, "a"는 기존 맨 뒷줄 밑에 계속 이어 쓰기입니다!',
    points: [
      '자동 개방 스트림: <code>stdin</code>(0), <code>stdout</code>(1), <code>stderr</code>(2)',
      '<code>"w"</code>는 기존 내용 삭제! 이어 쓰려면 반드시 <b><code>"a"</code></b>',
      '<code>fopen()</code> 실패 시 <code>NULL</code> 반환 → 검사 후 사용'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    FILE *fp = NULL;\n    printf("%d", fp == NULL);\n    return 0;\n}`,
    consoleOut: '1',
    trace: ['fp를 NULL로 안전하게 초기화', 'fp == NULL 은 참(1)'],
    miniQ: '기존 파일 내용을 지우지 않고 맨 뒤에 데이터를 추가하는 fopen 모드는?',
    choices: ['"r"', '"w"', '"a"', '"rb"'],
    ans: 2,
    exp: '"a"(append) 모드는 기존 내용을 보존한 채 끝에서부터 추가합니다!'
  },
  {
    id: 'fg20', ch: 'ch12', hot: true,
    badge: '12장 · fgetc / EOF & 이진 fwrite/fread',
    title: 'fgetc() 반환형은 반드시 int! fwrite 인자 4개 순서',
    analogy: 'fgetc는 문자(0~255) 외에 "끝났다(EOF=-1)"는 신호까지 담아야 해서 더 큰 int 그릇을 씁니다!',
    points: [
      '<code>int c; while ((c = fgetc(fp)) != EOF) ...</code>',
      '<code>fwrite(ptr, size, count, fp);</code> — <b>주소, 1개 크기, 개수, fp</b>',
      '<code>fread</code> 역시 같은 순서로 바이트 블록을 그대로 읽음'
    ],
    code: `#include <stdio.h>\nint main(void) {\n    int arr[3] = {10, 20, 30};\n    printf("%d", (int)(sizeof(int) * 3));\n    return 0;\n}`,
    consoleOut: '12',
    trace: ['fwrite(arr, sizeof(int), 3, fp)가 쓰는 양 = 4 × 3 = 12바이트'],
    miniQ: 'fgetc(fp)의 반환값을 저장하는 변수의 올바른 자료형은?',
    choices: ['char', 'int', 'short', 'FILE*'],
    ans: 1,
    exp: 'EOF(-1)를 정상 바이트(0~255)와 구별하려면 반드시 int여야 합니다!'
  },
  {
    id: 'fg21', ch: 'ch12', hot: true,
    badge: '12장 · 임의 접근 fseek / ftell',
    title: 'fseek(fp, offset, origin)으로 파일 중간 덮어쓰기',
    analogy: '책갈피(파일 위치 표시자)를 SEEK_SET(맨 앞)·SEEK_CUR(현재)·SEEK_END(맨 끝) 기준으로 원하는 바이트만큼 옮겨 덮어씁니다!',
    points: [
      '<code>SEEK_SET = 0</code>(처음), <code>SEEK_CUR = 1</code>(현재), <code>SEEK_END = 2</code>(끝)',
      '<code>fseek(fp, 0, SEEK_END); ftell(fp);</code> → 파일 총 바이트 크기',
      '중간에 <code>fputs("apple", fp)</code> 하면 그 자리부터 5글자만 덮어씀'
    ],
    code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_g_tmp.txt", "w+");\n    fputs("This is an house.", fp);\n    fseek(fp, 11, SEEK_SET);\n    fputs("apple", fp);\n    rewind(fp);\n    char buf[40] = {0};\n    fgets(buf, 40, fp);\n    fclose(fp);\n    remove("_g_tmp.txt");\n    printf("%s", buf);\n    return 0;\n}`,
    consoleOut: 'This is an apple.',
    trace: ['인덱스 0~10은 "This is an " (11바이트)', '11번 위치부터 "apple"(5바이트) 덮어씀', '16번의 "."는 그대로 남아 "This is an apple."'],
    miniQ: 'SEEK_SET, SEEK_CUR, SEEK_END 의 정수 상수 값은 순서대로?',
    choices: ['1, 2, 3', '0, 1, 2', '0, -1, 1', '-1, 0, 1'],
    ans: 1,
    exp: '표준 상수 값은 순서대로 0, 1, 2입니다!'
  },

  // ==================== 13장 동적 메모리 (3카드) ====================
  {
    id: 'fg22', ch: 'ch13', hot: true,
    badge: '13장 · malloc / calloc / free',
    title: '실행 중 힙(Heap) 메모리 할당과 반납 3원칙',
    analogy: '정적 배열은 시험 시작 전 고정으로 잡은 좌석, 동적 메모리는 필요할 때만 빌리고 다 쓰면 free()로 반납하는 스터디룸입니다!',
    points: [
      '헤더: <b><code>&lt;stdlib.h&gt;</code></b> / 실패 시 <b><code>NULL</code></b> 반환',
      '<code>malloc</code>은 쓰레기값, <b><code>calloc</code>은 0으로 자동 초기화</b>',
      '<code>free(p);</code> 빠뜨리면 <b>메모리 누수(memory leak)</b> 발생'
    ],
    code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)calloc(3, sizeof(int));\n    p[1] = 7;\n    printf("%d %d %d", p[0], *(p + 1), p[2]);\n    free(p);\n    return 0;\n}`,
    consoleOut: '0 7 0',
    trace: ['calloc이 int 3칸을 모두 0으로 초기화', 'p[1]만 7로 변경', '출력: 0 7 0 후 free(p)'],
    miniQ: 'malloc(n * sizeof(int))과 비교한 calloc(n, sizeof(int))의 특징은?',
    choices: ['자동 free된다', '모든 바이트를 0으로 초기화한다', '스택 영역에 할당한다', '헤더 파일이 필요 없다'],
    ans: 1,
    exp: 'calloc은 할당 직후 전체 영역을 0으로 채워줍니다!'
  },
  {
    id: 'fg23', ch: 'ch13', hot: false,
    badge: '13장 · 동적 구조체 배열',
    title: 'p[i].member == (*(p + i)).member == (p + i)->member',
    analogy: '동적 할당으로 받은 포인터 p는 배열 이름처럼 p[0], p[1] 로도, 포인터 산술 *(p + 1) 로도 똑같이 접근할 수 있습니다!',
    points: [
      '<code>p = (struct Book *)malloc(2 * sizeof(struct Book));</code>',
      '2번째 원소 접근: <code>p[1].num</code> == <code>(*(p + 1)).num</code> == <code>(p + 1)-&gt;num</code>'
    ],
    code: `#include <stdio.h>\n#include <stdlib.h>\nstruct Pair { int a, b; };\nint main(void) {\n    struct Pair *p = (struct Pair *)malloc(2 * sizeof(struct Pair));\n    p[0].a = 3; p[1].b = 9;\n    printf("%d %d", (*p).a, (p + 1)->b);\n    free(p);\n    return 0;\n}`,
    consoleOut: '3 9',
    trace: ['(*p).a == p[0].a == 3', '(p + 1)->b == p[1].b == 9'],
    miniQ: 'struct Book *p; 동적 배열에서 2번째 책의 price 접근으로 틀린 것은?',
    choices: ['p[1].price', '(*(p + 1)).price', '(p + 1)->price', '*p[1].price'],
    ans: 3,
    exp: 'p[1]은 이미 구조체 값 자체이므로 *를 앞에 또 붙이면 오류입니다!'
  },
  {
    id: 'fg24', ch: 'ch13', hot: true,
    badge: '13장 · 구조체 패딩(padding) 경고!',
    title: 'sizeof(struct) 가 멤버 합과 다른 이유 (100+8 = 112!)',
    analogy: 'CPU는 데이터를 빠르게 읽으려고 가장 큰 멤버 크기 배수 줄에 맞춰 배치합니다. 그래서 멤버 사이에 보이지 않는 빈 칸(패딩)이 끼어들어요!',
    points: [
      '<code>struct movie { char title[100]; double rating; };</code>',
      '<code>100</code>은 8의 배수가 아니므로 <b>4바이트 빈 칸</b> 추가 → <code>104</code>부터 <code>double(8)</code>',
      '총 크기 = <code>100 + 4 + 8 = 112바이트</code> (108 아님!)'
    ],
    code: `#include <stdio.h>\nstruct movie { char title[100]; double rating; };\nint main(void) {\n    printf("%d", (int)sizeof(struct movie));\n    return 0;\n}`,
    consoleOut: '112',
    trace: ['char title[100] → 0~99', '8바이트 정렬을 위해 100~103 패딩(4B)', 'double rating → 104~111 (8B) → 총 112B'],
    miniQ: 'struct s { char c; int i; }; 의 sizeof(struct s)는?',
    choices: ['4', '5', '8', '12'],
    ans: 2,
    exp: 'char(1) 뒤에 4바이트 정렬용 패딩 3B가 붙고 int(4)가 놓여 총 8바이트입니다!'
  }
];
