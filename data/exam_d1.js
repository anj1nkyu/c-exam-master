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

// ==================== 4. 🎲 동적 실전 35문제 모의고사 생성기 (v3: 5지선다 통일 · 고난도 · 35종 변주) ====================
// 실행할 때마다 숫자·선지 순서·문제 위치·개념/출력 비율(객관식 12~18 + 출력 23~17 = 35)이 매번 달라집니다.
// 모든 객관식(단일 + "모두 고르세요")은 실제 시험지와 동일하게 정확히 5지선다로 통일됩니다.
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
    if (choices.length !== 5) throw new Error(`5지선다 위반 (${id}): ${choices.length}개`);
    if (new Set(choices).size !== 5) throw new Error(`선지 중복 (${id}): ${JSON.stringify(choices)}`);
    const sh = shuffleMcqChoices(choices, answers);
    return {
      type: 'mcq',
      data: {
        id,
        multi: !!opts.multi,
        source,
        q,
        code: opts.code || '',
        showAsciiTable: !!opts.showAsciiTable,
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

  function uniqueInts(correct, candidates, count = 5) {
    const set = new Set([correct]);
    for (const c of candidates) {
      if (set.size >= count) break;
      if (c !== correct && Number.isFinite(c)) set.add(c);
    }
    let delta = 1;
    while (set.size < count) {
      set.add(correct + delta);
      delta = delta > 0 ? -delta : -delta + 1;
    }
    return [...set];
  }

  function uniqueStrings(correct, candidates, count = 5) {
    const set = new Set([correct]);
    for (const c of candidates) {
      if (set.size >= count) break;
      if (c !== correct) set.add(c);
    }
    let i = 1;
    while (set.size < count) {
      const fb = `${correct} (변형${i})`;
      if (!set.has(fb)) set.add(fb);
      i++;
    }
    return [...set];
  }

  // ---------- 17 Procedural 5-Choice MCQ Generators ----------
  function genMcqHardPrec(forcedMode) {
    const mode = forcedMode !== undefined ? forcedMode : randInt(0, 5);
    if (mode === 0) {
      const a = pick([0, 1, 2]);
      const b = randInt(2, 4), c = randInt(2, 5), d = randInt(4, 14);
      const notA = a === 0 ? 1 : 0;
      const lhs = notA + b * c;
      const ansVal = lhs > d ? 1 : 0;
      const choices = uniqueStrings(String(ansVal), [String(ansVal ? 0 : 1), String(lhs), String(notA + b), String(b * c - d), '컴파일 오류']);
      return makeMcq(
        'dm_hprec_multi', '4장 고난도 연산자 우선순위 (! > * > + > >)',
        `다음 C 수식의 평가 결과값은?  !${a} + ${b} * ${c} > ${d}`,
        choices, [choices.indexOf(String(ansVal))],
        { exp: `① !${a}=${notA} ② ${b}*${c}=${b * c} ③ ${notA}+${b * c}=${lhs} ④ ${lhs}>${d} → ${ansVal}!` }
      );
    }
    if (mode === 1) {
      const a = pick([0, 1]), b = pick([0, 1]), c = pick([0, 1]);
      const flip = randInt(0, 1) === 1;
      const expr = flip ? `${a} || ${b} && !${c}` : `!${a} && ${b} || ${c}`;
      const ansVal = flip ? ((a || (b && !c)) ? 1 : 0) : (((!a && b) || c) ? 1 : 0);
      return makeMcq(
        'dm_hprec_logic3', '4~5장 논리 우선순위 (! > && > ||)',
        `괄호가 없는 논리 수식  ${expr}  의 결과값은?`,
        ['0', '1', '2', '-1', '컴파일 오류'], [ansVal],
        { exp: `우선순위: ! > && > ||! ${flip ? `!${c}=${c ? 0 : 1} → ${b}&&${c ? 0 : 1}=${b && !c ? 1 : 0} → ${a}||${b && !c ? 1 : 0}=${ansVal}` : `!${a}=${a ? 0 : 1} → ${a ? 0 : 1}&&${b}=${!a && b ? 1 : 0} → ${!a && b ? 1 : 0}||${c}=${ansVal}`}` }
      );
    }
    if (mode === 2) {
      const a = pick([0, 1]), b = randInt(2, 5), c = randInt(2, 6);
      const op = pick(['<', '>']);
      const rhs = op === '<' ? (b < c ? 1 : 0) : (b > c ? 1 : 0);
      const ansVal = a === rhs ? 1 : 0;
      const choices = uniqueStrings(String(ansVal), ['0', '1', String(b), String(c), String(b + c), '-1', '컴파일 오류']);
      return makeMcq(
        'dm_hprec_releq', '4장 관계(<, >) vs 동등(==) 우선순위',
        `괄호가 없는 수식  ${a} == ${b} ${op} ${c}  의 계산 결과는?`,
        choices, [choices.indexOf(String(ansVal))],
        { exp: `관계(${op})가 동등(==)보다 우선! ① ${b} ${op} ${c} = ${rhs} ② ${a} == ${rhs} → ${ansVal}!` }
      );
    }
    if (mode === 3) {
      const a = randInt(14, 38), b = randInt(4, 9), c = randInt(2, 4), d = randInt(1, 6);
      const s1 = a % b;
      const s2 = Math.trunc(s1 / c);
      const ansVal = s2 + d;
      const opts = uniqueInts(ansVal, [s1 + d, Math.trunc(a / (b * c)) + d, (a % Math.trunc(b / c || 1)) + d, ansVal + 1], 5);
      return makeMcq(
        'dm_hprec_divmod', '4장 좌결합 (% 와 /)',
        `다음 수식의 계산 결과는?  ${a} % ${b} / ${c} + ${d}`,
        opts.map(String), [opts.indexOf(ansVal)],
        { exp: `%와 /는 우선순위가 같아 왼쪽부터 계산! ① ${a}%${b}=${s1} ② ${s1}/${c}=${s2}(정수 버림) ③ ${s2}+${d}=${ansVal}` }
      );
    }
    if (mode === 4) {
      const x0 = randInt(2, 5), y0 = randInt(2, 4), z = randInt(2, 4);
      const y1 = y0 * z;
      const x1 = x0 + y1;
      const ansStr = `${x1} ${y1}`;
      const choices = uniqueStrings(ansStr, [
        `${(x0 + y0) * z} ${y1}`,
        `${x1} ${y0}`,
        `${x0 + y0} ${y1}`,
        `${x0 * z + y0} ${y1}`
      ]);
      return makeMcq(
        'dm_hprec_rcomp', '4장 우결합 복합 대입 (x += y *= z)',
        `int x = ${x0}, y = ${y0}; x += y *= ${z}; 실행 후 printf("%d %d", x, y); 의 출력은?`,
        choices, [choices.indexOf(ansStr)],
        { exp: `복합 대입은 우결합! ① y *= ${z} → y=${y1} ② x += y → x=${x0}+${y1}=${x1} → 출력: ${ansStr}` }
      );
    }
    if (randInt(0, 1) === 0) {
      return makeMcq(
        'dm_hprec_assoc', '4장 결합 방향 (우결합 vs 좌결합)',
        '다음 중 모든 연산자가 오른쪽에서 왼쪽(우결합)으로 계산되는 묶음은?',
        [
          '단항(!, ++), 대입(=, +=), 조건(?:)',
          '산술(%, /), 대입(=), 관계(<)',
          '논리(&&, ||), 대입(=), 콤마(,)',
          '단항(!), 산술(*), 동등(==)',
          '관계(<=), 조건(?:), 콤마(,)'
        ],
        [0],
        { exp: '우결합은 단항(++, --, !, (타입)) · 조건(?:) · 대입(=, +=, *=) 3종류뿐!' }
      );
    }
    return makeMcq(
      'dm_hprec_fine', '4장 세부 연산자 우선순위 비교',
      '연산자 우선순위가 높은 순서에서 낮은 순서로 올바르게 나열된 것은?',
      [
        '단항(!) > 산술(%) > 관계(<) > 동등(==) > 논리(&&) > 논리(||) > 대입(=)',
        '단항(!) > 산술(%) > 동등(==) > 관계(<) > 논리(&&) > 논리(||) > 대입(=)',
        '단항(!) > 산술(%) > 관계(<) > 동등(==) > 논리(||) > 논리(&&) > 대입(=)',
        '산술(%) > 단항(!) > 관계(<) > 동등(==) > 논리(&&) > 논리(||) > 대입(=)',
        '단항(!) > 관계(<) > 산술(%) > 동등(==) > 논리(&&) > 논리(||) > 대입(=)'
      ],
      [0],
      { exp: '3대 경계: ① 단항(!) > 산술 ② 관계(<, >) > 동등(==, !=) ③ && > || !' }
    );
  }

  function genMcqEscape5() {
    if (randInt(0, 1) === 0) {
      const k = randInt(3, 9);
      const ansStr = `%d=${k}`;
      const choices = uniqueStrings(ansStr, [
        `%%d=${k}`,
        `%${k}=${k}`,
        `d=${k}`,
        `%d=%d`
      ]);
      return makeMcq(
        'dm_esc_pctd', '3~4장 %%d=%d 서식 해석',
        `printf("%%d=%d", ${k}); 실행 시 콘솔에 출력되는 결과는?`,
        choices, [choices.indexOf(ansStr)],
        { exp: '앞 %%는 문자 % 자체 1개로 출력되고, 바로 뒤 d는 일반 글자 d! 따라서 %%d는 그냥 "%d"로 찍히고 뒷부분 %d만 k로 치환됩니다.' }
      );
    }
    return makeMcq(
      'dm_esc_len', '3장 이스케이프 시퀀스 문자 개수',
      '다음 중 C언어에서 문자 1개(char 1바이트)로 취급되는 이스케이프 시퀀스가 아닌 것은?',
      [
        "'\\n'",
        "'\\\\'",
        "'\\t'",
        "'\\a'",
        "'\\nt'"
      ],
      [4],
      { exp: "\\n, \\\\, \\t, \\a는 모두 1글자(1바이트)로 취급되지만, '\\nt'는 \\n과 t 두 글자입니다!" }
    );
  }

  function genMcqLoopTrap5() {
    return makeMcq(
      'dm_loop_cont_inf', '6장 while vs for 에서 continue 차이',
      '다음 중 실행 시 무한 루프에 빠지는 코드는?',
      [
        'int i = 0; while (i < 5) { if (i == 2) continue; i++; }',
        'for (int i = 0; i < 5; i++) { if (i == 2) continue; printf("%d", i); }',
        'for (int i = 0; i < 5; i++) { if (i == 2) break; printf("%d", i); }',
        'int i = 0; while (i < 5) { i++; if (i == 2) continue; }',
        'int i = 0; do { i++; } while (i < 5);'
      ],
      [0],
      { exp: 'while문에서 continue가 i++보다 위에 있으면 i==2에서 계속 i++를 건너뛰어 영원히 무한 루프! for문은 continue 후에도 증감식(i++)을 실행합니다.' }
    );
  }

  function genMcqSwitchRule5() {
    return makeMcq(
      'dm_switch_rule', '5장 switch 문법 규칙',
      'C언어 switch문에 대한 설명 중 잘못된 것은?',
      [
        'switch(x)에서 x는 실수형(double, float) 변수도 사용할 수 있다.',
        'case 레이블 뒤에는 정수나 문자 상수만 올 수 있다.',
        '문자를 비교할 때는 case \'+\': 처럼 작은따옴표와 콜론(:)을 쓴다.',
        'break;가 없으면 아래 case 문장들까지 연속 실행된다.',
        'default: 는 생략할 수 있으며 보통 맨 아래에 작성한다.'
      ],
      [0],
      { exp: 'switch 조건식과 case 레이블에는 정수형(int, char 등)만 가능하며 실수형(float, double)은 컴파일 오류입니다!' }
    );
  }

  function genMcqHardLogic() {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const a = -randInt(1, 9);
      const b = pick([0, randInt(1, 7), -randInt(1, 5)]);
      const useAnd = randInt(0, 1) === 1;
      const useNot = randInt(0, 1) === 1;
      const op = useAnd ? '&&' : '||';
      const raw = useAnd ? ((a !== 0 && b !== 0) ? 1 : 0) : ((a !== 0 || b !== 0) ? 1 : 0);
      const ansVal = useNot ? (raw ? 0 : 1) : raw;
      const expr = useNot ? `!((${a}) ${op} (${b}))` : `(${a}) ${op} (${b})`;
      const choices = uniqueStrings(String(ansVal), ['0', '1', String(a), String(b), '-1', '컴파일 오류']);
      return makeMcq(
        'dm_hlogic_neg', '4장 논리 연산 (0만 거짓 · 음수도 참)',
        `다음 C 논리 수식의 평가 결과값은?  ${expr}`,
        choices, [choices.indexOf(String(ansVal))],
        { exp: `0만 거짓이고 음수(${a})도 참(1)! (${a})→1, (${b})→${b ? 1 : 0}, ${op}→${raw}${useNot ? `, !적용→${ansVal}` : ''}.` }
      );
    }
    if (mode === 1) {
      const x = pick([0, 1]), y0 = randInt(3, 8);
      const useAnd = randInt(0, 1) === 1;
      const op = useAnd ? '&&' : '||';
      const evalRight = useAnd ? (x !== 0) : (x === 0);
      const yFinal = evalRight ? y0 + 1 : y0;
      const condRes = useAnd ? ((x !== 0 && evalRight) ? 1 : 0) : ((x !== 0 || evalRight) ? 1 : 0);
      const ansStr = `${condRes} ${yFinal}`;
      const choices = uniqueStrings(ansStr, [
        `${condRes} ${evalRight ? y0 : y0 + 1}`,
        `${condRes ? 0 : 1} ${yFinal}`,
        `${condRes ? 0 : 1} ${y0}`,
        `1 ${y0 + 2}`,
        '컴파일 오류'
      ]);
      return makeMcq(
        'dm_hlogic_sc', '4~5장 논리 단락 평가 (Short-Circuit)',
        '다음 C 코드 실행 시 출력되는 결과는?',
        choices, [choices.indexOf(ansStr)],
        {
          code: `int x = ${x}, y = ${y0};\nint r = (x ${op} ++y);\nprintf("%d %d", r, y);`,
          exp: `${useAnd ? '&&는 앞이 0이면 뒤를 실행 X!' : '||는 앞이 1이면 뒤를 실행 X!'} → ${ansStr}`
        }
      );
    }
    const limAge = pick([28, 30, 32]), limToeic = pick([650, 700, 750, 800]);
    const age = randInt(limAge - 3, limAge + 3);
    const toeic = pick([limToeic - 100, limToeic - 50, limToeic, limToeic + 50, limToeic + 100]);
    const useAnd = randInt(0, 1) === 1, useNot = randInt(0, 1) === 1;
    const op = useAnd ? '&&' : '||';
    const c1 = age <= limAge, c2 = toeic >= limToeic;
    const raw = useAnd ? (c1 && c2 ? 1 : 0) : (c1 || c2 ? 1 : 0);
    const res = useNot ? (raw ? 0 : 1) : raw;
    const expr = useNot ? `!((age <= ${limAge}) ${op} (toeic >= ${limToeic}))` : `(age <= ${limAge}) ${op} (toeic >= ${limToeic})`;
    return makeMcq(
      'dm_hlogic_cond', '4~5장 복합 논리 조건식 평가',
      `int age = ${age}, toeic = ${toeic}; 일 때 출력값은?`,
      ['0', '1', `${c1 ? 1 : 0}${c2 ? 1 : 0}`, '-1', '컴파일 오류'], [res],
      {
        code: `printf("%d", ${expr});`,
        exp: `(${age}<=${limAge})=${c1 ? 1 : 0}, (${toeic}>=${limToeic})=${c2 ? 1 : 0} → ${op} 결과 ${raw}${useNot ? ` → !적용 ${res}` : ''}!`
      }
    );
  }

  function genMcqAsciiCalc() {
    if (randInt(0, 1) === 0) {
      const k = randInt(1, 8);
      const lowCode = 'a'.charCodeAt(0) + k;
      const upChar = String.fromCharCode(lowCode - 32);
      const ansStr = `${upChar} ${lowCode}`;
      const choices = uniqueStrings(ansStr, [
        `${String.fromCharCode(lowCode)} ${lowCode - 32}`,
        `${upChar} ${lowCode - 32}`,
        `${String.fromCharCode(lowCode + 1)} ${lowCode + 1}`,
        `${String.fromCharCode(lowCode - 31)} ${lowCode}`
      ]);
      return makeMcq(
        'dm_ascii_case', '3장 ASCII 코드 대소문자 변환',
        '아래 ASCII 코드 표를 참고해, 다음 코드의 출력 결과를 고르세요.',
        choices, [choices.indexOf(ansStr)],
        {
          code: `char c = 'a' + ${k};\nprintf("%c %d", c - 32, c);`,
          showAsciiTable: true,
          exp: `'a'(97)+${k}=${lowCode} → c-32=${lowCode - 32}('${upChar}'), c=%d로 ${lowCode}!`
        }
      );
    }
    const d1 = randInt(2, 7), d2 = randInt(1, 5);
    const cCode = '0'.charCodeAt(0) + d1;
    const sumVal = d1 + d2;
    const ansStr = `${cCode} ${sumVal}`;
    const choices = uniqueStrings(ansStr, [
      `${d1} ${sumVal}`,
      `${cCode} ${'0'.charCodeAt(0) + sumVal}`,
      `${cCode - 1} ${sumVal}`,
      `${d1} ${cCode + d2}`
    ]);
    return makeMcq(
      'dm_ascii_digit', '3장 ASCII 숫자 문자 연산',
      '아래 ASCII 코드 표를 참고해, 다음 코드의 출력 결과를 고르세요.',
      choices, [choices.indexOf(ansStr)],
      {
        code: `char ch = '${d1}';\nprintf("%d %d", ch, (ch - '0') + ${d2});`,
        showAsciiTable: true,
        exp: `'${d1}'의 ASCII 코드는 ${cCode}! (ch - '0') = ${d1}이므로 ${d1} + ${d2} = ${sumVal}!`
      }
    );
  }

  function genMcq2DInit5() {
    const rows = randInt(2, 4), cols = pick([3, 4, 5]);
    const nums = Array.from({ length: cols + 1 }, (_, i) => i + 1).join(', ');
    return makeMcq(
      'dm_arr2d_init5', '7장 2차원 배열 초기화 규칙',
      '다음 2차원 배열 초기화 문장 중 컴파일 오류("이니셜라이저가 너무 많음")가 발생하는 것은?',
      [
        `int a[${rows}][${cols}] = { ${nums} };`,
        `int a[${rows}][${cols}] = { { ${nums} } };`,
        `int a[${rows}][${cols}] = { {1, 2}, {3} };`,
        `int a[${rows}][${cols}] = { 0 };`,
        `int a[][${cols}] = { {1, 2}, {3, 4} };`
      ],
      [1],
      { exp: `안쪽 중괄호 { }는 "하나의 행"을 의미하므로 열 크기(${cols})보다 많은 ${cols + 1}개를 넣은 문장만 오류!` }
    );
  }

  function genMcqSizeof5() {
    const tp = pick([{ name: 'char', sz: 1 }, { name: 'short', sz: 2 }, { name: 'int', sz: 4 }, { name: 'double', sz: 8 }]);
    const mode = randInt(0, 2);
    if (mode === 0) {
      const r = randInt(2, 4), c = randInt(2, 5);
      const ansVal = tp.sz * r * c;
      const opts = uniqueInts(ansVal, [r * c, tp.sz * c, tp.sz * (r + c), ansVal * 2], 5);
      return makeMcq('dm_sizeof_2d5', '7장 2차원 배열 sizeof', `${tp.name} a[${r}][${c}]; 일 때 sizeof(a) 의 결과(바이트)는?`, opts.map(String), [opts.indexOf(ansVal)], { exp: `${tp.name}(${tp.sz}B) × ${r} × ${c} = ${ansVal}바이트!` });
    }
    if (mode === 1) {
      const n = randInt(3, 9), ansVal = tp.sz * n;
      const opts = uniqueInts(ansVal, [n, tp.sz, tp.sz + n, ansVal * 2], 5);
      return makeMcq('dm_sizeof_1d5', '7장 1차원 배열 sizeof', `${tp.name} a[${n}]; 일 때 sizeof(a) 의 결과(바이트)는?`, opts.map(String), [opts.indexOf(ansVal)], { exp: `${tp.name}(${tp.sz}B) × ${n} = ${ansVal}바이트!` });
    }
    const r = randInt(2, 4), c = randInt(3, 5), ansVal = tp.sz * c;
    const opts = uniqueInts(ansVal, [tp.sz * r * c, tp.sz * r, c, tp.sz], 5);
    return makeMcq('dm_sizeof_row5', '7장 2차원 배열 한 행 sizeof(a[0])', `${tp.name} a[${r}][${c}]; 일 때 sizeof(a[0]) 의 결과(바이트)는?`, opts.map(String), [opts.indexOf(ansVal)], { exp: `a[0]은 열 ${c}개짜리 1차원 배열! ${tp.sz} × ${c} = ${ansVal}바이트!` });
  }

  function genMcqNestedCount5() {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const n = randInt(4, 7), ansVal = (n * (n + 1)) / 2;
      const opts = uniqueInts(ansVal, [n * n, n * 2, ansVal - n, ansVal + n], 5);
      return makeMcq('dm_nested_tri5', '6장 삼각형 중첩 for 횟수', '다음 코드에서 printf("*"); 는 총 몇 번 실행되는가?', opts.map(x => `${x}번`), [opts.indexOf(ansVal)], { code: `for (int i = 1; i <= ${n}; i++) {\n    for (int j = 1; j <= i; j++) {\n        printf("*");\n    }\n}`, exp: `1+2+..+${n} = ${ansVal}번!` });
    }
    if (mode === 1) {
      const a = randInt(3, 8);
      let b = randInt(3, 8);
      if (b === a) b = (b % 6) + 3;
      const ansVal = a * b;
      const opts = uniqueInts(ansVal, [a + b, (a - 1) * b, a * (b + 1), ansVal - a], 5);
      return makeMcq('dm_nested_rect5', '6장 중첩 for 횟수', '다음 중첩 for문에서 printf("*"); 는 총 몇 번 실행되는가?', opts.map(x => `${x}번`), [opts.indexOf(ansVal)], { code: `for (int i = 1; i <= ${a}; i++) {\n    for (int k = 1; k <= ${b}; k++) {\n        printf("*");\n    }\n}`, exp: `${a} × ${b} = ${ansVal}번!` });
    }
    const outer = randInt(3, 5), stopJ = randInt(2, 4), ansVal = outer * (stopJ - 1);
    const opts = uniqueInts(ansVal, [outer * stopJ, outer * 5, stopJ - 1, ansVal + outer], 5);
    return makeMcq('dm_nested_brk5', '6장 break 포함 중첩 for 횟수', '다음 코드에서 printf("*"); 는 총 몇 번 실행되는가?', opts.map(x => `${x}번`), [opts.indexOf(ansVal)], { code: `for (int i = 1; i <= ${outer}; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j == ${stopJ}) break;\n        printf("*");\n    }\n}`, exp: `${outer} × ${stopJ - 1} = ${ansVal}번!` });
  }

  function genMcqLoopEnd5() {
    const start = pick([0, 1, 2]), step = pick([2, 3]), inclusive = randInt(0, 1) === 1;
    const limit = pick([9, 10, 11, 12, 13, 14]);
    let cnt = 0, i = start;
    while (inclusive ? i <= limit : i < limit) { cnt++; i += step; }
    const ansStr = `${cnt}회 / i=${i}`;
    const choices = uniqueStrings(ansStr, [`${cnt - 1}회 / i=${i}`, `${cnt}회 / i=${i - step}`, `${cnt + 1}회 / i=${i + step}`, `${cnt - 1}회 / i=${i - step}`, `${cnt + 1}회 / i=${i}`]);
    return makeMcq('dm_loop_end5', '6장 for 반복 횟수 & 종료 직후 i', `for (i = ${start}; i ${inclusive ? '<=' : '<'} ${limit}; i += ${step}) { }  반복 횟수와 종료 직후 i의 값은?`, choices, [choices.indexOf(ansStr)], { exp: `${cnt}회 실행 후 마지막 증감으로 i=${i}에서 조건이 거짓이 되어 탈출!` });
  }

  function genMcqOverflow5() {
    const mode = randInt(0, 3);
    if (mode === 0) return makeMcq('dm_ovf_ushort5', '3장 unsigned short 오버플로우', 'unsigned short u = 65535; u = u + 1; 실행 직후 u의 값은?', ['65536', '0', '-32768', '-1', '32767'], [1], { exp: 'unsigned short(2B) 범위는 0~65535! 넘치면 0!' });
    if (mode === 1) return makeMcq('dm_ovf_short5', '3장 short 오버플로우', 'short s = 32767; s = s + 1; 실행 직후 s의 값은?', ['32768', '0', '-32768', '-1', '65535'], [2], { exp: 'signed short(2B) 범위는 -32768~32767! 넘치면 -32768!' });
    if (mode === 2) return makeMcq('dm_ovf_char5', '3장 char 오버플로우', 'char c = 127; c = c + 1; 실행 후 printf("%d", c); 의 출력은?', ['128', '0', '-128', '-1', '255'], [2], { exp: 'signed char(1B) 범위는 -128~127! 넘치면 -128!' });
    return makeMcq('dm_ovf_uchar5', '3장 unsigned char 오버플로우', 'unsigned char c = 255; c = c + 1; 실행 후 printf("%d", c); 의 출력은?', ['256', '0', '-128', '-1', '127'], [1], { exp: 'unsigned char(1B) 범위는 0~255! 넘치면 0!' });
  }

  function genMcqSwap5() {
    return makeMcq('dm_swap5', '7장 배열 요소 교환 (swap)', '배열의 두 요소 list[i]와 list[least]를 교환하는 코드이다. 빈칸 (A), (B)에 알맞은 것은?', [
      '(A) list[i] = list[least];  (B) list[least] = temp;',
      '(A) list[least] = list[i];  (B) list[i] = temp;',
      '(A) list[i] = temp;  (B) list[least] = list[i];',
      '(A) list[least] = temp;  (B) list[i] = list[least];',
      '(A) temp = list[least];  (B) list[i] = temp;'
    ], [0], { code: `temp = list[i];\n(A);\n(B);`, exp: '① temp 보관 → ② list[i] = list[least] → ③ list[least] = temp!' });
  }

  function genMcqIdentMulti5() {
    const numInv = randInt(2, 3);
    const valids = uniqueSample(['_for_', 'for_while', 'score_1', '_total', 'sum2', 'my_val'], 5 - numInv);
    const invalids = uniqueSample(['2nd_val', 'my score', 'while', 'for', '9abc', 'my-score'], numInv);
    return makeMcq('dm_ident_multi5', '3장 식별자 규칙 ★5지선다 모두 고르세요', '[모두 고르세요] 다음 중 C언어 변수 이름으로 사용할 수 없는 것을 모두 고르세요.', [...valids, ...invalids], invalids.map((_, i) => valids.length + i), { multi: true, exp: `불가: ${invalids.join(', ')} / 가능: ${valids.join(', ')}.` });
  }

  function genMcqArrDeclMulti5() {
    const neg = -randInt(2, 9), dec = `${randInt(2, 7)}.${randInt(1, 9)}`;
    return makeMcq('dm_arrdecl_multi5', '7장 배열 선언 크기 ★5지선다 모두 고르세요', '[모두 고르세요] 다음 배열 선언 중 컴파일 오류가 나는 것을 모두 고르세요. (int size = 5; #define SIZE 10)', ['int s[size];', `int s[${neg}];`, `int s[${dec}];`, 'int s[SIZE];', 'int s[] = {1, 2, 3};'], [0, 1, 2], { multi: true, exp: '양의 정수 상수 또는 #define 기호 상수만 허용!' });
  }

  function genMcqInfLoopMulti5() {
    return makeMcq('dm_infloop_multi5', '6장 무한 루프 판별 ★5지선다 모두 고르세요', '[모두 고르세요] 다음 중 무한 루프가 되는 코드를 모두 고르세요.', ['for ( ; ; ) printf("A");', 'int i = 0; while (i < 5) { printf("A"); }', 'while (-1) { printf("A"); }', 'while (0) { printf("A"); }', 'for ( ; ; ) { break; }'], [0, 1, 2], { multi: true, exp: 'for(;;), 증감식 빠진 while, while(-1)은 무한 루프!' });
  }

  function genMcqExprMulti5() {
    const k = randInt(2, 9);
    return makeMcq('dm_expr_multi5', '4장 올바른 대입 수식 ★5지선다 모두 고르세요', '[모두 고르세요] int x = 1; int y = 2; 일 때, 올바른 C 수식이 아닌 것을 모두 고르세요.', [`${k * 10} = x + y`, 'x + y = y', 'x = y = 0', `(x >= y) + ${k}`, '(x == y)'], [0, 1], { multi: true, exp: '대입(=) 왼쪽에는 변수 1개만 올 수 있습니다!' });
  }

  const conceptBank5 = [
    { id: 'cb_compile', source: '1장 개발 과정', q: 'C 프로그램 개발 과정(편집 → 컴파일 → 링크 → 실행)에 대한 설명 중 잘못된 것은?', choices: ['문법 오류가 있어도 목적 파일(.obj)은 정상 생성된다.', '.c 소스 파일은 텍스트 파일이다.', '컴파일 후 기계어 목적 파일(.obj)이 생성된다.', '링크는 .obj와 라이브러리를 묶어 .exe를 만든다.', '.obj 파일은 단독 실행할 수 없다.'], answers: [0], exp: '문법 오류가 있으면 컴파일 실패로 .obj가 생성되지 않습니다!' },
    { id: 'cb_main', source: '2장 프로그램 구조', q: 'C언어 기초 문법에 대한 설명 중 잘못된 것은?', choices: ['실행 시작점은 #include <stdio.h> 지시자이다.', '가장 먼저 실행되는 함수는 main() 함수이다.', '중괄호 { }로 묶은 것을 블록이라 한다.', '변수는 사용 전 반드시 먼저 선언해야 한다.', '일반 문장은 세미콜론(;)으로 끝난다.'], answers: [0], exp: '실행 시작점은 반드시 main() 함수입니다!' },
    { id: 'cb_define', source: '3장 기호 상수 #define', q: '기호 상수(#define)에 대한 설명 중 잘못된 것은?', choices: ['#define PI = 3.14 처럼 등호(=)를 반드시 써야 한다.', '#define 문장 끝에 세미콜론(;)을 붙이지 않는다.', '#define은 보통 main 함수 밖에 작성한다.', '#define 상수는 배열 크기로 쓸 수 있다.', '전처리기가 이름을 값으로 단순 치환한다.'], answers: [0], exp: '#define에는 등호(=)와 세미콜론(;)을 쓰지 않습니다!' },
    { id: 'cb_printf_dbl', source: '4장 형식 지정자 불일치', q: 'printf("%d", 3.4); 문장을 실행했을 때 발생하는 결과는?', choices: ['쓰레기값이 출력된다.', '3 (자동 버림)', '3.4 (그대로 출력)', '4 (반올림)', '0 (초기화 값)'], answers: [0], exp: '3.4는 double이므로 %d와 타입 불일치 → 쓰레기값!' },
    { id: 'cb_trunc_round', source: '4장 절삭 vs 반올림', q: '(int)3.46789 와 printf("%.2lf", 3.46789) 의 차이를 바르게 설명한 것은?', choices: ['(int)는 절삭(3), %.2lf는 반올림(3.47)', '둘 다 반올림: 3 / 3.47', '둘 다 절삭: 3 / 3.46', '(int)는 반올림(3), %.2lf는 절삭(3.46)', '(int)는 올림(4), %.2lf는 반올림(3.47)'], answers: [0], exp: '형변환은 절삭, %.2lf 출력은 반올림!' },
    { id: 'cb_fmt_pair', source: '3장 실수 형식 지정자', q: 'float과 double 변수를 입출력할 때 정석 형식 지정자 짝꿍은?', choices: ['float → %f, double → %lf', 'float → %lf, double → %f', 'float → %f, double → %d', 'float → %d, double → %lf', 'float → %c, double → %lf'], answers: [0], exp: 'float=%f, double=%lf!' },
    { id: 'cb_while_do', source: '6장 while vs do-while', q: 'int n = 0; 일 때 while(n > 0)과 do-while(n > 0);의 최소 실행 횟수는?', choices: ['while 0회, do-while 1회', '둘 다 0회', '둘 다 1회', 'while 1회, do-while 0회', 'while 0회, do-while 무한회'], answers: [0], exp: 'do-while은 무조건 최소 1회 실행!' },
    { id: 'cb_do_semi', source: '6장 do-while 문법', q: 'do-while 문법에서 반드시 세미콜론(;)을 붙여야 하는 위치는?', choices: ['} while (조건식); 끝', 'do; 바로 뒤', 'do { 중괄호 앞', '조건식 괄호 안', '어디에도 붙이지 않는다'], answers: [0], exp: '} while (조건식); 끝에 세미콜론 필수!' },
    { id: 'cb_scanf_arr', source: '7장 배열과 scanf', q: '1차원 배열에 대한 설명 중 잘못된 것은?', choices: ['정수 요소 입력 시 scanf("%d", scores[i]); 처럼 &를 생략한다.', '초기값 부족분은 0으로 채워진다.', '초기값이 크기보다 많으면 컴파일 오류다.', '미초기화 지역 배열에는 쓰레기값이 들어 있다.', '문자열 %s 입력 시 배열명 앞에 &를 생략한다.'], answers: [0], exp: '개별 정수 요소 scores[i]에는 &가 필수!' },
    { id: 'cb_getchar', source: '3장 입력 버퍼', q: '숫자 scanf("%d", &n); 직후 문자 scanf("%c", &c);를 쓸 때 \'\\n\'을 비우는 함수는?', choices: ['getchar()', 'printf()', 'sizeof()', 'return 0', 'flush()'], answers: [0], exp: 'getchar()로 입력 버퍼의 줄바꿈을 제거!' },
    { id: 'cb_oob', source: '7장 인덱스 범위 초과', q: '원소 n개인 배열 int a[n]; 에서 인덱스 범위와 a[n] 접근 시 현상으로 옳은 것은?', choices: ['0 ~ n-1, 범위 초과 시 컴파일러가 검사하지 않아 위험한 오류 가능', '1 ~ n, 범위 초과 시 오류 없음', '0 ~ n, 범위 초과 시 자동 0 반환', '0 ~ n-1, 컴파일러가 항상 막아줌', '-1 ~ n-2, 첫 원소 반환'], answers: [0], exp: '인덱스는 0~n-1이며 C는 범위 초과를 검사하지 않습니다!' }
  ];

  // ---------- 35 Procedural Output-Tracing Generators (Varied & Hard!) ----------
  function trComplexPrecLogic() {
    const a = pick([0, 1, 2]), b = randInt(2, 4), c = randInt(2, 5), d = randInt(4, 14);
    const p = pick([0, 1]), q = pick([0, 1]), r = pick([0, 1]);
    const res1 = ((a === 0 ? 1 : 0) + b * c > d) ? 1 : 0;
    const res2 = (p !== 0 || (q !== 0 && r === 0)) ? 1 : 0;
    return makeTrace('dt_hprec_cplx', '4~5장 복합 우선순위 (!, *, +, >, &&, ||)', '복합 연산자 우선순위 출력값',
      `#include <stdio.h>\nint main(void) {\n    printf("%d %d", !${a} + ${b} * ${c} > ${d}, ${p} || ${q} && !${r});\n    return 0;\n}`,
      `${res1} ${res2}`, '단항(!) > 산술(* > +) > 관계(>) > && > || !',
      [`앞식: ${res1}`, `뒷식: ${res2}`], { cats: ['weak', 'ch5'] });
  }

  function trRelEqPrec() {
    const a = pick([0, 1]), b = randInt(1, 5), c = randInt(2, 6);
    const r1 = (a === (b < c ? 1 : 0)) ? 1 : 0;
    const r2 = ((a === b ? 1 : 0) < c) ? 1 : 0;
    return makeTrace('dt_rel_eq_prec', '4장 관계(<) vs 동등(==) 우선순위', '괄호 유무에 따른 == 와 < 조합',
      `#include <stdio.h>\nint main(void) {\n    printf("%d %d", ${a} == ${b} < ${c}, (${a} == ${b}) < ${c});\n    return 0;\n}`,
      `${r1} ${r2}`, '관계(<)가 동등(==)보다 먼저 계산됩니다!',
      [`${a} == (${b} < ${c}) → ${r1}`, `(${a} == ${b}) < ${c} → ${r2}`]);
  }

  function trDivModChain() {
    const a = randInt(17, 41), b = randInt(4, 9), c = randInt(2, 4);
    const d = randInt(2, 5), e = randInt(3, 8), f = randInt(1, 4);
    const s1 = a % b;
    const s2 = Math.trunc(s1 / c);
    const s3 = d * (e - f);
    const y = s2 + s3;
    return makeTrace('dt_divmod_chain', '4장 우선순위 & 좌결합 (강의 핵심 예제형)', 'a % b / c + d * (e - f) 추적',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b}, c = ${c};\n    int d = ${d}, e = ${e}, f = ${f};\n    int y = a % b / c + d * (e - f);\n    printf("%d", y);\n    return 0;\n}`,
      `${y}`, '괄호 → %와 / 좌결합 → * → + 순서!',
      [`(e-f)=${e - f}`, `${a}%${b}=${s1} → ${s1}/${c}=${s2}`, `${d}*${e - f}=${s3} → 합=${y}`]);
  }

  function trAssignChainMixed() {
    const k = randInt(2, 4);
    const b = k * (k - 1);
    const a = k + b;
    return makeTrace('dt_assign_chain', '4장 연쇄·우결합 복합 대입', 'a = b = c = k; a += b *= c - 1;',
      `#include <stdio.h>\nint main(void) {\n    int a, b, c;\n    a = b = c = ${k};\n    a += b *= c - 1;\n    printf("%d %d %d", a, b, c);\n    return 0;\n}`,
      `${a} ${b} ${k}`, '오른쪽부터 b *= (c - 1) 먼저 계산한 뒤 a += b!',
      [`시작: a=b=c=${k}`, `b *= ${k - 1} → b=${b}`, `a += ${b} → a=${a} → ${a} ${b} ${k}`]);
  }

  function trShortCircuit() {
    const x = pick([0, 1]), y0 = randInt(2, 8), useAnd = randInt(0, 1) === 1;
    const op = useAnd ? '&&' : '||';
    const evalRight = useAnd ? (x !== 0) : (x === 0);
    const y1 = evalRight ? y0 + 1 : y0;
    const cond = useAnd ? ((x !== 0 && evalRight) ? 1 : 0) : ((x !== 0 || evalRight) ? 1 : 0);
    return makeTrace('dt_short_circuit', '4~5장 논리 단락 평가', '단락 평가(&&/||)와 증감 연산자 부작용',
      `#include <stdio.h>\nint main(void) {\n    int x = ${x}, y = ${y0};\n    int r = (x ${op} ++y);\n    printf("%d %d", r, y);\n    return 0;\n}`,
      `${cond} ${y1}`, '앞에서 결과가 확정되면 ++y는 건너뜁니다!',
      [evalRight ? `++y 실행됨 → y=${y1}` : `++y 건너뜀 → y=${y1}`, `출력: ${cond} ${y1}`], { cats: ['weak', 'ch5'] });
  }

  function trLogicKiller() {
    const a = randInt(2, 8), b = pick([a, a + randInt(1, 4), a - randInt(1, 4)]);
    const useAnd = randInt(0, 1) === 1, useNot = randInt(0, 1) === 1;
    const op = useAnd ? '&&' : '||';
    const left = randInt(0, 1) === 0 ? -a * 3 : a - a;
    const right = a - b;
    const leftExpr = left === 0 ? `(a - ${a})` : `(-a * 3)`;
    const raw = useAnd ? ((left !== 0 && right !== 0) ? 1 : 0) : ((left !== 0 || right !== 0) ? 1 : 0);
    const ans = useNot ? (raw ? 0 : 1) : raw;
    const expr = useNot ? `!(${leftExpr} ${op} (a - b))` : `${leftExpr} ${op} (a - b)`;
    return makeTrace('dt_logic_killer', '4장 복합 논리 수식 (음수=참, 0=거짓)', '복합 논리 연산자 (!, &&, ||) 추적',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%d", ${expr});\n    return 0;\n}`,
      `${ans}`, '0만 거짓, 음수도 참(1)!', [`left=${left}`, `right=${right}`, `결과=${ans}`], { cats: ['weak', 'ch14'] });
  }

  function trIncDec() {
    const a0 = randInt(3, 9), b0 = randInt(3, 9), flip = randInt(0, 1) === 1;
    if (flip) {
      const a1 = a0 - 1, r = a1 + b0, b1 = b0 + 1;
      return makeTrace('dt_inc_dec', '4장 전위/후위 증감 (--a + b++)', '--a + b++ 수식 및 최종 변수값',
        `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b = ${b0};\n    int r = --a + b++;\n    printf("%d %d %d", a, b, r);\n    return 0;\n}`,
        `${a1} ${b1} ${r}`, '식 계산 후 최종 a, b 값을 꼭 반영하세요!',
        [`a=${a1}, b=${b1}, r=${r}`]);
    }
    const a1 = a0 + 1, r = a1 + b0, b1 = b0 - 1;
    return makeTrace('dt_inc_dec', '4장 전위/후위 증감 (++a + b--)', '++a + b-- 수식 및 최종 변수값',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a0}, b = ${b0};\n    int r = ++a + b--;\n    printf("%d %d %d", a, b, r);\n    return 0;\n}`,
      `${a1} ${b1} ${r}`, '식 계산 후 최종 a, b 값을 꼭 반영하세요!',
      [`a=${a1}, b=${b1}, r=${r}`]);
  }

  function trCastParen() {
    if (randInt(0, 1) === 0) {
      const a = pick([5, 7, 9, 11, 13, 15]), b = pick([2, 4]);
      const v1 = Math.trunc(a / b).toFixed(2), v2 = (a / b).toFixed(2);
      return makeTrace('dt_cast_div', '4장 명시적 형변환 괄호', '(double)(a / b) vs (double)a / b',
        `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%.2lf %.2lf", (double)(a / b), (double)a / b);\n    return 0;\n}`,
        `${v1} ${v2}`, '괄호 안 정수 나눗셈이 먼저 끝나는지 확인!', [`${v1} ${v2}`]);
    }
    const base = randInt(3, 9), x = `${base}.${pick([2, 4, 6, 8])}`;
    const v1 = Math.trunc(base / 2), v2 = Math.trunc(Number(x) / 2);
    return makeTrace('dt_cast_intdiv', '4장 (int) 단항 형변환 우선순위', '(int)x / 2 vs (int)(x / 2)',
      `#include <stdio.h>\nint main(void) {\n    double x = ${x};\n    printf("%d %d", (int)x / 2, (int)(x / 2));\n    return 0;\n}`,
      `${v1} ${v2}`, '(int)x는 정수이므로 정수 나눗셈!', [`${v1} ${v2}`]);
  }

  function trDoubleRound() {
    const [a, b] = pick([[5, 3], [7, 3], [10, 3], [5, 6], [7, 6], [11, 6], [8, 3], [13, 3]]);
    const iDiv = Math.trunc(a / b), f1 = (a / b).toFixed(1), f2 = (a / b).toFixed(2);
    return makeTrace('dt_dbl_round', '4장 정수 나눗셈 vs %.1lf / %.2lf 반올림', '나눗셈 절삭 및 실수 반올림 출력',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    printf("%d\\n%.1lf\\n%.2lf", a / b, (double)a / b, (double)a / b);\n    return 0;\n}`,
      `${iDiv}\n${f1}\n${f2}`, '정수 나눗셈 버림, %.1lf / %.2lf 반올림!', [`${iDiv}`, f1, f2]);
  }

  function trCharOverflowWrap() {
    if (randInt(0, 1) === 0) {
      const start = pick([32765, 32766, 32767]);
      const add = randInt(2, 4);
      const wrapped = ((start + add + 32768) % 65536) - 32768;
      return makeTrace('dt_ovf_short_wrap', '3장 short 다중 오버플로우', 'short 오버플로우 순환 값',
        `#include <stdio.h>\nint main(void) {\n    short s = ${start};\n    s = (short)(s + ${add});\n    printf("%d", s);\n    return 0;\n}`,
        `${wrapped}`, 'short 범위(-32768 ~ 32767)에서 넘친 만큼 최솟값부터 다시 셉니다!',
        [`${start} + ${add} = ${start + add}`, `32767 다음 -32768부터 이어 세면 ${wrapped}`]);
    }
    const start = pick([125, 126, 127]);
    const add = randInt(2, 4);
    const wrapped = ((start + add + 128) % 256) - 128;
    return makeTrace('dt_ovf_char_wrap', '3장 char 다중 오버플로우', 'char 오버플로우 순환 값',
      `#include <stdio.h>\nint main(void) {\n    char c = ${start};\n    c = (char)(c + ${add});\n    printf("%d", c);\n    return 0;\n}`,
      `${wrapped}`, 'char 범위(-128 ~ 127)에서 넘친 만큼 최솟값부터 다시 셉니다!',
      [`${start} + ${add} = ${start + add}`, `127 다음 -128부터 이어 세면 ${wrapped}`]);
  }

  function trAsciiCalc() {
    if (randInt(0, 1) === 0) {
      const k = randInt(1, 6), lowCode = 97 + k, upChar = String.fromCharCode(lowCode - 32);
      return makeTrace('dt_ascii_case', '3장 ASCII 표 기반 대소문자 변환', 'ASCII 코드 변환 및 숫자 출력',
        `#include <stdio.h>\nint main(void) {\n    char c = 'a' + ${k};\n    printf("%c%d", c - 32, c - 'a');\n    return 0;\n}`,
        `${upChar}${k}`, 'ASCII 코드 표로 대소문자 간격(32)을 계산하세요!',
        [`c=${lowCode}`, `c-32='${upChar}', c-'a'=${k}`], { showAsciiTable: true });
    }
    const base = pick(['A', 'a']), baseCode = base.charCodeAt(0);
    const d1 = randInt(1, 5), d2 = randInt(1, 5);
    const ch = String.fromCharCode(baseCode + d1), num = baseCode + d2;
    return makeTrace('dt_ascii', '3장 ASCII 표 기반 %c%d 출력', 'ASCII 표 기반 공백 없는 출력',
      `#include <stdio.h>\nint main(void) {\n    char c = '${base}';\n    printf("%c%d", c + ${d1}, c + ${d2});\n    return 0;\n}`,
      `${ch}${num}`, 'ASCII 표 참고: %c는 문자, %d는 숫자!',
      [`${ch}`, `${num}`], { showAsciiTable: true });
  }

  function trEscapeMulti() {
    const mode = randInt(0, 3);
    if (mode === 0) {
      const [c1, c2, c3] = uniqueSample(['A', 'B', 'C', 'D', 'X', 'Y', 'Z', 'K', 'P'], 3);
      return makeTrace('dt_esc_lead', '3장 이스케이프 (앞 줄바꿈 + \\\\ + %%)', '이스케이프 시퀀스 출력 추적',
        `#include <stdio.h>\nint main(void) {\n    printf("\\n\\n${c1}\\\\${c2}%%${c3}");\n    return 0;\n}`,
        `\n\n${c1}\\${c2}%${c3}`, '따옴표 안 이스케이프 문자를 1글자씩 정확히 해석하세요!',
        [`맨 앞 빈 줄 2개`, `3행: ${c1}\\${c2}%${c3}`], { preserveLeadingNewlines: true });
    }
    if (mode === 1) {
      const dir = pick(['C', 'D', 'E']), name = pick(['Lab', 'App', 'Test']), k = randInt(10, 99);
      return makeTrace('dt_esc_quote', '3장 이스케이프 (\\" 와 \\\\\\\\ 와 %%)', '경로·큰따옴표 이스케이프 출력',
        `#include <stdio.h>\nint main(void) {\n    printf("\\"${dir}:\\\\\\\\${name}\\"\\n%%d=%d", ${k});\n    return 0;\n}`,
        `"${dir}:\\\\${name}"\n%d=${k}`, '\\"는 큰따옴표 1개, \\\\\\\\는 역슬래시 2개, %%d는 %d!',
        [`1행: "${dir}:\\\\${name}"`, `2행: %d=${k}`]);
    }
    if (mode === 2) {
      const w1 = pick(['Hi', 'Go', 'No']), w2 = pick(['End', 'Run', 'Yes']), k = randInt(1, 9);
      return makeTrace('dt_esc_nonl', '2~3장 줄바꿈 없는 연속 printf + \\\\', '연속 printf 이스케이프 출력',
        `#include <stdio.h>\nint main(void) {\n    printf("${w1}\\\\");\n    printf("${w2}\\n");\n    printf("%%=%d", ${k});\n    return 0;\n}`,
        `${w1}\\${w2}\n%=${k}`, '\\n이 없으면 다음 printf가 바로 옆에 붙습니다!',
        [`1행: ${w1}\\${w2}`, `2행: %=${k}`]);
    }
    const k = randInt(2, 9), m = randInt(1, 8);
    return makeTrace('dt_esc_pct', '3~4장 %%d=%d 및 \\\\=%d 출력', '서식 문자와 일반 문자 혼합 출력',
      `#include <stdio.h>\nint main(void) {\n    printf("%%d=%d\\n", ${k});\n    printf("\\\\\\\\=%d", ${m});\n    return 0;\n}`,
      `%d=${k}\n\\\\=${m}`, '%%는 %, \\\\\\\\는 \\\\ 그대로 출력됩니다!',
      [`1행: %d=${k}`, `2행: \\\\=${m}`]);
  }

  function trTernaryNested() {
    const a = randInt(2, 9), b = randInt(2, 9), c = randInt(2, 7), d = randInt(2, 5);
    const res = a > b ? (b > c ? a + 1 : b + c) : b * d;
    return makeTrace('dt_ternary_nest', '5장 중첩 삼항 연산자 (?:)', '중첩 삼항 연산자 출력값',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b}, c = ${c};\n    printf("%d", (a > b) ? (b > c ? a + 1 : b + c) : b * ${d});\n    return 0;\n}`,
      `${res}`, '바깥 조건부터 참/거짓 판별 후 안쪽 식을 계산!', [`결과: ${res}`], { cats: ['weak', 'ch5'] });
  }

  function trDanglingElse() {
    const a = pick([-2, 3]), b = pick([-1, 4]);
    let out = '';
    if (a > 0) { if (b > 0) out += 'A'; else out += 'B'; }
    out += 'C';
    return makeTrace('dt_dangling_else', '5장 dangling else (가장 가까운 if)', '중괄호 없는 중첩 if-else 출력',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b};\n    if (a > 0)\n        if (b > 0)\n            printf("A");\n    else\n        printf("B");\n    printf("C");\n    return 0;\n}`,
      out, 'else는 가장 가까운 안쪽 if와 짝입니다!', [`출력: ${out}`], { cats: ['weak', 'ch5'] });
  }

  function trMultiIf() {
    const score = pick([85, 92, 95]);
    if (randInt(0, 1) === 0) {
      let g = 'F';
      if (score >= 90) g = 'A';
      if (score >= 80) g = 'B';
      if (score >= 70) g = 'C';
      return makeTrace('dt_multi_if_var', '5장 독립 if 연속 실행 (덮어쓰기)', '독립 if문 연속 대입 결과',
        `#include <stdio.h>\nint main(void) {\n    int score = ${score};\n    char grade = 'F';\n    if (score >= 90) grade = 'A';\n    if (score >= 80) grade = 'B';\n    if (score >= 70) grade = 'C';\n    printf("%c", grade);\n    return 0;\n}`,
        g, '독립 if문이므로 위에서 아래로 전부 실행!', [`최종 grade=${g}`], { cats: ['weak', 'ch5'] });
    }
    let out = '';
    if (score >= 90) out += 'A';
    if (score >= 80) out += 'B';
    if (score >= 70) out += 'C';
    return makeTrace('dt_multi_if_prt', '5장 독립 if 연속 printf', '독립 if문 연속 출력 결과',
      `#include <stdio.h>\nint main(void) {\n    int score = ${score};\n    if (score >= 90) printf("A");\n    if (score >= 80) printf("B");\n    if (score >= 70) printf("C");\n    return 0;\n}`,
      out, 'else if가 없으므로 참인 모든 printf가 실행됩니다!', [`출력: ${out}`], { cats: ['weak', 'ch5'] });
  }

  function trIfElseIfLoop() {
    const vals = shuffleArr([-randInt(1, 5), 0, randInt(1, 6)]);
    const chs = vals.map(n => n === 0 ? 'A' : (n > 0 ? 'B' : 'C')).join('');
    return makeTrace('dt_ifelse_loop', '5장 배열 + if/else if/else 추적', '배열 원소별 if-else if 분기 출력',
      `#include <stdio.h>\nint main(void) {\n    int arr[3] = {${vals.join(', ')}};\n    for (int i = 0; i < 3; i++) {\n        if (arr[i] == 0) printf("A");\n        else if (arr[i] > 0) printf("B");\n        else printf("C");\n    }\n    return 0;\n}`,
      chs, '0→A, 양수→B, 음수→C! 3개를 순서대로 붙여서 적으세요!',
      vals.map((v, i) => `i=${i} (${v}) → ${chs[i]}`), { cats: ['weak', 'ch5'] });
  }

  function trAssignInIf() {
    const init = randInt(5, 15), val = pick([0, randInt(1, 7)]);
    const out = val ? `A${val}` : `B${val}`;
    return makeTrace('dt_assign_if', '5장 조건식 안 대입(=) vs 비교(==)', 'if (x = val) 실행 결과',
      `#include <stdio.h>\nint main(void) {\n    int x = ${init};\n    if (x = ${val})\n        printf("A");\n    else\n        printf("B");\n    printf("%d", x);\n    return 0;\n}`,
      out, '==가 아니라 =입니다! 대입된 값이 조건이 됩니다!', [`출력: ${out}`], { cats: ['weak', 'ch5'] });
  }

  function trSwitchExprFall() {
    const x = randInt(3, 11), n = x % 3;
    const a0 = randInt(1, 4) * 10, a1 = randInt(2, 6), a2 = randInt(3, 8), brk1 = randInt(0, 1) === 1;
    let sum = 0;
    const tr = [`${x}%3=${n}`];
    if (n === 0) { sum += a0; tr.push(`case 0: ${sum}`); }
    if (n <= 1) { sum += a1; tr.push(`case 1: ${sum}${brk1 ? ' (break)' : ''}`); }
    if (!brk1 || n === 2) { sum += a2; tr.push(`default: ${sum}`); }
    return makeTrace('dt_switch_fall', '5장 switch(수식) + break 유무', 'switch 분기 누적값',
      `#include <stdio.h>\nint main(void) {\n    int x = ${x}, sum = 0;\n    switch (x % 3) {\n        case 0: sum += ${a0};\n        case 1: sum += ${a1};${brk1 ? ' break;' : ''}\n        default: sum += ${a2};\n    }\n    printf("%d", sum);\n    return 0;\n}`,
      `${sum}`, 'break 유무를 꼭 확인하세요!', tr, { cats: ['weak', 'ch5'] });
  }

  function trSwitchChar() {
    const op = pick(['+', '-', '*']);
    const a = randInt(5, 9), b = randInt(2, 4);
    const hasBreak = randInt(0, 1) === 1;
    let res = 0;
    const tr = [`op = '${op}'`];
    if (op === '+') { res += a + b; tr.push(`case '+': res=${res}${hasBreak ? ' (break)' : ''}`); }
    if (op === '-' || (op === '+' && !hasBreak)) { res += a - b; tr.push(`case '-': res=${res}${hasBreak ? ' (break)' : ''}`); }
    if (op === '*' || !hasBreak) { res += a * b; tr.push(`default: res=${res}`); }
    return makeTrace('dt_switch_char', '5장 switch(char op) 계산기 변형', '문자 switch 실행 결과',
      `#include <stdio.h>\nint main(void) {\n    int a = ${a}, b = ${b}, res = 0;\n    char op = '${op}';\n    switch (op) {\n        case '+': res += a + b;${hasBreak ? ' break;' : ''}\n        case '-': res += a - b;${hasBreak ? ' break;' : ''}\n        default: res += a * b;\n    }\n    printf("%d", res);\n    return 0;\n}`,
      `${res}`, 'case와 break를 끝까지 따라가세요!', tr, { cats: ['weak', 'ch5'] });
  }

  function trWhileDoWhile() {
    const step = randInt(2, 5);
    return makeTrace('dt_while_do', '6장 while vs do-while (n=0)', '조건 거짓 시 while과 do-while 비교',
      `#include <stdio.h>\nint main(void) {\n    int n = 0;\n    while (n > 0) {\n        n -= ${step};\n    }\n    printf("W:%d\\n", n);\n    do {\n        n -= ${step};\n    } while (n > 0);\n    printf("D:%d", n);\n    return 0;\n}`,
      `W:0\nD:-${step}`, '콜론(:)과 while(0회)/do-while(1회) 차이를 확인!', [`W:0`, `D:-${step}`], { cats: ['weak', 'ch6'] });
  }

  function trWhilePrePost() {
    const n = randInt(3, 5), isPost = randInt(0, 1) === 1;
    let i = 0;
    const printed = [];
    if (isPost) { while (i++ < n) printed.push(i); }
    else { while (++i < n) printed.push(i); }
    return makeTrace('dt_while_pp', '6장 while(i++ < N) vs while(++i < N)', '증감 조건식 while 출력 및 최종 i',
      `#include <stdio.h>\nint main(void) {\n    int i = 0;\n    while (${isPost ? 'i++' : '++i'} < ${n})\n        printf("%d ", i);\n    printf("\\n%d", i);\n    return 0;\n}`,
      `${printed.join(' ')}\n${i}`, '탈출 직전 마지막 증감 실행 여부를 확인!', [`${printed.join(' ')}`, `${i}`], { cats: ['weak', 'ch6'] });
  }

  function trWhileDigitSum() {
    const d1 = randInt(1, 5), d2 = randInt(0, 9), d3 = randInt(1, 9);
    let n = d1 * 100 + d2 * 10 + d3;
    const orig = n;
    let sum = 0, cnt = 0;
    while (n > 0) { sum += n % 10; n = Math.trunc(n / 10); cnt++; }
    return makeTrace('dt_while_digit', '6장 while 자릿수 분해 (Lab)', '각 자릿수 합과 자릿수 출력',
      `#include <stdio.h>\nint main(void) {\n    int n = ${orig}, sum = 0, cnt = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n        cnt++;\n    }\n    printf("%d %d", sum, cnt);\n    return 0;\n}`,
      `${sum} ${cnt}`, '% 10은 마지막 자리 추출, / 10은 마지막 자리 제거!', [`자릿수: ${d1},${d2},${d3} → 합=${sum}, 개수=${cnt}`], { cats: ['weak', 'ch6'] });
  }

  function trDoWhileMenuTrace() {
    const seq = [pick([0, 4, 5]), pick([6, 9, -1]), pick([1, 2, 3])];
    let idx = 0, cnt = 0, x;
    do { x = seq[idx++]; cnt++; } while (x < 1 || x > 3);
    return makeTrace('dt_dowhile_menu', '6장 do-while 입력 검증 (배열 시뮬레이션)', 'do-while 반복 횟수와 선택 값',
      `#include <stdio.h>\nint main(void) {\n    int in[3] = {${seq.join(', ')}};\n    int i = 0, cnt = 0, x;\n    do {\n        x = in[i++];\n        cnt++;\n    } while (x < 1 || x > 3);\n    printf("%d %d", cnt, x);\n    return 0;\n}`,
      `${cnt} ${x}`, 'x가 1~3 사이 값이 나올 때까지 계속 반복합니다!', [`시도 ${cnt}회 후 x=${x}에서 탈출`], { cats: ['weak', 'ch6'] });
  }

  function trForSemiOrNormal() {
    const mode = randInt(0, 2);
    const n = randInt(4, 8);
    if (mode === 0) {
      const fin = n + 1;
      return makeTrace('dt_for_semi_yes', '6장 for문 끝 기호 주의', 'for문 누적합 및 종료 후 i',
        `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= ${n}; i++);\n        sum += i;\n    printf("%d %d", i, sum);\n    return 0;\n}`,
        `${fin} ${fin}`, 'for 괄호 끝을 유심히 보세요!', [`세미콜론 공회전 후 i=${fin}, sum=${fin}`], { cats: ['weak', 'ch6'] });
    }
    if (mode === 1) {
      let sum = 0;
      for (let i = 1; i <= n; i++) sum += i;
      return makeTrace('dt_for_semi_no', '6장 정상 for문 누적합', 'for문 누적합 및 종료 후 i',
        `#include <stdio.h>\nint main(void) {\n    int i, sum = 0;\n    for (i = 1; i <= ${n}; i++)\n        sum += i;\n    printf("%d %d", i, sum);\n    return 0;\n}`,
        `${n + 1} ${sum}`, '세미콜론 유무를 직접 눈으로 판별하세요!', [`정상 누적 → i=${n + 1}, sum=${sum}`], { cats: ['weak', 'ch6'] });
    }
    const x = randInt(2, 8);
    return makeTrace('dt_if_semi', '5장 if문 끝 기호 주의', '조건문 실행 결과',
      `#include <stdio.h>\nint main(void) {\n    int x = ${x};\n    if (x > 10);\n        printf("A");\n    printf("B");\n    return 0;\n}`,
      'AB', 'if 조건 괄호 뒤에 무엇이 있는지 끝까지 확인하세요!', [`if 끝 ; 때문에 "A"도 무조건 실행 → AB`], { cats: ['weak', 'ch5'] });
  }

  function trForTwoVars() {
    const n = pick([6, 7, 8, 9]);
    let i = 0, j = n, sum = 0;
    for (; i < j; i++, j--) sum += i + j;
    return makeTrace('dt_for_2var', '6장 이중 변수 for (i++, j--)', '두 변수 동시 변화 for문 추적',
      `#include <stdio.h>\nint main(void) {\n    int i, j, sum = 0;\n    for (i = 0, j = ${n}; i < j; i++, j--)\n        sum += i + j;\n    printf("%d %d %d", i, j, sum);\n    return 0;\n}`,
      `${i} ${j} ${sum}`, 'i와 j를 매 회차 함께 적으세요!', [`i=${i}, j=${j}, sum=${sum}`], { cats: ['weak', 'ch6'] });
  }

  function trFactZeroOrOne() {
    const n = randInt(3, 4), fInit = pick([0, 1]);
    let sum = 0, fact = fInit;
    for (let i = 1; i <= n; i++) { sum += i; fact *= i; }
    return makeTrace('dt_fact_init', '6장 누적 초기값 (sum, fact)', '초기값 확인 후 sum과 fact 출력',
      `#include <stdio.h>\nint main(void) {\n    int sum = 0, fact = ${fInit};\n    for (int i = 1; i <= ${n}; i++) {\n        sum += i;\n        fact *= i;\n    }\n    printf("%d %d", sum, fact);\n    return 0;\n}`,
      `${sum} ${fact}`, 'fact 초기값이 0인지 1인지 꼭 확인!', [`sum=${sum}, fact=${fact}`], { cats: ['weak', 'ch6'] });
  }

  function trContBreak() {
    const m = pick([2, 3]), stop = pick([5, 7, 8, 9]);
    const out = [];
    for (let i = 1; i <= 10; i++) {
      if (i % m === 0) continue;
      if (i > stop) break;
      out.push(i);
    }
    return makeTrace('dt_cont_break', '6장 continue + break 동시 등장', 'for문 내 continue와 break 추적',
      `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 10; i++) {\n        if (i % ${m} == 0) continue;\n        if (i > ${stop}) break;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
      out.join('\n'), 'continue는 건너뛰기, break는 완전 탈출!', [`출력: ${out.join(' ')}`], { cats: ['weak', 'ch6'] });
  }

  function trForReverseNested() {
    const outer = 2, startJ = pick([3, 4]);
    const lines = [];
    for (let i = 1; i <= outer; i++) {
      for (let j = startJ; j >= 1; j--) lines.push(`${i}*${j}=${i * j}`);
    }
    return makeTrace('dt_rev_nested', '6장 감소형 중첩 for (중간점검)', '바깥 증가 × 안쪽 감소 출력',
      `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= ${outer}; i++)\n        for (int j = ${startJ}; j >= 1; j--)\n            printf("%d*%d=%d\\n", i, j, i * j);\n    return 0;\n}`,
      lines.join('\n'), '안쪽 j가 감소하면서 매 줄마다 출력됩니다!', lines, { cats: ['weak', 'ch6'] });
  }

  function trNestedBreak() {
    if (randInt(0, 1) === 0) {
      const outer = randInt(3, 4), stopJ = pick([2, 3]);
      const out = [];
      for (let i = 1; i <= outer; i++) {
        for (let j = 1; j <= 4; j++) { if (j === stopJ) break; out.push(`${i}-${j}`); }
      }
      return makeTrace('dt_nested_break', '6장 중첩 for 안쪽 break', '안쪽 break 탈출 범위 추적',
        `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= ${outer}; i++) {\n        for (int j = 1; j <= 4; j++) {\n            if (j == ${stopJ}) break;\n            printf("%d-%d ", i, j);\n        }\n    }\n    return 0;\n}`,
        out.join(' '), 'break는 안쪽 루프 1개만 탈출!', [out.join(' ')], { cats: ['weak', 'ch6'] });
    }
    const n = pick([3, 4]), printJ = randInt(0, 1) === 1, lines = [];
    for (let i = 1; i <= n; i++) {
      let s = '';
      for (let j = 1; j <= i; j++) s += printJ ? j : i;
      lines.push(s);
    }
    return makeTrace('dt_nested_tri', '6장 중첩 for 숫자 삼각형', '중첩 for문 줄별 숫자 출력',
      `#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= ${n}; i++) {\n        for (int j = 1; j <= i; j++) printf("%d", ${printJ ? 'j' : 'i'});\n        printf("\\n");\n    }\n    return 0;\n}`,
      lines.join('\n'), 'printf 안 변수가 j인지 i인지 확인!', lines, { cats: ['weak', 'ch6'] });
  }

  function trWhileIfElse() {
    const lim = pick([5, 6, 7, 8]), mod = pick([2, 3]);
    let i = 1, sum = 0;
    while (i <= lim) { if (i % mod === 0) sum += i; else sum -= 1; i++; }
    return makeTrace('dt_while_ifelse', '6장 while + if-else 누적', 'while 안 if-else 누적 후 최종 sum 출력',
      `#include <stdio.h>\nint main(void) {\n    int i = 1, sum = 0;\n    while (i <= ${lim}) {\n        if (i % ${mod} == 0) sum += i;\n        else sum -= 1;\n        i++;\n    }\n    printf("%d", sum);\n    return 0;\n}`,
      `${sum}`, 'i=1부터 한 줄씩 종이에 적으며 추적!', [`sum=${sum}`], { cats: ['weak', 'ch6'] });
  }

  function trArrPrefixSum() {
    const orig = [randInt(1, 5), randInt(1, 5), randInt(1, 5), randInt(1, 5)];
    const v = [...orig];
    for (let i = 1; i < 4; i++) v[i] += v[i - 1];
    return makeTrace('dt_arr_prefix', '7장 1차원 배열 누적합 갱신', '배열 누적 갱신 후 원소 출력',
      `#include <stdio.h>\nint main(void) {\n    int a[4] = { ${orig.join(', ')} };\n    for (int i = 1; i < 4; i++)\n        a[i] += a[i - 1];\n    printf("%d %d", a[2], a[3]);\n    return 0;\n}`,
      `${v[2]} ${v[3]}`, '앞 칸의 갱신된 값을 차례로 더해 덮어씁니다!', [`a[2]=${v[2]}, a[3]=${v[3]}`], { cats: ['weak', 'ch7'] });
  }

  function trArrSwapTrace() {
    const a = [randInt(1, 9), randInt(10, 20), randInt(21, 30), randInt(31, 40)];
    if (randInt(0, 1) === 0) {
      const idx1 = randInt(0, 1), idx2 = randInt(2, 3);
      const t = a[idx1]; const res = [...a]; res[idx1] = res[idx2]; res[idx2] = t;
      return makeTrace('dt_arr_swap', '7장 배열 요소 교환 실행 결과', 'swap 후 전체 배열 출력',
        `#include <stdio.h>\nint main(void) {\n    int a[4] = {${a.join(', ')}};\n    int tmp = a[${idx1}];\n    a[${idx1}] = a[${idx2}];\n    a[${idx2}] = tmp;\n    for (int i = 0; i < 4; i++) printf("%d ", a[i]);\n    return 0;\n}`,
        res.join(' '), 'a[idx1]과 a[idx2] 위치가 서로 바뀝니다!', [res.join(' ')], { cats: ['weak', 'ch7'] });
    }
    const vals = shuffleArr([randInt(3, 9), randInt(11, 20), randInt(21, 35), randInt(1, 2)]);
    const minVal = Math.min(...vals);
    return makeTrace('dt_arr_min', '7장 배열 최솟값 탐색', '최솟값 탐색 후 출력',
      `#include <stdio.h>\nint main(void) {\n    int a[4] = {${vals.join(', ')}};\n    int m = a[0];\n    for (int i = 1; i < 4; i++)\n        if (a[i] < m) m = a[i];\n    printf("%d", m);\n    return 0;\n}`,
      `${minVal}`, 'm보다 작은 값이 나올 때마다 m을 갱신합니다!', [`최솟값=${minVal}`], { cats: ['weak', 'ch7'] });
  }

  function trArrReverseCopy() {
    if (randInt(0, 1) === 0) {
      const a = [randInt(1, 9), randInt(1, 9), randInt(1, 9), randInt(1, 9)];
      const b = [a[3], a[2], a[1], a[0]];
      return makeTrace('dt_arr_rev', '7장 배열 역순 복사', 'b[3 - i] = a[i] 출력',
        `#include <stdio.h>\nint main(void) {\n    int a[4] = {${a.join(', ')}}, b[4];\n    for (int i = 0; i < 4; i++)\n        b[3 - i] = a[i];\n    for (int i = 0; i < 4; i++) printf("%d ", b[i]);\n    return 0;\n}`,
        b.join(' '), '인덱스가 거꾸로 채워집니다!', [b.join(' ')], { cats: ['weak', 'ch7'] });
    }
    const perm = shuffleArr([0, 1, 2, 3]);
    const p = randInt(0, 3), q = (p + 1) % 4;
    return makeTrace('dt_arr_indir', '7장 간접 인덱싱 a[a[i]]', '중첩 배열 인덱스 출력',
      `#include <stdio.h>\nint main(void) {\n    int a[4] = {${perm.join(', ')}};\n    printf("%d %d", a[a[${p}]], a[a[${q}]]);\n    return 0;\n}`,
      `${perm[perm[p]]} ${perm[perm[q]]}`, '안쪽 a[i]를 먼저 숫자로 바꾼 뒤 바깥 a[...]를 읽으세요!',
      [`a[${p}]=${perm[p]} → a[${perm[p]}]=${perm[perm[p]]}`, `a[${q}]=${perm[q]} → a[${perm[q]}]=${perm[perm[q]]}`], { cats: ['weak', 'ch7'] });
  }

  function trArr2DColSum() {
    const r0 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
    const r1 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
    const r2 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
    const col = randInt(0, 2);
    const colSum = r0[col] + r1[col] + r2[col];
    return makeTrace('dt_arr2d_col', '7장 2차원 배열 특정 열 합계', `${col}열 요소 합산 출력`,
      `#include <stdio.h>\nint main(void) {\n    int a[3][3] = { {${r0.join(',')}}, {${r1.join(',')}}, {${r2.join(',')}} };\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += a[i][${col}];\n    printf("%d", sum);\n    return 0;\n}`,
      `${colSum}`, '행 인덱스 i가 바뀌는 동안 열 인덱스는 고정!', [`${r0[col]}+${r1[col]}+${r2[col]}=${colSum}`], { cats: ['weak', 'ch7'] });
  }

  function trArrComma() {
    const base = pick(['A', 'a']), baseCode = base.charCodeAt(0), n = randInt(4, 6);
    const chars = Array.from({ length: n }, (_, i) => String.fromCharCode(baseCode + i));
    const ans = chars.map(c => `${c},`).join('');
    return makeTrace('dt_arr_comma', '7장 문자 배열 출력', 'printf("%c,", ...) 전체 콘솔 출력',
      `#include <stdio.h>\nint main(void) {\n    int i;\n    char codes[${n}];\n    for (i = 0; i < ${n}; i++)\n        codes[i] = '${base}' + i;\n    for (i = 0; i < ${n}; i++)\n        printf("%c,", codes[i]);\n    return 0;\n}`,
      ans, 'printf 큰따옴표 안 문자를 그대로 적으세요!', [`출력: ${ans}`], { cats: ['weak', 'ch7'], showAsciiTable: true });
  }

  function trArr2DOrFmt() {
    const mode = randInt(0, 2);
    if (mode === 0) {
      const cols = pick([3, 4]);
      const vals = Array.from({ length: cols + 1 }, (_, i) => i + 1);
      const r0 = vals.slice(0, cols).join(' ');
      const r1 = [vals[cols], ...Array(cols - 1).fill(0)].join(' ');
      return makeTrace('dt_arr_2d', '7장 2차원 배열 1겹 중괄호', '2차원 배열 행 우선 초기화 및 출력',
        `#include <stdio.h>\nint main(void) {\n    int a[2][${cols}] = { ${vals.join(', ')} };\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < ${cols}; j++) printf("%d ", a[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}`,
        `${r0}\n${r1}`, '0행부터 차례대로 채우고 나머지는 0!', [r0, r1], { cats: ['weak', 'ch7'] });
    }
    if (mode === 1) {
      const r0 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
      const r1 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
      const r2 = [randInt(1, 5), randInt(1, 5), randInt(1, 5)];
      const diag = r0[0] + r1[1] + r2[2];
      return makeTrace('dt_arr_diag', '7장 2차원 배열 대각선 합', 'a[i][i] 대각선 합산',
        `#include <stdio.h>\nint main(void) {\n    int a[3][3] = { {${r0.join(',')}}, {${r1.join(',')}}, {${r2.join(',')}} };\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += a[i][i];\n    printf("%d", sum);\n    return 0;\n}`,
        `${diag}`, 'a[0][0] + a[1][1] + a[2][2]!', [`${diag}`], { cats: ['weak', 'ch7'] });
    }
    const v = randInt(3, 99);
    return makeTrace('dt_fmt_width', '6장 %5d / %05d 서식 출력', '대괄호 포함 너비 지정 출력',
      `#include <stdio.h>\nint main(void) {\n    printf("[%5d]\\n", ${v});\n    printf("[%05d]", ${v});\n    return 0;\n}`,
      `[${String(v).padStart(5, ' ')}]\n[${String(v).padStart(5, '0')}]`, '총 5칸!', [`5칸 정렬`], { cats: ['weak', 'ch6'] });
  }

  // ---------- Assemble Balanced High-Variety 5-Choice 35Q Exam ----------
  const mcqTarget = randInt(12, 18);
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

  // 필수 약점 + 변주 슬롯 (우선순위 2개 + 논리 + ASCII + 2D배열 + loopEnd + 오버플로우)
  const precModes = uniqueSample([0, 1, 2, 3, 4, 5], 2);
  pushMcq(genMcqHardPrec(precModes[0]));
  pushMcq(genMcqHardPrec(precModes[1]));
  pushMcq(genMcqHardLogic());
  pushMcq(genMcqAsciiCalc());
  pushMcq(genMcq2DInit5());
  pushMcq(genMcqLoopEnd5());
  pushMcq(genMcqOverflow5());

  // 5지선다 "모두 고르세요" 2~3문항
  shuffleArr([genMcqIdentMulti5, genMcqArrDeclMulti5, genMcqInfLoopMulti5, genMcqExprMulti5])
    .slice(0, randInt(2, 3))
    .forEach(fn => pushMcq(fn()));

  // 신규·다양 객관식 슬롯 + 개념 은행
  for (const fn of shuffleArr([genMcqEscape5, genMcqLoopTrap5, genMcqSwitchRule5, genMcqSizeof5, genMcqNestedCount5, genMcqSwap5])) {
    if (mcqItems.length >= mcqTarget) break;
    pushMcq(fn());
  }
  for (const b of shuffleArr(conceptBank5)) {
    if (mcqItems.length >= mcqTarget) break;
    pushMcq(makeMcq(b.id, b.source, b.q, b.choices, b.answers, { exp: b.exp }));
  }

  // 35종 출력값 예측: 반복 약점 4종 고정 + 나머지 31종에서 랜덤 추출 → 매번 완전히 새로운 시험!
  const coreTraceGens = [
    trForSemiOrNormal,
    trWhileDoWhile,
    trComplexPrecLogic,
    trEscapeMulti
  ];
  const poolTraceGens = [
    trRelEqPrec,
    trDivModChain,
    trAssignChainMixed,
    trShortCircuit,
    trLogicKiller,
    trIncDec,
    trCastParen,
    trDoubleRound,
    trCharOverflowWrap,
    trAsciiCalc,
    trTernaryNested,
    trDanglingElse,
    trMultiIf,
    trIfElseIfLoop,
    trAssignInIf,
    trSwitchExprFall,
    trSwitchChar,
    trWhilePrePost,
    trWhileDigitSum,
    trDoWhileMenuTrace,
    trForTwoVars,
    trFactZeroOrOne,
    trContBreak,
    trForReverseNested,
    trNestedBreak,
    trWhileIfElse,
    trArrPrefixSum,
    trArrSwapTrace,
    trArrReverseCopy,
    trArr2DColSum,
    trArrComma,
    trArr2DOrFmt
  ];

  const traceItems = coreTraceGens.map(fn => fn());
  uniqueSample(poolTraceGens, Math.max(0, traceTarget - traceItems.length)).forEach(fn => traceItems.push(fn()));

  const allItems = shuffleArr([...mcqItems.slice(0, mcqTarget), ...traceItems]);
  return {
    items: allItems,
    mcqCount: mcqItems.slice(0, mcqTarget).length,
    traceCount: traceItems.length
  };
};
