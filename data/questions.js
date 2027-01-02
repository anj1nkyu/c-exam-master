// =========================================================================
// 기말고사 8~13장 출력값 예측 60제 (MSVC 전수 검증 대상)
// PROFESSOR_HINTS: 고난도 킬러 20제 (f01 ~ f20, cats에 'killer' 포함)
// TRACE_QUESTIONS: 핵심·응용 40제 (f21 ~ f60)
// 분포: ch8(10), ch9(16), ch10(12), ch11(10), ch1213(12)
// =========================================================================
window.PROFESSOR_HINTS = [
  // --- Ch. 8 킬러 (3) ---
  {
    id: 'f01', cats: ['killer', 'ch8'],
    source: '8장 · static + 전역 shadowing 결합',
    title: 'static 지역 변수와 전역 변수 가림(shadowing)',
    code: `#include <stdio.h>
int x = 100;
int foo(int n) {
    static int x = 1;
    x += n;
    return x;
}
int main(void) {
    int a = foo(2);
    int b = foo(3);
    printf("%d %d %d", a, b, x);
    return 0;
}`,
    answer: '3 6 100',
    hint: 'foo 안의 x와 main에서 출력하는 x가 같은 변수인지 구분하세요.',
    trace: ['foo 첫 호출: static x는 1 → +2 = 3 (전역 x=100 불변)', 'foo 둘째 호출: static x=3 유지 → +3 = 6', 'main의 x는 전역 x=100 → 출력: 3 6 100']
  },
  {
    id: 'f02', cats: ['killer', 'ch8'],
    source: '8장 · 재귀 호출 전/후 출력 순서',
    title: '재귀 함수의 내려가기·올라오기 동시 출력',
    code: `#include <stdio.h>
void f(int n) {
    if (n <= 0) return;
    printf("%d", n);
    f(n - 1);
    printf("%d", n);
}
int main(void) {
    f(3);
    return 0;
}`,
    answer: '321123',
    hint: '재귀 호출 앞의 printf와 뒤의 printf 실행 타이밍을 각각 추적하세요.',
    trace: ['호출하며 출력: 3 → 2 → 1', 'f(0) 즉시 반환', '복귀하며 출력: 1 → 2 → 3', '공백 없이 출력: 321123']
  },
  {
    id: 'f03', cats: ['killer', 'ch8'],
    source: '중간고사 복기 응용 · 연쇄 나머지 + 함수',
    title: '연쇄 나머지 연산(%A % B + C) 범위 계산과 실제 값',
    code: `#include <stdio.h>
int pick(int r) {
    return r % 8 % 5 + 3;
}
int main(void) {
    printf("%d %d %d", pick(7), pick(12), pick(15));
    return 0;
}`,
    answer: '5 7 5',
    hint: '왼쪽 나머지 연산부터 차례대로 계산하세요.',
    trace: ['pick(7): 7%8=7 → 7%5=2 → 2+3=5', 'pick(12): 12%8=4 → 4%5=4 → 4+3=7', 'pick(15): 15%8=7 → 7%5=2 → 2+3=5']
  },

  // --- Ch. 9 포인터 킬러 (7) ---
  {
    id: 'f04', cats: ['killer', 'ch9'],
    source: '9장 p.20 · 포인터 증감 4대 천왕 종합',
    title: '*p++, (*p)++, *++p, ++*p 연속 실행',
    code: `#include <stdio.h>
int main(void) {
    int a[4] = {10, 20, 30, 40};
    int *p = a;
    int v1 = *p++;
    int v2 = (*p)++;
    int v3 = *++p;
    int v4 = ++*p;
    printf("%d %d %d %d", v1, v2, v3, v4);
    return 0;
}`,
    answer: '10 20 30 31',
    hint: '각 식에서 값이 먼저 쓰이는지, 주소가 움직이는지, 값이 바뀌는지 하나씩 적어보세요.',
    trace: ['v1 = *p++ → v1=10, p→a[1](20)', 'v2 = (*p)++ → v2=20, a[1]=21, p는 그대로 a[1]', 'v3 = *++p → p→a[2](30), v3=30', 'v4 = ++*p → a[2]=31, v4=31']
  },
  {
    id: 'f05', cats: ['killer', 'ch9'],
    source: '9장 p.20 · 4대 천왕 변형 (최종 배열 상태)',
    title: '포인터 증감 이후 원본 배열과 인덱스 확인',
    code: `#include <stdio.h>
int main(void) {
    int a[3] = {5, 8, 12};
    int *p = a;
    (*p)++;
    *p++ += 2;
    ++*p;
    printf("%d %d %d", a[0], a[1], a[2]);
    return 0;
}`,
    answer: '8 9 12',
    hint: '*p++ += 2 에서 p가 언제 이동하는지 주의하세요.',
    trace: ['(*p)++ → a[0]=6 (p→a[0])', '*p++ += 2 → a[0]에 +2해 8, 그 뒤 p→a[1]', '++*p → a[1]=9 → 출력: 8 9 12']
  },
  {
    id: 'f06', cats: ['killer', 'ch9'],
    source: '9장 · Call-by-Value + Call-by-Ref 혼합 swap',
    title: '반쪽 swap 함수 호출 후 원본 추적',
    code: `#include <stdio.h>
void tricky(int x, int *y) {
    int t = x;
    x = *y;
    *y = t + 1;
}
int main(void) {
    int a = 3, b = 7;
    tricky(a, &b);
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '3 4',
    hint: '매개변수 중 어느 쪽이 주소로 넘어갔는지 확인하세요.',
    trace: ['x는 값 복사(3), y는 &b', 't = 3, x = 7 (원본 a는 불변!)', '*y = t + 1 = 4 → 원본 b=4', '출력: 3 4']
  },
  {
    id: 'f07', cats: ['killer', 'ch9'],
    source: '9장 · 포인터 음수 인덱스 & 배열 수정',
    title: '중간을 가리키는 포인터 p[-1], p[1] 변경',
    code: `#include <stdio.h>
int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    int *p = a + 2;
    p[-1] += p[1];
    p[2] = *p * 10;
    printf("%d %d %d", a[1], a[2], a[4]);
    return 0;
}`,
    answer: '6 3 30',
    hint: 'p가 a의 몇 번 인덱스를 가리키는지 먼저 표시하세요.',
    trace: ['p = a + 2 → &a[2] (*p=3)', 'p[-1]는 a[1], p[1]는 a[3](4) → a[1] = 2+4 = 6', 'p[2]는 a[4] → 3*10 = 30']
  },
  {
    id: 'f08', cats: ['killer', 'ch9'],
    source: '9장 p.18 · 자료형별 포인터 산술 연산',
    title: 'char*, short*, int*, double* 의 p++ 후 p+2',
    code: `#include <stdio.h>
int main(void) {
    short *ps = (short *)1000;
    int *pi = (int *)1000;
    double *pd = (double *)1000;
    ps++; pi++; pd++;
    printf("%d %d %d", (int)(long long)(ps + 2), (int)(long long)(pi + 2), (int)(long long)(pd + 2));
    return 0;
}`,
    answer: '1006 1012 1024',
    hint: '각 자료형 크기에 맞춰 총 3칸 이동한 주소를 구하세요.',
    trace: ['short(2B): 1000 + 3×2 = 1006', 'int(4B): 1000 + 3×4 = 1012', 'double(8B): 1000 + 3×8 = 1024']
  },
  {
    id: 'f09', cats: ['killer', 'ch9'],
    source: '9장 · 배열 함수 전달 + 포인터 뺄셈',
    title: '함수에 배열을 넘긴 뒤 원본 변경과 포인터 차',
    code: `#include <stdio.h>
void rev2(int *p, int n) {
    int t = p[0];
    p[0] = p[n - 1];
    p[n - 1] = t;
}
int main(void) {
    int a[4] = {10, 20, 30, 40};
    rev2(a + 1, 2);
    printf("%d %d %d %d %d", a[0], a[1], a[2], a[3], (int)(&a[3] - &a[1]));
    return 0;
}`,
    answer: '10 30 20 40 2',
    hint: 'a + 1이 함수 안에서 p[0]이 됩니다. 포인터 뺄셈 단위는 원소 개수입니다.',
    trace: ['rev2(a + 1, 2)는 a[1]과 a[2]를 교환 → 10, 30, 20, 40', '&a[3] - &a[1] = 2 (원소 개수 차이)']
  },
  {
    id: 'f10', cats: ['killer', 'ch9'],
    source: '9장 · 이중 포인터/간접 변경 변형 (ASCII)',
    title: '포인터를 통한 char 문자 변경 (ASCII)',
    showAsciiTable: true,
    code: `#include <stdio.h>
int main(void) {
    char ch = 'A';
    char *p = &ch;
    *p += 3;
    printf("%c %d", ch, *p);
    return 0;
}`,
    answer: 'D 68',
    hint: '아스키코드 표에서 A의 값을 찾아 3을 더하세요.',
    trace: ["'A' = 65", '*p += 3 → ch = 68', "%c는 D, %d는 68"]
  },

  // --- Ch. 10 문자열 킬러 (4) ---
  {
    id: 'f11', cats: ['killer', 'ch10'],
    source: '10장 · 중간 NULL 절단 + strlen vs sizeof',
    title: '문자열 중간 \'\\0\' 대입 후 %s, strlen, sizeof',
    code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[] = "PROGRAM";
    s[3] = '\\0';
    printf("%s %d %d", s, (int)strlen(s), (int)sizeof(s));
    return 0;
}`,
    answer: 'PRO 3 8',
    hint: 'strlen과 sizeof가 각각 어디까지 세는지 구별하세요.',
    trace: ['원래 s는 7글자 + NULL = 8바이트', "s[3] = '\\0' → s는 PRO까지만 출력", 'strlen=3, sizeof는 배열 전체 크기 8']
  },
  {
    id: 'f12', cats: ['killer', 'ch10'],
    source: '10장 · 문자열 포인터 이동 + strcat',
    title: 's + 2 위치에 strcat과 부분 문자열 출력',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
int main(void) {
    char a[20] = "ABCD";
    char b[] = "XYZ";
    strcat(a, b + 1);
    printf("%s", a + 2);
    return 0;
}`,
    answer: 'CDYZ',
    hint: 'b + 1이 가리키는 문자열과 a + 2가 가리키는 시작 위치를 차례로 계산하세요.',
    trace: ['b + 1은 "YZ"', 'strcat(a, "YZ") → a는 "ABCDYZ"', 'a + 2는 인덱스 2부터 → "CDYZ"']
  },
  {
    id: 'f13', cats: ['killer', 'ch10'],
    source: '10장 · strcmp 반환값을 if 조건으로 직접 사용',
    title: 'strcmp()가 0일 때의 if/else 분기',
    code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s1[] = "cat";
    char s2[] = "cat";
    if (strcmp(s1, s2))
        printf("A");
    else
        printf("B");
    printf("%d", strcmp("ab", "ac") < 0);
    return 0;
}`,
    answer: 'B1',
    hint: 'C언어에서 0이 참인지 거짓인지와 strcmp가 같을 때 반환하는 값을 떠올리세요.',
    trace: ['strcmp("cat", "cat") == 0 (거짓!) → else의 B 출력', '"ab" < "ac" 이므로 strcmp 음수 → < 0 은 참(1)', '출력: B1']
  },
  {
    id: 'f14', cats: ['killer', 'ch10'],
    source: '10장 · 문자 포인터 배열 스왑 & strlen (ASCII)',
    title: '문자열 산술 변환과 %s 출력',
    showAsciiTable: true,
    code: `#include <stdio.h>
int main(void) {
    char s[] = "a1c";
    s[0] = s[0] - ('a' - 'A');
    s[1] = s[1] + 2;
    printf("%s", s);
    return 0;
}`,
    answer: 'A3c',
    hint: "아스키코드 표에서 'a'-'A'의 간격과 '1'+2의 문자를 확인하세요.",
    trace: ["'a'-'A' = 32 → s[0] = 'A'", "'1'(49) + 2 = 51 → '3'", '출력: A3c']
  },

  // --- Ch. 11 구조체·공용체·열거형 킬러 (3) ---
  {
    id: 'f15', cats: ['killer', 'ch11'],
    source: '11장 · 구조체 Call-by-Value vs 포인터 전달',
    title: '복사 전달과 주소 전달의 연속 실행 결과',
    code: `#include <stdio.h>
struct Vec { int x, y; };
void f1(struct Vec v) { v.x += 5; }
void f2(struct Vec *p) { p->y += 5; }
int main(void) {
    struct Vec a = {2, 3}, b = a;
    f1(a);
    f2(&b);
    printf("%d %d %d %d", a.x, a.y, b.x, b.y);
    return 0;
}`,
    answer: '2 3 2 8',
    hint: '구조체 대입 b = a 이후 f1과 f2가 각각 원본을 바꾸는지 확인하세요.',
    trace: ['b = a → b는 {2, 3}', 'f1(a)는 값 복사라 a는 그대로 {2, 3}', 'f2(&b)는 주소 전달이라 b.y = 8']
  },
  {
    id: 'f16', cats: ['killer', 'ch11'],
    source: '11장 · 구조체 포인터 배열 + 화살표 연산',
    title: '구조체 배열 포인터 증감 (p++)->member',
    code: `#include <stdio.h>
struct Item { int k, v; };
int main(void) {
    struct Item arr[3] = {{1, 10}, {2, 20}, {3, 30}};
    struct Item *p = arr;
    int a = (p++)->v;
    int b = p->k;
    int c = (++p)->v;
    printf("%d %d", a, b + c);
    return 0;
}`,
    answer: '10 32',
    hint: '후위 p++ 와 전위 ++p 가 어느 원소를 가리키는지 한 줄씩 순서대로 적으세요.',
    trace: ['a = (p++)->v → arr[0].v(10), 그 뒤 p→arr[1]', 'b = p->k → arr[1].k = 2', 'c = (++p)->v → 먼저 p→arr[2], arr[2].v = 30', 'b + c = 2 + 30 = 32 → 출력: 10 32']
  },
  {
    id: 'f17', cats: ['killer', 'ch11'],
    source: '11장 · union 덮어쓰기 & enum 값',
    title: 'union 공유 메모리와 enum 자동 증가 결합',
    code: `#include <stdio.h>
enum Mode { M0, M1 = 65, M2 };
union U { int i; char c; };
int main(void) {
    union U u;
    u.i = M2;
    printf("%d %c %d", M0, u.c, (int)sizeof(u));
    return 0;
}`,
    showAsciiTable: true,
    answer: '0 B 4',
    hint: 'M2의 숫자와 아스키코드 표, 그리고 union 크기를 확인하세요.',
    trace: ['M0=0, M1=65, M2=66', "u.i = 66 → u.c = 'B'", 'sizeof(union U) = sizeof(int) = 4']
  },

  // --- Ch. 12~13 파일 입출력·동적 메모리 킬러 (3) ---
  {
    id: 'f18', cats: ['killer', 'ch12', 'ch1213'],
    source: '12장 p.43 · fseek(SEEK_SET) 덮어쓰기 + ftell',
    title: 'fseek로 문자열 중간 덮어쓰기와 파일 크기',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("_f18.txt", "w+");
    fputs("HELLO WORLD", fp);
    fseek(fp, 6, SEEK_SET);
    fputs("CEXAM", fp);
    fseek(fp, 0, SEEK_END);
    long sz = ftell(fp);
    rewind(fp);
    char buf[30] = {0};
    fgets(buf, 30, fp);
    fclose(fp);
    remove("_f18.txt");
    printf("%s %ld", buf, sz);
    return 0;
}`,
    answer: 'HELLO CEXAM 11',
    hint: '6번 바이트가 어느 글자인지와 덮어쓴 뒤 총 길이를 세어보세요.',
    trace: ['초기: "HELLO WORLD" (11바이트)', '6번 위치(W)부터 "CEXAM"(5바이트) 덮어쓰기 → "HELLO CEXAM"', 'SEEK_END 직후 ftell = 11']
  },
  {
    id: 'f19', cats: ['killer', 'ch13', 'ch1213'],
    source: '13장 p.18 · 구조체 패딩(padding)',
    title: 'char[100] + double 구조체의 실제 sizeof',
    code: `#include <stdio.h>
struct Movie {
    char title[100];
    double rating;
};
struct Small {
    char c;
    int n;
    char d;
};
int main(void) {
    printf("%d %d", (int)sizeof(struct Movie), (int)sizeof(struct Small));
    return 0;
}`,
    answer: '112 12',
    hint: '각 구조체에서 가장 큰 멤버의 배수로 정렬되는 빈 칸을 고려하세요.',
    trace: ['Movie: title(100) + 패딩(4) + double(8) = 112', 'Small: c(1) + 패딩(3) + n(4) + d(1) + 패딩(3) = 12']
  },
  {
    id: 'f20', cats: ['killer', 'ch13', 'ch1213'],
    source: '13장 · 동적 배열 + 포인터 산술',
    title: 'calloc 초기화 후 포인터 이동 합산',
    code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)calloc(4, sizeof(int));
    int *q = p;
    *q++ = 3;
    (*q) += 5;
    q[2] = 9;
    printf("%d %d %d %d", p[0], p[1], p[2], p[3]);
    free(p);
    return 0;
}`,
    answer: '3 5 0 9',
    hint: 'calloc 초기값과 q의 현재 위치를 계속 따라가 보세요.',
    trace: ['시작: p={0,0,0,0}, q→p[0]', '*q++ = 3 → p[0]=3, q→p[1]', '(*q) += 5 → p[1]=5 (q는 여전히 p[1])', 'q[2]는 p[1+2]=p[3] → 9']
  },
  // --- 중간고사 녹음·필기 출제 성향 추론 킬러 5제 (f61 ~ f65) ---
  {
    id: 'f61', cats: ['killer', 'ch9'],
    source: '교수님 성향 추론(sizeof 강조) · 9장 배열 포인터 퇴화',
    title: 'main의 sizeof(a) vs 함수 매개변수 int p[]의 포인터 퇴화',
    code: `#include <stdio.h>
int check_decay(int p[]) {
    return (int)(sizeof(p) == sizeof(int *));
}
int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    printf("%d %d", (int)sizeof(a), check_decay(a));
    return 0;
}`,
    answer: '20 1',
    hint: 'main 안에서와 함수 매개변수 자리에서 배열 이름의 크기가 같은지 비교하세요.',
    trace: ['main의 a는 int[5] 배열 → sizeof(a) = 5 × 4 = 20', '매개변수 int p[]는 내부적으로 int *p로 퇴화 → sizeof(p) == sizeof(int *) 참(1)', '출력: 20 1']
  },
  {
    id: 'f62', cats: ['killer', 'ch9'],
    source: '교수님 성향 추론(43명 중 2명 콤마 패턴) · 9장 포인터 루프',
    title: '포인터 루프 printf("%d,", *p++); 마지막 콤마까지 그대로!',
    code: `#include <stdio.h>
int main(void) {
    int a[4] = {10, 20, 30, 40};
    int *p = a;
    for (int i = 0; i < 4; i++)
        printf("%d,", *p++);
    return 0;
}`,
    answer: '10,20,30,40,',
    hint: 'printf 큰따옴표 안의 모든 문자가 매 반복마다 그대로 출력됩니다.',
    trace: ['i=0: 10, 출력 후 p→a[1]', 'i=1: 20, 출력 후 p→a[2]', 'i=2: 30, 출력 후 p→a[3]', 'i=3: 40, 출력 (마지막 콤마 포함!) → 10,20,30,40,']
  },
  {
    id: 'f63', cats: ['killer', 'ch8'],
    source: '교수님 성향 추론(복합 개념 결합) · 8장 재귀 + static',
    title: '재귀 함수 안 static 카운터 누적 반환',
    code: `#include <stdio.h>
int f(int n) {
    static int cnt = 0;
    cnt++;
    if (n <= 1) return cnt;
    return n + f(n - 1);
}
int main(void) {
    int r = f(3);
    printf("%d", r);
    return 0;
}`,
    answer: '8',
    hint: '재귀가 호출될 때마다 cnt가 초기화되는지 유지되는지 추적하세요.',
    trace: ['f(3): cnt=1 → 3 + f(2)', 'f(2): cnt=2 → 2 + f(1)', 'f(1): cnt=3 → n<=1 이므로 3 반환', '합산: 3 + 2 + 3 = 8']
  },
  {
    id: 'f64', cats: ['killer', 'ch10'],
    source: '교수님 성향 추론(줄바꿈 엄격 채점) · 10장 puts vs printf',
    title: 'puts() 자동 줄바꿈과 printf() 혼용 출력',
    code: `#include <stdio.h>
int main(void) {
    puts("AB");
    printf("CD");
    puts("EF");
    return 0;
}`,
    answer: 'AB\nCDEF',
    hint: 'puts와 printf 중 어느 함수가 끝에 자동으로 줄을 바꾸는지 확인하세요.',
    trace: ['puts("AB") → AB 출력 후 줄바꿈', 'printf("CD") → 줄바꿈 없이 CD 출력', 'puts("EF") → 같은 줄 뒤에 EF 출력 후 줄바꿈', '결과: AB / CDEF']
  },
  {
    id: 'f65', cats: ['killer', 'ch10'],
    source: '교수님 성향 추론(2D 배열 + sizeof) · 10장 2차원 문자열',
    title: 'char m[3][10] 의 sizeof(m), sizeof(m[0]), strlen(m[1])',
    code: `#include <stdio.h>
#include <string.h>
int main(void) {
    char m[3][10] = {"hi", "hello", "c"};
    printf("%d %d %d", (int)sizeof(m), (int)sizeof(m[0]), (int)strlen(m[1]));
    return 0;
}`,
    answer: '30 10 5',
    hint: '전체 2차원 배열 크기, 한 행의 크기, 저장된 문자열 길이를 각각 구분하세요.',
    trace: ['sizeof(m) = 3 × 10 = 30', 'sizeof(m[0]) = 10 (행 전체 바이트)', 'strlen("hello") = 5 (NULL 제외 글자 수)']
  }
];

// =========================================================================
// 핵심 · 응용 40제 (f21 ~ f60)
// =========================================================================
window.TRACE_QUESTIONS = [
  // --- Ch. 8 함수 (7) ---
  {
    id: 'f21', cats: ['ch8'],
    source: '8장 · 함수 반환형 자동 버림',
    title: 'int 반환형 함수에 실수 반환 시 결과',
    code: `#include <stdio.h>
int half(int n) { return n / 2.0; }
double dhalf(int n) { return n / 2; }
int main(void) {
    printf("%d %.1f", half(5), dhalf(5));
    return 0;
}`,
    answer: '2 2.0',
    hint: 'return 식 내부 계산과 함수 반환형 변환 순서를 각각 보세요.',
    trace: ['half(5): 5/2.0=2.5 → int 반환 → 2', 'dhalf(5): 5/2=2(정수 나눗셈!) → double 반환 → 2.0']
  },
  {
    id: 'f22', cats: ['ch8'],
    source: '8장 · power 함수 반복 추적',
    title: '사용자 정의 power(x, y) 실행 결과',
    code: `#include <stdio.h>
int power(int x, int y) {
    int r = 1;
    for (int i = 0; i < y; i++) r *= x;
    return r;
}
int main(void) {
    printf("%d %d", power(2, 5), power(3, 0));
    return 0;
}`,
    answer: '32 1',
    hint: 'y=0일 때 for문이 몇 번 도는지 확인하세요.',
    trace: ['power(2,5) = 32', 'power(3,0): 루프 0회 → 초기값 r=1 반환']
  },
  {
    id: 'f23', cats: ['ch8'],
    source: '8장 · 전역 변수 자동 0 초기화 & 변경',
    title: '전역 변수와 함수 호출 누적',
    code: `#include <stdio.h>
int g;
void add(int k) { g += k; }
int main(void) {
    add(4);
    add(6);
    printf("%d", g);
    return 0;
}`,
    answer: '10',
    hint: '전역 변수 g의 초기값을 떠올리세요.',
    trace: ['전역 g는 자동 0 초기화', '0 + 4 + 6 = 10']
  },
  {
    id: 'f24', cats: ['ch8'],
    source: '8장 · auto vs static 비교',
    title: '일반 지역 변수 vs static 지역 변수',
    code: `#include <stdio.h>
int f(void) {
    int a = 0;
    static int b = 0;
    a++; b++;
    return a + b;
}
int main(void) {
    int r1 = f();
    int r2 = f();
    int r3 = f();
    printf("%d %d %d", r1, r2, r3);
    return 0;
}`,
    answer: '2 3 4',
    hint: '호출할 때마다 유지되는 변수와 다시 0으로 초기화되는 변수를 구분하세요.',
    trace: ['1회(r1): a=1, b=1 → 2', '2회(r2): a=1, b=2 → 3', '3회(r3): a=1, b=3 → 4']
  },
  {
    id: 'f25', cats: ['ch8'],
    source: '8장 · 재귀 factorial 반환값',
    title: '재귀 함수 factorial(4) 결과',
    code: `#include <stdio.h>
int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
int main(void) {
    printf("%d", fact(4));
    return 0;
}`,
    answer: '24',
    hint: '기저 조건까지 풀어서 곱하세요.',
    trace: ['4 * 3 * 2 * 1 = 24']
  },
  {
    id: 'f26', cats: ['ch8'],
    source: '8장 · math.h ceil/floor/fabs',
    title: '수학 라이브러리 함수 조합 출력',
    code: `#include <stdio.h>
#include <math.h>
int main(void) {
    printf("%.0f %.0f %.1f", ceil(3.1), floor(-1.2), fabs(-2.5));
    return 0;
}`,
    answer: '4 -2 2.5',
    hint: '음수의 floor는 더 작은(왼쪽) 정수 방향입니다.',
    trace: ['ceil(3.1) = 4.0 → 4', 'floor(-1.2) = -2.0 → -2', 'fabs(-2.5) = 2.5']
  },
  {
    id: 'f27', cats: ['ch8'],
    source: '8장 · 함수 중첩 호출',
    title: 'max(a, max(b, c)) 와 매개변수 평가',
    code: `#include <stdio.h>
int sq(int x) { return x * x; }
int main(void) {
    printf("%d", sq(sq(2) - 1));
    return 0;
}`,
    answer: '9',
    hint: '안쪽 함수 호출부터 차례로 계산하세요.',
    trace: ['sq(2) = 4', '4 - 1 = 3', 'sq(3) = 9']
  },

  // --- Ch. 9 포인터 (9) ---
  {
    id: 'f28', cats: ['ch9'],
    source: '9장 · 두 포인터가 같은 변수를 가리킬 때',
    title: '에일리어싱(aliasing) 추적',
    code: `#include <stdio.h>
int main(void) {
    int x = 4;
    int *p = &x, *q = &x;
    *p += 3;
    *q *= 2;
    printf("%d", x);
    return 0;
}`,
    answer: '14',
    hint: 'p와 q가 가리키는 변수가 같은지 확인하세요.',
    trace: ['*p += 3 → x=7', '*q *= 2 → x=14']
  },
  {
    id: 'f29', cats: ['ch9'],
    source: '9장 · 포인터 대상 자체를 바꾸기',
    title: 'p = &b; 로 화살표만 이동할 때',
    code: `#include <stdio.h>
int main(void) {
    int a = 10, b = 20;
    int *p = &a;
    *p = 5;
    p = &b;
    *p = 9;
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '5 9',
    hint: '*p = ... 와 p = ... 의 차이를 구분하세요.',
    trace: ['p=&a → *p=5로 a=5', 'p=&b로 대상 변경 → *p=9로 b=9']
  },
  {
    id: 'f30', cats: ['ch9'],
    source: '9장 · 포인터 산술 뺄셈',
    title: '배열 원소 포인터 뺄셈 결과',
    code: `#include <stdio.h>
int main(void) {
    double d[6] = {0};
    double *p1 = &d[1], *p2 = &d[5];
    printf("%d %d", (int)(p2 - p1), (int)((char *)p2 - (char *)p1));
    return 0;
}`,
    answer: '4 32',
    hint: 'double* 끼리 뺄셈과 char* 캐스팅 후 뺄셈 단위를 비교하세요.',
    trace: ['double* 차: 원소 개수 = 4', 'char* 차: 바이트 수 = 4 × 8 = 32']
  },
  {
    id: 'f31', cats: ['ch9'],
    source: '9장 · *(a + i) 와 배열 수정',
    title: '포인터 표현식으로 배열 값 갱신',
    code: `#include <stdio.h>
int main(void) {
    int a[4] = {2, 4, 6, 8};
    *(a + 1) = *(a + 3) - a[0];
    printf("%d %d", a[1], *(a + 2));
    return 0;
}`,
    answer: '6 6',
    hint: '*(a + k)를 a[k]로 바꿔 읽어보세요.',
    trace: ['a[1] = a[3] - a[0] = 8 - 2 = 6', '*(a + 2) = a[2] = 6']
  },
  {
    id: 'f32', cats: ['ch9'],
    source: '9장 · 배열 역순 포인터 순회',
    title: '뒤에서 앞으로 이동하는 포인터 루프',
    code: `#include <stdio.h>
int main(void) {
    int a[4] = {1, 2, 3, 4};
    int *p = a + 3;
    int s = 0;
    for (int i = 0; i < 3; i++) {
        s += *p--;
    }
    printf("%d %d", s, *p);
    return 0;
}`,
    answer: '9 1',
    hint: '루프 종료 직후 p가 몇 번째 칸에 서 있는지 끝까지 추적하세요.',
    trace: ['4 → 3 → 2 더함 (s=9)', '세 번째 *p-- 후 p는 a[0](1)을 가리킴']
  },
  {
    id: 'f33', cats: ['ch9'],
    source: '9장 · swap(Call-by-Ref) 두 번 호출',
    title: '포인터 swap 연속 적용',
    code: `#include <stdio.h>
void swap(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}
int main(void) {
    int a = 1, b = 2, c = 3;
    swap(&a, &b);
    swap(&b, &c);
    printf("%d %d %d", a, b, c);
    return 0;
}`,
    answer: '2 3 1',
    hint: '한 번씩 순차 교환하며 a, b, c를 적어보세요.',
    trace: ['swap(&a,&b) → a=2, b=1, c=3', 'swap(&b,&c) → a=2, b=3, c=1']
  },
  {
    id: 'f34', cats: ['ch9'],
    source: '9장 · 배열 원소 합을 포인터로 계산',
    title: '함수 매개변수 int *p 배열 합산',
    code: `#include <stdio.h>
int sum(int *p, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += p[i] * 2;
    return s;
}
int main(void) {
    int a[4] = {1, 2, 3, 4};
    printf("%d", sum(a + 1, 2));
    return 0;
}`,
    answer: '10',
    hint: '시작 주소가 a + 1이고 길이가 2입니다.',
    trace: ['p[0]=a[1]=2, p[1]=a[2]=3', '(2*2) + (3*2) = 10']
  },
  {
    id: 'f35', cats: ['ch9'],
    source: '9장 · 다중 반환값 시뮬레이션(포인터 출력 매개변수)',
    title: '몫과 나머지를 포인터 매개변수로 동시 반환',
    code: `#include <stdio.h>
void divmod(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}
int main(void) {
    int q, r;
    divmod(17, 5, &q, &r);
    printf("%d %d", q, r);
    return 0;
}`,
    answer: '3 2',
    hint: '함수는 return 1개뿐이지만 포인터로 2개 결과를 돌려줄 수 있습니다.',
    trace: ['17 / 5 = 3 → q=3', '17 % 5 = 2 → r=2']
  },
  {
    id: 'f36', cats: ['ch9'],
    source: '9장 · 포인터 증감과 조건식',
    title: '포인터를 움직이며 짝수만 누적',
    code: `#include <stdio.h>
int main(void) {
    int a[5] = {2, 3, 4, 5, 6};
    int *p = a, s = 0;
    while (p < a + 5) {
        if (*p % 2 == 0) s += *p;
        p++;
    }
    printf("%d", s);
    return 0;
}`,
    answer: '12',
    hint: '포인터 p가 a[0]부터 a[4]까지 모두 순회합니다.',
    trace: ['짝수: 2, 4, 6', '2 + 4 + 6 = 12']
  },

  // --- Ch. 10 문자열 (8) ---
  {
    id: 'f37', cats: ['ch10'],
    source: '10장 · strcpy + 부분 복사',
    title: 'strcpy(dst, src + k) 출력',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
int main(void) {
    char s[20] = "abcdef";
    char t[20];
    strcpy(t, s + 2);
    printf("%s %d", t, (int)strlen(t));
    return 0;
}`,
    answer: 'cdef 4',
    hint: 's + 2부터 끝 NULL까지 복사됩니다.',
    trace: ['t = "cdef"', 'strlen(t) = 4']
  },
  {
    id: 'f38', cats: ['ch10'],
    source: '10장 · NULL 문자를 이용한 수동 길이 세기',
    title: 'while (str[i] != 0) 루프 종료 후 i',
    code: `#include <stdio.h>
int main(void) {
    char s[] = "C lang";
    int i = 0;
    while (s[i] != 0) i++;
    printf("%d", i);
    return 0;
}`,
    answer: '6',
    hint: '공백도 엄연한 문자 1개입니다.',
    trace: ['C, (공백), l, a, n, g → 6글자']
  },
  {
    id: 'f39', cats: ['ch10'],
    source: '10장 · 2차원 char 배열과 부분 출력',
    title: '2차원 문자열 배열 접근과 포인터 오프셋',
    code: `#include <stdio.h>
int main(void) {
    char w[3][10] = {"apple", "banana", "cherry"};
    printf("%c %s", w[1][2], w[2] + 3);
    return 0;
}`,
    answer: 'n rry',
    hint: '인덱스는 0부터 시작합니다.',
    trace: ["w[1] = \"banana\", w[1][2] = 'n'", 'w[2] + 3 = "rry"']
  },
  {
    id: 'f40', cats: ['ch10'],
    source: '10장 · atoi & sprintf 조합',
    title: '문자열 정수 변환 후 덧셈',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
int main(void) {
    char buf[20];
    int n = atoi("25") + 15;
    sprintf(buf, "R=%d", n);
    printf("%s", buf);
    return 0;
}`,
    answer: 'R=40',
    hint: 'atoi는 문자열을 int로, sprintf는 buf 문자열에 서식 출력합니다.',
    trace: ['n = 25 + 15 = 40', 'buf = "R=40"']
  },
  {
    id: 'f41', cats: ['ch10'],
    source: '10장 · strcmp 사전순 정렬 판단',
    title: 'strcmp 결과 부호 확인',
    code: `#include <stdio.h>
#include <string.h>
int main(void) {
    printf("%d%d%d", strcmp("a", "b") < 0, strcmp("z", "a") > 0, strcmp("hi", "hi") == 0);
    return 0;
}`,
    answer: '111',
    hint: '관계 연산 결과는 참=1, 거짓=0입니다.',
    trace: ['"a"<"b" 음수 → 1', '"z">"a" 양수 → 1', '"hi"=="hi" 0 → 1']
  },
  {
    id: 'f42', cats: ['ch10'],
    source: '10장 · 문자열 포인터 재지정',
    title: 'char *p가 다른 리터럴을 가리키도록 변경',
    code: `#include <stdio.h>
int main(void) {
    char *p = "One";
    printf("%s ", p);
    p = "Two";
    printf("%s", p + 1);
    return 0;
}`,
    answer: 'One wo',
    hint: '포인터 자체를 다른 문자열 주소로 옮기는 것은 허용됩니다.',
    trace: ['처음: "One "', 'p = "Two" 후 p+1 → "wo"']
  },
  {
    id: 'f43', cats: ['ch10'],
    source: '10장 · strcat 연속 호출',
    title: '문자열 덮어쓰기(strcpy) 후 이어붙이기(strcat)',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
int main(void) {
    char s[20] = "12345";
    strcpy(s, "AB");
    strcat(s, "CD");
    printf("%s %d", s, (int)strlen(s));
    return 0;
}`,
    answer: 'ABCD 4',
    hint: "strcpy는 맨 끝에 '\\0'도 함께 복사합니다.",
    trace: ['strcpy 후 s는 "AB\\045" → 문자열은 "AB"', 'strcat 후 s는 "ABCD" → strlen=4']
  },
  {
    id: 'f44', cats: ['ch10'],
    source: '10장 · 문자 배열 순회와 ASCII 대소문자',
    title: '배열 원소 문자 +3 변환',
    showAsciiTable: true,
    code: `#include <stdio.h>
int main(void) {
    char s[] = "ACE";
    for (int i = 0; s[i] != '\\0'; i++) s[i] += 1;
    printf("%s", s);
    return 0;
}`,
    answer: 'BDF',
    hint: '아스키코드 표에서 각 문자 바로 다음 글자를 찾으세요.',
    trace: ['A→B, C→D, E→F']
  },

  // --- Ch. 11 구조체·공용체·열거형 (7) ---
  {
    id: 'f45', cats: ['ch11'],
    source: '11장 · 지정 초기화자(designated initializer)',
    title: '멤버 순서를 바꾼 구조체 초기화',
    code: `#include <stdio.h>
struct P { int x, y, z; };
int main(void) {
    struct P a = { .y = 5, .x = 2 };
    printf("%d %d %d", a.x, a.y, a.z);
    return 0;
}`,
    answer: '2 5 0',
    hint: '초기화에서 언급하지 않은 멤버는 자동으로 0입니다.',
    trace: ['x=2, y=5, z=0']
  },
  {
    id: 'f46', cats: ['ch11'],
    source: '11장 · 구조체 반환(Call-by-Value)',
    title: '벡터 합 구조체 반환 함수',
    code: `#include <stdio.h>
typedef struct { int x, y; } V;
V add(V a, V b) {
    V r = { a.x + b.x, a.y + b.y };
    return r;
}
int main(void) {
    V c = add((V){1, 4}, (V){3, 2});
    printf("%d %d", c.x, c.y);
    return 0;
}`,
    answer: '4 6',
    hint: '각 멤버끼리 더한 새 구조체가 반환됩니다.',
    trace: ['x: 1+3=4, y: 4+2=6']
  },
  {
    id: 'f47', cats: ['ch11'],
    source: '11장 · 구조체 배열과 멤버 합',
    title: '구조체 배열 순회 누적',
    code: `#include <stdio.h>
struct S { int id, sc; };
int main(void) {
    struct S a[3] = {{1, 70}, {2, 80}, {3, 90}};
    int s = 0;
    for (int i = 0; i < 3; i++) s += a[i].sc;
    printf("%d", s / 3);
    return 0;
}`,
    answer: '80',
    hint: 'sc 멤버들만 더해 3으로 나눕니다.',
    trace: ['(70 + 80 + 90) / 3 = 80']
  },
  {
    id: 'f48', cats: ['ch11'],
    source: '11장 · (*p).m 과 p->m 동치',
    title: '구조체 포인터 멤버 접근',
    code: `#include <stdio.h>
struct B { int n; };
int main(void) {
    struct B x = {10};
    struct B *p = &x;
    (*p).n += 5;
    p->n *= 2;
    printf("%d", x.n);
    return 0;
}`,
    answer: '30',
    hint: '(*p).n과 p->n은 모두 x.n을 가리킵니다.',
    trace: ['10 + 5 = 15', '15 * 2 = 30']
  },
  {
    id: 'f49', cats: ['ch11'],
    source: '11장 · union 크기와 값 공유',
    title: 'union 크기와 멤버 값 덮어쓰기',
    code: `#include <stdio.h>
union V { char c; int i; double d; };
int main(void) {
    union V v;
    v.i = 100;
    printf("%d %d", v.i, (int)sizeof(v));
    return 0;
}`,
    answer: '100 8',
    hint: 'union의 크기는 가장 큰 멤버를 기준으로 합니다.',
    trace: ['v.i = 100', '가장 큰 멤버 double = 8바이트']
  },
  {
    id: 'f50', cats: ['ch11'],
    source: '11장 · enum 값 수식 계산',
    title: 'enum 상수들의 산술 연산',
    code: `#include <stdio.h>
enum Day { MON = 1, TUE, WED = 10, THU, FRI };
int main(void) {
    printf("%d", TUE + FRI);
    return 0;
}`,
    answer: '14',
    hint: '지정되지 않은 멤버는 바로 앞 값 + 1입니다.',
    trace: ['MON=1, TUE=2, WED=10, THU=11, FRI=12', '2 + 12 = 14']
  },
  {
    id: 'f51', cats: ['ch11'],
    source: '11장 · 구조체 안의 char 배열과 strcpy',
    title: '구조체 멤버 문자열 변경 후 출력',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <string.h>
typedef struct { int no; char name[10]; } ST;
int main(void) {
    ST a = {1, "Kim"}, b;
    b = a;
    strcpy(b.name, "Lee");
    printf("%s %s", a.name, b.name);
    return 0;
}`,
    answer: 'Kim Lee',
    hint: '구조체 대입 b = a는 배열 멤버도 값 자체를 통째로 복사합니다.',
    trace: ['b는 a와 독립적인 복사본', 'b.name만 "Lee"로 바뀌고 a.name은 그대로 "Kim"']
  },

  // --- Ch. 12~13 파일 입출력 & 동적 메모리 (9) ---
  {
    id: 'f52', cats: ['ch12', 'ch1213'],
    source: '12장 · fprintf / fscanf 왕복',
    title: '파일에 쓰고 다시 읽어 합산',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("_f52.txt", "w");
    fprintf(fp, "%d %d", 12, 34);
    fclose(fp);
    fp = fopen("_f52.txt", "r");
    int a, b;
    fscanf(fp, "%d %d", &a, &b);
    fclose(fp);
    remove("_f52.txt");
    printf("%d", a + b);
    return 0;
}`,
    answer: '46',
    hint: '파일에 저장된 두 정수를 그대로 읽어 더합니다.',
    trace: ['a=12, b=34 → 46']
  },
  {
    id: 'f53', cats: ['ch12', 'ch1213'],
    source: '12장 · "a"(append) 모드 누적',
    title: '"w" 후 "a"로 이어쓴 파일 내용',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("_f53.txt", "w");
    fputs("AB", fp); fclose(fp);
    fp = fopen("_f53.txt", "a");
    fputs("CD", fp); fclose(fp);
    fp = fopen("_f53.txt", "r");
    char s[20] = {0};
    fgets(s, 20, fp); fclose(fp);
    remove("_f53.txt");
    printf("%s", s);
    return 0;
}`,
    answer: 'ABCD',
    hint: '"a" 모드가 기존 내용을 어떻게 처리하는지 기억하세요.',
    trace: ['"w"로 AB 저장', '"a"로 CD 이어붙임 → "ABCD"']
  },
  {
    id: 'f54', cats: ['ch12', 'ch1213'],
    source: '12장 · fseek(SEEK_END) 음수 오프셋',
    title: '파일 끝에서 뒤로 이동해 문자 1개 읽기',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("_f54.txt", "w+");
    fputs("ABCDE", fp);
    fseek(fp, -2, SEEK_END);
    int c = fgetc(fp);
    fclose(fp);
    remove("_f54.txt");
    printf("%c", c);
    return 0;
}`,
    answer: 'D',
    hint: '파일 끝(E 다음)에서 2바이트 앞으로 이동한 위치를 세어보세요.',
    trace: ['위치 0:A, 1:B, 2:C, 3:D, 4:E, 끝:5', '5 - 2 = 3 → D']
  },
  {
    id: 'f55', cats: ['ch12', 'ch1213'],
    source: '12장 · SEEK_CUR 상대 이동',
    title: '현재 위치 기준 fseek(fp, 2, SEEK_CUR)',
    code: `#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("_f55.txt", "w+");
    fputs("012345", fp);
    fseek(fp, 1, SEEK_SET);
    int a = fgetc(fp);
    fseek(fp, 2, SEEK_CUR);
    int b = fgetc(fp);
    fclose(fp);
    remove("_f55.txt");
    printf("%c%c", a, b);
    return 0;
}`,
    answer: '14',
    hint: 'fgetc를 호출하면 현재 파일 위치가 자동으로 +1 이동합니다.',
    trace: ['위치 1에서 fgetc → a=\'1\', 현재 위치=2', 'SEEK_CUR +2 → 위치=4', '위치 4에서 fgetc → b=\'4\'']
  },
  {
    id: 'f56', cats: ['ch12', 'ch1213'],
    source: '12장 · SEEK_SET/CUR/END 상수값',
    title: 'fseek origin 표준 상수 숫자 확인',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %d %d", SEEK_SET, SEEK_CUR, SEEK_END);
    return 0;
}`,
    answer: '0 1 2',
    hint: 'C 표준 <stdio.h>에 정의된 origin 상수 3개입니다.',
    trace: ['SEEK_SET=0, SEEK_CUR=1, SEEK_END=2']
  },
  {
    id: 'f57', cats: ['ch13', 'ch1213'],
    source: '13장 · malloc 동적 배열 쓰기와 읽기',
    title: '*(p + i) 로 동적 배열 접근',
    code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)malloc(3 * sizeof(int));
    for (int i = 0; i < 3; i++) *(p + i) = (i + 1) * 10;
    printf("%d %d", p[1], *(p + 2));
    free(p);
    return 0;
}`,
    answer: '20 30',
    hint: '동적 할당된 포인터 p도 배열 인덱스 p[i]와 완전히 같게 씁니다.',
    trace: ['p = {10, 20, 30}', 'p[1]=20, *(p+2)=30']
  },
  {
    id: 'f58', cats: ['ch13', 'ch1213'],
    source: '13장 · realloc 확장 후 값 유지',
    title: 'realloc으로 배열을 늘려도 앞쪽 데이터 유지',
    code: `#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = (int *)malloc(2 * sizeof(int));
    p[0] = 5; p[1] = 8;
    p = (int *)realloc(p, 4 * sizeof(int));
    p[2] = p[0] + p[1];
    printf("%d %d %d", p[0], p[1], p[2]);
    free(p);
    return 0;
}`,
    answer: '5 8 13',
    hint: 'realloc은 기존 앞쪽 원소 값을 보존한 채 크기만 조절합니다.',
    trace: ['p[0]=5, p[1]=8 유지', 'p[2] = 5 + 8 = 13']
  },
  {
    id: 'f59', cats: ['ch13', 'ch1213'],
    source: '13장 · 동적 구조체 배열',
    title: '동적 Book 구조체 배열의 멤버 합',
    code: `#include <stdio.h>
#include <stdlib.h>
struct Book { int id; int page; };
int main(void) {
    struct Book *p = (struct Book *)malloc(2 * sizeof(struct Book));
    p[0].page = 120;
    (*(p + 1)).page = 80;
    printf("%d", p->page + (p + 1)->page);
    free(p);
    return 0;
}`,
    answer: '200',
    hint: 'p->page는 p[0].page, (p+1)->page는 p[1].page입니다.',
    trace: ['120 + 80 = 200']
  },
  {
    id: 'f60', cats: ['ch13', 'ch1213'],
    source: '13장 · 구조체 패딩 멤버 순서 차이',
    title: '같은 멤버, 다른 순서 → 다른 sizeof!',
    code: `#include <stdio.h>
struct A { char c1; int x; char c2; };
struct B { int x; char c1; char c2; };
int main(void) {
    printf("%d %d", (int)sizeof(struct A), (int)sizeof(struct B));
    return 0;
}`,
    answer: '12 8',
    hint: 'char 2개가 int를 사이에 두는지, 붙어 있는지에 따라 정렬 빈 칸이 달라집니다.',
    trace: ['A: c1(1)+패딩(3)+x(4)+c2(1)+패딩(3) = 12', 'B: x(4)+c1(1)+c2(1)+패딩(2) = 8']
  }
];
