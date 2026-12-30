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
    q: 'C언어에서 float과 double 변수를 입출력(printf/scanf)할 때 정석 형식 지정자 짝꿍은?',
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
    source: '3장 p.32, 46 · 기호 상수(#define)',
    q: '기호 상수(#define)에 대한 설명 중 잘못된 것은?',
    choices: [
      '#define은 main 함수 밖에서 정의하는 것이 기본이다.',
      '#define 문장 끝에는 세미콜론(;)을 붙이지 않는다.',
      '#define PI = 3.14 처럼 상수 이름과 값 사이에 등호(=)를 반드시 써야 한다.',
      '#define으로 정의한 기호 상수는 배열 크기로 사용할 수 있다.'
    ],
    answers: [2],
    exp: '#define은 전처리기 치환이므로 등호(=)와 세미콜론(;)을 쓰지 않고 #define PI 3.14 형태로 작성합니다!'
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
  { id: 'mw34', cat: 'warmup_easy', q: 'int s[5] = {1, 2}; 일 때 s[4] 의 값은?', choices: ['쓰레기값', '0', '1', '2'], ans: 1, exp: '초기값이 부족하면 나머지는 전부 0!' }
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

// ==================== 4. 🎲 동적 실전 35문제 모의고사 생성기 ====================
// 실행할 때마다 숫자·선지 순서·문제 위치·개념/출력 비율(객관식 12~18 + 출력 23~17 = 35)이 매번 달라집니다.
window.generateDynamicMockExam = function () {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[randInt(0, arr.length - 1)];
  const shuffleArr = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const uniqueSample = (arr, k) => shuffleArr(arr).slice(0, Math.min(k, arr.length));

  function shuffleMcqChoices(choices, answers) {
    const tagged = choices.map((text, idx) => ({ text, isAns: answers.includes(idx) }));
    const shuffled = shuffleArr(tagged);
    const newChoices = shuffled.map(t => t.text);
    const newAnswers = [];
    shuffled.forEach((t, i) => { if (t.isAns) newAnswers.push(i); });
    return { choices: newChoices, answers: newAnswers };
  }

  function makeMcq(id, source, q, choices, answers, opts = {}) {
    const sh = shuffleMcqChoices(choices, answers);
    return {
      type: 'mcq',
      data: {
        id,
        multi: !!opts.multi,
        source,
        q,
        code: opts.code || '',
        choices: sh.choices,
        answers: sh.answers,
        exp: opts.exp || ''
      }
    };
  }

  function makeTrace(id, source, title, code, answer, hint, trace, opts = {}) {
    return {
      type: 'trace',
      data: {
        id,
        cats: opts.cats || ['weak'],
        source,
        title,
        code,
        answer,
        hint,
        trace,
        showAsciiTable: !!opts.showAsciiTable,
        preserveLeadingNewlines: !!opts.preserveLeadingNewlines
      }
    };
  }

  function uniqueInts(correct, candidates, count = 4) {
    const set = new Set([correct]);
    for (const c of candidates) {
      if (set.size >= count) break;
      if (c !== correct) set.add(c);
    }
    let delta = 1;
    while (set.size < count) {
      set.add(correct + delta);
      delta++;
    }
    return [...set];
  }

  // ---------- Procedural MCQ / Concept Generators ----------
  function genMcqPrec() {
    const mode = randInt(0, 3);
    if (mode === 0) {
      const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 7);
      const ansVal = (a >= b ? 1 : 0) + c;
      const opts = uniqueInts(ansVal, [a >= b ? 1 : 0, a >= (b + c) ? 1 : 0, c, c + 2, a + c]);
      const choices = opts.map(String);
      return makeMcq(
        'dm_prec_rel1',
        '4장 연산자 우선순위 (괄호+관계+산술)',
        `다음 수식의 계산 결과로 올바른 것은? (${a} >= ${b}) + ${c}`,
        choices,
        [opts.indexOf(ansVal)],
        { exp: `괄호 안 (${a} >= ${b})는 ${a >= b ? '참(1)' : '거짓(0)'}이므로 ${a >= b ? 1 : 0} + ${c} = ${ansVal}입니다.` }
      );
    }
    if (mode === 1) {
      const a = randInt(4, 9), b = randInt(1, 5), c = randInt(2, 6);
      const ansVal = a >= (b + c) ? 1 : 0;
      const wrongWithParen = (a >= b ? 1 : 0) + c;
      const choices = [`0`, `1`, `${wrongWithParen}`, `컴파일 오류`];
      const uniqChoices = [...new Set(choices)];
      while (uniqChoices.length < 4) uniqChoices.push(`${b + c}`);
      return makeMcq(
        'dm_prec_rel2',
        '4장 연산자 우선순위 (괄호 없음)',
        `괄호가 없는 수식 ${a} >= ${b} + ${c} 의 계산 결과는?`,
        uniqChoices,
        [uniqChoices.indexOf(String(ansVal))],
        { exp: `산술(+)이 관계(>=)보다 우선순위가 높습니다! 먼저 ${b} + ${c} = ${b + c} → ${a} >= ${b + c} → ${ansVal === 1 ? '참(1)' : '거짓(0)'}!` }
      );
    }
    if (mode === 2) {
      const a = pick([1, 0]), b = pick([1, 0]), c = pick([1, 0]);
      const useOrFirst = randInt(0, 1) === 1;
      const expr = useOrFirst ? `${a} || ${b} && ${c}` : `${a} && ${b} || ${c}`;
      const ansVal = useOrFirst ? ((a || (b && c)) ? 1 : 0) : (((a && b) || c) ? 1 : 0);
      return makeMcq(
        'dm_prec_logic',
        '4~5장 논리 연산자 우선순위 (&& > ||)',
        `다음 논리 수식의 평가 결과는? ${expr}`,
        ['0', '1', '2', '컴파일 오류'],
        [ansVal],
        { exp: `&&가 ||보다 우선순위가 높습니다! ${useOrFirst ? `${b} && ${c} = ${(b && c) ? 1 : 0} 먼저 계산 후 ${a} || ${(b && c) ? 1 : 0} = ${ansVal}` : `${a} && ${b} = ${(a && b) ? 1 : 0} 먼저 계산 후 ${(a && b) ? 1 : 0} || ${c} = ${ansVal}`}!` }
      );
    }
    return makeMcq(
      'dm_prec_order',
      '4장 연산자 우선순위 전체 순서',
      'C언어 연산자 우선순위가 높은 순서대로 바르게 나열된 것은?',
      [
        '단항 > 산술 > 관계 > 논리 > 삼항 > 대입',
        '산술 > 단항 > 관계 > 논리 > 대입 > 삼항',
        '단항 > 관계 > 산술 > 논리 > 대입 > 삼항',
        '대입 > 논리 > 관계 > 산술 > 단항 > 삼항'
      ],
      [0],
      { exp: '암기 공식 "단-산-관-논-삼-대-콤"! 논리 내부에서는 ! > && > || 순서입니다.' }
    );
  }

  function genMcqLogic() {
    const mode = randInt(0, 1);
    if (mode === 0) {
      const limAge = pick([28, 30, 32]);
      const limToeic = pick([650, 700, 750, 800]);
      const age = randInt(limAge - 4, limAge + 4);
      const toeic = pick([limToeic - 100, limToeic - 50, limToeic, limToeic + 50, limToeic + 100]);
      const useAnd = randInt(0, 1) === 1;
      const op = useAnd ? '&&' : '||';
      const c1 = age <= limAge, c2 = toeic >= limToeic;
      const res = useAnd ? (c1 && c2 ? 1 : 0) : (c1 || c2 ? 1 : 0);
      return makeMcq(
        'dm_logic_cond',
        '4~5장 논리 조건식 평가 (&& / ||)',
        `int age = ${age}, toeic = ${toeic}; 일 때 아래 수식의 출력값은?`,
        ['0', '1', `${c1 ? 1 : 0}${c2 ? 1 : 0}`, '컴파일 오류'],
        [res],
        {
          code: `printf("%d", (age <= ${limAge}) ${op} (toeic >= ${limToeic}));`,
          exp: `(${age} <= ${limAge})는 ${c1 ? '참(1)' : '거짓(0)'}, (${toeic} >= ${limToeic})는 ${c2 ? '참(1)' : '거짓(0)'} → ${c1 ? 1 : 0} ${op} ${c2 ? 1 : 0} = ${res}!`
        }
      );
    }
    const neg = -randInt(1, 9);
    const useAnd = randInt(0, 1) === 1;
    const useNot = randInt(0, 1) === 1;
    const rhs = pick([0, randInt(1, 5)]);
    const op = useAnd ? '&&' : '||';
    const raw = useAnd ? ((neg !== 0 && rhs !== 0) ? 1 : 0) : ((neg !== 0 || rhs !== 0) ? 1 : 0);
    const ansVal = useNot ? (raw ? 0 : 1) : raw;
    const expr = useNot ? `!((${neg}) ${op} (${rhs}))` : `(${neg}) ${op} (${rhs})`;
    return makeMcq(
      'dm_logic_neg',
      '4장 논리 연산 (0만 거짓, 음수도 참!)',
      `다음 C 논리 수식의 결과값은? ${expr}`,
      ['0', '1', `${neg}`, '컴파일 오류'],
      [ansVal],
      { exp: `C언어에서 0만 거짓이고 음수(${neg})를 포함한 0이 아닌 모든 수는 참(1)! (${neg})→1, (${rhs})→${rhs ? 1 : 0}, ${op} 결과 ${raw}${useNot ? ` → ! 적용 시 ${ansVal}` : ''}.` }
    );
  }

  function genMcq2DInit() {
    const rows = randInt(2, 4);
    const cols = pick([3, 4, 5]);
    const nums = Array.from({ length: cols + 1 }, (_, i) => i + 1).join(', ');
    return makeMcq(
      'dm_arr2d_init',
      '7장 2차원 배열 초기화 규칙',
      `다음 2차원 배열 초기화 문장 중 컴파일 오류("이니셜라이저가 너무 많음")가 발생하는 것은?`,
      [
        `int a[${rows}][${cols}] = { ${nums} };`,
        `int a[${rows}][${cols}] = { { ${nums} } };`,
        `int a[${rows}][${cols}] = { {1, 2}, {3} };`,
        `int a[${rows}][${cols}] = { 0 };`
      ],
      [1],
      { exp: `안쪽 중괄호 { }는 "하나의 행"을 의미하므로 열 크기(${cols})보다 많은 ${cols + 1}개를 넣은 2번째 문장이 오류입니다! 1겹 중괄호는 행 우선으로 채워져 정상입니다.` }
    );
  }

  function genMcqSizeof() {
    const tp = pick([
      { name: 'char', sz: 1 },
      { name: 'short', sz: 2 },
      { name: 'int', sz: 4 },
      { name: 'double', sz: 8 }
    ]);
    const is2D = randInt(0, 1) === 1;
    if (is2D) {
      const r = randInt(2, 4), c = randInt(2, 5);
      const ansVal = tp.sz * r * c;
      const opts = uniqueInts(ansVal, [r * c, tp.sz * c, tp.sz * (r + c), ansVal * 2]);
      return makeMcq(
        'dm_sizeof_2d',
        '7장 2차원 배열 sizeof 전체 바이트',
        `${tp.name} a[${r}][${c}]; 일 때 sizeof(a) 의 결과(바이트)는?`,
        opts.map(String),
        [opts.indexOf(ansVal)],
        { exp: `${tp.name}(${tp.sz}B) × ${r}행 × ${c}열 = ${ansVal}바이트!` }
      );
    }
    const n = randInt(3, 9);
    const ansVal = tp.sz * n;
    const opts = uniqueInts(ansVal, [n, tp.sz, tp.sz + n, ansVal * 2]);
    return makeMcq(
      'dm_sizeof_1d',
      '7장 1차원 배열 sizeof 전체 바이트',
      `${tp.name} a[${n}]; 일 때 sizeof(a) 의 결과(바이트)는?`,
      opts.map(String),
      [opts.indexOf(ansVal)],
      { exp: `${tp.name}(${tp.sz}B) × ${n}칸 = ${ansVal}바이트!` }
    );
  }

  function genMcqNestedCount() {
    const isTri = randInt(0, 1) === 1;
    if (isTri) {
      const n = randInt(4, 7);
      const ansVal = (n * (n + 1)) / 2;
      const opts = uniqueInts(ansVal, [n * n, n * 2, ansVal - n, ansVal + n]);
      return makeMcq(
        'dm_nested_tri',
        '6장 삼각형 중첩 for 실행 횟수',
        '다음 코드에서 printf("*"); 는 총 몇 번 실행되는가?',
        opts.map(x => `${x}번`),
        [opts.indexOf(ansVal)],
        {
          code: `for (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        printf("*");\n    }\n}`,
          exp: `${Array.from({ length: n }, (_, k) => k + 1).join(' + ')} = ${ansVal}번!`
        }
      );
    }
    const a = randInt(3, 9);
    let b = randInt(3, 9);
    if (b === a) b = (b % 7) + 3;
    const ansVal = a * b;
    const opts = uniqueInts(ansVal, [a + b, (a - 1) * b, a * (b + 1), ansVal - a]);
    return makeMcq(
      'dm_nested_rect',
      '6장 중첩 for 실행 횟수',
      '다음 중첩 for문에서 printf("*"); 는 총 몇 번 실행되는가?',
      opts.map(x => `${x}번`),
      [opts.indexOf(ansVal)],
      {
        code: `for (int i = 1; i <= ${a}; i++) {\n    for (int k = 1; k <= ${b}; k++) {\n        printf("*");\n    }\n}`,
        exp: `바깥 ${a}회 × 안쪽 ${b}회 = 총 ${ansVal}번!`
      }
    );
  }

  function genMcqOverflow() {
    const mode = randInt(0, 2);
    if (mode === 0) {
      return makeMcq(
        'dm_ovf_short',
        '3장 short 오버플로우',
        'short s = 32767; s = s + 1; 실행 후 s의 값은?',
        ['32768', '0', '-32768', '-1'],
        [2],
        { exp: 'short(2B) 범위는 -32768 ~ 32767! 최댓값을 넘으면 최솟값 -32768로 한 바퀴 돕니다.' }
      );
    }
    if (mode === 1) {
      return makeMcq(
        'dm_ovf_ushort',
        '3장 unsigned short 크기와 범위',
        'unsigned short에 대한 설명으로 올바른 것은?',
        [
          '바이트 크기는 2바이트 그대로이고 표현 범위만 0 ~ 65535가 된다.',
          '바이트 크기가 4바이트로 늘어난다.',
          '표현 범위가 -65535 ~ 65535가 된다.',
          '음수만 저장할 수 있다.'
        ],
        [0],
        { exp: 'unsigned를 붙여도 바이트 크기는 2바이트 그대로이며, 부호 비트를 양수 표현에 써서 0 ~ 65535가 됩니다.' }
      );
    }
    return makeMcq(
      'dm_ovf_char',
      '3장 char 오버플로우',
      'char c = 127; c = c + 1; 실행 후 printf("%d", c); 의 출력은?',
      ['128', '0', '-128', '-1'],
      [2],
      { exp: 'signed char(1B) 범위는 -128 ~ 127! 127 + 1은 오버플로우로 -128이 됩니다.' }
    );
  }

  function genMcqIdentMulti() {
    const valids = uniqueSample(['_for_', 'for_while', 'score_1', '_total', 'sum2', 'my_val'], 3);
    const invalids = uniqueSample(['2nd_val', 'my score', 'while', 'for', '9abc', 'my-score'], 3);
    const choices = [...valids, ...invalids];
    const answers = [3, 4, 5];
    return makeMcq(
      'dm_ident_multi',
      '3장 변수 이름(식별자) 규칙 ★6지선다',
      '[모두 고르세요] 다음 중 C언어 변수 이름으로 사용할 수 없는 것을 모두 고르세요.',
      choices,
      answers,
      {
        multi: true,
        exp: `불가: ${invalids.join(', ')} (숫자 시작·공백·특수문자(-)·키워드 단독 불가). 가능: ${valids.join(', ')} (밑줄 _ 결합 식별자는 정상!).`
      }
    );
  }

  function genMcqArrDeclMulti() {
    const neg = -randInt(2, 9);
    const dec = `${randInt(2, 7)}.${randInt(1, 9)}`;
    const choices = [
      'int s[size];',
      `int s[${neg}];`,
      `int s[${dec}];`,
      'int s[0];',
      'int s[SIZE];',
      'int s[] = {1, 2, 3};'
    ];
    return makeMcq(
      'dm_arrdecl_multi',
      '7장 배열 선언 크기 규칙 ★6지선다',
      '[모두 고르세요] 다음 배열 선언 중 컴파일 오류가 나는 것을 모두 고르세요. (int size = 5; #define SIZE 10)',
      choices,
      [0, 1, 2, 3],
      {
        multi: true,
        exp: '배열 크기는 양의 정수 상수 또는 #define 기호 상수만 가능합니다! 변수·음수·실수·0은 모두 오류.'
      }
    );
  }

  function genMcqInfLoopMulti() {
    const choices = [
      'for ( ; ; ) printf("A");',
      'int i = 0; while (i < 5) { printf("A"); }',
      'while (-1) { printf("A"); }',
      'int i = 0; while (i < 5) { i++; }',
      'while (0) { printf("A"); }',
      'for ( ; ; ) { break; }'
    ];
    return makeMcq(
      'dm_infloop_multi',
      '6장 무한 루프 판별 ★6지선다',
      '[모두 고르세요] 다음 중 무한 루프가 되는 코드를 모두 고르세요.',
      choices,
      [0, 1, 2],
      {
        multi: true,
        exp: 'for(;;), 증감식 빠진 while(i<5), 0이 아닌 음수 조건 while(-1)은 break가 없어 무한 루프!'
      }
    );
  }

  function genMcqExprMulti() {
    const k = randInt(2, 9);
    const choices = [
      `${k * 10} = x + y`,
      'x + y = y',
      'x = y = 0',
      '(x = y)',
      `(x >= y) + ${k}`,
      '(x == y)'
    ];
    return makeMcq(
      'dm_expr_multi',
      '4장 올바른 대입 수식 ★6지선다',
      '[모두 고르세요] int x = 1; int y = 2; 일 때, 올바른 C 수식이 아닌 것을 모두 고르세요.',
      choices,
      [0, 1],
      {
        multi: true,
        exp: '대입(=) 왼쪽에는 반드시 변수 1개만 와야 합니다! 상수나 수식(x + y)이 왼쪽이면 컴파일 오류.'
      }
    );
  }

  // ---------- Procedural Output-Tracing Generators (22 Templates) ----------
  function trLogicKiller() {
    if (randInt(0, 1) === 0) {
      const limAge = pick([27, 29, 30, 32]);
      const limToeic = pick([650, 700, 750, 800]);
      const age = randInt(limAge - 3, limAge + 3);
      const toeic = pick([limToeic - 100, limToeic - 50, limToeic, limToeic + 50, limToeic + 100]);
      const useAnd = randInt(0, 1) === 1;
      const op = useAnd ? '&&' : '||';
      const c1 = age <= limAge, c2 = toeic >= limToeic;
      const res = useAnd ? (c1 && c2 ? 1 : 0) : (c1 || c2 ? 1 : 0);
      return makeTrace(
        'dt_logic_cond', '4~5장 논리 조건식 추적', `논리 연산자 (${op}) 출력값`,
        `#include <stdio.h>\nint main(void) {\n    int age = ${age}, toeic = ${toeic};\n    printf("%d", (age <= ${limAge}) ${op} (toeic >= ${limToeic}));\n    return 0;\n}`,
        `${res}`,
        '두 조건을 각각 1(참) 또는 0(거짓)으로 바꾼 뒤 논리 연산하세요!',
        [`(${age} <= ${limAge}) → ${c1 ? '참(1)' : '거짓(0)'}`, `(${toeic} >= ${limToeic}) → ${c2 ? '참(1)' : '거짓(0)'}`, `${c1 ? 1 : 0} ${op} ${c2 ? 1 : 0} = ${res}`],
        { cats: ['weak', 'ch5'] }
      );
    }
    const a = randInt(2, 8);
    const b = pick([a, a + randInt(1, 4), a - randInt(1, 4)]);
    const useAnd = randInt(0, 1) === 1;
    const useNot = randInt(0, 1) === 1;
    const op = useAnd ? '&&' : '||';
    const left = randInt(0, 1) === 0 ? a * 10 : a - a;
    const right = a - b;
    const leftExpr = left === 0 ? `(a - ${a})` : `(a * 10)`;
    const raw = useAnd ? ((left !== 0 && right !== 0) ? 1 : 0) : ((left !== 0 || right !== 0) ? 1 : 0);
    const ans = useNot ? (raw ? 0 : 1) : raw;
    const expr = useNot ? `!(${leftExpr} ${op} (a - b))` : `${leftExpr} ${op} (a - b)`;
    return makeTrace(
      'dt_logic_killer', '4장 복합 논리 수식 (0만 거짓)', '복합 논리 연산자 (!, &&, ||) 추적',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%d", ${expr});\n    return 0;\n}`,
      `${ans}`,
      '양수·음수 모두 0이 아니면 참(1), 0만 거짓(0)!',
      [`왼쪽 ${leftExpr} = ${left} (${left ? '참=1' : '거짓=0'})`, `오른쪽 (a - b) = ${right} (${right ? '참=1' : '거짓=0'})`, `연산 결과: ${raw}${useNot ? ` → ! 적용: ${ans}` : ''}`],
      { cats: ['weak', 'ch14'] }
    );
  }

  function trPrecRel() {
    const a = randInt(2, 8), b = randInt(2, 8), c = randInt(2, 6);
    const r1 = (a >= b ? 1 : 0) + c;
    const r2 = a >= (b + c) ? 1 : 0;
    return makeTrace(
      'dt_prec_rel', '4장 우선순위 (산술 > 관계)', '괄호 유무에 따른 관계·산술 출력',
      `#include <stdio.h>\nint main(void) {\n    printf("%d %d", (${a} >= ${b}) + ${c}, ${a} >= ${b} + ${c});\n    return 0;\n}`,
      `${r1} ${r2}`,
      '괄호가 없으면 산술(+)이 관계(>=)보다 먼저 계산됩니다!',
      [`(${a} >= ${b}) + ${c} = ${a >= b ? 1 : 0} + ${c} = ${r1}`, `${a} >= (${b} + ${c}) = ${a} >= ${b + c} = ${r2}`]
    );
  }

  function trLogicPrec() {
    const a = pick([1, 0]), b = pick([1, 0]), c = pick([1, 0]);
    const r1 = (a || (b && c)) ? 1 : 0;
    const r2 = ((a || b) && c) ? 1 : 0;
    return makeTrace(
      'dt_logic_prec', '4~5장 논리 우선순위 (&& > ||)', '괄호 유무에 따른 && vs || 결과',
      `#include <stdio.h>\nint main(void) {\n    printf("%d %d", ${a} || ${b} && ${c}, (${a} || ${b}) && ${c});\n    return 0;\n}`,
      `${r1} ${r2}`,
      '&&가 ||보다 우선순위가 높습니다!',
      [`앞식: ${a} || (${b} && ${c}) = ${a} || ${(b && c) ? 1 : 0} = ${r1}`, `뒷식: (${a} || ${b}) && ${c} = ${(a || b) ? 1 : 0} && ${c} = ${r2}`],
      { cats: ['weak', 'ch5'] }
    );
  }

  function trIncDec() {
    const a0 = randInt(2, 9), b0 = randInt(3, 9);
    const flip = randInt(0, 1) === 1;
    if (flip) {
      const a1 = a0 - 1, r = a1 + b0, b1 = b0 + 1;
      return makeTrace(
        'dt_inc_dec', '4장 전위/후위 증감 (--a + b++)', '--a + b++ 수식 및 최종 변수값',
        `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b = ${b0};\n    int r = --a + b++;\n    printf("%d %d %d", a, b, r);\n    return 0;\n}`,
        `${a1} ${b1} ${r}`,
        '전위는 먼저 바꾸고 사용, 후위는 먼저 사용하고 나중에 바꿈!',
        [`--a → a=${a1} 먼저 감소 후 식에 ${a1} 사용`, `b++ → 식에 ${b0} 먼저 사용 후 b=${b1} 증가`, `r = ${a1} + ${b0} = ${r} → 출력: ${a1} ${b1} ${r}`]
      );
    }
    const a1 = a0 + 1, r = a1 + b0, b1 = b0 - 1;
    return makeTrace(
      'dt_inc_dec', '4장 전위/후위 증감 (++a + b--)', '++a + b-- 수식 및 최종 변수값',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b = ${b0};\n    int r = ++a + b--;\n    printf("%d %d %d", a, b, r);\n    return 0;\n}`,
      `${a1} ${b1} ${r}`,
      '전위는 먼저 바꾸고 사용, 후위는 먼저 사용하고 나중에 바꿈!',
      [`++a → a=${a1} 먼저 증가 후 식에 ${a1} 사용`, `b-- → 식에 ${b0} 먼저 사용 후 b=${b1} 감소`, `r = ${a1} + ${b0} = ${r} → 출력: ${a1} ${b1} ${r}`]
    );
  }

  function trCastParen() {
    if (randInt(0, 1) === 0) {
      const a = pick([5, 7, 9, 11, 13, 15]);
      const b = pick([2, 4]);
      const v1 = Math.trunc(a / b).toFixed(2);
      const v2 = (a / b).toFixed(2);
      return makeTrace(
        'dt_cast_div', '4장 명시적 형변환 괄호', '(double)(a / b) vs (double)a / b',
        `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%.2lf %.2lf", (double)(a / b), (double)a / b);\n    return 0;\n}`,
        `${v1} ${v2}`,
        '괄호 안 정수 나눗셈이 먼저 끝나는지 확인하세요!',
        [`(double)(${a} / ${b}) = (double)${Math.trunc(a / b)} = ${v1}`, `(double)${a} / ${b} = ${a}.0 / ${b} = ${v2}`]
      );
    }
    const base = randInt(3, 9);
    const x = `${base}.${pick([2, 4, 6, 8])}`;
    const v1 = Math.trunc(Math.trunc(Number(x)) / 2);
    const v2 = Math.trunc(Number(x) / 2);
    return makeTrace(
      'dt_cast_intdiv', '4장 (int) 단항 형변환 우선순위', '(int)x / 2 vs (int)(x / 2)',
      `#include <stdio.h>\nint main(void) {\n    double x = ${x};\n    printf("%d %d", (int)x / 2, (int)(x / 2));\n    return 0;\n}`,
      `${v1} ${v2}`,
      '(int)x는 정수이므로 정수 / 정수 = 소수점 없는 정수 나눗셈!',
      [`(int)${x} / 2 = ${base} / 2 = ${v1} (정수 나눗셈)`, `(int)(${x} / 2) = (int)${(Number(x) / 2).toFixed(1)} = ${v2}`]
    );
  }

  function trAssignCompound() {
    const k = randInt(2, 5), m = randInt(1, 4);
    const y = k;
    const x = k * (k + m);
    return makeTrace(
      'dt_assign_comp', '4장 우결합 대입 & 복합 대입', 'x = y = k; x *= y + m; 추적',
      `#include <stdio.h>\nint main(void) {\n    int x = 1, y = 2;\n    x = y = ${k};\n    x *= y + ${m};\n    printf("%d %d", x, y);\n    return 0;\n}`,
      `${x} ${y}`,
      '복합 대입은 우변 전체에 괄호를 쳐서 전개하세요!',
      [`x = y = ${k} → y=${k}, x=${k}`, `x *= y + ${m} → x = ${k} * (${k} + ${m}) = ${x}`, `출력: ${x} ${y}`]
    );
  }

  function trAscii() {
    const isUpper = randInt(0, 1) === 1;
    const base = isUpper ? 'A' : 'a';
    const baseCode = base.charCodeAt(0);
    const d1 = randInt(1, 5), d2 = randInt(1, 5);
    const ch = String.fromCharCode(baseCode + d1);
    const num = baseCode + d2;
    return makeTrace(
      'dt_ascii', '3장 ASCII 코드 %c%d 출력', 'ASCII 표 기반 %c%d 공백 없는 출력',
      `#include <stdio.h>\nint main(void) {\n    char c = '${base}';\n    printf("%c%d", c + ${d1}, c + ${d2});\n    return 0;\n}`,
      `${ch}${num}`,
      'ASCII 코드 표를 보고 %c는 문자, %d는 숫자로 공백 없이 이어 쓰세요!',
      [`c + ${d1} = ${baseCode + d1} → %c: ${ch}`, `c + ${d2} = ${num} → %d: ${num}`, `출력: ${ch}${num}`],
      { showAsciiTable: true }
    );
  }

  function trEscapeLead() {
    const letters = uniqueSample(['A', 'B', 'C', 'D', 'X', 'Y', 'Z', 'K', 'P'], 3);
    const ans = `\n\n${letters[0]}\\${letters[1]}%${letters[2]}`;
    return makeTrace(
      'dt_escape_lead', '3~4장 이스케이프 시퀀스 & %%', '앞 줄바꿈(\\n\\n) + \\\\ + %% 출력',
      `#include <stdio.h>\nint main(void) {\n    printf("\\n\\n${letters[0]}\\\\${letters[1]}%%${letters[2]}");\n    return 0;\n}`,
      ans,
      '\\\\는 역슬래시 1개, %%는 % 1개, 맨 앞 \\n 2개는 빈 줄 2줄!',
      [`맨 앞 \\n\\n → 1·2행 비우고 3행 시작`, `\\\\ → \\, %% → %`, `3행 출력: ${letters[0]}\\${letters[1]}%${letters[2]}`],
      { preserveLeadingNewlines: true }
    );
  }

  function trTernary() {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 7), d = randInt(2, 5);
    const res = a > b ? a + c : b * d;
    return makeTrace(
      'dt_ternary', '5장 삼항 연산자 (?:) + 산술', '(a > b) ? a + c : b * d 추적',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%d", (a > b) ? a + ${c} : b * ${d});\n    return 0;\n}`,
      `${res}`,
      '조건이 참이면 콜론 앞, 거짓이면 콜론 뒤 식을 계산합니다!',
      [`(${a} > ${b})는 ${a > b ? '참' : '거짓'}`, a > b ? `a + ${c} = ${a} + ${c} = ${res}` : `b * ${d} = ${b} * ${d} = ${res}`],
      { cats: ['weak', 'ch5'] }
    );
  }

  function trIfBrace() {
    const score = pick([40, 55, 65, 85]);
    const cut = 60;
    const pass = score >= cut;
    return makeTrace(
      'dt_if_brace', '5장 if-else 중괄호 생략', '중괄호 없는 if-else 출력 추적',
      `#include <stdio.h>\nint main(void) {\n    int score = ${score};\n    if (score >= ${cut})\n        printf("A\\n");\n    else\n        printf("B\\n");\n        printf("C");\n    return 0;\n}`,
      pass ? 'A\nC' : 'B\nC',
      '중괄호가 없으면 각 분기에 딱 1줄만 종속됩니다!',
      [`score=${score} (${pass ? '참→A' : '거짓→B'})`, `"C"는 else 소속이 아니므로 항상 출력`],
      { cats: ['weak', 'ch5'] }
    );
  }

  function trMultiIf() {
    const score = pick([85, 92, 95]);
    let g = 'F';
    if (score >= 90) g = 'A';
    if (score >= 80) g = 'B';
    if (score >= 70) g = 'C';
    return makeTrace(
      'dt_multi_if', '5장 독립 if 연속 실행', 'else if 대신 if를 여러 개 쓴 경우',
      `#include <stdio.h>\nint main(void) {\n    int score = ${score};\n    char grade = 'F';\n    if (score >= 90) grade = 'A';\n    if (score >= 80) grade = 'B';\n    if (score >= 70) grade = 'C';\n    printf("%c", grade);\n    return 0;\n}`,
      g,
      'else if가 아니라 독립된 if문들이므로 위에서 아래로 전부 검사합니다!',
      [`score=${score}: 90이상? ${score >= 90 ? 'A대입' : 'X'}`, `80이상? B대입`, `70이상? C대입 → 최종: ${g}`],
      { cats: ['weak', 'ch5'] }
    );
  }

  function trAssignInIf() {
    const init = randInt(5, 15);
    const val = pick([0, randInt(1, 7)]);
    const out = val ? `A${val}` : `B${val}`;
    return makeTrace(
      'dt_assign_if', '5장 조건식 안 대입(=) vs 비교(==)', 'if (x = val) 실행 결과',
      `#include <stdio.h>\nint main(void) {\n    int x = ${init};\n    if (x = ${val})\n        printf("A");\n    else\n        printf("B");\n    printf("%d", x);\n    return 0;\n}`,
      out,
      '==가 아니라 =입니다! 대입된 값 자체가 조건의 참/거짓이 됩니다!',
      [`x = ${val} 대입 (${val ? '0이 아니므로 참→A' : '0이므로 거짓→B'})`, `이어서 바뀐 x값 ${val} 출력 → ${out}`],
      { cats: ['weak', 'ch5'] }
    );
  }

  function trSwitchFall() {
    const n = randInt(1, 2);
    const a1 = randInt(1, 4) * 10, a2 = randInt(1, 4) * 5, a3 = randInt(2, 9);
    const brk2 = randInt(0, 1) === 1;
    let sum = 0;
    const tr = [`n = ${n} → case ${n} 진입`];
    if (n === 1) { sum += a1; tr.push(`case 1: sum=${sum} (break 없음)`); }
    sum += a2; tr.push(`case 2: sum=${sum}${brk2 ? ' (break!)' : ' (break 없음)'}`);
    if (!brk2) { sum += a3; tr.push(`default: sum=${sum}`); }
    return makeTrace(
      'dt_switch_fall', '5장 switch break 누락', 'switch fall-through 누적값',
      `#include <stdio.h>\nint main(void) {\n    int n = ${n}, sum = 0;\n    switch (n) {\n        case 1: sum += ${a1};\n        case 2: sum += ${a2};${brk2 ? ' break;' : ''}\n        default: sum += ${a3};\n    }\n    printf("%d", sum);\n    return 0;\n}`,
      `${sum}`,
      'break를 만날 때까지 아래 case와 default를 계속 실행합니다!',
      tr,
      { cats: ['weak', 'ch5'] }
    );
  }

  function trWhileDoWhile() {
    const step = randInt(2, 4);
    return makeTrace(
      'dt_while_do', '6장 while vs do-while (n=0)', '조건이 거짓일 때 while과 do-while 비교',
      `#include <stdio.h>\nint main(void) {\n    int n = 0;\n    while (n > 0) {\n        n -= ${step};\n    }\n    printf("W:%d\\n", n);\n    do {\n        n -= ${step};\n    } while (n > 0);\n    printf("D:%d", n);\n    return 0;\n}`,
      `W:0\nD:-${step}`,
      'while은 0회 실행 가능, do-while은 조건이 거짓이어도 무조건 1회 실행!',
      [`while(0 > 0) 거짓 → 0회 실행 → W:0`, `do-while은 먼저 n -= ${step} (1회 실행) → D:-${step}`],
      { cats: ['weak', 'ch6'] }
    );
  }

  function trForSemi() {
    const n = randInt(4, 9);
    const fin = n + 1;
    return makeTrace(
      'dt_for_semi', '6장 for문 끝 세미콜론(;)', 'for (...); 직후 누적합 출력',
      `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= ${n}; i++);\n        sum += i;\n    printf("%d %d", i, sum);\n    return 0;\n}`,
      `${fin} ${fin}`,
      'for문 조건 뒤에 숨은 기호가 없는지 끝까지 확인하세요!',
      [`for 끝에 ; 가 있어 빈 반복만 ${n}회 후 i=${fin}에서 탈출`, `sum += ${fin} 딱 1회 실행 → sum=${fin}`, `출력: ${fin} ${fin}`],
      { cats: ['weak', 'ch6'] }
    );
  }

  function trForDownFmt() {
    const start = pick([8, 10, 12, 14]);
    const step = pick([2, 3]);
    const prefix = pick(['S', 'N', 'P']);
    const lines = [];
    for (let i = start; i > 0; i -= step) lines.push(`${prefix}${i}`);
    return makeTrace(
      'dt_for_down', '6장 감소 for + 서식 출력', '감소 for문과 접두 문자 줄바꿈 출력',
      `#include <stdio.h>\nint main(void) {\n    for (int i = ${start}; i > 0; i -= ${step}) {\n        printf("${prefix}%d\\n", i);\n    }\n    return 0;\n}`,
      lines.join('\n'),
      '큰따옴표 안의 문자와 줄바꿈(\\n)까지 그대로 적으세요!',
      lines.map((l, idx) => `${idx + 1}회: ${l}`),
      { cats: ['weak', 'ch6'] }
    );
  }

  function trContBreak() {
    const m = pick([2, 3]);
    const stop = pick([5, 7, 8]);
    const out = [];
    const tr = [];
    for (let i = 1; i <= 10; i++) {
      if (i % m === 0) { tr.push(`i=${i}: ${m}의 배수 → continue`); continue; }
      if (i > stop) { tr.push(`i=${i}: >${stop} → break`); break; }
      out.push(i);
      tr.push(`i=${i}: 출력`);
    }
    return makeTrace(
      'dt_cont_break', '6장 continue + break 동시 등장', 'for문 내 continue와 break 동시 추적',
      `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 10; i++) {\n        if (i % ${m} == 0) continue;\n        if (i > ${stop}) break;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
      out.join('\n'),
      'continue는 이번 회차만 건너뛰고, break는 반복문을 완전히 빠져나갑니다!',
      tr,
      { cats: ['weak', 'ch6'] }
    );
  }

  function trNestedBreak() {
    if (randInt(0, 1) === 0) {
      const outer = randInt(3, 4);
      const out = [];
      for (let i = 1; i <= outer; i++) out.push(`${i}-1`);
      return makeTrace(
        'dt_nested_break', '6장 중첩 for 안쪽 break', '안쪽 break 탈출 범위 추적',
        `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= ${outer}; i++) {\n        for (int j = 1; j <= 3; j++) {\n            if (j == 2) break;\n            printf("%d-%d ", i, j);\n        }\n    }\n    return 0;\n}`,
        out.join(' '),
        'break는 가장 가까운 안쪽 루프 1개만 빠져나갑니다!',
        out.map(x => `i=${x[0]}: j=1 출력 → j=2 break (안쪽만 탈출)`),
        { cats: ['weak', 'ch6'] }
      );
    }
    const n = pick([3, 4]);
    const lines = [];
    for (let i = 1; i <= n; i++) {
      let s = '';
      for (let j = 1; j <= i; j++) s += j;
      lines.push(s);
    }
    return makeTrace(
      'dt_nested_tri', '6장 중첩 for 숫자 삼각형', '중첩 for문 줄별 숫자 출력',
      `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= ${n}; i++) {\n        for (int j = 1; j <= i; j++) printf("%d", j);\n        printf("\\n");\n    }\n    return 0;\n}`,
      lines.join('\n'),
      '안쪽 루프는 1부터 현재 i까지 공백 없이 출력합니다!',
      lines.map((l, idx) => `i=${idx + 1}: ${l}`),
      { cats: ['weak', 'ch6'] }
    );
  }

  function trWhileIfElse() {
    const lim = pick([5, 6, 7]);
    const mod = pick([2, 3]);
    let i = 1, sum = 0;
    const tr = [];
    while (i <= lim) {
      if (i % mod === 0) { sum += i; tr.push(`i=${i} (${mod}의 배수) → sum+=${i} (${sum})`); }
      else { sum -= 1; tr.push(`i=${i} (기타) → sum-=1 (${sum})`); }
      i++;
    }
    return makeTrace(
      'dt_while_ifelse', '6장 while + if-else 누적', 'while 안 if-else 누적 후 최종 sum 출력',
      `#include <stdio.h>\nint main(void) {\n    int i = 1, sum = 0;\n    while (i <= ${lim}) {\n        if (i % ${mod} == 0) sum += i;\n        else sum -= 1;\n        i++;\n    }\n    printf("%d", sum);\n    return 0;\n}`,
      `${sum}`,
      'i를 1부터 끝까지 한 줄씩 종이에 적으며 sum 변화를 따라가세요!',
      [...tr, `종료 후 출력: ${sum}`],
      { cats: ['weak', 'ch6'] }
    );
  }

  function trArrSizeofOrInit() {
    if (randInt(0, 1) === 0) {
      const tp = pick([{ name: 'char', sz: 1 }, { name: 'short', sz: 2 }, { name: 'int', sz: 4 }, { name: 'double', sz: 8 }]);
      const n = randInt(3, 8);
      return makeTrace(
        'dt_arr_sizeof', '7장 배열 sizeof 출력', 'sizeof(배열명) 전체 바이트 크기',
        `#include <stdio.h>\nint main(void) {\n    ${tp.name} a[${n}];\n    printf("%d", (int)sizeof(a));\n    return 0;\n}`,
        `${tp.sz * n}`,
        '자료형 크기(바이트) × 배열 칸 수!',
        [`${tp.name} = ${tp.sz}B`, `${tp.sz} × ${n} = ${tp.sz * n}`],
        { cats: ['weak', 'ch7'] }
      );
    }
    const v1 = randInt(10, 50), v2 = randInt(10, 50);
    const n = randInt(4, 6);
    const arr = [v1, v2, ...Array(n - 2).fill(0)];
    return makeTrace(
      'dt_arr_init', '7장 1차원 배열 부분 초기화', '초기값 부족한 1차원 배열 출력',
      `#include <stdio.h>\nint main(void) {\n    int s[${n}] = { ${v1}, ${v2} };\n    for (int i = 0; i < ${n}; i++)\n        printf("%d ", s[i]);\n    return 0;\n}`,
      arr.join(' '),
      '초기값이 부족한 나머지 칸은 자동으로 0이 들어갑니다!',
      [`앞 2칸: ${v1}, ${v2}`, `남은 ${n - 2}칸: 전부 0`, `출력: ${arr.join(' ')}`],
      { cats: ['weak', 'ch7'] }
    );
  }

  function trArrComma() {
    const isUpper = randInt(0, 1) === 1;
    const base = isUpper ? 'A' : 'a';
    const baseCode = base.charCodeAt(0);
    const n = randInt(4, 6);
    const chars = Array.from({ length: n }, (_, i) => String.fromCharCode(baseCode + i));
    const ans = chars.map(c => `${c},`).join('');
    return makeTrace(
      'dt_arr_comma', '7장 문자 배열 출력', 'printf("%c,", ...) 전체 콘솔 출력',
      `#include <stdio.h>\nint main(void) {\n    int i;\n    char codes[${n}];\n    for (i = 0; i < ${n}; i++)\n        codes[i] = '${base}' + i;\n    for (i = 0; i < ${n}; i++)\n        printf("%c,", codes[i]);\n    return 0;\n}`,
      ans,
      'printf 큰따옴표 안에 있는 문자를 빠짐없이 그대로 적으세요!',
      [`codes = {${chars.map(c => `'${c}'`).join(', ')}}`, `매 회차 "%c," 출력 → ${ans}`],
      { cats: ['weak', 'ch7'], showAsciiTable: true }
    );
  }

  function trArr2D() {
    if (randInt(0, 1) === 0) {
      const cols = pick([3, 4]);
      const vals = Array.from({ length: cols + 1 }, (_, i) => i + 1);
      const r0 = vals.slice(0, cols).join(' ');
      const r1 = [vals[cols], ...Array(cols - 1).fill(0)].join(' ');
      return makeTrace(
        'dt_arr_2d', '7장 2차원 배열 1겹 중괄호', '2차원 배열 행 우선 초기화 및 출력',
        `#include <stdio.h>\nint main(void) {\n    int a[2][${cols}] = { ${vals.join(', ')} };\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < ${cols}; j++) printf("%d ", a[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}`,
        `${r0}\n${r1}`,
        '안쪽 중괄호가 없으면 0행부터 차례대로 채우고 나머지는 0!',
        [`0행: ${r0}`, `1행: ${r1}`],
        { cats: ['weak', 'ch7'] }
      );
    }
    const v = randInt(3, 99);
    const padSpace = String(v).padStart(5, ' ');
    const padZero = String(v).padStart(5, '0');
    return makeTrace(
      'dt_fmt_width', '6장 %5d / %05d 서식 출력', '대괄호 포함 너비 지정 출력',
      `#include <stdio.h>\nint main(void) {\n    printf("[%5d]\\n", ${v});\n    printf("[%05d]", ${v});\n    return 0;\n}`,
      `[${padSpace}]\n[${padZero}]`,
      '고정 기호 [ ]와 공백·0 채움 개수를 그대로 적으세요!',
      [`[%5d] → [${padSpace}]`, `[%05d] → [${padZero}]`],
      { cats: ['weak', 'ch6'] }
    );
  }

  // ---------- Assemble Balanced Random 35-Question Exam ----------
  const mcqTarget = randInt(12, 18); // 유연 비율: 객관식 12~18 + 출력 23~17 = 35
  const traceTarget = 35 - mcqTarget;

  const mcqItems = [];
  const usedMcqPrompts = new Set();
  const pushMcq = item => {
    const key = item.data.q.trim();
    if (!usedMcqPrompts.has(key)) {
      usedMcqPrompts.add(key);
      mcqItems.push(item);
    }
  };

  // 약점·핵심 필수 슬롯 (항상 숫자 새로 뽑힌 문항으로 출제)
  const coreMcqGens = [
    genMcqPrec,
    genMcqLogic,
    genMcq2DInit,
    genMcqSizeof,
    genMcqNestedCount,
    genMcqOverflow
  ];
  const multiMcqGens = shuffleArr([genMcqIdentMulti, genMcqArrDeclMulti, genMcqInfLoopMulti, genMcqExprMulti]);

  coreMcqGens.forEach(fn => pushMcq(fn()));
  // 6지선다 "모두 고르세요" 2~3문항 고정 포함
  multiMcqGens.slice(0, randInt(2, 3)).forEach(fn => pushMcq(fn()));

  // 남는 객관식 슬롯은 선지 셔플된 개념 은행(PROFESSOR_MCQ + SPEED_DRILL)에서 중복 없이 채움
  const bankPool = [];
  (window.PROFESSOR_MCQ || []).forEach(m => {
    if (!m.multi && !m.id.startsWith('pm15')) {
      bankPool.push({
        id: 'bank_' + m.id,
        multi: false,
        source: m.source,
        q: m.q,
        code: m.code || '',
        choices: m.choices,
        answers: m.answers,
        exp: m.exp
      });
    }
  });
  (window.SPEED_DRILL || []).forEach(s => {
    bankPool.push({
      id: 'bank_' + s.id,
      multi: false,
      source: '개념 핵심 (' + s.cat.toUpperCase() + ')',
      q: s.q,
      code: '',
      choices: s.choices,
      answers: [s.ans],
      exp: s.exp
    });
  });

  for (const b of shuffleArr(bankPool)) {
    if (mcqItems.length >= mcqTarget) break;
    pushMcq(makeMcq(b.id, b.source, b.q, b.choices, b.answers, { code: b.code, exp: b.exp }));
  }

  // 출력값 예측 슬롯 (22개 템플릿에서 중복 없이 추출, 23문제일 경우 우선순위/논리 1개 추가 변형)
  const traceGens = [
    trLogicKiller,
    trPrecRel,
    trLogicPrec,
    trIncDec,
    trCastParen,
    trAssignCompound,
    trAscii,
    trEscapeLead,
    trTernary,
    trIfBrace,
    trMultiIf,
    trAssignInIf,
    trSwitchFall,
    trWhileDoWhile,
    trForSemi,
    trForDownFmt,
    trContBreak,
    trNestedBreak,
    trWhileIfElse,
    trArrSizeofOrInit,
    trArrComma,
    trArr2D
  ];
  const traceItems = uniqueSample(traceGens, Math.min(traceTarget, traceGens.length)).map(fn => fn());
  const bonusTraceGens = [trLogicKiller, trPrecRel, trLogicPrec, trForSemi, trContBreak, trArr2D, trIncDec];
  let bonusIdx = 0;
  while (traceItems.length < traceTarget) {
    const gen = bonusTraceGens[bonusIdx % bonusTraceGens.length];
    const extra = gen();
    extra.data.id += '_b' + bonusIdx;
    traceItems.push(extra);
    bonusIdx++;
  }

  const allItems = shuffleArr([...mcqItems.slice(0, mcqTarget), ...traceItems]);
  return {
    items: allItems,
    mcqCount: mcqItems.slice(0, mcqTarget).length,
    traceCount: traceItems.length
  };
};
