// ⚡ 1초 컷 스피드 드릴 (4지선다 반사 암기, 36문항)
window.SPEED_DRILL = [
  // format: 형식 지정자 & 자료형
  { id: 'sp01', cat: 'format', q: 'double형 변수를 scanf로 입력받을 때 반드시 써야 하는 형식 지정자는?', choices: ['%f', '%lf', '%d', '%ld'], ans: 1, exp: 'scanf에서는 float=%f, double=%lf를 엄격히 구분해야 합니다! (2장 p.45, 3장 p.48)' },
  { id: 'sp02', cat: 'format', q: 'Visual Studio 기준 short 자료형의 크기와 표현 범위는?', choices: ['1byte (-128~127)', '2byte (-32768~32767)', '4byte (-21억~21억)', '8byte'], ans: 1, exp: '3장 p.14 별표 암기! short는 2바이트, -32768 ~ 32767입니다.' },
  { id: 'sp03', cat: 'format', q: 'short형 변수의 입출력 형식 지정자 %hi에서 hi의 뜻은?', choices: ['high int', 'half int', 'hex int', 'huge int'], ans: 1, exp: '3장 p.27 필기! int(4바이트)의 절반(2바이트)이라 half int(%hi)입니다.' },
  { id: 'sp04', cat: 'format', q: 'long long 자료형의 바이트 크기와 형식 지정자는?', choices: ['4byte / %ld', '8byte / %lld', '8byte / %lf', '4byte / %lld'], ans: 1, exp: '3장 p.14–16 암기! long long은 8바이트, %lld입니다.' },
  { id: 'sp05', cat: 'format', q: 'char 자료형의 바이트 크기와 표현 범위는?', choices: ['1byte (-128~127)', '2byte (-32768~32767)', '1byte (0~255)', '4byte'], ans: 0, exp: '기본 signed char는 1바이트, -128 ~ 127입니다.' },
  { id: 'sp06', cat: 'format', q: 'printf("%#x", 128); 의 출력 결과는?', choices: ['80', '0x80', '#80', '0200'], ans: 1, exp: '3장 p.30 질문! #은 16진수 접두사 0x를 붙여 출력하므로 0x80입니다.' },
  { id: 'sp07', cat: 'format', q: 'int a = 9.99; 실행 후 변수 a의 값은?', choices: ['10', '9', '9.99', '컴파일 오류'], ans: 1, exp: '정수형 대입은 반올림 없이 소수점 무조건 버림 → 9!' },
  { id: 'sp08', cat: 'format', q: '다음 중 올바른 C언어 변수 이름(식별자)은?', choices: ['2nd_score', 'my score', '_total_1', 'int'], ans: 2, exp: '3장 p.12! 첫 글자는 영문자 또는 밑줄(_)만 가능하고 공백·키워드는 불가합니다.' },
  { id: 'sp09', cat: 'format', q: 'scanf에서 변수 앞에 &를 붙이는 이유는?', choices: ['비트 AND 연산을 하려고', '변수의 메모리 주소(저장 위치)를 알려주려고', '속도를 빠르게 하려고', '실수를 정수로 바꾸려고'], ans: 1, exp: 'scanf는 키보드 입력을 변수 상자에 넣어야 하므로 메모리 주소(&)가 필수입니다!' },
  { id: 'sp10', cat: 'format', q: 'Visual Studio에서 scanf 오류(C4996)를 해결하는 전처리기 문장은?', choices: ['#include _CRT_SECURE_NO_WARNINGS', '#define _CRT_SECURE_NO_WARNING', '#define _CRT_SECURE_NO_WARNINGS', '#define CRT_NO_WARNINGS'], ans: 2, exp: '2장 p.41 별표 2개! #define과 맨 끝 복수형 S를 꼭 확인하세요.' },
  { id: 'sp11', cat: 'format', q: 'short s = 32767; s = s + 1; 일 때 s의 값은?', choices: ['32768', '0', '-32768', '-1'], ans: 2, exp: '오버플로우가 발생해 최솟값 -32768로 한 바퀴 순환합니다!' },
  { id: 'sp12', cat: 'format', q: 'printf("%.2lf", 2.346); 의 출력 결과는?', choices: ['2.34', '2.35', '2.346', '2'], ans: 1, exp: '%.2lf는 소수점 셋째 자리에서 반올림해 둘째 자리까지 출력 → 2.35!' },

  // ops: 우선순위·형변환·연산
  { id: 'sp13', cat: 'ops', q: 'int x = 5; int y = x++; 실행 직후 x와 y의 값은?', choices: ['x=6, y=6', 'x=6, y=5', 'x=5, y=6', 'x=5, y=5'], ans: 1, exp: '후위 증감(x++)은 현재 값(5)을 먼저 y에 대입한 뒤 x를 6으로 올립니다!' },
  { id: 'sp14', cat: 'ops', q: 'int x = 5; int y = ++x; 실행 직후 x와 y의 값은?', choices: ['x=6, y=6', 'x=6, y=5', 'x=5, y=6', 'x=5, y=5'], ans: 0, exp: '전위 증감(++x)은 먼저 x를 6으로 올린 뒤 y에 대입합니다!' },
  { id: 'sp15', cat: 'ops', q: '(3 >= 2) + 5 의 계산 결과는?', choices: ['1', '5', '6', '오류'], ans: 2, exp: '4장 p.33 시험 출제 유형! (3 >= 2)는 참이므로 1, 1 + 5 = 6!' },
  { id: 'sp16', cat: 'ops', q: '3 >= 2 + 5 의 계산 결과는? (괄호 없음!)', choices: ['6', '1', '0', '7'], ans: 2, exp: '산술(+)이 관계(>=)보다 우선! 3 >= 7 이 되어 거짓(0)!' },
  { id: 'sp17', cat: 'ops', q: '(double)5 / 4 의 계산 결과는?', choices: ['1.0', '1.25', '1', '2.0'], ans: 1, exp: '(double)이 5에 먼저 적용되어 5.0 / 4 = 1.25가 됩니다!' },
  { id: 'sp18', cat: 'ops', q: '(double)(5 / 4) 의 계산 결과는?', choices: ['1.25', '1.0', '0.0', '2.0'], ans: 1, exp: '괄호 안 5 / 4가 정수 나눗셈 1로 먼저 계산된 뒤 double 1.0이 됩니다!' },
  { id: 'sp19', cat: 'ops', q: '(int)1.7 + (int)1.8 의 계산 결과는?', choices: ['3', '3.5', '2', '4'], ans: 2, exp: '각각 버림(1 + 1)이 먼저 일어나므로 결과는 2입니다!' },
  { id: 'sp20', cat: 'ops', q: '(int)(1.7 + 1.8) 의 계산 결과는?', choices: ['2', '3', '4', '3.5'], ans: 1, exp: '괄호 안 1.7 + 1.8 = 3.5를 먼저 더한 뒤 버림 → 3!' },
  { id: 'sp21', cat: 'ops', q: 'x *= y + 2 를 올바르게 풀어쓴 식은?', choices: ['x = x * y + 2', 'x = x * (y + 2)', 'x = (x + 2) * y', 'x = y * 2'], ans: 1, exp: '복합 대입 연산자는 우변 전체에 괄호를 쳐서 전개합니다!' },
  { id: 'sp22', cat: 'ops', q: '다음 중 우결합(오른쪽 → 왼쪽)으로 계산되는 연산자는?', choices: ['덧셈 (+)', '나머지 (%)', '대입 (=)', '관계 (<)'], ans: 2, exp: '4장 p.25! 대입 연산자(=), 단항 연산자, 삼항 연산자가 우결합입니다.' },
  { id: 'sp23', cat: 'ops', q: '연산자 우선순위가 높은 순서대로 올바르게 나열된 것은?', choices: ['대입 > 산술 > 관계 > 논리', '단항 > 산술 > 관계 > 논리 > 대입', '논리 > 관계 > 산술 > 단항', '관계 > 산술 > 논리 > 대입'], ans: 1, exp: '4장 p.46 별표 2개! "단-산-관-논-삼-대-콤"!' },
  { id: 'sp24', cat: 'ops', q: '9 << 1 과 9 >> 1 의 결과는?', choices: ['18 과 4', '18 과 4.5', '10 과 8', '4 과 18'], ans: 0, exp: '<< 1은 ×2(18), >> 1은 ÷2 버림(4)입니다!' },

  // cond: 조건문·스위치·아스키
  { id: 'sp25', cat: 'cond', q: '아스키코드에서 \'0\', \'A\', \'a\' 의 값은 순서대로?', choices: ['0, 65, 97', '48, 65, 97', '48, 97, 65', '49, 65, 97'], ans: 1, exp: '필수 암기: \'0\'=48, \'A\'=65, \'a\'=97 (소문자 = 대문자 + 32)!' },
  { id: 'sp26', cat: 'cond', q: '아스키코드에서 0번과 7번은 각각 무엇인가? (3장 p.51 형광펜)', choices: ['SPACE 와 TAB', 'NULL 과 BELL', '0 과 7', 'ENTER 과 ESC'], ans: 1, exp: '3장 p.51 형광펜 강조! 0 = NULL, 7 = BELL(\'\\a\')!' },
  { id: 'sp27', cat: 'cond', q: 'if (x > 10) printf("A"); printf("B"); 에서 x = 5일 때 출력은?', choices: ['AB', 'A', 'B', '출력 없음'], ans: 2, exp: '중괄호가 없으므로 A만 if에 종속! B는 무조건 출력됩니다.' },
  { id: 'sp28', cat: 'cond', q: 'if (score >= 60); printf("합격"); 에서 score = 30일 때 출력은?', choices: ['출력 없음', '합격', '컴파일 오류', '30'], ans: 1, exp: '조건식 끝의 ; 때문에 if문이 끝나버려 "합격"이 무조건 출력됩니다!' },
  { id: 'sp29', cat: 'cond', q: '(10 > 20) ? 100 : 200 의 결과는?', choices: ['10', '20', '100', '200'], ans: 3, exp: '조건(10 > 20)이 거짓이므로 콜론(:) 뒤의 200이 선택됩니다.' },
  { id: 'sp30', cat: 'cond', q: '1 || 0 && 0 의 결과는?', choices: ['0', '1', '오류', '2'], ans: 1, exp: '&&가 ||보다 우선! 0 && 0 = 0 먼저 계산 후 1 || 0 = 1!' },
  { id: 'sp31', cat: 'cond', q: 'switch문에서 break;를 생략하면 발생하는 현상은?', choices: ['컴파일 오류', '즉시 종료', '아래 case들까지 줄줄이 실행(fall-through)', '무한 루프'], ans: 2, exp: '5장 p.40 핵심 함정! break를 만날 때까지 아래 case와 default가 연속 실행됩니다.' },
  { id: 'sp32', cat: 'cond', q: 'switch(op)에서 더하기 문자를 비교하는 올바른 case 문법은?', choices: ['case "+":', 'case \'+\':', 'case +;', 'case \'+\';'], ans: 1, exp: '5장 p.39 필기! 문자는 작은따옴표 \'+\', 끝은 콜론(:)입니다.' },
  { id: 'sp33', cat: 'cond', q: '숫자 scanf 직후 문자 scanf("%c", &c)를 쓸 때 버퍼의 \'\\n\'을 비우는 함수는?', choices: ['printf()', 'getchar()', 'sizeof()', 'return 0'], ans: 1, exp: '3장 p.59! getchar()로 입력 버퍼에 남은 줄바꿈 문자를 제거합니다.' },
  { id: 'sp34', cat: 'cond', q: '세미콜론(;)을 빼먹었을 때 발생하는 오류의 종류는?', choices: ['논리 오류', '실행 시간 오류', '컴파일 오류', '오버플로우'], ans: 2, exp: '문법 위반은 빌드(컴파일) 단계에서 잡히는 컴파일 오류입니다.' },
  { id: 'sp35', cat: 'cond', q: '100 / 200 의 계산 결과는?', choices: ['0.5', '0', '1', '2'], ans: 1, exp: '정수 / 정수 = 소수점 버림 → 0!' },
  { id: 'sp36', cat: 'cond', q: 'C언어에서 \'\\n\', \'\\t\', \'\\a\' 같은 이스케이프 시퀀스는 몇 글자로 취급할까?', choices: ['2글자', '1글자', '0글자', '4글자'], ans: 1, exp: '3장 p.57 필기! 역슬래시와 함께 쓰지만 문자 1개(char 1바이트)로 취급합니다.' },

  // loop: 6장 반복문·break·continue
  { id: 'sp37', cat: 'loop', q: 'int n = 0; 일 때 while(n > 0)과 do-while(n > 0);의 최소 실행 횟수는?', choices: ['둘 다 0회', '둘 다 1회', 'while 0회, do-while 1회', 'while 1회, do-while 0회'], ans: 2, exp: '6장 p.22 시험 필출! do-while은 무조건 먼저 1번 실행한 뒤 조건을 검사합니다.' },
  { id: 'sp38', cat: 'loop', q: 'do-while 문법에서 반드시 세미콜론(;)을 붙여야 하는 위치는?', choices: ['do; 다음', '} while (조건); 끝', '중괄호 { 앞', '세미콜론을 안 붙인다'], ans: 1, exp: 'do { ... } while (조건식); 끝에 세미콜론이 없으면 컴파일 오류입니다!' },
  { id: 'sp39', cat: 'loop', q: '1부터 n까지의 합(sum)과 팩토리얼(fact)의 올바른 초기값은?', choices: ['sum=0, fact=0', 'sum=1, fact=1', 'sum=0, fact=1', 'sum=1, fact=0'], ans: 2, exp: '6장 p.13 필기! fact=0이면 곱셈 결과가 계속 0이 됩니다.' },
  { id: 'sp40', cat: 'loop', q: 'C언어에서 while(-1) 의 조건 판별 결과는?', choices: ['거짓 (0회 실행)', '참 (무한 반복)', '컴파일 오류', '1회만 실행'], ans: 1, exp: '6장 p.18 필기! 0만 거짓이고 음수를 포함한 모든 0이 아닌 숫자는 참입니다.' },
  { id: 'sp41', cat: 'loop', q: 'for ( ; ; ) 처럼 3부분을 모두 비우면 어떻게 될까?', choices: ['컴파일 오류', '0회 실행', '무한 반복', '1회만 실행'], ans: 2, exp: '6장 p.38 필기! 조건식이 비어 있으면 항상 참으로 간주해 무한 반복합니다.' },
  { id: 'sp42', cat: 'loop', q: 'for (i = 1; i <= 5; i++); sum += i; (sum=0 시작) 종료 후 sum은?', choices: ['15', '5', '6', '0'], ans: 2, exp: '세미콜론 때문에 빈 문장만 5번 돌고 i=6이 된 뒤 sum += 6이 딱 1번 실행됩니다!' },
  { id: 'sp43', cat: 'loop', q: 'for (i = 1; i <= 5; i++) { } 가 정상 종료된 직후 i의 값은?', choices: ['4', '5', '6', '0'], ans: 2, exp: 'i=5 실행 후 i++로 6이 되고, 6<=5 거짓이 되어 빠져나오므로 최종 i=6입니다!' },
  { id: 'sp44', cat: 'loop', q: 'for (i = 10; i > 0; i = i - 2) 는 총 몇 번 반복할까?', choices: ['4번', '5번', '6번', '10번'], ans: 1, exp: '6장 p.41 중간점검! i = 10, 8, 6, 4, 2 → 총 5번!' },
  { id: 'sp45', cat: 'loop', q: 'for (i=0; i<7; i++) 안에 for (j=0; j<3; j++) 이 있으면 안쪽 문장 실행 횟수는?', choices: ['10번', '18번', '21번', '24번'], ans: 2, exp: '6장 p.42 필기! 7 × 3 = 21번 실행됩니다.' },
  { id: 'sp46', cat: 'loop', q: '이중 for문 안쪽 루프에서 break;를 만나면?', choices: ['두 루프 모두 탈출', '안쪽 루프 1개만 탈출', '프로그램 전체 종료', '이번 회차만 건너뜀'], ans: 1, exp: '6장 p.45 필기! break는 자신이 속한 가장 가까운 루프 1개만 빠져나갑니다.' },
  { id: 'sp47', cat: 'loop', q: 'for (i=0; i<5; i++) 안에서 continue;를 만나면 바로 이동하는 곳은?', choices: ['i=0 초기화', '증감식(i++)', '루프 바깥 다음 줄', 'return 0'], ans: 1, exp: '6장 p.49 그림! 남은 몸체를 건너뛰고 증감식 → 조건식 순서로 이동합니다.' },
  { id: 'sp48', cat: 'loop', q: 'printf("%05d", 7); 의 정확한 출력 결과는?', choices: ['    7', '00007', '70000', '0007'], ans: 1, exp: '6장 p.15 필기! 총 5칸 오른쪽 정렬 후 빈 앞자리를 0으로 채웁니다 → 00007!' }
];
