// 🎯 D-1 중간고사 최종 족보 데이터 (12/31 12:30 시험 · 35문제 60분 · 부분점수 없음)
// 기반: 녹음 1~7 (63분 24초) + 1~7장 빨간필기 PDF 전수 교차 분석

// ==================== 1. 교수님 확정 객관식 & "모두 고르세요" (18제) ====================
window.PROFESSOR_MCQ = [
  {
    id: 'pm01', multi: false,
    source: '1장 p.18–20 · 녹음 4 (00:00~02:19)',
    q: 'C 프로그램 개발 과정(편집 → 컴파일 → 링크 → 실행)에 대한 설명으로 잘못된 것은?',
    choices: [
      '편집 단계에서 생성되는 .c 파일은 사람이 읽는 텍스트 파일이다.',
      '컴파일이 끝나면 기계어로 된 목적 파일(.obj, 이진 파일)이 생성된다.',
      '문법(syntax) 오류가 있어도 .obj 파일은 정상적으로 생성된다.',
      '링크 단계는 여러 .obj 파일과 라이브러리를 묶어 하나의 실행 파일(.exe)을 만든다.'
    ],
    answers: [2],
    exp: '문법 오류가 있으면 컴파일이 실패해 .obj 파일이 만들어지지 않습니다! .obj는 단독 실행이 불가하며 링커가 .exe로 묶어야 실행됩니다.'
  },
  {
    id: 'pm02', multi: false,
    source: '2장 p.4, 9, 11–14, 29 · 녹음 4 (02:20~06:03)',
    q: 'C언어 기초 문법에 대한 설명 중 잘못된 것은?',
    choices: [
      'C 프로그램에서 가장 먼저 실행되는 함수는 main() 함수이다.',
      '컴파일 및 실행 기준의 프로그램 시작점은 #include 지시자이다.',
      '중괄호 { }로 여러 문장을 묶은 것을 블록(block)이라 부른다.',
      '변수는 값을 담기 전에 반드시 먼저 선언해야 한다.',
      '문장은 끝이 세미콜론(;)으로 끝나며 위에서 아래로 순차 실행된다.'
    ],
    answers: [1],
    exp: '#include는 컴파일 전에 처리되는 전처리기 지시자일 뿐입니다! 컴파일러가 찾고 가장 먼저 실행하는 시작점은 반드시 main() 함수입니다.'
  },
  {
    id: 'pm03', multi: true,
    source: '3장 p.12–13 · 녹음 4 (07:52~09:57) ★6지선다',
    q: '[모두 고르세요] 다음 중 C언어 변수 이름(식별자)으로 적절하지 않은 것을 모두 고르세요.',
    choices: [
      '_for_',
      'for_while',
      '2nd_val',
      'my score',
      'while',
      'score_1'
    ],
    answers: [2, 3, 4],
    exp: '정답: 3, 4, 5번! 숫자 시작(2nd_val), 공백 포함(my score), 키워드 단독(while)은 불가! ★교수님 직접 함정: _for_와 for_while은 밑줄(_)이 결합된 하나의 식별자라서 정상 변수명입니다!'
  },
  {
    id: 'pm04', multi: false,
    source: '3장 p.22–24 · 녹음 4 (14:42~16:07)',
    q: 'short s = 32767; 에 1을 더할 때 발생하는 오버플로우와 unsigned short에 대한 설명으로 맞는 것은?',
    choices: [
      'unsigned short는 short보다 바이트 크기가 2배(4바이트) 커진다.',
      'short에 32768을 저장하려 하면 0으로 초기화된다.',
      'unsigned를 붙이면 바이트 수는 2바이트 그대로지만 0~65535까지 표현되어 오버플로우를 막을 수 있다.',
      'short와 unsigned short의 표현 범위는 완전히 같다.'
    ],
    answers: [2],
    exp: 'unsigned를 붙여도 바이트 수는 바뀌지 않습니다(2바이트 그대로)! 부호 비트를 양수 표현에 써서 0~65535가 되며, signed short에서 32767+1은 -32768이 됩니다.'
  },
  {
    id: 'pm05', multi: false,
    source: '3장 p.40 · 녹음 4 (16:40~17:02) ★엄격 채점 경고',
    q: '교수님이 이번 시험에서 "경고(warning)도 오류로 간주해 엄격히 채점한다"고 강조한 형식 지정자 짝꿍은?',
    choices: [
      'float → %f, double → %lf (printf, scanf 모두 동일)',
      'float → %lf, double → %f',
      'float → %f, double → %d',
      'printf에서는 double에 %f만 써야 한다.'
    ],
    answers: [0],
    exp: '녹음 4 (13:30, 16:47)! 시험 기준으로는 printf와 scanf 모두 정석대로 float=%f, double=%lf를 엄격하게 구분합니다!'
  },
  {
    id: 'pm06', multi: false,
    source: '3장 p.32, 46 · 녹음 4 (16:14~16:30, 17:18~18:24)',
    q: '기호 상수(#define)와 시험지 코드 작성 규칙에 대한 설명 중 잘못된 것은?',
    choices: [
      '#define은 main 함수 밖에서 정의하는 것이 기본이다.',
      '#define 문장 끝에는 세미콜론(;)을 붙이지 않는다.',
      '시험지 지면 문제로 #include <stdio.h>나 return 0;이 생략되어 있으면 무조건 컴파일 오류로 판단한다.',
      '#define으로 정의한 기호 상수는 배열 크기로 사용할 수 있다.'
    ],
    answers: [2],
    exp: '녹음 4 (17:18)! 시험지 공간이 좁아 #define _CRT_SECURE_NO_WARNINGS, #include <stdio.h>, main() 틀, return 0;은 생략될 수 있으며 오류가 아닙니다!'
  },
  {
    id: 'pm07', multi: true,
    source: '4장 p.18, 23, 25, 32–33 · 녹음 4 (26:22~29:06) ★6지선다',
    q: '[모두 고르세요] int x = 1; int y = 2; 일 때, 올바른 C언어 수식이 아닌 것을 모두 고르세요.',
    choices: [
      '100 = x + y',
      'x = y = 0',
      '(x = y)',
      'x + y = y',
      '(x >= y) + 5',
      '(x == y)'
    ],
    answers: [0, 3],
    exp: '정답: 1, 4번! 대입 연산자(=) 왼쪽에는 반드시 변수 1개만 와야 합니다. 상수(100)나 수식(x+y)이 왼쪽에 오면 컴파일 오류! 나머지 연쇄 우결합(x=y=0), (x=y), (x>=y)+5, (x==y)는 모두 정상입니다.'
  },
  {
    id: 'pm08', multi: false,
    source: '4장 · 녹음 6 (00:00~01:20) ★실습 시연 함정',
    q: '다음 문장을 실행했을 때 콘솔에 출력되는 결과로 맞는 것은?',
    code: `printf("%d", 3.4);`,
    choices: [
      '3 (소수점 자동 버림)',
      '3.4',
      '쓰레기값 (타입 불일치)',
      '4 (반올림)'
    ],
    answers: [2],
    exp: '녹음 6 라이브 시연! 3.4는 실수 리터럴이라 기본 타입이 double입니다. 형변환 (int)3.4 없이 %d로 그대로 찍으면 3이 아니라 쓰레기값이 나옵니다!'
  },
  {
    id: 'pm09', multi: false,
    source: '4장 · 녹음 5~6 (02:14~03:34)',
    q: '실수 3.46789에 대해 (int)3.46789 와 printf("%.2lf", 3.46789) 의 결과 차이를 바르게 짝지은 것은?',
    choices: [
      '둘 다 반올림: 3 / 3.47',
      '형변환은 무조건 절삭(3), %.2lf 출력은 반올림(3.47)',
      '둘 다 절삭: 3 / 3.46',
      '형변환은 반올림(3), %.2lf 출력은 절삭(3.46)'
    ],
    answers: [1],
    exp: '(int) 캐스팅은 소수점 이하를 무조건 잘라버림(절삭)! 반면 printf의 %.2lf 자릿수 조절은 셋째 자리에서 반올림되어 3.47이 됩니다.'
  },
  {
    id: 'pm10', multi: false,
    source: '5장 p.14 · 빨간필기 연계',
    q: '중괄호 { } 없이 작성한 아래 코드에서 score = 80일 때 출력되는 것은?',
    code: `if (score >= 60)\n    printf("A");\nelse\n    printf("B");\n    printf("C");`,
    choices: [
      'A만 출력된다.',
      'AC가 출력된다.',
      'BC가 출력된다.',
      'ABC가 모두 출력된다.'
    ],
    answers: [1],
    exp: 'else 뒤에 중괄호가 없으므로 printf("B"); 1줄만 else에 종속됩니다! printf("C");는 조건과 무관하게 항상 출력되어 AC!'
  },
  {
    id: 'pm11', multi: true,
    source: '6장 p.31, 44 · 녹음 7 (09:59~11:54) ★6지선다 확정!',
    q: '[모두 고르세요] 다음 6개의 코드 조각 중 무한 루프가 되는 것을 모두 고르세요.',
    choices: [
      'for ( ; ; ) printf("A");',
      'int i = 0; while (i < 10) { printf("A"); }',
      'int i = 0; while (i < 10) { i++; }',
      'while (-1) { printf("A"); }',
      'while (0) { printf("A"); }',
      'for ( ; ; ) { break; }'
    ],
    answers: [0, 1, 3],
    exp: '정답: 1, 2, 4번! ①break 없는 for(;;) 무한 ②i++ 증감식이 빠진 while(i<10) 무한 ④-1은 0이 아니라 참(True)이므로 break 없으면 무한! ③⑥은 유한, ⑤는 0회 실행!'
  },
  {
    id: 'pm12', multi: false,
    source: '6장 p.44 · 녹음 7 (08:00~08:59)',
    q: '다음 중첩 for문에서 printf("*"); 는 총 몇 번 실행되는가?',
    code: `for (int i = 1; i <= 9; i++) {\n    for (int k = 1; k <= 9; k++) {\n        printf("*");\n    }\n}`,
    choices: ['18번', '72번', '81번', '100번'],
    answers: [2],
    exp: '중첩 루프는 곱셈! 바깥 9회(1~9) × 안쪽 9회(1~9) = 총 81번 실행됩니다.'
  },
  {
    id: 'pm13', multi: false,
    source: '7장 p.32 · 녹음 2 (00:00~00:39) ★★실제 시험 문구 그대로!',
    q: '어떤 배열의 두 요소의 값을 서로 교환하는 코드이다. 빈칸 (A), (B)의 코드가 맞게 짝지어진 것은?',
    code: `temp = list[i];\n(A);\n(B);`,
    choices: [
      '(A) list[least] = list[i];   (B) list[i] = temp;',
      '(A) list[i] = list[least];   (B) list[least] = temp;',
      '(A) list[i] = temp;          (B) list[least] = list[i];',
      '(A) list[least] = temp;      (B) list[i] = list[least];'
    ],
    answers: [1],
    exp: '교환 3단계 공식: ①temp에 list[i] 보관 → ②list[i] = list[least] 덮어쓰기 → ③list[least] = temp 복원!'
  },
  {
    id: 'pm14', multi: true,
    source: '7장 p.8 · 녹음 3 (03:46~04:20) ★6지선다',
    q: '[모두 고르세요] 다음 배열 선언 중 컴파일 오류가 발생하는 것을 모두 고르세요. (int size = 5; #define SIZE 10 가정)',
    choices: [
      'int s[size];',
      'int s[-2];',
      'int s[6.7];',
      'int s[0];',
      'int s[SIZE];',
      'int s[] = {1, 2, 3};'
    ],
    answers: [0, 1, 2, 3],
    exp: '정답: 1, 2, 3, 4번! 배열 크기는 반드시 양의 정수 상수 또는 #define 기호 상수여야 하며, 변수·음수·실수·0은 모두 컴파일 오류입니다! (단, 요소 접근 arr[size]는 가능)'
  },
  {
    id: 'pm15', multi: false,
    source: '7장 p.19–20, 35 · 녹음 3 (00:20~03:20) ★★출제 확정!',
    q: '다음 2차원 배열 초기화 문장 중 컴파일 오류("이니셜라이저가 너무 많음")가 발생하는 것은?',
    choices: [
      'int a[3][5] = { 1, 2, 3, 4, 5, 6 };',
      'int a[3][5] = { {1, 2, 3, 4, 5, 6} };',
      'int a[3][5] = { {1, 2}, {3} };',
      'int a[3][2] = { 0 };'
    ],
    answers: [1],
    exp: '녹음 3 VS 실습 확정! 안쪽 중괄호 { }는 "하나의 행"을 의미하므로 열 크기(5)보다 많은 6개를 넣으면 컴파일 오류! 반면 중괄호 1겹({ 1,2,3,4,5,6 })은 전체 요소를 행 우선으로 채우므로 정상입니다!'
  },
  {
    id: 'pm16', multi: false,
    source: '7장 p.37 중간점검 2번 · 필기 오타 교정!',
    q: '다차원 배열 int a[3][2] 의 모든 요소를 0으로 초기화하는 올바른 C 문장은?',
    choices: [
      'int a[3][2] { 0 };',
      'int a[3][2] = { 0 };',
      'int a[2][3] = { 0 };',
      'int a[3][2] = 0;'
    ],
    answers: [1],
    exp: '주의! p.37 학생 필기에 =가 빠져 있었습니다! C언어에서는 반드시 대입 기호 =를 써서 int a[3][2] = { 0 }; 으로 작성해야 합니다.'
  },
  {
    id: 'pm17', multi: false,
    source: '7장 p.16 중간점검 (빨간 별표 2개!) · 녹음 3',
    q: '원소 개수가 n개인 1차원 배열 int a[n]; 에서 첫 번째 인덱스, 마지막 인덱스, 그리고 a[n] 접근 시 현상으로 맞는 것은?',
    choices: [
      '첫 인덱스 1, 마지막 n, 범위 초과 시 컴파일러가 항상 막아준다.',
      '첫 인덱스 0, 마지막 n-1, 범위 초과 시 컴파일러가 검사하지 않아 심각한 오류·시스템 정지가 발생할 수 있다.',
      '첫 인덱스 0, 마지막 n, 범위 초과 시 자동으로 0을 반환한다.',
      '첫 인덱스 -1, 마지막 n-2, 범위 초과 시 오류 없다.'
    ],
    answers: [1],
    exp: '첫 인덱스 0, 마지막 인덱스 n-1! C 컴파일러는 인덱스 범위 초과를 검사하지 않으므로 실행 중 위험한 오류가 생길 수 있습니다.'
  },
  {
    id: 'pm18', multi: false,
    source: '7장 p.13, 17, 23 · 녹음 3',
    q: '1차원 배열에 대한 설명 중 잘못된 것은?',
    choices: [
      '초기값 개수가 배열 크기보다 적으면 남은 요소는 자동으로 0으로 초기화된다.',
      '초기값 개수가 배열 크기보다 많으면 컴파일 오류가 발생한다.',
      '초기값을 아예 주지 않으면 지역 배열에는 쓰레기값이 들어간다.',
      'scanf로 배열 요소에 정수를 입력받을 때 scanf("%d", scores[i]); 처럼 &를 생략한다.'
    ],
    answers: [3],
    exp: '배열의 개별 정수 요소(scores[i])는 int 변수 하나와 같으므로 scanf("%d", &scores[i]); 처럼 반드시 &를 붙여야 합니다!'
  }
];

// ==================== 2. 🎧 음악 들으며 워밍업 (탁탁 푸는 쉬운 36문항!) ====================
window.MUSIC_WARMUP = [
  { id: 'mw01', cat: 'warmup_easy', q: 'C 프로그램이 실행될 때 가장 먼저 시작하는 함수는?', choices: ['start()', 'main()', 'printf()', 'include()'], ans: 1, exp: '무조건 main() 현관문부터 시작!' },
  { id: 'mw02', cat: 'warmup_easy', q: '컴파일이 끝나면 .c 파일은 어떤 확장자 파일이 될까?', choices: ['.exe', '.txt', '.obj', '.pdf'], ans: 2, exp: '.c → (컴파일) → .obj → (링크) → .exe!' },
  { id: 'mw03', cat: 'warmup_easy', q: '링크(Link) 단계가 끝나면 최종적으로 만들어지는 실행 파일은?', choices: ['.obj', '.c', '.h', '.exe'], ans: 3, exp: '링크까지 끝나야 .exe 실행 파일이 완성됩니다!' },
  { id: 'mw04', cat: 'warmup_easy', q: 'C언어에서 한 문장이 끝날 때 반드시 찍는 기호는?', choices: ['.', ':', ';', ','], ans: 2, exp: '세미콜론(;) 필수!' },
  { id: 'mw05', cat: 'warmup_easy', q: '여러 줄을 한꺼번에 주석 처리할 때 쓰는 기호는?', choices: ['// ...', '/* ... */', '<!-- -->', '# ...'], ans: 1, exp: '/* ... */는 여러 줄, //는 한 줄!' },
  { id: 'mw06', cat: 'warmup_easy', q: 'char 자료형의 크기는 몇 바이트?', choices: ['1', '2', '4', '8'], ans: 0, exp: '1-2-4-4-8 중 첫 번째, char는 1바이트!' },
  { id: 'mw07', cat: 'warmup_easy', q: 'short 자료형의 크기는 몇 바이트?', choices: ['1', '2', '4', '8'], ans: 1, exp: 'short = 2바이트!' },
  { id: 'mw08', cat: 'warmup_easy', q: 'int 자료형의 크기는 몇 바이트?', choices: ['1', '2', '4', '8'], ans: 2, exp: 'int = 4바이트!' },
  { id: 'mw09', cat: 'warmup_easy', q: 'long long 자료형의 크기는 몇 바이트?', choices: ['2', '4', '8', '16'], ans: 2, exp: 'long long = 8바이트!' },
  { id: 'mw10', cat: 'warmup_easy', q: 'float 자료형의 크기는 몇 바이트?', choices: ['2', '4', '8', '16'], ans: 1, exp: 'float = 4바이트!' },
  { id: 'mw11', cat: 'warmup_easy', q: 'double 자료형의 크기는 몇 바이트?', choices: ['2', '4', '8', '16'], ans: 2, exp: 'double = 8바이트!' },
  { id: 'mw12', cat: 'warmup_easy', q: 'int 변수의 형식 지정자는?', choices: ['%c', '%d', '%f', '%lf'], ans: 1, exp: 'int = %d!' },
  { id: 'mw13', cat: 'warmup_easy', q: 'char 문자 1개의 형식 지정자는?', choices: ['%c', '%d', '%s', '%f'], ans: 0, exp: 'char = %c!' },
  { id: 'mw14', cat: 'warmup_easy', q: 'double 변수의 정석 형식 지정자는? (시험 엄격!)', choices: ['%d', '%f', '%lf', '%c'], ans: 2, exp: 'double = %lf, float = %f!' },
  { id: 'mw15', cat: 'warmup_easy', q: 'short 변수의 형식 지정자 %hi 에서 hi의 뜻은?', choices: ['half int', 'high int', 'hex int', 'huge int'], ans: 0, exp: 'int 절반(2바이트)이라 half int!' },
  { id: 'mw16', cat: 'warmup_easy', q: 'printf("Hi"); printf("C"); 의 출력은?', choices: ['Hi C', 'Hi (줄바꿈) C', 'HiC', '오류'], ans: 2, exp: '\\n이 없으면 딱 붙어서 HiC!' },
  { id: 'mw17', cat: 'warmup_easy', q: 'scanf에서 변수 앞에 붙이는 주소 기호는?', choices: ['*', '&', '#', '%'], ans: 1, exp: '변수 집 주소 &!' },
  { id: 'mw18', cat: 'warmup_easy', q: 'short(2바이트)의 최댓값은?', choices: ['127', '32767', '65535', '21억'], ans: 1, exp: 'short: -32768 ~ 32767!' },
  { id: 'mw19', cat: 'warmup_easy', q: 'unsigned short의 범위는?', choices: ['-32768~32767', '0~65535', '0~255', '-128~127'], ans: 1, exp: '양수만 저장 → 0 ~ 65535 (바이트는 2바이트 그대로)!' },
  { id: 'mw20', cat: 'warmup_easy', q: '이번 중간고사에서 완전 제외된 파트는?', choices: ['if-else', 'switch', '비트 연산자 & 16진수', '배열'], ans: 2, exp: '비트 연산자(p.34~44), 16진수(p.29~30), long double 제외!' },
  { id: 'mw21', cat: 'warmup_easy', q: '변수 이름 _for_ 는 C언어에서 사용 가능할까?', choices: ['가능(O)', '불가능(X)', '컴파일러마다 다름', '경고 후 중단'], ans: 0, exp: '교수님 직접 함정! 밑줄과 묶인 _for_는 하나의 식별자라 O!' },
  { id: 'mw22', cat: 'warmup_easy', q: '7 / 2 의 정수 나눗셈 결과는?', choices: ['3.5', '4', '3', '1'], ans: 2, exp: '정수 나눗셈은 소수점 버림 → 3!' },
  { id: 'mw23', cat: 'warmup_easy', q: '5 % 7 의 나머지 결과는?', choices: ['0', '2', '5', '7'], ans: 2, exp: '5를 7로 나누면 몫 0, 나머지 5!' },
  { id: 'mw24', cat: 'warmup_easy', q: '참(True)과 거짓(False)을 C언어에서 숫자로 표현하면?', choices: ['참=0, 거짓=1', '참=1, 거짓=0', '참=1, 거짓=-1', '참=10, 거짓=0'], ans: 1, exp: '0만 거짓, 0이 아닌 모든 수(+, -)는 참!' },
  { id: 'mw25', cat: 'warmup_easy', q: 'printf("%%"); 는 화면에 무엇을 출력할까?', choices: ['%%', '%', '오류', '공백'], ans: 1, exp: '%%는 % 기호 1개를 출력!' },
  { id: 'mw26', cat: 'warmup_easy', q: 'printf("\\\\"); 는 화면에 무엇을 출력할까?', choices: ['\\\\', '\\', '오류', '공백'], ans: 1, exp: '\\\\는 역슬래시 \\ 1개를 출력!' },
  { id: 'mw27', cat: 'warmup_easy', q: '(int)3.99 의 값은?', choices: ['4', '3', '3.9', '오류'], ans: 1, exp: '(int) 캐스팅은 무조건 절삭 → 3!' },
  { id: 'mw28', cat: 'warmup_easy', q: 'printf("%.2lf", 3.46789); 의 값은?', choices: ['3.46', '3.47', '3.4', '3'], ans: 1, exp: '%.2lf 출력은 반올림 적용 → 3.47!' },
  { id: 'mw29', cat: 'warmup_easy', q: 'while (0) 은 몇 번 실행될까?', choices: ['0번', '1번', '무한번', '오류'], ans: 0, exp: '0은 거짓이므로 0번!' },
  { id: 'mw30', cat: 'warmup_easy', q: 'do-while 문에서 조건이 처음부터 거짓이면 몇 번 실행될까?', choices: ['0번', '1번', '2번', '무한번'], ans: 1, exp: 'do-while은 무조건 최소 1번 실행!' },
  { id: 'mw31', cat: 'warmup_easy', q: '반복문을 즉시 완전히 빠져나가는 키워드는?', choices: ['continue', 'break', 'skip', 'stop'], ans: 1, exp: 'break = 탈출, continue = 이번 회차만 건너뛰기!' },
  { id: 'mw32', cat: 'warmup_easy', q: 'int a[5]; 에서 첫 번째 원소와 마지막 원소는?', choices: ['a[1], a[5]', 'a[0], a[5]', 'a[0], a[4]', 'a[1], a[4]'], ans: 2, exp: '인덱스는 무조건 0부터 n-1까지!' },
  { id: 'mw33', cat: 'warmup_easy', q: 'int a[4]; 일 때 sizeof(a) 의 결과(바이트)는?', choices: ['4', '8', '16', '32'], ans: 2, exp: '4개 × int(4바이트) = 16!' },
  { id: 'mw34', cat: 'warmup_easy', q: 'int s[5] = {1, 2}; 일 때 s[4] 의 값은?', choices: ['쓰레기값', '0', '1', '2'], ans: 1, exp: '초기값이 부족하면 나머지는 전부 0!' },
  { id: 'mw35', cat: 'warmup_easy', q: '객관식 시험지 채점 시 답 번호는 어디에 적어야 할까?', choices: ['보기 번호에 동그라미', '오른쪽 ANS 칸', '문제 위', '여백 아무데나'], ans: 1, exp: '반드시 ANS 칸! 동그라미만 치면 채점 안 합니다!' },
  { id: 'mw36', cat: 'warmup_easy', q: '시험지 코드에 #include <stdio.h>나 return 0;이 없으면?', choices: ['무조건 컴파일 오류', '지면상 생략된 정상 코드', '무조건 0점', '출력 없음'], ans: 1, exp: '녹음 4! 공간 문제로 생략된 것뿐, 오류가 아닙니다!' }
];

// ==================== 3. ⏱️ 실전 35문제 모의고사 청사진 (60분 · 35점 만점 · 부분점수 없음) ====================
// 교수님 1~7장 출제 예고 비율 1:1 재현: 객관식 14 + 출력값 예측 21 = 35문제!
window.MOCK_EXAM_BLUEPRINT = [
  // 1장 (1)
  { type: 'mcq', id: 'pm01' },
  // 2장 (1)
  { type: 'mcq', id: 'pm02' },
  // 3장 (7): 변수명, unsigned, 형식지정자, sizeof합, 오버플로우, 아스키, 이스케이프
  { type: 'mcq', id: 'pm03' },
  { type: 'mcq', id: 'pm04' },
  { type: 'mcq', id: 'pm05' },
  { type: 'trace', id: 'prof_1' },
  { type: 'trace', id: 'prof_4' },
  { type: 'trace', id: 'prof_5' },
  { type: 'trace', id: 'prof_6' },
  // 4장 (8): 수식 모두고르기, printf %d 3.4, 절삭vs반올림, ++/--, 논리 킬러 2개, 형변환
  { type: 'mcq', id: 'pm07' },
  { type: 'mcq', id: 'pm08' },
  { type: 'mcq', id: 'pm09' },
  { type: 'trace', id: 'prof_7' },
  { type: 'trace', id: 'prof_8' },
  { type: 'trace', id: 'prof_9' },
  { type: 'trace', id: 'prof_10' },
  { type: 'trace', id: 'prof_13' },
  // 5장 (4): 중괄호, 삼항 printf, 논리 &&, switch fall-through
  { type: 'mcq', id: 'pm10' },
  { type: 'trace', id: 'prof_14' },
  { type: 'trace', id: 'prof_15' },
  { type: 'trace', id: 'prof_17' },
  // 6장 (7): 무한루프 모두고르기, 중첩 횟수, break, continue, continue+break, while 횟수, while+if-else 킬러
  { type: 'mcq', id: 'pm11' },
  { type: 'mcq', id: 'pm12' },
  { type: 'trace', id: 'prof_18' },
  { type: 'trace', id: 'prof_19' },
  { type: 'trace', id: 'prof_20' },
  { type: 'trace', id: 'prof_21' },
  { type: 'trace', id: 'prof_23' },
  // 7장 (7): swap 빈칸, 배열 선언 오류, 2D 초기화, 0초기화 =, sizeof(a), 콤마 함정, 2D 출력
  { type: 'mcq', id: 'pm13' },
  { type: 'mcq', id: 'pm14' },
  { type: 'mcq', id: 'pm15' },
  { type: 'mcq', id: 'pm16' },
  { type: 'trace', id: 'prof_2' },
  { type: 'trace', id: 'prof_24' },
  { type: 'trace', id: 'prof_26' }
];
