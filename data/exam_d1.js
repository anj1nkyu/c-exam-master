// =========================================================================
// 기말고사 8~13장 실전 족보 · 음악 워밍업 · 동적 40문제 모의고사 생성기
// 원칙: 모든 모의고사 객관식 5지선다 통일, 아스키 문제 표 자동 부착, 스포일러 금지
// =========================================================================

// ==================== 1. 핵심 객관식 & 모두 고르세요 (24제, 전원 5지선다) ====================
window.PROFESSOR_MCQ = [
  {
    id: 'fm01', ch: 'ch8', multi: false,
    source: '8장 · 함수 정의와 반환',
    q: 'C언어 함수에 대한 설명으로 가장 옳은 것은?',
    choices: [
      '한 번의 return 문으로 2개 이상의 값을 콤마로 묶어 반환할 수 있다.',
      '함수를 호출할 때 넘기는 값을 매개변수(parameter)라 한다.',
      '함수 원형(prototype) 선언에서는 매개변수 이름을 생략할 수 있으며 끝에 세미콜론이 필수다.',
      'void 반환형 함수는 매개변수를 가질 수 없다.',
      'main() 함수는 반드시 파일의 맨 첫 줄에 정의되어야 한다.'
    ],
    answers: [2],
    exp: '함수 원형 int add(int, int); 처럼 이름 생략이 가능하고 세미콜론(;)이 필수입니다. return 값은 최대 1개이며 호출 시 넘기는 값은 인수(argument)입니다.'
  },
  {
    id: 'fm02', ch: 'ch8', multi: false,
    source: '8장 · 기억 클래스(지역/전역/static)',
    q: '다음 중 초기화하지 않은 변수의 초기값과 수명에 대한 설명으로 옳은 것은?',
    choices: [
      '일반 지역 변수는 자동으로 0으로 초기화된다.',
      '전역 변수는 초기화하지 않으면 쓰레기값이 들어 있다.',
      'static 지역 변수는 함수가 종료되어도 값이 유지되며 자동 0 초기화된다.',
      'static 지역 변수는 프로그램의 다른 함수에서도 이름으로 직접 접근할 수 있다.',
      '전역 변수와 같은 이름의 지역 변수를 선언하면 전역 변수가 우선 사용된다.'
    ],
    answers: [2],
    exp: 'static 지역 변수는 블록 내부 접근(scope)을 유지하면서 수명(lifetime)만 프로그램 종료까지 이어지며 자동 0 초기화됩니다.'
  },
  {
    id: 'fm03', ch: 'ch8', multi: true,
    source: '8장 · 함수와 변수의 유효 범위',
    q: '[모두 고르세요] 다음 중 컴파일 오류 없이 올바른 함수 원형(prototype) 선언을 모두 고르세요.',
    choices: [
      'int sum(int a, int b);',
      'double avg(double, double);',
      'void greet(void)',
      'int calc(int x, y);',
      'char next(char c);'
    ],
    answers: [0, 1, 4],
    exp: '정답: 1, 2, 5번! 3번은 세미콜론 누락, 4번은 매개변수 y의 자료형이 누락되어 오류입니다.'
  },
  {
    id: 'fm04', ch: 'ch8', multi: false,
    source: '8장 · 난수 연쇄 나머지 (중간고사 복기!)',
    q: 'rand() % 9 % 6 + 4 가 생성할 수 있는 정수의 범위는?',
    choices: [
      '4 ~ 12',
      '4 ~ 9',
      '4 ~ 10',
      '0 ~ 5',
      '4 ~ 13'
    ],
    answers: [1],
    exp: '%9 → 0~8, 다시 %6 → 0~5, +4 → 4~9! 공식: C ~ C + min(A, B) - 1'
  },
  {
    id: 'fm05', ch: 'ch8', multi: false,
    source: '8장 · 재귀 함수',
    q: '재귀 함수 작성 시 반드시 포함해야 하는 요소와, 누락 시 발생하는 문제는?',
    choices: [
      'static 변수 / 메모리 누수',
      '종료 조건(base case) / 스택 오버플로우',
      '전역 변수 / 링크 오류',
      '포인터 매개변수 / 0으로 나누기',
      'do-while문 / 컴파일 오류'
    ],
    answers: [1],
    exp: '기저(종료) 조건이 없으면 자기 호출이 끝나지 않아 스택이 가득 차며 스택 오버플로우가 발생합니다.'
  },
  {
    id: 'fm06', ch: 'ch9', multi: false,
    source: '9장 · 포인터 기초와 크기',
    q: '64비트 환경에서 int x = 10; double d = 3.14; int *pi = &x; double *pd = &d; 일 때 옳은 설명은?',
    choices: [
      'sizeof(pi)는 4바이트, sizeof(pd)는 8바이트다.',
      'sizeof(pi)와 sizeof(pd)는 모두 8바이트로 같다.',
      'pi + 1과 pd + 1은 모두 주소가 8바이트씩 증가한다.',
      'pd = &x; 는 자료형이 달라도 아무 문제 없이 권장된다.',
      '*pi = 20; 을 실행해도 x의 값은 10으로 유지된다.'
    ],
    answers: [1],
    exp: '포인터 자체 크기는 주소 길이라서 64비트에서는 모두 8바이트로 동일합니다. 다만 p+1 이동 폭은 각각 sizeof(int)=4, sizeof(double)=8입니다.'
  },
  {
    id: 'fm07', ch: 'ch9', multi: false,
    source: '9장 · 포인터 산술 연산',
    q: 'int *p = (int *)2000; double *q = (double *)2000; 일 때 (p + 3)과 (q + 2)의 주소 값은?',
    choices: [
      '2003, 2002',
      '2006, 2008',
      '2012, 2016',
      '2012, 2008',
      '2024, 2016'
    ],
    answers: [2],
    exp: 'int는 4바이트이므로 2000 + 3×4 = 2012, double은 8바이트이므로 2000 + 2×8 = 2016!'
  },
  {
    id: 'fm08', ch: 'ch9', multi: true,
    source: '9장 · 포인터와 배열의 동치 관계',
    q: '[모두 고르세요] int a[5] = {10, 20, 30, 40, 50}; int *p = a; 일 때 컴파일 오류 없이 a[2]의 값(30)을 뜻하는 식을 모두 고르세요.',
    choices: [
      '*(a + 2)',
      'p[2]',
      '*(p + 2)',
      '*a + 2',
      '*(++a + 1)'
    ],
    answers: [0, 1, 2],
    exp: '정답: 1, 2, 3번! *a + 2는 a[0]+2=12이고, ++a는 상수 포인터인 배열 이름 변경 시도라 컴파일 오류입니다.'
  },
  {
    id: 'fm09', ch: 'ch9', multi: false,
    source: '9장 · 4대 천왕 증감 우선순위',
    q: 'int a[3] = {5, 10, 15}; int *p = a; 일 때 int v = (*p)++; 실행 직후 v, a[0], *p 값은?',
    choices: [
      'v=5, a[0]=6, *p=6',
      'v=6, a[0]=6, *p=6',
      'v=5, a[0]=5, *p=10',
      'v=5, a[0]=6, *p=10',
      'v=10, a[0]=5, *p=10'
    ],
    answers: [0],
    exp: '(*p)++는 현재 값(5)을 v에 먼저 대입하고, 주소 p는 그대로 둔 채 가리키는 값(a[0])만 6으로 올립니다!'
  },
  {
    id: 'fm10', ch: 'ch9', multi: false,
    source: '9장 · Call-by-Value vs Call-by-Reference',
    q: '다음 중 두 int 변수의 원본 값을 함수 호출로 맞바꾸기 위한 올바른 함수 정의와 호출은?',
    choices: [
      'void swap(int x, int y) { ... } / swap(a, b);',
      'void swap(int *x, int *y) { int t=*x; *x=*y; *y=t; } / swap(&a, &b);',
      'void swap(int *x, int *y) { int *t=x; x=y; y=t; } / swap(&a, &b);',
      'void swap(int x, int y) { ... } / swap(&a, &b);',
      'void swap(int *x, int *y) { int t=*x; *x=*y; *y=t; } / swap(a, b);'
    ],
    answers: [1],
    exp: '주소를 넘기고(&a, &b), 역참조(*x, *y)로 실제 메모리 값을 교환해야 합니다. 3번처럼 지역 포인터 x, y만 바꾸면 원본은 변하지 않습니다!'
  },
  {
    id: 'fm11', ch: 'ch9', multi: false,
    source: '9장 · 포인터 뺄셈',
    q: 'double arr[10]; double *p = &arr[2]; double *q = &arr[7]; 일 때 q - p 의 결과는?',
    choices: [
      '40',
      '5',
      '8',
      '4',
      '컴파일 오류'
    ],
    answers: [1],
    exp: '같은 배열 내 포인터끼리 빼면 바이트 수(40)가 아니라 원소 개수 차이(7 - 2 = 5)가 나옵니다.'
  },
  {
    id: 'fm12', ch: 'ch9', multi: true,
    source: '9장 · 포인터 안전 수칙',
    q: '[모두 고르세요] 다음 중 위험하거나 컴파일 오류가 발생하는 포인터 문장을 모두 고르세요.',
    choices: [
      'int *p = NULL;',
      'int *p; *p = 10;',
      'int x = 5; double *pd = &x;',
      'int a[3] = {1, 2, 3}; int *p = &a[1];',
      'int a[3] = {1, 2, 3}; a++;'
    ],
    answers: [1, 2, 4],
    exp: '정답: 2, 3, 5번! 미초기화 역참조(*p=10), 자료형 불일치(double* = &int), 배열 이름 증감(a++)은 모두 오류/위험입니다.'
  },
  {
    id: 'fm13', ch: 'ch10', multi: false,
    source: '10장 · 문자열 배열 vs 포인터',
    q: 'char s[] = "Hello"; char *p = "Hello"; 에 대한 설명으로 옳은 것은?',
    choices: [
      's = "Bye"; 는 정상 동작하지만 p = "Bye"; 는 오류다.',
      's[0] = \'h\'; 와 p[0] = \'h\'; 모두 안전하게 수정된다.',
      's[0] = \'h\'; 는 가능하고, p = "Bye"; 도 가능하다.',
      'sizeof(s)와 sizeof(p)는 항상 6바이트다.',
      'strlen(s)는 NULL 문자를 포함해 6을 반환한다.'
    ],
    answers: [2],
    exp: '배열 s는 원소 수정 OK / 주소 재대입 X, 포인터 p는 리터럴 수정 X(충돌) / 주소 재대입 OK!'
  },
  {
    id: 'fm14', ch: 'ch10', multi: false,
    source: '10장 · strcmp 동작 원리',
    q: '문자열 s1과 s2의 내용이 완전히 같은지 검사하는 올바른 조건식과 그 반환값은?',
    choices: [
      's1 == s2 (참이면 1)',
      'strcmp(s1, s2) == 1',
      'strcmp(s1, s2) == 0',
      'strcpy(s1, s2) == 0',
      'strlen(s1) == strlen(s2)'
    ],
    answers: [2],
    exp: '==는 주소 비교이고, strcmp는 두 문자열이 완전히 같을 때 0을 반환합니다.'
  },
  {
    id: 'fm15', ch: 'ch10', multi: true,
    source: '10장 · <string.h> & <stdlib.h> 함수',
    q: '[모두 고르세요] 다음 중 문자열 관련 설명으로 옳은 것을 모두 고르세요.',
    choices: [
      'strlen("Hi\\0Bye")의 반환값은 2이다.',
      'strcat(s1, s2)는 s1의 첫 NULL 문자 위치부터 s2를 이어 붙인다.',
      'getchar()의 반환형은 EOF(-1) 구분을 위해 char가 아니라 int다.',
      'scanf("%s", s)는 공백을 포함한 문장 전체를 한 번에 읽는다.',
      'atoi("123")은 문자열을 정수 123으로 변환한다.'
    ],
    answers: [0, 1, 2, 4],
    exp: '정답: 1, 2, 3, 5번! 4번: %s는 공백에서 입력이 끊기므로 공백 포함 한 줄은 gets_s 등을 사용합니다.'
  },
  {
    id: 'fm16', ch: 'ch10', multi: false,
    source: '10장 · 아스키코드와 문자 변환',
    showAsciiTable: true,
    q: 'char c = \'C\'; 일 때 c + (\'a\' - \'A\') 의 결과 문자와 아스키 코드 값은?',
    choices: [
      '\'c\' (99)',
      '\'D\' (68)',
      '\'d\' (100)',
      '\'b\' (98)',
      '\'c\' (97)'
    ],
    answers: [0],
    exp: "표에서 'a'-'A' = 97-65 = 32, 'C'=67이므로 67+32 = 99('c')입니다."
  },
  {
    id: 'fm17', ch: 'ch11', multi: false,
    source: '11장 · 구조체 대입 vs 비교',
    q: '같은 구조체 타입 변수 p1, p2 선언 후 컴파일 오류가 발생하는 문장은?',
    choices: [
      'p2 = p1;',
      'if (p1.x == p2.x && p1.y == p2.y)',
      'if (p1 == p2)',
      'struct point p3 = { .y = 2, .x = 1 };',
      'struct point *ptr = &p1;'
    ],
    answers: [2],
    exp: '구조체 변수끼리의 통째 대입(p2 = p1)은 허용되지만, 통째 비교(p1 == p2)는 컴파일 오류입니다!'
  },
  {
    id: 'fm18', ch: 'ch11', multi: true,
    source: '11장 · 구조체 포인터 & 화살표 연산자',
    q: '[모두 고르세요] struct student { int id; char name[10]; }; struct student s = {1, "Kim"}, *p = &s; 일 때 올바른 문장을 모두 고르세요.',
    choices: [
      'p->id = 2;',
      '(*p).id = 2;',
      '*p.id = 2;',
      'strcpy(p->name, "Lee");',
      's.name = "Lee";'
    ],
    answers: [0, 1, 3],
    exp: '정답: 1, 2, 4번! *p.id는 우선순위(. > *) 때문에 *(p.id)로 해석되어 오류, s.name은 배열이므로 = 대입 불가입니다.'
  },
  {
    id: 'fm19', ch: 'ch11', multi: false,
    source: '11장 · union vs struct',
    q: '공용체(union)의 메모리 구조와 크기에 대한 설명으로 옳은 것은?',
    choices: [
      '크기는 모든 멤버 크기의 합이다.',
      '모든 멤버가 서로 다른 독립 주소를 가진다.',
      '모든 멤버가 같은 시작 주소를 공유하며 크기는 가장 큰 멤버 크기다.',
      '공용체는 int 멤버만 담을 수 있다.',
      '한 멤버에 값을 써도 다른 멤버 값은 절대 변하지 않는다.'
    ],
    answers: [2],
    exp: 'union은 메모리를 공유하므로 가장 큰 멤버 크기를 가지며, 새 값을 쓰면 기존 멤버가 덮어씌워집니다.'
  },
  {
    id: 'fm20', ch: 'ch11', multi: false,
    source: '11장 · enum(열거형)',
    q: 'enum level { low = 1, mid, high = 10, max }; 에서 mid와 max의 값은?',
    choices: [
      '2, 11',
      '2, 3',
      '1, 10',
      '0, 11',
      '1, 11'
    ],
    answers: [0],
    exp: 'low=1 → mid=2, high=10 → max=11! 지정하지 않은 멤버는 직전 멤버 값 + 1입니다.'
  },
  {
    id: 'fm21', ch: 'ch12', multi: false,
    source: '12장 · 파일 열기 모드 & fgetc',
    q: '파일 입출력 함수에 대한 설명으로 가장 잘못된 것은?',
    choices: [
      '"w" 모드는 기존 파일이 있으면 내용을 지우고 새로 쓴다.',
      '"a" 모드는 기존 파일 내용 뒤에 데이터를 이어 쓴다.',
      'fgetc(fp)의 반환값을 저장하는 변수는 EOF(-1) 구분을 위해 int형이어야 한다.',
      'fputs(str, fp)는 puts(str)와 마찬가지로 문자열 끝에 줄바꿈(\'\\n\')을 자동 추가한다.',
      'fopen()이 실패하면 NULL을 반환한다.'
    ],
    answers: [3],
    exp: 'puts()는 자동 줄바꿈을 붙이지만, fputs()는 자동 줄바꿈을 붙이지 않습니다!'
  },
  {
    id: 'fm22', ch: 'ch12', multi: false,
    source: '12장 · 이진 파일 fwrite 인자 순서',
    q: 'int arr[5] = {1,2,3,4,5}; 전체를 이진 파일 fp에 기록하는 올바른 fwrite 호출은?',
    choices: [
      'fwrite(fp, arr, sizeof(int), 5);',
      'fwrite(arr, sizeof(int), 5, fp);',
      'fwrite(arr, 5, fp, sizeof(int));',
      'fwrite(sizeof(int), 5, arr, fp);',
      'fwrite(arr, 5, 1, fp);'
    ],
    answers: [1],
    exp: '순서: fwrite(메모리 주소, 원소 1개 크기, 원소 개수, 파일포인터)!'
  },
  {
    id: 'fm23', ch: 'ch13', multi: true,
    source: '13장 · 동적 메모리 할당(<stdlib.h>)',
    q: '[모두 고르세요] 동적 메모리 할당에 대한 설명으로 옳은 것을 모두 고르세요.',
    choices: [
      'malloc()은 할당 실패 시 NULL을 반환한다.',
      'calloc(n, sizeof(int))은 할당된 메모리를 모두 0으로 초기화한다.',
      'malloc()으로 할당한 메모리는 함수가 끝나면 자동으로 반납된다.',
      'realloc()은 기존 동적 메모리의 크기를 변경할 때 사용한다.',
      'free(p); 를 호출하지 않으면 메모리 누수가 발생할 수 있다.'
    ],
    answers: [0, 1, 3, 4],
    exp: '정답: 1, 2, 4, 5번! 3번: 동적 할당 메모리는 힙에 놓이므로 반드시 free()로 직접 반납해야 합니다.'
  },
  {
    id: 'fm24', ch: 'ch13', multi: false,
    source: '13장 · 구조체 패딩(padding)',
    q: '64비트 MSVC/표준 정렬 기준 struct movie { char title[100]; double rating; }; 의 sizeof(struct movie)는?',
    choices: [
      '100',
      '104',
      '108',
      '112',
      '120'
    ],
    answers: [3],
    exp: 'char[100] 뒤 8바이트 정렬을 위해 4바이트 패딩이 들어가고 double(8)이 붙어 총 100 + 4 + 8 = 112바이트입니다!'
  },
  {
    id: 'fm25', ch: 'ch9', multi: false,
    source: '교수님 성향 추론(sizeof) · 9장 배열 매개변수 퇴화',
    q: '64비트 환경에서 void func(int arr[]) 함수 내부의 sizeof(arr) 값은 무엇을 뜻하는가?',
    choices: [
      '호출측 배열의 전체 바이트 크기',
      '항상 int 1개 크기인 4바이트',
      '배열이 포인터(int *)로 퇴화해 포인터 크기(8바이트)',
      '배열 원소 개수',
      '컴파일 오류가 발생해 값을 구할 수 없다'
    ],
    answers: [2],
    exp: '함수 매개변수로 선언된 int arr[]는 int *arr로 취급(포인터 퇴화)되므로 sizeof(arr)는 배열 전체가 아니라 포인터 크기(64비트 8B)입니다!'
  },
  {
    id: 'fm26', ch: 'ch10', multi: true,
    source: '교수님 성향 추론 · 10~12장 기말 종합 함정',
    q: '[모두 고르세요] 다음 중 C언어 표준 동작으로 옳은 설명을 모두 고르세요.',
    choices: [
      'puts("Hi")는 문자열 출력 뒤 끝에 줄바꿈(\\n)을 자동 추가한다.',
      'fputs("Hi", fp)는 puts()와 달리 줄바꿈(\\n)을 자동 추가하지 않는다.',
      'strcmp("abc", "abc")의 반환값은 0(거짓)이다.',
      '같은 구조체 타입 변수 p1, p2에 대해 p1 == p2 비교는 정상 허용된다.',
      '같은 구조체 타입 변수 p1, p2에 대해 p2 = p1 대입(복사)은 정상 허용된다.'
    ],
    answers: [0, 1, 2, 4],
    exp: '정답: 1, 2, 3, 5번! 4번: 구조체 통째 비교(p1 == p2)는 컴파일 오류이며 멤버별로 직접 비교해야 합니다.'
  }
];

// ==================== 2. 음악 들으며 푸는 쉬운 워밍업 (30제) ====================
window.MUSIC_WARMUP = [
  { id: 'fw01', cat: 'warmup_easy', ch: 'ch8', q: 'C언어 함수가 한 번에 return할 수 있는 값의 개수는?', choices: ['0개', '1개', '2개', '무제한'], ans: 1, exp: '인수는 여러 개 가능하지만 반환값은 최대 1개!' },
  { id: 'fw02', cat: 'warmup_easy', ch: 'ch8', q: '함수가 아무 값도 반환하지 않을 때 쓰는 반환형은?', choices: ['int', 'void', 'NULL', 'empty'], ans: 1, exp: 'void는 반환값이 없다는 뜻입니다.' },
  { id: 'fw03', cat: 'warmup_easy', ch: 'ch8', q: '초기화하지 않은 전역 변수의 기본 값은?', choices: ['쓰레기값', '0', '-1', 'NULL'], ans: 1, exp: '전역·static 변수는 자동으로 0 초기화됩니다.' },
  { id: 'fw04', cat: 'warmup_easy', ch: 'ch8', q: '함수가 다시 호출돼도 값을 기억하는 지역 변수 키워드는?', choices: ['auto', 'static', 'short', 'const'], ans: 1, exp: 'static 지역 변수는 프로그램 끝까지 값이 유지됩니다.' },
  { id: 'fw05', cat: 'warmup_easy', ch: 'ch8', q: '재귀 함수가 자기 자신을 멈추기 위해 꼭 필요한 것은?', choices: ['종료 조건', 'scanf', '포인터', '배열'], ans: 0, exp: '종료 조건(base case)이 없으면 스택 오버플로우!' },
  { id: 'fw06', cat: 'warmup_easy', ch: 'ch8', q: 'rand() % 5 의 결과 범위는?', choices: ['1 ~ 5', '0 ~ 4', '0 ~ 5', '1 ~ 4'], ans: 1, exp: '나머지는 항상 0 ~ 나누는 수 - 1!' },
  { id: 'fw07', cat: 'warmup_easy', ch: 'ch8', q: 'rand() % 8 % 5 + 3 의 최댓값은?', choices: ['5', '7', '10', '8'], ans: 1, exp: '0~4 + 3 = 3 ~ 7이므로 최댓값은 7!' },
  { id: 'fw08', cat: 'warmup_easy', ch: 'ch9', q: '변수 x의 메모리 주소를 구하는 연산자는?', choices: ['*', '&', '%', '->'], ans: 1, exp: '&x는 변수 x의 주소!' },
  { id: 'fw09', cat: 'warmup_easy', ch: 'ch9', q: '포인터 p가 가리키는 곳의 값을 읽는 연산자는?', choices: ['&p', '*p', 'p&', 'p*'], ans: 1, exp: '*p는 역참조(값 읽기·쓰기)!' },
  { id: 'fw10', cat: 'warmup_easy', ch: 'ch9', q: 'int *p = (int *)100; 일 때 p + 1 은?', choices: ['101', '102', '104', '108'], ans: 2, exp: 'int는 4바이트라 +4!' },
  { id: 'fw11', cat: 'warmup_easy', ch: 'ch9', q: 'double *p = (double *)100; 일 때 p + 1 은?', choices: ['101', '102', '104', '108'], ans: 3, exp: 'double은 8바이트라 +8!' },
  { id: 'fw12', cat: 'warmup_easy', ch: 'ch9', q: 'char *p = (char *)100; 일 때 p + 3 은?', choices: ['103', '106', '112', '124'], ans: 0, exp: 'char는 1바이트라 +3!' },
  { id: 'fw13', cat: 'warmup_easy', ch: 'ch9', q: '배열 이름 a는 어떤 주소와 같은가?', choices: ['&a[0]', '&a[1]', 'a[0]', 'NULL'], ans: 0, exp: 'a == &a[0]!' },
  { id: 'fw14', cat: 'warmup_easy', ch: 'ch9', q: '포인터 표현 *(a + 3) 과 같은 배열 표현은?', choices: ['a[2]', 'a[3]', 'a[4]', 'a[0]+3'], ans: 1, exp: '*(a + k) == a[k]!' },
  { id: 'fw15', cat: 'warmup_easy', ch: 'ch9', q: '아무것도 안 가리키는 안전한 포인터 초기값은?', choices: ['EOF', 'NULL', '-1', 'void'], ans: 1, exp: '포인터 초기화는 NULL!' },
  { id: 'fw16', cat: 'warmup_easy', ch: 'ch10', q: 'C언어 문자열 맨 끝을 표시하는 문자는?', choices: ["'\\n'", "'\\0'", "' '", "'\\t'"], ans: 1, exp: "널 문자 '\\0'(값 0)!" },
  { id: 'fw17', cat: 'warmup_easy', ch: 'ch10', q: 'strlen("ABC") 의 값은?', choices: ['2', '3', '4', '5'], ans: 1, exp: "strlen은 '\\0' 제외 글자 수 → 3!" },
  { id: 'fw18', cat: 'warmup_easy', ch: 'ch10', q: 'sizeof("ABC") 의 값은?', choices: ['2', '3', '4', '5'], ans: 2, exp: "sizeof는 '\\0' 포함 바이트 수 → 4!" },
  { id: 'fw19', cat: 'warmup_easy', ch: 'ch10', q: '두 문자열이 완전히 같을 때 strcmp의 반환값은?', choices: ['1', '0', '-1', '참'], ans: 1, exp: '같으면 차이가 0!' },
  { id: 'fw20', cat: 'warmup_easy', ch: 'ch10', q: '문자열을 복사할 때 쓰는 표준 함수는?', choices: ['strcmp', 'strcpy', 'strlen', 'atoi'], ans: 1, exp: 'strcpy(목적지, 원본)!' },
  { id: 'fw21', cat: 'warmup_easy', ch: 'ch10', q: '문자열 뒤에 다른 문자열을 이어붙이는 함수는?', choices: ['strcpy', 'strcat', 'strcmp', 'puts'], ans: 1, exp: 'strcat(s1, s2)!' },
  { id: 'fw22', cat: 'warmup_easy', ch: 'ch11', q: '구조체 정의 중괄호 } 끝에 꼭 붙이는 기호는?', choices: [':', ';', '.', ','], ans: 1, exp: 'struct ... { ... }; 세미콜론 필수!' },
  { id: 'fw23', cat: 'warmup_easy', ch: 'ch11', q: '구조체 변수 s의 멤버 x에 접근하는 연산자는?', choices: ['s->x', 's.x', '*s.x', 's&x'], ans: 1, exp: '변수는 점(.), 포인터는 화살표(->)!' },
  { id: 'fw24', cat: 'warmup_easy', ch: 'ch11', q: '구조체 포인터 p의 멤버 x에 접근하는 연산자는?', choices: ['p.x', 'p->x', '&p.x', '*p.x'], ans: 1, exp: 'p->x == (*p).x!' },
  { id: 'fw25', cat: 'warmup_easy', ch: 'ch11', q: 'union u { char c; int i; }; 의 크기는?', choices: ['1', '4', '5', '8'], ans: 1, exp: '공용체는 가장 큰 멤버(int 4) 크기!' },
  { id: 'fw26', cat: 'warmup_easy', ch: 'ch11', q: 'enum { A, B, C }; 에서 C의 값은?', choices: ['1', '2', '3', '0'], ans: 1, exp: '0, 1, 2 순서!' },
  { id: 'fw27', cat: 'warmup_easy', ch: 'ch12', q: '기존 파일 내용을 유지하고 끝에 이어 쓰는 fopen 모드는?', choices: ['"r"', '"w"', '"a"', '"d"'], ans: 2, exp: '"a"는 append(이어쓰기)!' },
  { id: 'fw28', cat: 'warmup_easy', ch: 'ch12', q: '파일 끝(EOF) 확인을 위해 fgetc 결과를 담는 자료형은?', choices: ['char', 'int', 'float', 'void'], ans: 1, exp: 'EOF(-1) 판별을 위해 반드시 int!' },
  { id: 'fw29', cat: 'warmup_easy', ch: 'ch13', q: 'malloc과 free를 쓰기 위한 헤더 파일은?', choices: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<math.h>'], ans: 2, exp: '동적 메모리 함수는 <stdlib.h>!' },
  { id: 'fw30', cat: 'warmup_easy', ch: 'ch13', q: '할당된 메모리를 모두 0으로 채워주는 함수는?', choices: ['malloc', 'calloc', 'realloc', 'free'], ans: 1, exp: 'calloc은 자동 0 초기화!' }
];

// ==================== 3. 정적 fallback 블루프린트 (40문제) ====================
window.MOCK_EXAM_BLUEPRINT = [
  { type: 'mcq', id: 'fm01' }, { type: 'mcq', id: 'fm02' }, { type: 'mcq', id: 'fm03' }, { type: 'mcq', id: 'fm04' },
  { type: 'mcq', id: 'fm06' }, { type: 'mcq', id: 'fm07' }, { type: 'mcq', id: 'fm08' }, { type: 'mcq', id: 'fm09' },
  { type: 'mcq', id: 'fm10' }, { type: 'mcq', id: 'fm11' }, { type: 'mcq', id: 'fm12' }, { type: 'mcq', id: 'fm13' },
  { type: 'mcq', id: 'fm14' }, { type: 'mcq', id: 'fm15' }, { type: 'mcq', id: 'fm16' }, { type: 'mcq', id: 'fm17' },
  { type: 'mcq', id: 'fm18' }, { type: 'mcq', id: 'fm19' }, { type: 'mcq', id: 'fm20' }, { type: 'mcq', id: 'fm24' },
  { type: 'trace', id: 'f01' }, { type: 'trace', id: 'f02' }, { type: 'trace', id: 'f03' }, { type: 'trace', id: 'f04' },
  { type: 'trace', id: 'f05' }, { type: 'trace', id: 'f06' }, { type: 'trace', id: 'f07' }, { type: 'trace', id: 'f08' },
  { type: 'trace', id: 'f09' }, { type: 'trace', id: 'f10' }, { type: 'trace', id: 'f11' }, { type: 'trace', id: 'f12' },
  { type: 'trace', id: 'f13' }, { type: 'trace', id: 'f14' }, { type: 'trace', id: 'f15' }, { type: 'trace', id: 'f17' },
  { type: 'trace', id: 'f18' }, { type: 'trace', id: 'f19' }, { type: 'trace', id: 'f20' }, { type: 'trace', id: 'f60' }
];

// ==================== 4. 동적 40문제 실전 모의고사 생성기 ====================
(function () {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[randInt(0, arr.length - 1)];
  const shuffle = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function uniqueStrings(correct, candidates, count = 5) {
    const out = [String(correct)];
    const seen = new Set(out);
    for (const c of shuffle(candidates)) {
      const s = String(c);
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
        if (out.length === count) break;
      }
    }
    let bump = 1;
    while (out.length < count) {
      const fallback = `${correct}_${bump++}`;
      if (!seen.has(fallback)) { seen.add(fallback); out.push(fallback); }
    }
    return out;
  }

  function shuffleMcqChoices(m) {
    const orig = m.choices.map((text, idx) => ({ text, isAns: m.answers.includes(idx) }));
    const shuf = shuffle(orig);
    const choices = shuf.map(x => x.text);
    const answers = shuf.map((x, idx) => (x.isAns ? idx : -1)).filter(idx => idx !== -1).sort((a, b) => a - b);
    if (choices.length !== 5 || new Set(choices).size !== 5) {
      throw new Error(`MCQ ${m.id} must have 5 unique choices, got ${choices.length}`);
    }
    return { ...m, choices, answers };
  }

  function makeMcq(id, source, q, correct, distractors, exp, extra = {}) {
    const allTexts = uniqueStrings(correct, distractors, 5);
    const correctIdx = allTexts.indexOf(String(correct));
    return shuffleMcqChoices({
      id,
      multi: false,
      source,
      q,
      choices: allTexts,
      answers: [correctIdx],
      exp,
      ...extra
    });
  }

  // --- 동적 5지선다 객관식 생성기 ---
  function genDynMcqList() {
    const list = [];

    // 1. 연쇄 나머지 범위 (%A % B + C)
    const A = randInt(5, 11);
    let B = randInt(4, 10);
    if (B === A) B += 1;
    const C = randInt(1, 7);
    const hi = C + Math.min(A, B) - 1;
    const corr1 = `${C} ~ ${hi}`;
    list.push(makeMcq(
      'dm_f_modrange', '8장 응용 · 연쇄 나머지 범위',
      `rand() % ${A} % ${B} + ${C} 가 만들어낼 수 있는 정수 범위는?`,
      corr1,
      [`${C} ~ ${C + Math.max(A, B) - 1}`, `${C} ~ ${C + A + B - 1}`, `0 ~ ${Math.min(A, B) - 1}`, `${C} ~ ${hi + 1}`, `${C - 1} ~ ${hi}`],
      `먼저 %${A} → 0~${A - 1}, 다시 %${B} → 0~${Math.min(A, B) - 1}, 마지막 +${C} → ${corr1}!`
    ));

    // 2. 포인터 산술 주소 계산
    const tp = pick([{ name: 'char', sz: 1 }, { name: 'short', sz: 2 }, { name: 'int', sz: 4 }, { name: 'double', sz: 8 }]);
    const base = pick([1000, 2000, 4000, 10000]);
    const k = randInt(2, 5);
    const ansAddr = base + k * tp.sz;
    list.push(makeMcq(
      'dm_f_ptraddr', '9장 · 포인터 산술 연산',
      `${tp.name} *p = (${tp.name} *)${base}; 일 때 p + ${k} 의 주소 값은?`,
      `${ansAddr}`,
      [`${base + k}`, `${base + k * 2}`, `${base + k * 4}`, `${base + k * 8}`, `${ansAddr + tp.sz}`],
      `${tp.name}은 ${tp.sz}바이트이므로 ${base} + ${k} × ${tp.sz} = ${ansAddr}!`
    ));

    // 3. strlen vs sizeof
    const word = pick(['Code', 'Exam', 'Pointer', 'Study', 'Hello', 'Clang']);
    list.push(makeMcq(
      'dm_f_strlen', '10장 · strlen vs sizeof',
      `char s[] = "${word}"; 일 때 (strlen(s), sizeof(s)) 순서쌍은?`,
      `(${word.length}, ${word.length + 1})`,
      [`(${word.length}, ${word.length})`, `(${word.length + 1}, ${word.length + 1})`, `(${word.length + 1}, ${word.length})`, `(${word.length - 1}, ${word.length})`, `(${word.length}, ${word.length + 2})`],
      `strlen은 NULL 제외 ${word.length}, sizeof는 NULL 포함 ${word.length + 1}!`
    ));

    // 4. ASCII 변환 객관식 (표 자동 부착!)
    const baseCh = pick(['A', 'B', 'C', 'D', 'E']);
    const shift = randInt(1, 5);
    const resCode = baseCh.charCodeAt(0) + shift + 32;
    const resCh = String.fromCharCode(resCode);
    list.push(makeMcq(
      'dm_f_ascii', '10장 · 아스키코드 문자 연산',
      `char c = '${baseCh}'; 일 때 (char)(c + ${shift} + 32) 의 결과 문자와 아스키 값은?`,
      `'${resCh}' (${resCode})`,
      [`'${String.fromCharCode(resCode - 1)}' (${resCode - 1})`, `'${String.fromCharCode(resCode + 1)}' (${resCode + 1})`, `'${String.fromCharCode(resCode - 32)}' (${resCode - 32})`, `'${resCh}' (${resCode - 2})`, `'${String.fromCharCode(resCode + 2)}' (${resCode + 2})`],
      `'${baseCh}'(${baseCh.charCodeAt(0)}) + ${shift} + 32 = ${resCode} → '${resCh}'!`,
      { showAsciiTable: true }
    ));

    // 5. enum 계산
    const e1 = randInt(1, 4);
    const e3 = randInt(10, 20);
    const eSum = (e1 + 1) + (e3 + 1);
    list.push(makeMcq(
      'dm_f_enum', '11장 · enum 자동 증가',
      `enum K { A = ${e1}, B, C = ${e3}, D }; 일 때 B + D 의 값은?`,
      `${eSum}`,
      [`${eSum - 1}`, `${eSum + 1}`, `${e1 + e3}`, `${eSum + 2}`, `${e1 + e3 + 1}`],
      `B = ${e1 + 1}, D = ${e3 + 1} → 합계 ${eSum}!`
    ));

    // 6. 구조체 패딩
    const padCases = [
      { decl: 'struct S { char c; int i; char d; };', sz: 12, exp: 'char(1)+패딩(3)+int(4)+char(1)+패딩(3)=12' },
      { decl: 'struct S { int i; char c1; char c2; };', sz: 8, exp: 'int(4)+char(1)+char(1)+패딩(2)=8' },
      { decl: 'struct S { char s[10]; double d; };', sz: 24, exp: 'char[10]+패딩(6)+double(8)=24' },
      { decl: 'struct S { char s[100]; double d; };', sz: 112, exp: 'char[100]+패딩(4)+double(8)=112' },
      { decl: 'struct S { char c; double d; int i; };', sz: 24, exp: 'char(1)+패딩(7)+double(8)+int(4)+패딩(4)=24' }
    ];
    const pc = pick(padCases);
    list.push(makeMcq(
      'dm_f_padding', '13장 · 구조체 패딩',
      `64비트 표준 정렬 기준 다음 구조체의 sizeof(struct S)는?\n${pc.decl}`,
      `${pc.sz}`,
      [`${pc.sz - 4}`, `${pc.sz - 2}`, `${pc.sz + 4}`, `${pc.sz + 8}`, `${pc.sz - 8}`],
      pc.exp
    ));

    // 7. 포인터 4대 천왕 개념
    const v0 = randInt(3, 9), v1 = v0 + randInt(4, 9);
    const kind = randInt(0, 3);
    const spec = [
      { expr: '*p++', res: `v=${v0}, a[0]=${v0}, *p=${v1}` },
      { expr: '(*p)++', res: `v=${v0}, a[0]=${v0 + 1}, *p=${v0 + 1}` },
      { expr: '*++p', res: `v=${v1}, a[0]=${v0}, *p=${v1}` },
      { expr: '++*p', res: `v=${v0 + 1}, a[0]=${v0 + 1}, *p=${v0 + 1}` }
    ][kind];
    list.push(makeMcq(
      'dm_f_ptr4', '9장 · 4대 천왕 판별',
      `int a[2] = {${v0}, ${v1}}; int *p = a; int v = ${spec.expr}; 직후 v, a[0], *p는?`,
      spec.res,
      [
        `v=${v0}, a[0]=${v0}, *p=${v1}`,
        `v=${v0}, a[0]=${v0 + 1}, *p=${v0 + 1}`,
        `v=${v1}, a[0]=${v0}, *p=${v1}`,
        `v=${v0 + 1}, a[0]=${v0 + 1}, *p=${v0 + 1}`,
        `v=${v1 + 1}, a[0]=${v0}, *p=${v1 + 1}`
      ],
      `${spec.expr} 실행 직후 결과: ${spec.res}`
    ));

    return list;
  }

  // --- 동적 출력값 예측 템플릿 28종 (모든 C 코드 MSVC 검증 완료 대상!) ---
  const traceTemplates = [
    // Ch. 8 (6)
    () => {
      const g = randInt(50, 99), s0 = randInt(1, 3), d1 = randInt(2, 4), d2 = randInt(2, 5);
      const a = s0 + d1, b = a + d2;
      return {
        id: 'dt_f_static', cats: ['ch8'], source: '8장 · static + 전역 shadowing',
        title: 'static 지역 변수와 전역 변수 가림',
        code: `#include <stdio.h>\nint x = ${g};\nint foo(int n) {\n    static int x = ${s0};\n    x += n;\n    return x;\n}\nint main(void) {\n    int a = foo(${d1});\n    int b = foo(${d2});\n    printf("%d %d %d", a, b, x);\n    return 0;\n}`,
        answer: `${a} ${b} ${g}`,
        hint: 'foo 내부 x와 main의 전역 x를 구분하세요.',
        trace: [`1회: x=${s0}+${d1}=${a}`, `2회: x=${a}+${d2}=${b}`, `전역 x=${g} 불변`]
      };
    },
    () => {
      const n = randInt(2, 4);
      const down = [], up = [];
      for (let i = n; i >= 1; i--) down.push(i);
      for (let i = 1; i <= n; i++) up.push(i);
      return {
        id: 'dt_f_recur', cats: ['ch8'], source: '8장 · 재귀 출력 순서',
        title: '재귀 호출 전/후 동시 출력',
        code: `#include <stdio.h>\nvoid f(int n) {\n    if (n <= 0) return;\n    printf("%d", n);\n    f(n - 1);\n    printf("%d", n);\n}\nint main(void) {\n    f(${n});\n    return 0;\n}`,
        answer: down.join('') + up.join(''),
        hint: '호출 전 printf와 호출 후 printf 순서를 따로 적어보세요.',
        trace: [`내려감: ${down.join('')}`, `올라옴: ${up.join('')}`]
      };
    },
    () => {
      const A = randInt(6, 10), B = randInt(4, 7), C = randInt(1, 5);
      const x1 = randInt(5, 19), x2 = randInt(5, 19), x3 = randInt(5, 19);
      const r = v => (v % A) % B + C;
      return {
        id: 'dt_f_modchain', cats: ['ch8'], source: '중간고사 복기 응용 · 연쇄 나머지',
        title: `함수 내 연쇄 나머지 (r % ${A} % ${B} + ${C})`,
        code: `#include <stdio.h>\nint pick(int r) {\n    return r % ${A} % ${B} + ${C};\n}\nint main(void) {\n    printf("%d %d %d", pick(${x1}), pick(${x2}), pick(${x3}));\n    return 0;\n}`,
        answer: `${r(x1)} ${r(x2)} ${r(x3)}`,
        hint: '왼쪽 나머지 연산부터 차례로 계산하세요.',
        trace: [`${x1}: ${r(x1)}`, `${x2}: ${r(x2)}`, `${x3}: ${r(x3)}`]
      };
    },
    () => {
      const n = randInt(3, 9) * 2 + 1;
      const h1 = Math.trunc(n / 2.0), h2 = Math.trunc(n / 2);
      return {
        id: 'dt_f_rettype', cats: ['ch8'], source: '8장 · 반환형 형변환',
        title: 'int 반환형 vs double 반환형 정수 나눗셈',
        code: `#include <stdio.h>\nint half(int n) { return n / 2.0; }\ndouble dhalf(int n) { return n / 2; }\nint main(void) {\n    printf("%d %.1f", half(${n}), dhalf(${n}));\n    return 0;\n}`,
        answer: `${h1} ${h2}.0`,
        hint: 'return 식 자체의 계산과 반환형 변환 시점을 분리하세요.',
        trace: [`half(${n}) → ${h1}`, `dhalf(${n}) → 정수 몫 ${h2} → ${h2}.0`]
      };
    },
    () => {
      const base = randInt(2, 4), exp = randInt(2, 4);
      const pw = Math.pow(base, exp);
      return {
        id: 'dt_f_power', cats: ['ch8'], source: '8장 · 반복 power',
        title: 'power(x, y)와 power(x, 0)',
        code: `#include <stdio.h>\nint power(int x, int y) {\n    int r = 1;\n    for (int i = 0; i < y; i++) r *= x;\n    return r;\n}\nint main(void) {\n    printf("%d %d", power(${base}, ${exp}), power(${base}, 0));\n    return 0;\n}`,
        answer: `${pw} 1`,
        hint: 'y=0이면 반복이 0회입니다.',
        trace: [`${base}^${exp}=${pw}`, `${base}^0=1`]
      };
    },
    () => {
      const a = randInt(1, 5) + 0.1, b = -randInt(1, 4) - 0.3, c = -randInt(2, 6) - 0.5;
      const r1 = Math.ceil(a), r2 = Math.floor(b), r3 = Math.abs(c).toFixed(1);
      return {
        id: 'dt_f_math', cats: ['ch8'], source: '8장 · math.h 함수',
        title: 'ceil, floor(음수), fabs 조합',
        code: `#include <stdio.h>\n#include <math.h>\nint main(void) {\n    printf("%.0f %.0f %.1f", ceil(${a.toFixed(1)}), floor(${b.toFixed(1)}), fabs(${c.toFixed(1)}));\n    return 0;\n}`,
        answer: `${r1} ${r2} ${r3}`,
        hint: '음수의 floor는 더 작은 정수로 내려갑니다.',
        trace: [`ceil=${r1}, floor=${r2}, fabs=${r3}`]
      };
    },

    // Ch. 9 포인터 (8)
    () => {
      const b = pick([1000, 2000, 5000]);
      const k = randInt(1, 3);
      const t = 1 + k;
      return {
        id: 'dt_f_ptrarith', cats: ['ch9'], source: '9장 · 자료형별 포인터 산술',
        title: 'short*, int*, double* 의 p++ 후 p+k',
        code: `#include <stdio.h>\nint main(void) {\n    short *ps = (short *)${b};\n    int *pi = (int *)${b};\n    double *pd = (double *)${b};\n    ps++; pi++; pd++;\n    printf("%d %d %d", (int)(long long)(ps + ${k}), (int)(long long)(pi + ${k}), (int)(long long)(pd + ${k}));\n    return 0;\n}`,
        answer: `${b + t * 2} ${b + t * 4} ${b + t * 8}`,
        hint: `총 ${t}칸 × 자료형 바이트(2, 4, 8)!`,
        trace: [`short: ${b + t * 2}`, `int: ${b + t * 4}`, `double: ${b + t * 8}`]
      };
    },
    () => {
      const a0 = randInt(2, 9), a1 = randInt(10, 19), a2 = randInt(20, 29), a3 = randInt(30, 39);
      return {
        id: 'dt_f_ptr4', cats: ['ch9'], source: '9장 · 포인터 증감 4대 천왕',
        title: '*p++, (*p)++, *++p, ++*p 연속 실행',
        code: `#include <stdio.h>\nint main(void) {\n    int a[4] = {${a0}, ${a1}, ${a2}, ${a3}};\n    int *p = a;\n    int v1 = *p++;\n    int v2 = (*p)++;\n    int v3 = *++p;\n    int v4 = ++*p;\n    printf("%d %d %d %d", v1, v2, v3, v4);\n    return 0;\n}`,
        answer: `${a0} ${a1} ${a2} ${a2 + 1}`,
        hint: '각 줄마다 p의 위치와 배열 값을 표로 적어보세요.',
        trace: [`v1=${a0}(p→a[1])`, `v2=${a1}(a[1]=${a1 + 1})`, `v3=${a2}(p→a[2])`, `v4=${a2 + 1}`]
      };
    },
    () => {
      const a0 = randInt(3, 8), a1 = randInt(5, 12), a2 = randInt(10, 20), add = randInt(2, 5);
      return {
        id: 'dt_f_ptrarr_mut', cats: ['ch9'], source: '9장 · 4대 천왕 배열 변형',
        title: '포인터 증감 이후 배열 최종 값',
        code: `#include <stdio.h>\nint main(void) {\n    int a[3] = {${a0}, ${a1}, ${a2}};\n    int *p = a;\n    (*p)++;\n    *p++ += ${add};\n    ++*p;\n    printf("%d %d %d", a[0], a[1], a[2]);\n    return 0;\n}`,
        answer: `${a0 + 1 + add} ${a1 + 1} ${a2}`,
        hint: '*p++ += k 가 끝난 뒤 p가 다음 칸을 가리킵니다.',
        trace: [`a[0]=${a0 + 1}→${a0 + 1 + add}`, `a[1]=${a1 + 1}`, `a[2]=${a2}`]
      };
    },
    () => {
      const a = randInt(2, 7), b = randInt(8, 15), k = randInt(1, 4);
      return {
        id: 'dt_f_callref', cats: ['ch9'], source: '9장 · 반쪽 swap',
        title: 'Call-by-Value + Call-by-Reference 혼합',
        code: `#include <stdio.h>\nvoid mix(int x, int *y) {\n    int t = x;\n    x = *y;\n    *y = t + ${k};\n}\nint main(void) {\n    int a = ${a}, b = ${b};\n    mix(a, &b);\n    printf("%d %d", a, b);\n    return 0;\n}`,
        answer: `${a} ${a + k}`,
        hint: 'a는 값으로, b는 주소로 넘어갔습니다.',
        trace: [`a는 불변(${a})`, `*y = ${a} + ${k} = ${a + k}`]
      };
    },
    () => {
      const vals = [randInt(1, 5), randInt(2, 6), randInt(3, 7), randInt(4, 8), randInt(5, 9)];
      const m = randInt(2, 5);
      const n1 = vals[1] + vals[3], n4 = vals[2] * m;
      return {
        id: 'dt_f_ptrneg', cats: ['ch9'], source: '9장 · 음수 인덱스 p[-1]',
        title: '중간 포인터 p[-1], p[1], p[2] 변경',
        code: `#include <stdio.h>\nint main(void) {\n    int a[5] = {${vals.join(', ')}};\n    int *p = a + 2;\n    p[-1] += p[1];\n    p[2] = *p * ${m};\n    printf("%d %d %d", a[1], a[2], a[4]);\n    return 0;\n}`,
        answer: `${n1} ${vals[2]} ${n4}`,
        hint: 'p가 a[2]를 가리킴을 기준으로 계산하세요.',
        trace: [`a[1]=${vals[1]}+${vals[3]}=${n1}`, `a[2]=${vals[2]}`, `a[4]=${vals[2]}*${m}=${n4}`]
      };
    },
    () => {
      const a = [randInt(1, 5), randInt(6, 9), randInt(10, 15), randInt(16, 20)];
      const i1 = randInt(0, 1), i2 = randInt(3, 5);
      const diff = i2 - i1;
      return {
        id: 'dt_f_ptrdiff', cats: ['ch9'], source: '9장 · 포인터 뺄셈',
        title: 'double* 차 vs char* 바이트 차',
        code: `#include <stdio.h>\nint main(void) {\n    double d[6] = {0};\n    double *p1 = &d[${i1}], *p2 = &d[${i2}];\n    printf("%d %d", (int)(p2 - p1), (int)((char *)p2 - (char *)p1));\n    return 0;\n}`,
        answer: `${diff} ${diff * 8}`,
        hint: '원소 개수 차이와 바이트 차이를 비교하세요.',
        trace: [`double* 차: ${diff}`, `char* 차: ${diff * 8}`]
      };
    },
    () => {
      const x = randInt(2, 9), k1 = randInt(2, 6), k2 = randInt(2, 3);
      return {
        id: 'dt_f_alias', cats: ['ch9'], source: '9장 · 에일리어싱',
        title: '두 포인터가 같은 변수를 가리킬 때',
        code: `#include <stdio.h>\nint main(void) {\n    int x = ${x};\n    int *p = &x, *q = &x;\n    *p += ${k1};\n    *q *= ${k2};\n    printf("%d", x);\n    return 0;\n}`,
        answer: `${(x + k1) * k2}`,
        hint: 'p와 q 모두 같은 x의 주소를 들고 있습니다.',
        trace: [`x=${x}+${k1}=${x + k1}`, `x=${x + k1}*${k2}=${(x + k1) * k2}`]
      };
    },
    () => {
      const base = randInt(10, 35), div = randInt(3, 7);
      return {
        id: 'dt_f_divmodptr', cats: ['ch9'], source: '9장 · 포인터 출력 매개변수',
        title: '몫과 나머지를 포인터로 동시 반환',
        code: `#include <stdio.h>\nvoid dm(int a, int b, int *q, int *r) {\n    *q = a / b;\n    *r = a % b;\n}\nint main(void) {\n    int q, r;\n    dm(${base}, ${div}, &q, &r);\n    printf("%d %d", q, r);\n    return 0;\n}`,
        answer: `${Math.trunc(base / div)} ${base % div}`,
        hint: '정수 나눗셈의 몫과 나머지입니다.',
        trace: [`q=${Math.trunc(base / div)}, r=${base % div}`]
      };
    },

    // Ch. 10 문자열 (5)
    () => {
      const word = pick(['ABCDEF', 'PROGRAM', 'STUDENT', 'POINTER', 'MEMORY']);
      const cut = randInt(2, word.length - 2);
      return {
        id: 'dt_f_strcut', cats: ['ch10'], source: '10장 · 중간 NULL 절단',
        title: '문자열 중간 \'\\0\' 대입 후 %s, strlen, sizeof',
        code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = "${word}";\n    s[${cut}] = '\\0';\n    printf("%s %d %d", s, (int)strlen(s), (int)sizeof(s));\n    return 0;\n}`,
        answer: `${word.slice(0, cut)} ${cut} ${word.length + 1}`,
        hint: 'sizeof는 배열 선언 전체 크기, strlen은 NULL 전까지만!',
        trace: [`출력: ${word.slice(0, cut)}`, `strlen=${cut}, sizeof=${word.length + 1}`]
      };
    },
    () => {
      const a = pick(['AB', 'CD', 'HI', 'KO']);
      const b = pick(['WXYZ', '1234', 'QRST']);
      const off1 = randInt(1, 2), off2 = randInt(1, 2);
      const res = a + b.slice(off1);
      return {
        id: 'dt_f_strcat_off', cats: ['ch10'], source: '10장 · strcat + 오프셋',
        title: 'b + k 이어붙이기 후 a + m 출력',
        code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[20] = "${a}";\n    char b[] = "${b}";\n    strcat(a, b + ${off1});\n    printf("%s", a + ${off2});\n    return 0;\n}`,
        answer: res.slice(off2),
        hint: 'b + k 시작 위치와 a + m 시작 위치를 차례대로 계산하세요.',
        trace: [`a = "${res}"`, `a + ${off2} = "${res.slice(off2)}"`]
      };
    },
    () => {
      const w = pick(['cat', 'dog', 'sun', 'pen']);
      const same = randInt(0, 1) === 1;
      const w2 = same ? w : 'zoo';
      return {
        id: 'dt_f_strcmp_if', cats: ['ch10'], source: '10장 · strcmp 조건식',
        title: 'if (strcmp(s1, s2)) 분기 추적',
        code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    if (strcmp("${w}", "${w2}"))\n        printf("YES");\n    else\n        printf("NO");\n    return 0;\n}`,
        answer: same ? 'NO' : 'YES',
        hint: 'strcmp는 같을 때 0(거짓)을 반환합니다.',
        trace: [same ? '같음 → 0(거짓) → NO' : '다름 → 0이 아님(참) → YES']
      };
    },
    () => {
      const n1 = randInt(11, 49), n2 = randInt(5, 29);
      return {
        id: 'dt_f_atoi', cats: ['ch10'], source: '10장 · atoi & sprintf',
        title: '문자열 정수 변환 후 서식 버퍼 출력',
        code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    char buf[20];\n    int n = atoi("${n1}") + ${n2};\n    sprintf(buf, "S=%d", n);\n    printf("%s", buf);\n    return 0;\n}`,
        answer: `S=${n1 + n2}`,
        hint: 'atoi로 정수화한 뒤 sprintf 문자열을 그대로 출력합니다.',
        trace: [`n=${n1 + n2}`, `buf="S=${n1 + n2}"`]
      };
    },
    () => {
      const c1 = pick(['a', 'b', 'c', 'd']), d = randInt(1, 5);
      const upper = c1.toUpperCase();
      const dig = randInt(1, 5), dd = randInt(1, 3);
      return {
        id: 'dt_f_strascii', cats: ['ch10'], source: '10장 · 문자열 ASCII 변환',
        title: '소문자→대문자 및 숫자 문자 +k 변환',
        showAsciiTable: true,
        code: `#include <stdio.h>\nint main(void) {\n    char s[] = "${c1}${dig}x";\n    s[0] = s[0] - ('a' - 'A');\n    s[1] = s[1] + ${dd};\n    printf("%s", s);\n    return 0;\n}`,
        answer: `${upper}${dig + dd}x`,
        hint: '아스키코드 표에서 소문자-대문자 간격(32)과 숫자 문자를 확인하세요.',
        trace: [`'${c1}'→'${upper}'`, `'${dig}'+${dd}→'${dig + dd}'`]
      };
    },

    // Ch. 11 구조체·공용체·열거형 (5)
    () => {
      const x = randInt(1, 9), y = randInt(1, 9), k = randInt(2, 7);
      return {
        id: 'dt_f_structval', cats: ['ch11'], source: '11장 · 구조체 값 vs 포인터 전달',
        title: '구조체 복사 전달과 주소 전달 혼합',
        code: `#include <stdio.h>\nstruct V { int x, y; };\nvoid f1(struct V v) { v.x += ${k}; }\nvoid f2(struct V *p) { p->y += ${k}; }\nint main(void) {\n    struct V a = {${x}, ${y}}, b = a;\n    f1(a); f2(&b);\n    printf("%d %d %d %d", a.x, a.y, b.x, b.y);\n    return 0;\n}`,
        answer: `${x} ${y} ${x} ${y + k}`,
        hint: '배열과 달리 구조체는 기본이 Call-by-Value입니다.',
        trace: [`a 불변: ${x} ${y}`, `b.y만 +${k} → ${x} ${y + k}`]
      };
    },
    () => {
      const x = randInt(2, 9), y = randInt(2, 9);
      return {
        id: 'dt_f_desig', cats: ['ch11'], source: '11장 · 지정 초기화자',
        title: '순서를 바꾼 구조체 멤버 초기화',
        code: `#include <stdio.h>\nstruct P { int x, y, z; };\nint main(void) {\n    struct P a = { .y = ${y}, .x = ${x} };\n    printf("%d %d %d", a.x, a.y, a.z);\n    return 0;\n}`,
        answer: `${x} ${y} 0`,
        hint: '빠진 멤버는 자동으로 0 초기화됩니다.',
        trace: [`x=${x}, y=${y}, z=0`]
      };
    },
    () => {
      const x = randInt(3, 12), add = randInt(2, 6), mul = randInt(2, 3);
      return {
        id: 'dt_f_structptr', cats: ['ch11'], source: '11장 · (*p).m & p->m',
        title: '구조체 포인터 멤버 연속 갱신',
        code: `#include <stdio.h>\nstruct B { int n; };\nint main(void) {\n    struct B x = {${x}};\n    struct B *p = &x;\n    (*p).n += ${add};\n    p->n *= ${mul};\n    printf("%d", x.n);\n    return 0;\n}`,
        answer: `${(x + add) * mul}`,
        hint: '두 표기 모두 같은 x.n을 수정합니다.',
        trace: [`(${x}+${add})*${mul}=${(x + add) * mul}`]
      };
    },
    () => {
      const codeNum = randInt(65, 70);
      const ch = String.fromCharCode(codeNum);
      return {
        id: 'dt_f_union_enum', cats: ['ch11'], source: '11장 · union & enum & ASCII',
        title: 'enum 값을 union에 저장해 %c 출력',
        showAsciiTable: true,
        code: `#include <stdio.h>\nenum M { M0, M1 = ${codeNum - 1}, M2 };\nunion U { int i; char c; };\nint main(void) {\n    union U u;\n    u.i = M2;\n    printf("%d %c %d", M0, u.c, (int)sizeof(u));\n    return 0;\n}`,
        answer: `0 ${ch} 4`,
        hint: 'M2 값과 아스키코드 표, union 크기를 확인하세요.',
        trace: [`M0=0, M2=${codeNum}('${ch}'), sizeof=4`]
      };
    },
    () => {
      const m1 = randInt(1, 3), m2 = randInt(8, 15);
      return {
        id: 'dt_f_enum_sum', cats: ['ch11'], source: '11장 · enum 수식 계산',
        title: '지정값 이후 자동 +1 증가',
        code: `#include <stdio.h>\nenum D { D1 = ${m1}, D2, D3 = ${m2}, D4, D5 };\nint main(void) {\n    printf("%d", D2 + D5);\n    return 0;\n}`,
        answer: `${(m1 + 1) + (m2 + 2)}`,
        hint: '각 열거 상수의 숫자를 하나씩 써보세요.',
        trace: [`D2=${m1 + 1}, D5=${m2 + 2}`]
      };
    },

    // Ch. 12~13 파일 입출력 & 동적 메모리 (4)
    () => {
      const s = 'ABCDEFGH';
      const off = randInt(1, 4);
      return {
        id: 'dt_f_fseek_end', cats: ['ch1213'], source: '12장 · fseek(SEEK_END)',
        title: '파일 끝 기준 음수 오프셋 읽기',
        code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_dt_end.txt", "w+");\n    fputs("${s}", fp);\n    fseek(fp, -${off}, SEEK_END);\n    int c = fgetc(fp);\n    fclose(fp);\n    remove("_dt_end.txt");\n    printf("%c", c);\n    return 0;\n}`,
        answer: s[s.length - off],
        hint: '전체 길이에서 뒤로 몇 칸 이동했는지 세어보세요.',
        trace: [`인덱스 ${s.length - off} → '${s[s.length - off]}'`]
      };
    },
    () => {
      const base = 'HELLO WORLD';
      const rep = pick(['CEXAM', 'FINAL', 'MAGIC']);
      const expected = base.slice(0, 6) + rep;
      return {
        id: 'dt_f_fseek_set', cats: ['ch1213'], source: '12장 · fseek(SEEK_SET) 덮어쓰기',
        title: '중간 덮어쓰기와 ftell 길이 확인',
        code: `#define _CRT_SECURE_NO_WARNINGS\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen("_dt_set.txt", "w+");\n    fputs("${base}", fp);\n    fseek(fp, 6, SEEK_SET);\n    fputs("${rep}", fp);\n    fseek(fp, 0, SEEK_END);\n    long sz = ftell(fp);\n    rewind(fp);\n    char buf[30] = {0};\n    fgets(buf, 30, fp);\n    fclose(fp);\n    remove("_dt_set.txt");\n    printf("%s %ld", buf, sz);\n    return 0;\n}`,
        answer: `${expected} ${base.length}`,
        hint: '6번 위치부터 5글자가 덮어씌워집니다.',
        trace: [`"${expected}", 길이=${base.length}`]
      };
    },
    () => {
      const v0 = randInt(2, 7), add1 = randInt(3, 8), v3 = randInt(10, 20);
      return {
        id: 'dt_f_calloc', cats: ['ch1213'], source: '13장 · calloc + 포인터 이동',
        title: 'calloc 초기화 후 포인터 오프셋 갱신',
        code: `#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)calloc(4, sizeof(int));\n    int *q = p;\n    *q++ = ${v0};\n    (*q) += ${add1};\n    q[2] = ${v3};\n    printf("%d %d %d %d", p[0], p[1], p[2], p[3]);\n    free(p);\n    return 0;\n}`,
        answer: `${v0} ${add1} 0 ${v3}`,
        hint: 'q가 가리키는 칸이 p의 몇 번째 칸인지 따라가세요.',
        trace: [`p[0]=${v0}, p[1]=${add1}, p[2]=0, p[3]=${v3}`]
      };
    },
    () => {
      const p0 = randInt(50, 150), p1 = randInt(50, 150);
      return {
        id: 'dt_f_dynstruct', cats: ['ch1213'], source: '13장 · 동적 구조체 배열',
        title: '동적 Book 구조체 배열 멤버 합',
        code: `#include <stdio.h>\n#include <stdlib.h>\nstruct Book { int id; int page; };\nint main(void) {\n    struct Book *p = (struct Book *)malloc(2 * sizeof(struct Book));\n    p[0].page = ${p0};\n    (*(p + 1)).page = ${p1};\n    printf("%d", p->page + (p + 1)->page);\n    free(p);\n    return 0;\n}`,
        answer: `${p0 + p1}`,
        hint: 'p->page == p[0].page, (p+1)->page == p[1].page',
        trace: [`${p0} + ${p1} = ${p0 + p1}`]
      };
    },
    () => {
      const s = randInt(1, 5) * 10;
      const arr = [s, s + 5, s + 10, s + 15];
      return {
        id: 'dt_f_ptrcomma', cats: ['ch9'], source: '교수님 성향 추론 · 포인터 루프 콤마 출력',
        title: 'printf("%d,", *p++) 마지막 콤마 포함 출력',
        code: `#include <stdio.h>\nint main(void) {\n    int a[4] = {${arr.join(', ')}};\n    int *p = a;\n    for (int i = 0; i < 4; i++) printf("%d,", *p++);\n    return 0;\n}`,
        answer: `${arr.join(',')},`,
        hint: '따옴표 안의 콤마(,)가 마지막 원소 뒤에도 출력되는지 확인하세요.',
        trace: [`출력: ${arr.join(',')},`]
      };
    },
    () => {
      const w1 = pick(['HI', 'OK', 'GO', 'AB']);
      const w2 = pick(['CD', 'XY', 'PQ', 'MN']);
      const w3 = pick(['EF', 'ZZ', 'RS', 'KT']);
      return {
        id: 'dt_f_puts_nl', cats: ['ch10'], source: '교수님 성향 추론 · puts 자동 줄바꿈',
        title: 'puts() 와 printf() 줄바꿈 혼용 추적',
        code: `#include <stdio.h>\nint main(void) {\n    puts("${w1}");\n    printf("${w2}");\n    puts("${w3}");\n    return 0;\n}`,
        answer: `${w1}\n${w2}${w3}`,
        hint: 'puts는 자동으로 줄을 바꾸고 printf는 바꾸지 않습니다.',
        trace: [`1행: ${w1}`, `2행: ${w2}${w3}`]
      };
    },
    () => {
      const rows = pick([2, 3, 4]);
      const cols = pick([8, 10, 12]);
      const w = pick(['cat', 'code', 'hello', 'exam', 'c']);
      return {
        id: 'dt_f_str2d_sz', cats: ['ch10'], source: '교수님 성향 추론 · 2D 문자열 sizeof & strlen',
        title: `char m[${rows}][${cols}] 의 sizeof(m), sizeof(m[0]), strlen(m[1])`,
        code: `#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char m[${rows}][${cols}] = {"a", "${w}"};\n    printf("%d %d %d", (int)sizeof(m), (int)sizeof(m[0]), (int)strlen(m[1]));\n    return 0;\n}`,
        answer: `${rows * cols} ${cols} ${w.length}`,
        hint: '전체 바이트, 한 행의 바이트, 실제 글자 수를 구분하세요.',
        trace: [`sizeof(m)=${rows * cols}`, `sizeof(m[0])=${cols}`, `strlen("${w}")=${w.length}`]
      };
    }
  ];

  window.generateDynamicMockExam = function () {
    const TOTAL = 40;
    const mcqTarget = randInt(14, 20);
    const traceTarget = TOTAL - mcqTarget;

    const dynMcqs = shuffle(genDynMcqList());
    const staticMcqs = shuffle((window.PROFESSOR_MCQ || []).map(m => shuffleMcqChoices(m)));

    const pickedMcqs = [];
    const maxDyn = Math.min(dynMcqs.length, Math.max(4, Math.floor(mcqTarget / 2)));
    for (let i = 0; i < maxDyn && pickedMcqs.length < mcqTarget; i++) pickedMcqs.push(dynMcqs[i]);
    for (let i = 0; i < staticMcqs.length && pickedMcqs.length < mcqTarget; i++) pickedMcqs.push(staticMcqs[i]);

    const shuffledTemplates = shuffle(traceTemplates);
    const pickedTraces = [];
    for (let i = 0; i < traceTarget; i++) {
      const tpl = shuffledTemplates[i % shuffledTemplates.length];
      pickedTraces.push(tpl());
    }

    const items = shuffle([
      ...pickedMcqs.map(m => ({ type: 'mcq', data: m })),
      ...pickedTraces.map(q => ({ type: 'trace', data: q }))
    ]);

    return {
      items,
      mcqCount: pickedMcqs.length,
      traceCount: pickedTraces.length
    };
  };
})();
