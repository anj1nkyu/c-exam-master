// 0단계: 5분 왕초보 생존 워밍업 (필기에서 가장 막혔던 2~3장 기초 + 코드 읽는 법)
window.WARMUP_STEPS = [
  {
    id: 'w1',
    shortTitle: '1. C 프로그램 뼈대',
    title: 'main() 함수와 return 0; — 도대체 왜 맨날 써요?',
    analogy: '🏠 <b>집 현관문 비유:</b> C 프로그램은 무조건 <code>main()</code>이라는 현관문에서 시작합니다. 프로젝트 안에 방(일반 함수)은 여러 개 만들 수 있지만, <b>현관문(main)은 딱 1개</b>만 있어야 컴퓨터가 어디서 시작할지 헷갈리지 않아요!',
    points: [
      '<b>#include &lt;stdio.h&gt;</b> : "printf, scanf 도구가 들어있는 공구함 좀 열어줘!" (필수)',
      '<b>int main(void) { ... }</b> : 프로그램의 유일한 시작점. 중괄호 <code>{ }</code> 안의 문장을 위에서 아래로 한 줄씩 실행.',
      '<b>return 0;</b> : "출력이 없다"가 아니라, 운영체제(윈도우)에게 <b>"에러 없이 정상 종료(0)했습니다!"</b>라고 보고하는 암호입니다. (0이 아닌 숫자는 에러 코드)',
      '<b>주석</b> : <code>//</code>는 그 줄 끝까지 메모, <code>/* ... */</code>는 여러 줄을 한꺼번에 묶어서 메모 (컴퓨터는 무시!)'
    ],
    code: `#include <stdio.h>
int main(void) {
    // 이 줄은 메모라서 실행 안 됨!
    printf("Hello");
    return 0; // 정상 종료 보고
}`,
    checkQ: '한 프로젝트(실행 파일 1개) 안에 main() 함수는 몇 개 있어야 하며, return 0;의 뜻은?',
    choices: [
      'main()은 딱 1개, return 0은 "정상 종료"를 OS에 보고',
      '모든 함수는 프로젝트당 1개만 가능, return 0은 "출력 없음"',
      'main()은 여러 개 가능, return 0은 화면에 0을 출력',
      'main()은 없어도 됨, return 0은 프로그램 재시작'
    ],
    answerIdx: 0,
    explain: '1장 p.39와 2장 p.9 필기 질문 해결! 일반 함수는 여러 개 만들 수 있지만 시작점인 main()만 1개이고, return 0;은 "정상 종료" 신호입니다.'
  },
  {
    id: 'w2',
    shortTitle: '2. 변수 & 자료형',
    title: 'int, double, long, char — 상자 크기표 10초 정리',
    analogy: '📦 <b>택배 상자 비유:</b> 변수 = 데이터를 담는 <b>이름표 붙은 상자</b>, 자료형 = <b>상자의 종류와 크기</b>입니다. 소수점 없는 물건은 정수 상자, 소수점 있는 물건은 실수 상자에 넣어야 해요!',
    points: [
      '<b>정수 상자 (소수점 X)</b> : <code>short</code>(2바이트, 작은 상자) < <code>int</code>(4바이트, <b>기본 상자</b>) = <code>long</code>(4바이트, VS기준) < <code>long long</code>(8바이트, 초대형)',
      '<b>실수 상자 (소수점 O)</b> : <code>float</code>(4바이트) < <code>double</code>(8바이트, <b>기본 상자!</b> 정밀도가 높아서 C언어는 double을 기본으로 씀)',
      '<b>문자 상자 (글자 1개)</b> : <code>char</code>(1바이트) — 반드시 작은따옴표 <code>\'A\'</code> 사용!',
      '<b>핵심 규칙</b> : 정수 상자(<code>int</code>)에 <code>12.7</code>을 억지로 넣으면 반올림이 아니라 <b>소수점이 싹둑 버려져 <code>12</code></b>만 남습니다!'
    ],
    code: `int a = 12.7;      // 정수 상자 -> 소수점 버림! a에는 12 저장
double b = 3.14;   // 실수 기본 상자 (8바이트)
char c = 'A';      // 글자 1개 상자 (작은따옴표!)`,
    checkQ: 'int a = 4.9; 를 실행했을 때 변수 a에 저장되는 값과, C에서 실수 기본 자료형은?',
    choices: [
      'a는 5 (반올림), 실수 기본은 float',
      'a는 4 (소수점 버림), 실수 기본은 double',
      'a는 4.9, 실수 기본은 double',
      '에러 발생, 실수 기본은 float'
    ],
    answerIdx: 1,
    explain: '3장 p.41·43 및 4장 p.8 질문 해결! 정수 상자에 실수를 넣으면 무조건 버림(4)되고, C언어는 정밀도 때문에 double(8바이트)을 기본으로 씁니다.'
  },
  {
    id: 'w3',
    shortTitle: '3. printf & %',
    title: 'printf와 %d, %lf, %c — 빈칸 채우기 도장!',
    analogy: '🖨️ <b>스탬프 & 빈칸 비유:</b> <code>printf</code>는 화면에 글자를 찍는 프린터입니다. 따옴표 안의 <code>%d</code> 같은 기호는 <b>"여기에 뒤에 오는 변수 값을 끼워 넣어!"</b>라는 빈칸 표시예요.',
    points: [
      '<b>5장 p.45 필기 해결!</b> <code>printf("%d월은 %d일", month, days);</code>에서 뒤에 <code>month, days</code>를 꼭 써야 첫 번째 <code>%d</code>에 <code>month</code>, 두 번째 <code>%d</code>에 <code>days</code>가 순서대로 쏙 들어갑니다!',
      '<b>빈칸 짝꿍 암기</b> : <code>%d</code>(int 정수), <code>%lf</code> 또는 <code>%f</code>(double 실수), <code>%c</code>(char 문자 1개), <code>%s</code>(문자열)',
      '<b>%.2lf</b> : 소수점 아래 <b>둘째 자리까지 반올림</b>해서 출력 (예: 3.14159 → 3.14)',
      '<b>\\n</b> : 줄바꿈(엔터키). <code>\\n</code>이 없으면 다음 <code>printf</code>가 바로 옆에 딱 붙어 출력됩니다!'
    ],
    code: `int month = 12, days = 31;
printf("%d월은 %d일\\n", month, days);
// 출력: 12월은 31일`,
    checkQ: 'printf("A=%d, B=%d", 10, 20); 의 출력 결과는?',
    choices: [
      'A=10, B=20',
      'A=%d, B=%d 10 20',
      '10 20',
      'A=20, B=10'
    ],
    answerIdx: 0,
    explain: '앞에서부터 순서대로 첫 %d 자리에 10, 두 번째 %d 자리에 20이 들어갑니다!'
  },
  {
    id: 'w4',
    shortTitle: '4. scanf & &주소',
    title: 'scanf와 & 기호 — 택배 배달할 "집 주소" 알려주기!',
    analogy: '📬 <b>택배 주소 비유:</b> <code>scanf</code>는 키보드로 입력을 받아 변수 상자에 배달해 주는 택배기사입니다. 택배기사가 상자 위치를 찾아가려면 <b>집 주소</b>가 필요하죠? 변수 앞의 <b><code>&</code>가 바로 "이 변수의 메모리 주소"</b>라는 뜻입니다!',
    points: [
      '<b>4장 p.11 & 5장 p.47 필기 해결!</b> <code>scanf("%d %d %d", &math, &phy, &chem);</code> → 키보드로 숫자 3개를 공백으로 띄워 입력하면(예: <code>90 60 60</code>), 차례로 <code>math</code>, <code>phy</code>, <code>chem</code> 상자에 배달됩니다.',
      '<b>printf vs scanf 핵심 차이</b> : <code>printf</code>는 값만 읽으면 돼서 <code>&</code> 없음! <code>scanf</code>는 상자 안에 값을 넣어야 해서 <b><code>&</code> 필수!</b>',
      '<b>실수 입력 주의!</b> <code>scanf</code>에서는 <code>float</code>은 <code>%f</code>, <code>double</code>은 반드시 <b><code>%lf</code></b>로 정확히 맞춰야 합니다.'
    ],
    code: `int x;
double y;
scanf("%d %lf", &x, &y); // 입력: 10 3.5 -> x=10, y=3.5`,
    checkQ: 'double형 변수 r에 키보드 입력을 저장할 때 올바른 scanf 문장은?',
    choices: [
      'scanf("%lf", r);',
      'scanf("%lf", &r);',
      'scanf("%d", &r);',
      'printf("%lf", &r);'
    ],
    answerIdx: 1,
    explain: 'double 입력은 %lf, 그리고 scanf에는 메모리 주소 &를 반드시 붙여야 합니다!'
  },
  {
    id: 'w5',
    shortTitle: '5. = 대입 vs == 비교',
    title: '= 는 "같다"가 아니라 "오른쪽을 왼쪽 상자에 넣어라!"',
    analogy: '⬅️ <b>화살표 비유:</b> 수학에서 <code>x = x + 1</code>은 말도 안 되지만, C언어에서 <code>=</code>는 <b>왼쪽 상자에 오른쪽 계산 결과를 덮어쓰기(←)</b>입니다!',
    points: [
      '<code>x = 10;</code> → x 상자에 10을 넣어라.',
      '<code>x = x + 1;</code> → 기존 x값에 1을 더한 뒤, 다시 x 상자에 덮어써라.',
      '<b>진짜 "같냐?" 물어볼 때</b>는 등호 두 개 <b><code>==</code></b>를 씁니다! 결과는 참이면 <b><code>1</code></b>, 거짓이면 <b><code>0</code></b>.',
      '<b>복합 대입 주의</b> : <code>x *= y + 1;</code>은 <code>x = x * y + 1</code>이 아니라 우변 전체에 괄호 친 <b><code>x = x * (y + 1)</code></b>입니다!'
    ],
    code: `int x = 3, y = 2;
x *= y + 1;   // x = 3 * (2 + 1) = 9
printf("%d", x == 9); // 참이므로 1 출력!`,
    checkQ: 'int x = 5; x = x + 3; printf("%d", x == 8); 의 출력은?',
    choices: ['8', '1', '0', 'true'],
    answerIdx: 1,
    explain: 'x가 8이 된 후, x == 8은 참이므로 C언어에서는 숫자 1을 출력합니다!'
  },
  {
    id: 'w6',
    shortTitle: '6. 1 vs \'1\' & / vs %',
    title: '숫자 1 vs 문자 \'1\', 그리고 정수 나눗셈 버림',
    analogy: '🔢 <b>몫과 나머지 비유:</b> 초등학교 나눗셈처럼 정수끼리 <code>/</code>하면 <b>몫(소수점 버림)</b>만 남고, <code>%</code>하면 <b>나머지</b>가 나옵니다.',
    points: [
      '<b>정수 / 정수 = 정수</b> : <code>7 / 4</code>는 <code>1.75</code>가 아니라 <b><code>1</code></b>! <code>100 / 200</code>은 <b><code>0</code></b>!',
      '<b>소수점을 살리려면</b> 둘 중 하나 이상이 실수여야 함: <code>(double)5 / 4</code> → <code>1.25</code>',
      '<b>나머지 (%)</b> : <code>7 % 4 = 3</code>. 짝수/홀수(<code>n % 2</code>), 거스름돈, 범위 제한에 단골 출제!',
      '<b>1 vs \'1\'</b> : <code>1</code>은 진짜 숫자 1이지만, <code>\'1\'</code>은 아스키코드표 번호 <b>49</b>번입니다. (<code>\'0\'=48</code>, <code>\'A\'=65</code>, <code>\'a\'=97</code>)'
    ],
    code: `printf("%d ", 7 / 4);     // 1 (소수점 버림!)
printf("%d ", 7 % 4);     // 3 (나머지)
printf("%d", 'A');        // 65 (아스키코드)`,
    checkQ: 'printf("%d %d", 5 / 2, 5 % 2); 의 출력 결과는?',
    choices: ['2.5 1', '2 1', '2 0', '3 1'],
    answerIdx: 1,
    explain: '정수 나눗셈 5 / 2의 몫은 2(소수점 .5 버림), 5 % 2의 나머지는 1입니다!'
  },
  {
    id: 'w7',
    shortTitle: '7. ++x vs x++ & 형변환',
    title: '교수님 최우선 강조! 전위/후위 증감 & 형변환 괄호',
    analogy: '⏱️ <b>먼저 먹기 vs 나중에 먹기:</b> <code>++x</code>(전위)는 <b>먼저 1 올리고</b> 대입, <code>x++</code>(후위)는 <b>지금 값 먼저 주고 나서</b> 나중에 1 올립니다!',
    points: [
      '<code>x = 1; y = ++x;</code> → x 먼저 2로 올림 → y에도 2! (결과: x=2, y=2)',
      '<code>x = 1; y = x++;</code> → 지금 x(1)를 먼저 y에 줌 → 그다음 x를 2로 올림! (결과: x=2, y=1)',
      '<b>형변환 괄호 함정 (4장 p.55 약점!)</b> : <code>(int)1.3 + (int)1.8</code>은 각각 먼저 버려서 <code>1 + 1 = 2</code>! 반면 <code>(int)(1.3 + 1.8)</code>은 먼저 더한 <code>3.1</code>을 버려서 <code>3</code>!',
      '<code>(double)5 / 4</code> → <code>5.0 / 4 = 1.25</code> vs <code>(double)(5 / 4)</code> → <code>5/4=1</code>을 먼저 계산 후 <code>1.0</code>!'
    ],
    code: `int x = 1;
int y = x++; // y에 1 먼저 넣고, x는 2가 됨!
printf("%d %d", x, y); // 출력: 2 1`,
    checkQ: '(int)1.6 + (int)1.6 의 계산 결과는?',
    choices: ['3', '3.2', '2', '4'],
    answerIdx: 2,
    explain: '(int)는 바로 옆 숫자에만 먼저 적용됩니다! 1.6이 각각 1로 버려지므로 1 + 1 = 2입니다.'
  },
  {
    id: 'w8',
    shortTitle: '8. 코드 눈으로 읽기',
    title: '시험 실전 기술: 종이에 변수 상자 그려서 한 줄씩 추적하기!',
    analogy: '🕵️ <b>탐정 메모법:</b> 시험지에서 코드를 눈으로만 훑으면 100% 함정에 빠집니다. 여백에 <b>변수 이름 적고 값이 바뀔 때마다 옆에 새로 쓰기</b>만 하면 무조건 맞혀요!',
    points: [
      '<b>5장 p.35 필기 해결!</b> "n이 -1, 0, 5일 때 출력은?" → n 상자에 먼저 -1을 넣고 위에서부터 <code>if</code> 조건을 참/거짓으로 따져보세요!',
      '<b>if 중괄호 함정 (5장 p.14)</b> : <code>if</code>나 <code>else</code> 뒤에 <code>{ }</code>가 없으면 <b>바로 아래 딱 1줄만</b> 조건에 걸리고, 그다음 줄은 무조건 실행됩니다!',
      '<b>switch break 함정 (5장 p.40)</b> : <code>break;</code>가 없으면 아래 <code>case</code>들까지 폭포수처럼 <b>줄줄이 다 실행</b>됩니다!'
    ],
    code: `int n = 5;
if (n == 0) printf("A");
else if (n > 3) printf("B");
else printf("C");
// n=5 -> (5==0 거짓) -> (5>3 참!) -> B 출력 후 끝!`,
    checkQ: '위 코드에서 n = -1이라면 어떤 글자가 출력될까요?',
    choices: ['A', 'B', 'C', '아무것도 출력 안 됨'],
    answerIdx: 2,
    explain: 'n=-1은 (n==0) 거짓, (n>3)도 거짓이므로 마지막 else로 빠져서 C가 출력됩니다! 이제 본 퀴즈로 양치기를 시작해 보세요!'
  }
];
