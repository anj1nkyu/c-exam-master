// 기말고사 8~13장 1초 컷 스피드 드릴 (48문항: fs01 ~ fs48, 4지선다)
window.SPEED_DRILL = [
  // ch8 (10)
  { id: 'fs01', cat: 'ch8', q: '함수 호출 시 넘기는 값(argument)과 받는 변수(parameter)를 순서대로 짝지은 것은?', choices: ['매개변수 / 인수', '인수 / 매개변수', '전역변수 / 정적변수', '반환값 / 지역변수'], ans: 1, exp: '호출하는 쪽의 값이 인수(argument), 함수 정의 헤더의 변수가 매개변수(parameter)입니다.' },
  { id: 'fs02', cat: 'ch8', q: 'C언어 함수가 한 번의 return으로 돌려줄 수 있는 최대 값의 개수는?', choices: ['0개', '1개', '2개', '제한 없음'], ans: 1, exp: '매개변수는 여러 개 가능하지만, return으로 반환하는 값은 반드시 최대 1개입니다.' },
  { id: 'fs03', cat: 'ch8', q: 'int f(void) { return 4.9; } 가 실제로 반환하는 값은?', choices: ['5', '4', '4.9', '컴파일 오류'], ans: 1, exp: '반환형이 int이므로 소수점 이하가 버려져 4가 반환됩니다.' },
  { id: 'fs04', cat: 'ch8', q: '올바른 함수 원형(prototype) 선언은?', choices: ['int add(int a, int b)', 'int add(int, int);', 'add(int, int):', 'void add(a, b);'], ans: 1, exp: '원형 선언은 매개변수 이름을 생략해도 되며 끝에 세미콜론(;)이 필수입니다.' },
  { id: 'fs05', cat: 'ch8', q: '초기화하지 않은 전역 변수와 지역 변수의 초기값은?', choices: ['둘 다 0', '둘 다 쓰레기값', '전역 0, 지역 쓰레기값', '전역 쓰레기값, 지역 0'], ans: 2, exp: '전역/static 변수는 자동 0 초기화, 일반 지역 변수는 쓰레기값이 들어 있습니다.' },
  { id: 'fs06', cat: 'ch8', q: '함수가 호출될 때마다 기존 값을 계속 유지하는 지역 변수 선언 키워드는?', choices: ['auto', 'static', 'void', 'extern'], ans: 1, exp: 'static 지역 변수는 프로그램이 끝날 때까지 값을 유지하며 자동 0 초기화됩니다.' },
  { id: 'fs07', cat: 'ch8', q: 'rand() % 8 % 5 + 3 이 만들어낼 수 있는 정수 범위는?', choices: ['3 ~ 10', '3 ~ 7', '0 ~ 7', '3 ~ 8'], ans: 1, exp: '%8 → 0~7, 다시 %5 → 0~4, +3 → 3~7! (공식: C ~ C + min(A,B) - 1)' },
  { id: 'fs08', cat: 'ch8', q: 'rand() % 6 % 10 + 2 의 결과 범위는?', choices: ['2 ~ 11', '2 ~ 7', '2 ~ 17', '0 ~ 6'], ans: 1, exp: 'min(6, 10) = 6이므로 0~5 + 2 = 2 ~ 7!' },
  { id: 'fs09', cat: 'ch8', q: '<math.h>의 ceil(3.1) 과 floor(3.9) 결과는?', choices: ['3.0, 3.0', '4.0, 3.0', '4.0, 4.0', '3.0, 4.0'], ans: 1, exp: 'ceil은 올림(4.0), floor는 내림(3.0)입니다.' },
  { id: 'fs10', cat: 'ch8', q: '재귀 함수에서 무한 호출을 막기 위해 반드시 필요한 것은?', choices: ['static 변수', '종료 조건(base case)', '전역 변수', 'scanf'], ans: 1, exp: '종료 조건이 없으면 자기 호출이 끝나지 않아 스택 오버플로우가 발생합니다.' },

  // ch9 (12)
  { id: 'fs11', cat: 'ch9', q: 'int *p = &x; 에서 변수 p 안에 실제로 들어 있는 것은?', choices: ['x의 값', 'x의 메모리 주소', 'x의 크기(4)', 'x의 이름'], ans: 1, exp: '포인터 변수에는 항상 메모리 주소(번지)가 저장됩니다.' },
  { id: 'fs12', cat: 'ch9', q: 'double *p = (double *)1000; 일 때 p + 2 의 값은?', choices: ['1002', '1004', '1008', '1016'], ans: 3, exp: 'double은 8바이트! 1000 + 2×8 = 1016!' },
  { id: 'fs13', cat: 'ch9', q: 'int *p = (int *)1000; 일 때 p + 3 의 값은?', choices: ['1003', '1006', '1012', '1024'], ans: 2, exp: 'int는 4바이트! 1000 + 3×4 = 1012!' },
  { id: 'fs14', cat: 'ch9', q: 'short *p = (short *)2000; 일 때 ++p 의 값은?', choices: ['2001', '2002', '2004', '2008'], ans: 1, exp: 'short는 2바이트이므로 ++p는 2002!' },
  { id: 'fs15', cat: 'ch9', q: 'char *p = (char *)500; 일 때 p + 5 의 값은?', choices: ['505', '510', '520', '540'], ans: 0, exp: 'char는 1바이트이므로 500 + 5×1 = 505!' },
  { id: 'fs16', cat: 'ch9', q: 'a={10,20,30}, p=a; 일 때 v = *p++; 후 v와 *p는?', choices: ['v=20, *p=20', 'v=10, *p=20', 'v=11, *p=11', 'v=10, *p=11'], ans: 1, exp: '*p++는 현재 값(10)을 먼저 쓰고, 그 다음 주소 p를 다음 칸(20)으로 옮깁니다.' },
  { id: 'fs17', cat: 'ch9', q: 'a={10,20,30}, p=a; 일 때 v = (*p)++; 후 v와 a[0]는?', choices: ['v=10, a[0]=11', 'v=11, a[0]=11', 'v=10, a[0]=20', 'v=20, a[0]=20'], ans: 0, exp: '(*p)++는 현재 값(10)을 먼저 쓰고 그 칸의 값(a[0])을 11로 올립니다.' },
  { id: 'fs18', cat: 'ch9', q: 'a={10,20,30}, p=a; 일 때 v = *++p; 후 v와 *p는?', choices: ['v=10, *p=20', 'v=20, *p=20', 'v=11, *p=11', 'v=10, *p=11'], ans: 1, exp: '*++p는 주소 p를 먼저 다음 칸으로 이동한 뒤 그 값(20)을 읽습니다.' },
  { id: 'fs19', cat: 'ch9', q: 'a={10,20,30}, p=a; 일 때 v = ++*p; 후 v와 a[0]는?', choices: ['v=10, a[0]=11', 'v=11, a[0]=11', 'v=20, a[0]=20', 'v=11, a[0]=10'], ans: 1, exp: '++*p는 가리키는 값(a[0])을 먼저 11로 올린 뒤 v에 11을 대입합니다.' },
  { id: 'fs20', cat: 'ch9', q: 'void swap(int x, int y) 로 a, b를 호출한 직후 원본 a, b는?', choices: ['서로 바뀜', '변하지 않음', '0이 됨', '컴파일 오류'], ans: 1, exp: 'Call-by-Value는 복사본만 바꾸므로 호출측 원본은 변하지 않습니다.' },
  { id: 'fs21', cat: 'ch9', q: 'int a[4]={5,10,15,20}; int *p=&a[3]; 일 때 p[-2]는?', choices: ['5', '10', '15', '오류'], ans: 1, exp: 'p[-2] == *(p - 2) == a[3 - 2] == a[1] == 10!' },
  { id: 'fs22', cat: 'ch9', q: '아무 변수도 가리키지 않는 포인터를 안전하게 초기화하는 상수는?', choices: ['EOF', 'VOID', 'NULL', 'ZERO'], ans: 2, exp: 'NULL을 대입해두고 역참조 전 if (p != NULL)로 확인합니다.' },

  // ch10 (9)
  { id: 'fs23', cat: 'ch10', q: '문자열 "Code" 를 저장하는 char 배열의 최소 크기는?', choices: ['4', '5', '6', '8'], ans: 1, exp: '4글자 + 끝에 붙는 NULL 문자(\'\\0\') 1칸 = 5바이트!' },
  { id: 'fs24', cat: 'ch10', q: 'char s[] = "ABC"; 일 때 strlen(s) 와 sizeof(s) 는?', choices: ['3, 3', '4, 4', '3, 4', '4, 3'], ans: 2, exp: 'strlen은 \'\\0\' 제외 3, sizeof는 \'\\0\' 포함 4!' },
  { id: 'fs25', cat: 'ch10', q: 'strcmp("cat", "cat") 의 반환값은?', choices: ['1', '0', '-1', '3'], ans: 1, exp: '두 문자열이 완전히 같으면 0을 반환합니다.' },
  { id: 'fs26', cat: 'ch10', q: '두 문자열 s1, s2가 같은지 비교하는 올바른 조건식은?', choices: ['s1 == s2', 'strcmp(s1, s2) == 1', 'strcmp(s1, s2) == 0', 'strcpy(s1, s2) == 0'], ans: 2, exp: '==는 주소 비교이므로 반드시 strcmp(s1, s2) == 0을 써야 합니다.' },
  { id: 'fs27', cat: 'ch10', q: 'char s[10]; 선언 이후 문자열 "hi"를 복사하는 올바른 문장은?', choices: ['s = "hi";', 'strcpy(s, "hi");', 'strcmp(s, "hi");', 'strcat("hi", s);'], ans: 1, exp: '배열 이름은 상수 주소라 = 대입이 불가하므로 strcpy를 사용합니다.' },
  { id: 'fs28', cat: 'ch10', q: 'char *p = "Hello"; 에서 런타임 충돌(크래시)을 일으키는 문장은?', choices: ['p = "Bye";', 'printf("%s", p);', 'p[0] = \'h\';', 'strlen(p);'], ans: 2, exp: '문자열 리터럴은 읽기 전용 영역에 있으므로 p[0]으로 수정하면 충돌합니다!' },
  { id: 'fs29', cat: 'ch10', q: '버퍼를 쓰지 않고, 화면에 에코(표시)도 안 하며 문자 1개를 입력받는 함수는?', choices: ['getchar()', '_getch()', '_getche()', 'scanf()'], ans: 1, exp: '<conio.h>의 _getch()는 무버퍼·무에코 입력입니다.' },
  { id: 'fs30', cat: 'ch10', q: '문자열 "256" 을 정수 256 으로 변환하는 함수는?', choices: ['strlen', 'atoi', 'strcat', 'puts'], ans: 1, exp: '<stdlib.h>의 atoi("256") → 256!' },
  { id: 'fs31', cat: 'ch10', q: 'scanf("%s", buf); 로 입력받을 수 없는 경우는?', choices: ['영문자', '숫자', '공백이 포함된 문장 전체', '밑줄 문자'], ans: 2, exp: '%s는 공백에서 입력이 끊기므로 문장 전체는 gets_s 등을 씁니다.' },

  // ch11 (8)
  { id: 'fs32', cat: 'ch11', q: '구조체 정의가 끝나는 } 뒤에 반드시 붙여야 하는 기호는?', choices: [':', ';', ',', '없음'], ans: 1, exp: 'struct student { ... }; 세미콜론이 없으면 컴파일 오류입니다.' },
  { id: 'fs33', cat: 'ch11', q: '같은 구조체 변수 p1, p2 에 대해 컴파일 오류가 나는 문장은?', choices: ['p2 = p1;', 'if (p1 == p2)', 'p1.x = p2.x;', 'scanf("%d", &p1.x);'], ans: 1, exp: '대입(p2 = p1)은 되지만 비교(p1 == p2)는 컴파일 오류!' },
  { id: 'fs34', cat: 'ch11', q: '구조체 포인터 p로 멤버 grade에 접근하는 올바른 표기가 아닌 것은?', choices: ['p->grade', '(*p).grade', '*p.grade', '모두 맞다'], ans: 2, exp: '. 연산자가 * 보다 우선순위가 높아 *p.grade는 *(p.grade)로 해석되어 오류!' },
  { id: 'fs35', cat: 'ch11', q: '구조체를 함수 인수로 그냥(포인터 없이) 넘길 때 전달 방식은?', choices: ['Call-by-Value', 'Call-by-Reference', '항상 전역 공유', '배열과 동일'], ans: 0, exp: '배열과 달리 구조체는 복사본(Call-by-Value)으로 넘어갑니다.' },
  { id: 'fs36', cat: 'ch11', q: 'union u { char c; int i; double d; }; 의 크기는? (패딩 없음 기준)', choices: ['1바이트', '4바이트', '8바이트', '13바이트'], ans: 2, exp: '공용체는 모든 멤버가 메모리를 공유하므로 가장 큰 멤버(double 8바이트) 크기입니다.' },
  { id: 'fs37', cat: 'ch11', q: 'enum { A, B = 5, C, D }; 에서 A와 D의 값은?', choices: ['0, 7', '1, 7', '0, 6', '5, 7'], ans: 0, exp: 'A=0, B=5, C=6, D=7!' },
  { id: 'fs38', cat: 'ch11', q: 'typedef struct point { int x, y; } POINT; 이후 올바른 변수 선언은?', choices: ['POINT p;', 'typedef p;', 'point p;', 'struct POINT p;'], ans: 0, exp: 'typedef로 지정한 별명 POINT를 자료형처럼 바로 사용합니다.' },
  { id: 'fs39', cat: 'ch11', q: '구조체 안의 char name[10]; 멤버에 "Kim"을 넣는 올바른 코드는?', choices: ['s.name = "Kim";', 'strcpy(s.name, "Kim");', 's->name = "Kim";', 'strcmp(s.name, "Kim");'], ans: 1, exp: '배열 멤버이므로 = 대입 대신 strcpy를 써야 합니다.' },

  // ch1213 (9)
  { id: 'fs40', cat: 'ch1213', q: '파일 열기 모드 중 기존 파일 내용을 지우지 않고 끝에 이어 쓰는 모드는?', choices: ['"r"', '"w"', '"a"', '"x"'], ans: 2, exp: '"a"(append)는 기존 내용 뒤에 이어 쓰고, "w"는 기존 내용을 지웁니다.' },
  { id: 'fs41', cat: 'ch1213', q: 'fgetc(fp)의 반환값을 저장할 변수 c의 올바른 자료형은?', choices: ['char', 'int', 'double', 'FILE*'], ans: 1, exp: 'EOF(-1)를 정상 문자와 구분하려면 반드시 int형이어야 합니다!' },
  { id: 'fs42', cat: 'ch1213', q: 'fseek(fp, 0, SEEK_END); 직후 ftell(fp)를 호출하면 얻는 값은?', choices: ['0', '파일의 총 바이트 크기', '줄 개수', '-1'], ans: 1, exp: '파일 끝으로 이동한 뒤 현재 위치를 읽으면 파일 크기(바이트)가 됩니다.' },
  { id: 'fs43', cat: 'ch1213', q: 'SEEK_SET, SEEK_CUR, SEEK_END의 숫자 상수 값은 순서대로?', choices: ['1, 2, 3', '0, 1, 2', '-1, 0, 1', '0, -1, 1'], ans: 1, exp: 'SEEK_SET=0(처음), SEEK_CUR=1(현재), SEEK_END=2(끝).' },
  { id: 'fs44', cat: 'ch1213', q: 'fwrite(buf, sizeof(int), 5, fp); 가 파일에 쓰는 총 바이트 수는?', choices: ['5', '9', '20', '4'], ans: 2, exp: 'sizeof(int)(4) × 5 = 20바이트!' },
  { id: 'fs45', cat: 'ch1213', q: 'malloc(), calloc(), realloc(), free() 를 사용하기 위한 헤더 파일은?', choices: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<math.h>'], ans: 2, exp: '동적 메모리 함수 4총사는 모두 <stdlib.h>에 선언되어 있습니다.' },
  { id: 'fs46', cat: 'ch1213', q: 'malloc이 할당에 실패했을 때 반환하는 값은?', choices: ['0이 아닌 오류코드', 'NULL', '-1', 'EOF'], ans: 1, exp: '항상 if (p == NULL) 로 실패 여부를 점검해야 합니다.' },
  { id: 'fs47', cat: 'ch1213', q: '할당된 메모리를 모두 0으로 자동 초기화해주는 동적 할당 함수는?', choices: ['malloc', 'calloc', 'realloc', 'free'], ans: 1, exp: 'calloc(count, size)는 0으로 초기화, malloc은 쓰레기값 상태!' },
  { id: 'fs48', cat: 'ch1213', q: 'int 5개를 동적 할당한 뒤 free(p); 를 호출하지 않으면 생기는 문제는?', choices: ['컴파일 오류', '즉시 0 초기화', '메모리 누수(memory leak)', '자동으로 배열 크기 축소'], ans: 2, exp: '반납하지 않은 힙 메모리는 계속 쌓여 메모리 누수를 일으킵니다.' }
];
