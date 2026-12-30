// =========================================================================
// ⭐ 시험 직전 교수님 족보 (12/30 전날 교수님이 짚어주신 문제를 여기에 바로 추가!)
// =========================================================================
window.PROFESSOR_HINTS = [
  {
    id: 'prof_1',
    cats: ['prof', 'weak', 'ch14'],
    source: '3장 p.58 · 녹음 4 (20:58~21:42) ★sizeof 합산',
    title: '🔥 sizeof(변수) + sizeof(자료형) 합산 출력',
    code: `#include <stdio.h>
int main(void) {
    int x;
    double d;
    printf("%d", (int)(sizeof(d) + sizeof(int) + sizeof(char)));
    return 0;
}`,
    answer: '13',
    hint: '💡 각 크기를 바이트 단위로 더하세요! double(8) + int(4) + char(1)!',
    trace: [
      'sizeof(d) = 8 (double), sizeof(int) = 4, sizeof(char) = 1',
      '8 + 4 + 1 = 13 → %d로 숫자만 출력: 13'
    ]
  },
  {
    id: 'prof_2',
    cats: ['prof', 'weak', 'ch7'],
    source: '3장 p.58 / 7장 · 녹음 4 (21:43~22:46) ★배열 sizeof',
    title: '🔥 sizeof(배열명) — 전체 바이트 크기 구하기',
    code: `#include <stdio.h>
int main(void) {
    int a[4];
    printf("%d", (int)sizeof(a));
    return 0;
}`,
    answer: '16',
    hint: '💡 배열 이름만 sizeof에 들어가면 원소 1개(4)가 아니라 배열 전체 바이트 크기(개수 × 자료형 크기)가 나옵니다!',
    trace: [
      'int는 4바이트, 배열 원소는 4개',
      'sizeof(a) = 4 × 4 = 16바이트 → 출력: 16'
    ]
  },
  {
    id: 'prof_3',
    cats: ['prof', 'weak', 'ch7'],
    source: '3장 p.58 / 7장 변형 · double 배열 sizeof',
    title: '🔥 double b[3]; 일 때 sizeof(b) 출력',
    code: `#include <stdio.h>
int main(void) {
    double b[3];
    printf("%d", (int)sizeof(b));
    return 0;
}`,
    answer: '24',
    hint: '💡 double은 8바이트! 3개가 모여 있으니 8 × 3 = ?',
    trace: [
      'double은 8바이트, 원소 3개',
      'sizeof(b) = 8 × 3 = 24 → 출력: 24'
    ]
  },
  {
    id: 'prof_4',
    cats: ['prof', 'weak', 'ch14'],
    source: '3장 p.24 · 녹음 4 (15:38~16:07) ★오버플로우',
    title: '🔥 short형 오버플로우 순환 (32767 + 1)',
    code: `#include <stdio.h>
int main(void) {
    short s = 32767;
    s = s + 1;
    printf("%d", s);
    return 0;
}`,
    answer: '-32768',
    hint: '💡 short는 2바이트(-32768 ~ 32767)! 최댓값을 넘으면 최솟값으로 한 바퀴 돕니다. (해결법: unsigned 부착!)',
    trace: [
      's = 32767 (short 최댓값)',
      's + 1 → 오버플로우 발생 → -32768 출력'
    ]
  },
  {
    id: 'prof_5',
    cats: ['prof', 'weak', 'ch14'],
    source: '3장 p.51–52 · 녹음 4 (18:26~19:34) ★아스키코드 출력',
    title: '🔥 아스키코드 표 기반 %c%d 공백 없는 출력',
    code: `#include <stdio.h>
int main(void) {
    char c = 'A';
    printf("%c%d", c + 3, c + 1);
    return 0;
}`,
    answer: 'D66',
    hint: '💡 \'A\'=65 입니다! 공백 없이 붙여서 %c(문자)와 %d(숫자)를 차례로 출력하세요.',
    trace: [
      'c + 3 = 65 + 3 = 68 → %c로 출력 시 D',
      'c + 1 = 65 + 1 = 66 → %d로 출력 시 66',
      '공백 없으므로 붙여서 출력: D66'
    ]
  },
  {
    id: 'prof_6',
    cats: ['prof', 'weak', 'ch14'],
    source: '3장 p.57 · 녹음 4 (19:43~20:56) ★★그리드 첫 줄 \\n\\n 함정!',
    title: '🔥 맨 앞 \\n\\n 이스케이프 시퀀스 그리드 출력',
    preserveLeadingNewlines: true,
    gridNote: '시험지 그리드 작성법: 맨 앞 \\n 2개 → 1행·2행은 비워두고 3행 1열부터 A\\B%C (총 5칸)!',
    code: `#include <stdio.h>
int main(void) {
    printf("\\n\\nA\\\\B%%C");
    return 0;
}`,
    answer: '\n\nA\\B%C',
    fastAnswer: 'A\\B%C',
    hint: '💡 시작은 항상 1행! 맨 앞에 \\n이 2개 연속 나오면 빈 줄 2줄을 내린 뒤 3번째 줄 첫 칸부터 씁니다! \\\\는 \\ 1개, %%는 % 1개!',
    trace: [
      '1행: \\n (빈 줄, 2행으로 이동)',
      '2행: \\n (빈 줄, 3행으로 이동)',
      '3행: A, \\\\→\\, B, %%→%, C → 3번째 줄에 A\\B%C 출력!'
    ]
  },
  {
    id: 'prof_7',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 p.17, 19 · 녹음 4 (24:05~25:11) ★printf 복합 수식',
    title: '🔥 %d 안 복합 산술 + 전위(++a)/후위(b--) 수식',
    code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 4;
    printf("%d", ++a * 2 + b-- % 3);
    return 0;
}`,
    answer: '9',
    hint: '💡 ++a는 먼저 올려 4로 사용, b--는 지금 값 4를 먼저 사용해 4 % 3을 계산합니다! (*, %가 +보다 우선!)',
    trace: [
      '++a → a=4 먼저 증가, 식에 4 사용 → 4 * 2 = 8',
      'b-- → 현재 b=4 사용 → 4 % 3 = 1 (이후 b=3)',
      '8 + 1 = 9 → 출력: 9'
    ]
  },
  {
    id: 'prof_8',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 p.17 · 녹음 4 (25:12~26:21) ★printf 안 ++/--',
    title: '🔥 printf 인자 안 전위(++x)와 후위(y++) 비교',
    code: `#include <stdio.h>
int main(void) {
    int x = 5, y = 5;
    printf("%d,%d\\n", ++x, y++);
    printf("%d,%d", x, y);
    return 0;
}`,
    answer: '6,5\n6,6',
    fastAnswer: '6,5 6,6',
    hint: '💡 첫 줄: ++x는 증가 후 출력(6), y++는 출력(5) 후 증가! 둘째 줄에서는 둘 다 증가가 끝난 값입니다.',
    trace: [
      '첫 줄: ++x → 6 출력, y++ → 5 출력 후 y=6 → "6,5"',
      '둘째 줄: x=6, y=6 → "6,6"'
    ]
  },
  {
    id: 'prof_9',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 p.49 · 녹음 4 (29:51~32:42) ★★지난 학기 정답자 0명 킬러 #1!',
    title: '🔥 복합 수식 && — 0만 거짓, 나머지(100)는 참(1)!',
    code: `#include <stdio.h>
int main(void) {
    int a = 10, b = 5;
    printf("%d", (a * 10) && (b - 5));
    return 0;
}`,
    answer: '0',
    hint: '💡 양쪽 수식을 먼저 계산하세요! 논리 연산자(&&)의 최종 출력값은 무조건 0 또는 1입니다!',
    trace: [
      '왼쪽: a * 10 = 100 → 0이 아니므로 참(1)',
      '오른쪽: b - 5 = 0 → 거짓(0)',
      '1 && 0 = 0 → 출력: 0'
    ]
  },
  {
    id: 'prof_10',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 p.49 · 녹음 4 (29:51~32:42) ★★지난 학기 정답자 0명 킬러 #2!',
    title: '🔥 음수(-2)와 || 와 ! 결합 논리 킬러',
    code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 5;
    printf("%d", !((a - b) || (b - 5)));
    return 0;
}`,
    answer: '0',
    hint: '💡 음수(-2)도 0이 아니므로 C언어에서는 참(1)입니다! 괄호 안 || 먼저 계산한 뒤 !로 뒤집으세요.',
    trace: [
      '왼쪽: a - b = -2 → 0이 아니므로 참(1)',
      '오른쪽: b - 5 = 0 → 거짓(0)',
      '괄호 안: 1 || 0 = 1',
      '바깥 !1 = 0 → 출력: 0'
    ]
  },
  {
    id: 'prof_11',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 p.49 · 녹음 4 (29:51~32:42) ★★0명 킬러 변형 #3!',
    title: '🔥 !((a % b) && (a + b)) 논리 반전 킬러',
    code: `#include <stdio.h>
int main(void) {
    int a = 4, b = 2;
    printf("%d", !((a % b) && (a + b)));
    return 0;
}`,
    answer: '1',
    hint: '💡 4 % 2 = 0 (거짓), 4 + 2 = 6 (참). 먼저 && 결과를 낸 뒤 맨 앞 !로 반전!',
    trace: [
      '왼쪽: 4 % 2 = 0 (거짓)',
      '오른쪽: 4 + 2 = 6 (참=1)',
      '괄호 안: 0 && 1 = 0',
      '바깥 !0 = 1 → 출력: 1'
    ]
  },
  {
    id: 'prof_12',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 · 녹음 5~6 (02:14~03:34) ★절삭 vs 반올림',
    title: '🔥 (int) 캐스팅 절삭 vs %.2lf 반올림 대조',
    code: `#include <stdio.h>
int main(void) {
    printf("%d,%.2lf", (int)3.46789, 3.46789);
    return 0;
}`,
    answer: '3,3.47',
    hint: '💡 (int)는 소수점 아래 무조건 절삭! printf의 %.2lf는 셋째 자리에서 반올림!',
    trace: [
      '(int)3.46789 → 소수점 잘림 → 3',
      '%.2lf(3.46789) → 셋째 자리 7 반올림 → 3.47',
      '최종 출력: 3,3.47'
    ]
  },
  {
    id: 'prof_13',
    cats: ['prof', 'weak', 'ch14'],
    source: '4장 · 녹음 6 (03:35~05:28) ★라이브 시연 그대로!',
    title: '🔥 4 / 5 vs 4.0 / 6 (%lf 기본 6자리 & %.2lf)',
    code: `#include <stdio.h>
int main(void) {
    printf("%d\\n%lf\\n%.2lf", 4 / 5, 4.0 / 6, 4.0 / 6);
    return 0;
}`,
    answer: '0\n0.666667\n0.67',
    fastAnswer: '0 0.666667 0.67',
    hint: '💡 %lf의 기본 소수 자릿수는 6자리(7째 자리 반올림)! 정수 4/5는 0!',
    trace: [
      '1행: 4 / 5 = 정수 나눗셈 → 0',
      '2행: 4.0 / 6 = 0.6666666... → %lf 기본 6자리 반올림 → 0.666667',
      '3행: %.2lf → 셋째 자리 반올림 → 0.67'
    ]
  },
  {
    id: 'prof_14',
    cats: ['prof', 'weak', 'ch5'],
    source: '5장 p.16–17 · 녹음 5 (00:02~01:48) ★★정답자 0명 삼항!',
    title: '🔥 printf 안 삼항(조건) 연산자 ? : 출력',
    code: `#include <stdio.h>
int main(void) {
    int x = 12, y = 20;
    printf("%d", (x > y) ? x + 5 : y - 3);
    return 0;
}`,
    answer: '17',
    hint: '💡 ? 앞의 비교식이 참이면 콜론(:) 앞, 거짓이면 콜론(:) 뒤를 계산합니다!',
    trace: [
      '12 > 20 → 거짓(0)',
      '콜론(:) 뒤 실행: y - 3 = 20 - 3 = 17',
      '출력: 17'
    ]
  },
  {
    id: 'prof_15',
    cats: ['prof', 'weak', 'ch5'],
    source: '5장 p.19 · 녹음 5·7 ★논리 연산자 && 1문제 확정',
    title: '🔥 (age <= 30) && (toeic >= 700) 출력값(1/0)',
    code: `#include <stdio.h>
int main(void) {
    int age = 27, toeic = 650;
    printf("%d", (age <= 30) && (toeic >= 700));
    return 0;
}`,
    answer: '0',
    hint: '💡 &&(AND)는 양쪽 모두 참(1)이어야 1! 하나라도 거짓(0)이면 0입니다.',
    trace: [
      'age <= 30 → 27 <= 30 → 참(1)',
      'toeic >= 700 → 650 >= 700 → 거짓(0)',
      '1 && 0 = 0 → 출력: 0'
    ]
  },
  {
    id: 'prof_16',
    cats: ['prof', 'weak', 'ch5'],
    source: '5장 p.47 · 녹음 7 (02:02~03:11) ★중첩 if 1문제 확정',
    title: '🔥 중첩 if-else 회원 가입 조건 출력 추적',
    code: `#include <stdio.h>
int main(void) {
    int math = 60, phy = 70, chem = 80;
    if (math >= 50 && phy >= 50 && chem >= 50) {
        if ((math + phy) >= 150 || (math + chem) >= 150)
            printf("PASS");
        else
            printf("WAIT");
    } else {
        printf("FAIL");
    }
    return 0;
}`,
    answer: 'WAIT',
    hint: '💡 바깥 if가 참이어야만 안쪽 if를 검사합니다! 합계들을 꼼꼼히 더해 보세요.',
    trace: [
      '바깥 if: 60>=50 && 70>=50 && 80>=50 → 모두 참! 안쪽 진입',
      '안쪽 if: (60+70=130 >= 150 거짓) || (60+80=140 >= 150 거짓) → 거짓!',
      '안쪽 else 실행 → "WAIT" 출력'
    ]
  },
  {
    id: 'prof_17',
    cats: ['prof', 'weak', 'ch5'],
    source: '5장 p.45 · 녹음 7 (03:12~05:01) ★★switch break 생략 확정!',
    title: '🔥 switch(month=4)에서 break가 빠졌을 때 출력값',
    code: `#include <stdio.h>
int main(void) {
    int month = 4, days = 0;
    switch (month) {
        case 2: days = 28; break;
        case 4:
        case 6:
        case 9:
        case 11: days = 30;
        default: days = 31; break;
    }
    printf("%d", days);
    return 0;
}`,
    answer: '31',
    hint: '💡 교수님 직접 힌트! days = 30; 뒤에 break가 없으면 아래 default까지 내려가 days를 덮어씁니다!',
    trace: [
      'month = 4 → case 4: 진입 → case 6, 9, 11 거쳐 days = 30',
      'break가 없음! → 아래 default: 까지 계속 실행 → days = 31로 덮어씀!',
      '최종 출력: 31'
    ]
  },
  {
    id: 'prof_18',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 p.51 중간점검 3번 · 녹음 7 (05:50~06:40) ★확정 1문제',
    title: '🔥 for + if (i % 3 == 0) break (줄바꿈 그대로!)',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i < 10; i++) {
        if (i % 3 == 0) break;
        printf("%d\\n", i);
    }
    return 0;
}`,
    answer: '1\n2',
    fastAnswer: '1 2',
    hint: '💡 i=3에서 break! 줄바꿈(\\n)이 있으므로 반드시 두 줄로 적으세요.',
    trace: [
      'i=1 → 1 출력 (줄바꿈)',
      'i=2 → 2 출력 (줄바꿈)',
      'i=3 → 3%3==0 참 → break! 즉시 종료'
    ]
  },
  {
    id: 'prof_19',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 p.51 중간점검 4번 · 녹음 7 (05:50~06:40) ★확정 1문제',
    title: '🔥 for + if (i % 3 == 0) continue (줄바꿈 그대로!)',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i < 10; i++) {
        if (i % 3 == 0) continue;
        printf("%d\\n", i);
    }
    return 0;
}`,
    answer: '1\n2\n4\n5\n7\n8',
    fastAnswer: '1 2 4 5 7 8',
    hint: '💡 3의 배수(3, 6, 9)만 건너뛰고 끝까지! 줄바꿈(\\n) 그대로 세로로 6줄!',
    trace: [
      'i=1, 2 출력 → i=3 continue(무시)',
      'i=4, 5 출력 → i=6 continue(무시)',
      'i=7, 8 출력 → i=9 continue(무시) → 종료'
    ]
  },
  {
    id: 'prof_20',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 p.51 빨간필기 · 녹음 7 (06:40~07:26) ★★continue+break 동시!',
    title: '🔥 for 안에 if continue + if break 동시 등장!',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;
        if (i > 7) break;
        printf("%d\\n", i);
    }
    return 0;
}`,
    answer: '1\n3\n5\n7',
    fastAnswer: '1 3 5 7',
    hint: '💡 짝수는 continue로 건너뛰고, 7보다 큰 홀수(9)를 만나면 break로 완전 탈출!',
    trace: [
      'i=1(홀, <=7) → 1 출력 / i=2(짝) → continue',
      'i=3(홀, <=7) → 3 출력 / i=4(짝) → continue',
      'i=5(홀, <=7) → 5 출력 / i=6(짝) → continue',
      'i=7(홀, <=7) → 7 출력 / i=8(짝) → continue',
      'i=9(홀, >7!) → break! 즉시 종료 → 1 / 3 / 5 / 7'
    ]
  },
  {
    id: 'prof_21',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 · 녹음 7 (07:27~08:15) ★while 출력 횟수',
    title: '🔥 while 루프 실행(출력) 횟수 카운트',
    code: `#include <stdio.h>
int main(void) {
    int i = 1, cnt = 0;
    while (i < 10) {
        cnt++;
        i += 3;
    }
    printf("%d", cnt);
    return 0;
}`,
    answer: '3',
    hint: '💡 종이에 i값을 3씩 더해 적으며 10 미만인지 하나씩 세어 보세요!',
    trace: [
      'i=1 (1<10 참) → cnt=1, i=4',
      'i=4 (4<10 참) → cnt=2, i=7',
      'i=7 (7<10 참) → cnt=3, i=10',
      'i=10 (10<10 거짓) → 탈출! 출력: 3'
    ]
  },
  {
    id: 'prof_22',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 p.44 · 녹음 7 (08:15~08:59) ★중첩 for 횟수',
    title: '🔥 중첩 for문 안쪽 실행 횟수 (바깥 × 안쪽)',
    code: `#include <stdio.h>
int main(void) {
    int i, k, cnt = 0;
    for (i = 1; i <= 4; i++) {
        for (k = 1; k <= 5; k++) {
            cnt++;
        }
    }
    printf("%d", cnt);
    return 0;
}`,
    answer: '20',
    hint: '💡 중첩 루프 횟수는 곱하기! 4 × 5 = ?',
    trace: [
      '바깥 i: 1, 2, 3, 4 (4회)',
      '안쪽 k: 1, 2, 3, 4, 5 (5회)',
      '총 횟수 = 4 × 5 = 20'
    ]
  },
  {
    id: 'prof_23',
    cats: ['prof', 'weak', 'ch6'],
    source: '6장 p.44 빨간필기 · 녹음 7 (09:00~09:58) ★★6장 고난도 킬러!',
    title: '🔥 while 안 if-else 누적 후 루프 밖에서 sum 출력',
    code: `#include <stdio.h>
int main(void) {
    int i = 1, sum = 0;
    while (i <= 6) {
        if (i % 2 == 0) sum += i * 2;
        else sum -= i;
        i++;
    }
    printf("%d", sum);
    return 0;
}`,
    answer: '15',
    hint: '💡 i=1~6을 여백에 표로 적으며 짝수면 +2*i, 홀수면 -i를 차례대로 sum에 누적하세요!',
    trace: [
      'i=1(홀): sum = 0 - 1 = -1',
      'i=2(짝): sum = -1 + 4 = 3',
      'i=3(홀): sum = 3 - 3 = 0',
      'i=4(짝): sum = 0 + 8 = 8',
      'i=5(홀): sum = 8 - 5 = 3',
      'i=6(짝): sum = 3 + 12 = 15 → 출력: 15'
    ]
  },
  {
    id: 'prof_24',
    cats: ['prof', 'weak', 'ch7'],
    source: '7장 p.12 · 녹음 1 (00:00~01:55) ★★43명 중 2명만 맞힌 콤마 함정!',
    title: '🔥 printf("%c,", codes[i]); — 마지막 콤마까지 그대로!',
    gridNote: '43명 중 41명이 마지막 콤마(,)를 빼먹어 틀린 전설의 함정! 따옴표 안 문자 그대로 적으세요!',
    code: `#include <stdio.h>
int main(void) {
    int i;
    char codes[5];
    for (i = 0; i < 5; i++)
        codes[i] = 'a' + i;
    for (i = 0; i < 5; i++)
        printf("%c,", codes[i]);
    return 0;
}`,
    answer: 'a,b,c,d,e,',
    hint: '💡 printf 큰따옴표 안에 콤마(,)가 들어 있습니다! 마지막 e 뒤에도 콤마가 한 번 더 찍혀요!',
    trace: [
      'codes = {\'a\', \'b\', \'c\', \'d\', \'e\'} (\'a\'+0 ~ \'a\'+4)',
      'i=0: a, / i=1: b, / i=2: c, / i=3: d, / i=4: e,',
      '최종 출력: a,b,c,d,e, (끝 콤마 필수!)'
    ]
  },
  {
    id: 'prof_25',
    cats: ['prof', 'weak', 'ch7'],
    source: '7장 p.21 · 녹음 4 (22:47~23:05) ★배열 부분 초기화',
    title: '🔥 초기값 부족한 1차원 배열 요소 출력',
    code: `#include <stdio.h>
int main(void) {
    int s[5] = { 31, 63 };
    for (int i = 0; i < 5; i++)
        printf("%d ", s[i]);
    return 0;
}`,
    answer: '31 63 0 0 0',
    hint: '💡 1차원 배열에서 초기값 개수가 부족하면 남은 자리는 전부 0으로 자동 초기화됩니다!',
    trace: [
      's[0]=31, s[1]=63',
      '나머지 s[2]=0, s[3]=0, s[4]=0',
      '출력: 31 63 0 0 0'
    ]
  },
  {
    id: 'prof_26',
    cats: ['prof', 'weak', 'ch7'],
    source: '7장 p.19 빨간필기 · 녹음 3 (01:09~02:14) ★★2차원 초기화 확정!',
    title: '🔥 2차원 배열 1겹 중괄호 초기화 출력 추적',
    code: `#include <stdio.h>
int main(void) {
    int a[3][5] = { 1, 2, 3, 4, 5, 6 };
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 5; j++)
            printf("%d ", a[i][j]);
        printf("\\n");
    }
    return 0;
}`,
    answer: '1 2 3 4 5\n6 0 0 0 0\n0 0 0 0 0',
    fastAnswer: '1 2 3 4 5 6 0 0 0 0 0 0 0 0 0',
    hint: '💡 녹음 3 VS 실습 확정! 안쪽 중괄호 없이 1겹만 쓰면 행 우선으로 쭉 채우고 남는 칸은 0이 됩니다!',
    trace: [
      '0행(5칸): 1 2 3 4 5',
      '1행(5칸): 6 0 0 0 0',
      '2행(5칸): 0 0 0 0 0'
    ]
  }
];

// =========================================================================
// 🖥️ 1~5장 출력값 예측 문제 은행 (총 54문제 — PDF 실제 예제 + 필기 약점 변형)
// =========================================================================
window.TRACE_QUESTIONS = [
  // -------------------- 1~2장 왕초보 기초 --------------------
  {
    id: 'q01',
    cats: ['basic', 'ch14'],
    source: '2장 p.17 예제',
    title: '줄바꿈(\\n)이 없을 때의 출력',
    code: `#include <stdio.h>
int main(void) {
    printf("Hello");
    printf("C");
    return 0;
}`,
    answer: 'HelloC',
    hint: '💡 printf는 자동으로 줄을 바꿔주지 않아요! \\n(엔터키)이 없으면 글자가 바로 옆에 딱 붙어서 출력됩니다.',
    trace: [
      '3행: "Hello" 출력 (줄바꿈 없음, 커서가 o 바로 뒤에 멈춤)',
      '4행: "C"를 바로 이어서 출력 → 최종 결과: HelloC'
    ]
  },
  {
    id: 'q02',
    cats: ['basic', 'ch14'],
    source: '2장 p.19–20 예제',
    title: '제어문자 \\n 줄바꿈 출력',
    code: `#include <stdio.h>
int main(void) {
    printf("Hello World!\\n");
    printf("Kim ChulSoo\\n");
    return 0;
}`,
    answer: 'Hello World!\nKim ChulSoo',
    fastAnswer: 'Hello World! / Kim ChulSoo',
    hint: '💡 \\n은 키보드 엔터(줄바꿈) 역할을 하는 제어문자입니다. 두 줄로 나뉘어 출력돼요!',
    trace: [
      '3행: "Hello World!" 출력 후 \\n으로 다음 줄로 이동',
      '4행: "Kim ChulSoo" 출력 후 줄바꿈'
    ]
  },
  {
    id: 'q03',
    cats: ['basic', 'ch14'],
    source: '2장 p.26 예제',
    title: '변수 선언, 대입(=), %d 빈칸 채우기',
    code: `#include <stdio.h>
int main(void) {
    int x = 100, y = 200;
    int sum = x + y;
    printf("합=%d", sum);
    return 0;
}`,
    answer: '합=300',
    fastAnswer: '300',
    hint: '💡 %d는 "뒤에 있는 정수 변수(sum) 값을 여기에 끼워 넣어!"라는 빈칸 도장입니다.',
    trace: [
      '3행: 상자 x=100, y=200 생성',
      '4행: +가 =보다 우선순위가 높으므로 100+200=300 계산 후 sum에 저장',
      '5행: %d 자리에 300이 들어가 "합=300" 출력'
    ]
  },
  {
    id: 'q04',
    cats: ['basic', 'ch14'],
    source: '2장 p.39–40 예제',
    title: 'scanf 입력받아 두 수 더하기 (&의 역할)',
    inputGiven: '10 25',
    code: `#include <stdio.h>
int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("%d", x + y);
    return 0;
}`,
    answer: '35',
    hint: '💡 scanf는 키보드 입력을 공백으로 끊어 &x(x의 집 주소), &y(y의 집 주소) 상자에 배달합니다!',
    trace: [
      '4행: 입력 "10 25"가 각각 x=10, y=25로 저장됨',
      '5행: x + y = 35가 %d 자리에 출력됨'
    ]
  },
  {
    id: 'q05',
    cats: ['basic', 'ch14', 'weak'],
    source: '2장 p.55–56 Lab 사칙연산',
    title: '정수 나눗셈 함정 (100 / 200)',
    inputGiven: '100 200',
    code: `#include <stdio.h>
int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("%d %d %d", x + y, x - y, x / y);
    return 0;
}`,
    answer: '300 -100 0',
    hint: '💡 정수 / 정수는 소수점을 싹둑 버립니다! 100 / 200은 0.5가 아니라 0이 됩니다.',
    trace: [
      '4행: x=100, y=200 저장',
      '5행: x+y = 300, x-y = -100',
      '5행: x/y = 100/200 = 0.5 → 정수 나눗셈이므로 소수점 버림 → 0',
      '최종 출력: 300 -100 0'
    ]
  },
  {
    id: 'q06',
    cats: ['basic', 'ch14'],
    source: '2장 p.58 Mini Project 변형',
    title: '하나의 변수(sum)에 값 누적하기',
    code: `#include <stdio.h>
int main(void) {
    int sum = 0;
    sum = sum + 100;
    sum = sum + 50 * 2;
    printf("%d", sum);
    return 0;
}`,
    answer: '200',
    hint: '💡 C언어에서 =는 "오른쪽 계산 결과를 왼쪽 상자에 덮어써라"입니다. 곱셈(*)이 덧셈(+)보다 먼저!',
    trace: [
      '3행: sum = 0',
      '4행: sum = 0 + 100 → 100',
      '5행: 50 * 2 = 100 먼저 계산 → sum = 100 + 100 = 200',
      '6행: 200 출력'
    ]
  },

  // -------------------- 3장 변수와 자료형 --------------------
  {
    id: 'q07',
    cats: ['basic', 'ch14'],
    source: '3장 p.17 예제',
    title: 'sizeof 연산자 (Visual Studio 기준)',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %d %d %d",
        (int)sizeof(char), (int)sizeof(short),
        (int)sizeof(int), (int)sizeof(double));
    return 0;
}`,
    answer: '1 2 4 8',
    hint: '💡 3장 p.14 별표 암기! char=1, short=2, int=4, double=8 바이트!',
    trace: [
      'sizeof(char) = 1 byte',
      'sizeof(short) = 2 byte',
      'sizeof(int) = 4 byte',
      'sizeof(double) = 8 byte → 출력: 1 2 4 8'
    ]
  },
  {
    id: 'q08',
    cats: ['weak', 'ch14'],
    source: '3장 p.25 예제',
    title: 'short형 오버플로우 (순환 원리)',
    code: `#include <stdio.h>
int main(void) {
    short s = 32767;
    s = s + 1;
    printf("%d", s);
    return 0;
}`,
    answer: '-32768',
    hint: '💡 short(2바이트)의 최댓값은 32767! 여기에 1을 더하면 시계처럼 한 바퀴 돌아 최솟값 -32768이 됩니다.',
    trace: [
      '3행: short 범위는 -32768 ~ 32767. s에 최댓값 32767 저장',
      '4행: 32767 + 1 → 오버플로우 발생! 최솟값 -32768로 순환',
      '5행: -32768 출력'
    ]
  },
  {
    id: 'q09',
    cats: ['weak', 'ch14'],
    source: '3장 p.30 필기 질문 ("#이 붙는 이유는?")',
    title: '10진수, 16진수(%#x), 8진수(%#o) 출력',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %#x %#o", 128, 128, 128);
    return 0;
}`,
    answer: '128 0x80 0200',
    hint: '💡 # 플래그는 진법 접두사(16진수 0x, 8진수 0)를 앞에 자동으로 붙여줍니다! 128 = 8×16 = 0x80, 128 = 2×64 = 0200.',
    trace: [
      '%d → 10진수 128',
      '%#x → 128을 16진수로 변환(80) + # 때문에 앞에 0x 붙임 → 0x80',
      '%#o → 128을 8진수로 변환(200) + # 때문에 앞에 0 붙임 → 0200',
      '최종 출력: 128 0x80 0200'
    ]
  },
  {
    id: 'q10',
    cats: ['basic', 'ch14'],
    source: '3장 p.37 Lab',
    title: '임시 변수 tmp를 이용한 값 교환 (Swap)',
    code: `#include <stdio.h>
int main(void) {
    int a = 10, b = 20, tmp;
    tmp = a;
    a = b;
    b = tmp;
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '20 10',
    hint: '💡 컵 2개(콜라, 사이다)를 바꾸려면 빈 컵(tmp)이 하나 필요하죠!',
    trace: [
      '3행: a=10, b=20',
      '4행: tmp = 10 (a 백업)',
      '5행: a = 20 (b 값을 a에 덮어씀)',
      '6행: b = 10 (백업해둔 tmp를 b에 넣음)',
      '7행: 20 10 출력'
    ]
  },
  {
    id: 'q11',
    cats: ['weak', 'ch14'],
    source: '3장 p.41 & p.43 필기 ("이래도 버림")',
    title: '실수를 정수 변수에 대입할 때 (버림 vs 반올림)',
    code: `#include <stdio.h>
int main(void) {
    float f = 12.7;
    int a = f;
    printf("%d", a);
    return 0;
}`,
    answer: '12',
    hint: '💡 정수 상자(int)에 실수를 넣으면 반올림(13)이 아니라 소수점 아래를 무조건 버립니다!',
    trace: [
      '3행: f = 12.7',
      '4행: int형 변수 a에 12.7 대입 → 소수점 .7 버림(truncation) → a = 12',
      '5행: 12 출력'
    ]
  },
  {
    id: 'q12',
    cats: ['basic', 'ch14'],
    source: '3장 p.44 필기 (%.2lf 반올림)',
    title: '%.2lf 소수점 둘째 자리 반올림 출력',
    code: `#include <stdio.h>
int main(void) {
    double x = 3.146;
    printf("%.2lf", x);
    return 0;
}`,
    answer: '3.15',
    hint: '💡 int 대입은 버림이지만, printf의 %.2lf 출력은 셋째 자리에서 반올림해 둘째 자리까지 보여줍니다!',
    trace: [
      '3행: x = 3.146',
      '4행: %.2lf는 소수점 둘째 자리까지 반올림 → 3.15 출력'
    ]
  },
  {
    id: 'q13',
    cats: ['weak', 'basic', 'ch14'],
    source: '3장 p.53–54 Quiz & 예제',
    title: '숫자 1 vs 문자 \'1\', 그리고 아스키코드(%c vs %d)',
    code: `#include <stdio.h>
int main(void) {
    char c = 'A';
    printf("%c %d %c", c, c, c + 1);
    return 0;
}`,
    answer: 'A 65 B',
    hint: '💡 아스키코드 필수 암기: \'A\'=65, \'a\'=97, \'0\'=48! %c는 문자로, %d는 아스키 번호로 출력합니다.',
    trace: [
      '3행: c에 문자 \'A\'(내부 값 65) 저장',
      '4행: %c → A, %d → 65, c+1은 66이므로 %c로 출력하면 B',
      '최종 출력: A 65 B'
    ]
  },
  {
    id: 'q14',
    cats: ['weak', 'ch14'],
    source: '3장 p.53 Quiz 변형',
    title: '문자 \'1\'과 정수 1의 차이',
    code: `#include <stdio.h>
int main(void) {
    int a = 1;
    char b = '1';
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '1 49',
    hint: '💡 \'0\'의 아스키코드가 48이므로 \'1\'은 49입니다! %d로 출력하면 아스키 번호가 찍혀요.',
    trace: [
      '3행: a = 정수 1',
      '4행: b = 문자 \'1\' (아스키코드 48 + 1 = 49)',
      '5행: 1 49 출력'
    ]
  },

  // -------------------- 4장 수식과 연산자 (핵심 필출!) --------------------
  {
    id: 'q15',
    cats: ['basic', 'ch14'],
    source: '4장 p.9 예제',
    title: '정수 산술 연산과 %% 출력',
    code: `#include <stdio.h>
int main(void) {
    int x = 7, y = 4;
    printf("%d %d %d", x / y, x % y, x * y);
    return 0;
}`,
    answer: '1 3 28',
    hint: '💡 7을 4로 나누면 몫은 1, 나머지는 3! (정수 나눗셈은 소수점 버림)',
    trace: [
      'x / y = 7 / 4 = 1 (몫)',
      'x % y = 7 % 4 = 3 (나머지)',
      'x * y = 7 * 4 = 28 → 출력: 1 3 28'
    ]
  },
  {
    id: 'q16',
    cats: ['ch14'],
    source: '4장 p.13 예제 (초→분/초)',
    title: '나머지 연산자로 초를 분과 초로 변환',
    inputGiven: '130',
    code: `#include <stdio.h>
#define SEC_PER_MIN 60
int main(void) {
    int sec, min, rem;
    scanf("%d", &sec);
    min = sec / SEC_PER_MIN;
    rem = sec % SEC_PER_MIN;
    printf("%d분 %d초", min, rem);
    return 0;
}`,
    answer: '2분 10초',
    fastAnswer: '2 10',
    hint: '💡 130초를 60으로 나눈 몫(/)이 분, 나머지(%)가 남는 초입니다.',
    trace: [
      '5행: sec = 130',
      '6행: min = 130 / 60 = 2',
      '7행: rem = 130 % 60 = 10',
      '8행: "2분 10초" 출력'
    ]
  },
  {
    id: 'q17',
    cats: ['weak', 'ch14'],
    source: '4장 p.17 예제 ("상당히 중요" 빨간펜!)',
    title: '전위(++x) vs 후위(x++) 증감 연산자 핵심 예제',
    code: `#include <stdio.h>
int main(void) {
    int x = 1, y;
    y = ++x;
    printf("%d %d\\n", x, y);
    y = x++;
    printf("%d %d", x, y);
    return 0;
}`,
    answer: '2 2\n3 2',
    fastAnswer: '2 2 / 3 2',
    hint: '💡 ++x는 "먼저 1 올리고 대입!", x++는 "지금 값 먼저 대입하고 나중에 1 올림!"',
    trace: [
      '3행: x=1',
      '4행: y = ++x → x를 먼저 2로 올린 뒤 y에 2 대입 (x=2, y=2)',
      '5행: 첫 줄 출력 → 2 2',
      '6행: y = x++ → 현재 x값 2를 먼저 y에 대입한 뒤, x를 3으로 증가 (x=3, y=2)',
      '7행: 둘째 줄 출력 → 3 2'
    ]
  },
  {
    id: 'q18',
    cats: ['weak', 'ch14'],
    source: '4장 p.16–17 약점 변형 #1',
    title: '후위 증감(-- / ++) 연속 추적',
    code: `#include <stdio.h>
int main(void) {
    int a = 5, b;
    b = a--;
    printf("%d %d\\n", a, b);
    b = --a;
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '4 5\n3 3',
    fastAnswer: '4 5 / 3 3',
    hint: '💡 a--는 지금 a(5)를 먼저 b에 주고 나중에 1 빼기! --a는 먼저 1 빼고 대입!',
    trace: [
      '3행: a=5',
      '4행: b = a-- → b에 5 먼저 대입, 그다음 a가 4로 감소 (a=4, b=5)',
      '5행: 출력 → 4 5',
      '6행: b = --a → a를 먼저 3으로 감소, 그다음 b에 3 대입 (a=3, b=3)',
      '7행: 출력 → 3 3'
    ]
  },
  {
    id: 'q19',
    cats: ['weak', 'ch14'],
    source: '4장 p.16–17 약점 변형 #2',
    title: 'printf 안에서 전위/후위 증감',
    code: `#include <stdio.h>
int main(void) {
    int x = 10;
    printf("%d\\n", x++);
    printf("%d\\n", ++x);
    printf("%d", x);
    return 0;
}`,
    answer: '10\n12\n12',
    fastAnswer: '10 / 12 / 12',
    hint: '💡 첫 printf는 x(10)를 먼저 찍고 나서 x를 11로 올립니다! 그다음 ++x는 11을 12로 올리고 찍어요.',
    trace: [
      '3행: x=10',
      '4행: x++ → 10을 먼저 출력한 뒤 x가 11이 됨',
      '5행: ++x → x를 12로 먼저 올린 뒤 12 출력',
      '6행: 현재 x값 12 출력'
    ]
  },
  {
    id: 'q20',
    cats: ['ch14'],
    source: '4장 p.18–19 Lab (근무 일수)',
    title: '일수를 년 / 주 / 일로 나누기',
    code: `#include <stdio.h>
int main(void) {
    int days = 389;
    int y = days / 365;
    int w = (days % 365) / 7;
    int d = (days % 365) % 7;
    printf("%d %d %d", y, w, d);
    return 0;
}`,
    answer: '1 3 3',
    hint: '💡 389 - 365 = 24일이 남고, 24일을 7로 나누면 몫 3주, 나머지 3일!',
    trace: [
      '4행: y = 389 / 365 = 1',
      '5행: days % 365 = 24 → w = 24 / 7 = 3',
      '6행: d = 24 % 7 = 3',
      '7행: 1 3 3 출력'
    ]
  },
  {
    id: 'q21',
    cats: ['ch14'],
    source: '4장 p.20–21 Lab (자동 판매기)',
    title: '거스름돈 동전 개수 계산',
    code: `#include <stdio.h>
int main(void) {
    int change = 730;
    int c100 = change / 100;
    change = change % 100;
    int c10 = change / 10;
    printf("%d %d", c100, c10);
    return 0;
}`,
    answer: '7 3',
    hint: '💡 730원에서 100원짜리 7개를 빼고 남은 30원(change % 100)을 10으로 나눕니다.',
    trace: [
      '4행: c100 = 730 / 100 = 7',
      '5행: change = 730 % 100 = 30',
      '6행: c10 = 30 / 10 = 3',
      '7행: 7 3 출력'
    ]
  },
  {
    id: 'q22',
    cats: ['weak', 'ch14'],
    source: '4장 p.25 & p.50 예제 (우결합)',
    title: '연속 대입 연산자 (오른쪽 → 왼쪽 우결합)',
    code: `#include <stdio.h>
int main(void) {
    int a, b, c;
    c = (b = (a = 3)) + 2;
    printf("%d %d %d", a, b, c);
    return 0;
}`,
    answer: '3 3 5',
    hint: '💡 대입 연산자(=)는 오른쪽에서 왼쪽으로 진행(우결합)하며, 대입한 값 자체가 수식의 결과가 됩니다!',
    trace: [
      '4행: 가장 안쪽 a = 3 → 결과 3',
      '4행: b = 3 → 결과 3',
      '4행: c = 3 + 2 = 5',
      '5행: 3 3 5 출력'
    ]
  },
  {
    id: 'q23',
    cats: ['weak', 'ch14'],
    source: '4장 p.27–28 Quiz & 예제',
    title: '복합 대입 연산자 괄호 함정 (x *= y + 1)',
    code: `#include <stdio.h>
int main(void) {
    int x = 10, y = 2;
    x *= y + 1;
    printf("%d", x);
    return 0;
}`,
    answer: '30',
    hint: '💡 x *= y + 1 은 x = x * y + 1(21)이 아닙니다! 우변 전체에 괄호를 친 x = x * (y + 1)입니다!',
    trace: [
      '3행: x=10, y=2',
      '4행: x *= y + 1 → x = x * (y + 1) = 10 * 3 = 30',
      '5행: 30 출력'
    ]
  },
  {
    id: 'q24',
    cats: ['weak', 'ch14'],
    source: '4장 p.33 중간 점검 ("시험에 나오는 유형" 빨간펜!)',
    title: '관계 연산자와 산술 연산자 혼합 수식',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %d %d",
        (3 >= 2) + 5,
        (2 == 3) + 10,
        (5 != 4) * 3);
    return 0;
}`,
    answer: '6 10 3',
    hint: '💡 C언어에서 관계 연산자의 결과는 참이면 숫자 1, 거짓이면 숫자 0입니다! 괄호 안부터 1 또는 0으로 바꿔 계산하세요.',
    trace: [
      '(3 >= 2)는 참(1) → 1 + 5 = 6',
      '(2 == 3)는 거짓(0) → 0 + 10 = 10',
      '(5 != 4)는 참(1) → 1 * 3 = 3',
      '최종 출력: 6 10 3'
    ]
  },
  {
    id: 'q25',
    cats: ['weak', 'ch14'],
    source: '4장 p.33 변형 (괄호 없을 때 우선순위!)',
    title: '관계 연산자 vs 산술 연산자 우선순위 (괄호 없음)',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %d", 3 >= 2 + 5, 3 + 2 == 5);
    return 0;
}`,
    answer: '0 1',
    hint: '💡 산술 연산자(+)가 관계 연산자(>=, ==)보다 우선순위가 높습니다! 2+5와 3+2를 먼저 계산하세요.',
    trace: [
      '3 >= 2 + 5 → 산술 먼저! 3 >= 7 → 거짓(0)',
      '3 + 2 == 5 → 산술 먼저! 5 == 5 → 참(1)',
      '최종 출력: 0 1'
    ]
  },
  {
    id: 'q26',
    cats: ['ch14'],
    source: '4장 p.36–40 예제 (비트 논리 연산자)',
    title: '비트 연산자 &, |, ^ 계산 (9와 10)',
    code: `#include <stdio.h>
int main(void) {
    int x = 9, y = 10; // 9=1001(2), 10=1010(2)
    printf("%d %d %d", x & y, x | y, x ^ y);
    return 0;
}`,
    answer: '8 11 3',
    hint: '💡 2진수로 9=1001, 10=1010. &(둘다1)=1000(8), |(하나라도1)=1011(11), ^(다르면1)=0011(3)!',
    trace: [
      '9 = 1001₂, 10 = 1010₂',
      'x & y = 1000₂ = 8',
      'x | y = 1011₂ = 11',
      'x ^ y = 0011₂ = 3 → 출력: 8 11 3'
    ]
  },
  {
    id: 'q27',
    cats: ['weak', 'ch14'],
    source: '4장 p.44 예제 (비트 이동 연산자)',
    title: '비트 시프트 << (2배) 와 >> (1/2배)',
    code: `#include <stdio.h>
int main(void) {
    int x = 9;
    printf("%d %d", x << 1, x >> 1);
    return 0;
}`,
    answer: '18 4',
    hint: '💡 << 1은 비트를 왼쪽으로 1칸 밀어 ×2 (9×2=18), >> 1은 오른쪽으로 1칸 밀어 ÷2 버림 (9÷2=4)!',
    trace: [
      '9 = 1001₂',
      '9 << 1 = 10010₂ = 18 (×2)',
      '9 >> 1 = 0100₂ = 4 (÷2, 마지막 1비트 탈락)',
      '최종 출력: 18 4'
    ]
  },
  {
    id: 'q28',
    cats: ['weak', 'ch14'],
    source: '4장 p.49 예제 #1 (빨간 별표 ★!)',
    title: '연산자 우선순위 & 좌결합 추적 (y = a % b / c + d * (e - f))',
    code: `#include <stdio.h>
int main(void) {
    int a = 11, b = 4, c = 2, d = 3, e = 7, f = 5;
    int y = a % b / c + d * (e - f);
    printf("%d", y);
    return 0;
}`,
    answer: '7',
    hint: '💡 ① 괄호 (e-f) 먼저! ② %, /, *는 같은 순위이므로 왼쪽→오른쪽(좌결합) 순서로! ③ 마지막에 +!',
    trace: [
      '① 괄호: (e - f) = 7 - 5 = 2',
      '② 좌결합 % 먼저: a % b = 11 % 4 = 3',
      '③ 다음 /: 3 / c = 3 / 2 = 1 (정수 나눗셈 버림!)',
      '④ 곱셈 *: d * 2 = 3 * 2 = 6',
      '⑤ 덧셈 +: 1 + 6 = 7 → 출력: 7'
    ]
  },
  {
    id: 'q29',
    cats: ['weak', 'ch14'],
    source: '4장 p.50 예제 #2',
    title: '괄호 유무에 따른 연산자 우선순위 차이',
    code: `#include <stdio.h>
int main(void) {
    int a = 2, b = 3, c = 4, d = 2;
    printf("%d %d", a + b * c / d, (a + b) * c / d);
    return 0;
}`,
    answer: '8 10',
    hint: '💡 첫 번째는 *와 /를 왼쪽부터 먼저 계산 후 +a, 두 번째는 (a+b)를 먼저 더한 뒤 *c/d!',
    trace: [
      'a + b * c / d → 3*4=12 → 12/2=6 → 2+6 = 8',
      '(a + b) * c / d → (2+3)=5 → 5*4=20 → 20/2 = 10',
      '최종 출력: 8 10'
    ]
  },
  {
    id: 'q30',
    cats: ['weak', 'ch14'],
    source: '4장 p.55 & p.57 예제 (필기 "이해 부족" 집중!)',
    title: '명시적 형변환: 5 / 4 vs (double)5 / 4',
    code: `#include <stdio.h>
int main(void) {
    double f1 = 5 / 4;
    double f2 = (double)5 / 4;
    printf("%.2lf %.2lf", f1, f2);
    return 0;
}`,
    answer: '1.00 1.25',
    hint: '💡 5/4는 정수끼리 먼저 나눠져 1이 된 후 double 1.00이 됩니다! (double)5/4는 5.0/4로 바뀌어 1.25!',
    trace: [
      '3행: 5 / 4 = 1 (정수 나눗셈 먼저!) → double f1에 들어가 1.00',
      '4행: (double)5가 5.0이 된 뒤 5.0 / 4 → 4도 4.0으로 자동 승급 → 1.25',
      '5행: 1.00 1.25 출력'
    ]
  },
  {
    id: 'q31',
    cats: ['weak', 'ch14'],
    source: '4장 p.57 예제 (형변환 괄호 핵심!)',
    title: '명시적 형변환: (int)1.3 + (int)1.8 vs (int)(1.3 + 1.8)',
    code: `#include <stdio.h>
int main(void) {
    int a = 1.3 + 1.8;
    int b = (int)1.3 + (int)1.8;
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '3 2',
    hint: '💡 1.3 + 1.8은 먼저 더해서 3.1이 된 뒤 int로 버림(3)! (int)1.3 + (int)1.8은 각각 먼저 버려서 1 + 1 = 2!',
    trace: [
      '3행: 1.3 + 1.8 = 3.1 → int a에 대입 시 버림 → 3',
      '4행: (int)1.3 = 1, (int)1.8 = 1 → 1 + 1 = 2',
      '5행: 3 2 출력'
    ]
  },
  {
    id: 'q32',
    cats: ['weak', 'ch14'],
    source: '4장 p.55 약점 변형 (괄호 위치 함정)',
    title: '(double)(7 / 2) vs (double)7 / 2',
    code: `#include <stdio.h>
int main(void) {
    printf("%.1lf %.1lf", (double)(7 / 2), (double)7 / 2);
    return 0;
}`,
    answer: '3.0 3.5',
    hint: '💡 괄호가 (7 / 2)를 먼저 묶으면 이미 정수 3이 된 뒤에 실수 3.0으로 바뀝니다! 소용없어요!',
    trace: [
      '(double)(7 / 2) → 괄호 안 7/2=3 먼저 계산 → (double)3 = 3.0',
      '(double)7 / 2 → 단항 형변환이 /보다 우선! 7.0 / 2 = 3.5',
      '최종 출력: 3.0 3.5'
    ]
  },
  {
    id: 'q33',
    cats: ['weak', 'ch14'],
    source: '4장 p.55 필기 메모 ((long)x + 1 vs (long)(x + 1))',
    title: '형변환 단항 연산자 적용 범위 ((int)x + y)',
    code: `#include <stdio.h>
int main(void) {
    double x = 2.9, y = 2.9;
    printf("%.1lf %.1lf", (int)x + y, (double)((int)(x + y)));
    return 0;
}`,
    answer: '4.9 5.0',
    hint: '💡 (int)x + y에서 (int)는 바로 옆 x(2.9→2)에만 적용! 그다음 2 + 2.9 = 4.9로 자동 승급됩니다.',
    trace: [
      '(int)x + y → (int)2.9 = 2 → 2 + 2.9 = 4.9 (double로 자동 승급)',
      '(int)(x + y) → 2.9 + 2.9 = 5.8 → (int)5.8 = 5 → 5.0',
      '최종 출력: 4.9 5.0'
    ]
  },
  {
    id: 'q34',
    cats: ['ch14'],
    source: '4장 p.58–59 Lab (2차 함수)',
    title: '실수 다항식 계산',
    code: `#include <stdio.h>
int main(void) {
    double x = 2.0;
    double y = 3.0 * x * x + 7.0 * x + 9.0;
    printf("%.1lf", y);
    return 0;
}`,
    answer: '35.0',
    hint: '💡 x=2.0을 대입: 3×4 + 7×2 + 9 = 12 + 14 + 9!',
    trace: [
      '3.0 * 2.0 * 2.0 = 12.0',
      '7.0 * 2.0 = 14.0',
      '12.0 + 14.0 + 9.0 = 35.0 → 출력: 35.0'
    ]
  },

  // -------------------- 5장 조건문 (필기 강조 & 킬러 함정!) --------------------
  {
    id: 'q35',
    cats: ['ch5', 'basic'],
    source: '5장 p.10 예제 #1 (영상/영하)',
    title: '기본 if-else 후 조건문 바깥 문장 실행',
    inputGiven: '-5',
    code: `#include <stdio.h>
int main(void) {
    int temp;
    scanf("%d", &temp);
    if (temp > 0)
        printf("영상\\n");
    else
        printf("영하\\n");
    printf("온도=%d", temp);
    return 0;
}`,
    answer: '영하\n온도=-5',
    fastAnswer: '영하 / -5',
    hint: '💡 if-else가 끝나면 그 아래 줄(온도=%d)은 조건과 상관없이 항상 실행됩니다!',
    trace: [
      '4행: temp = -5 입력',
      '5행: (-5 > 0)은 거짓 → else로 이동',
      '8행: "영하" 출력 후 줄바꿈',
      '9행: 조건문 바깥 문장 실행 → "온도=-5" 출력'
    ]
  },
  {
    id: 'q36',
    cats: ['weak', 'ch5'],
    source: '5장 p.14 예제 #3 ("시험에서 로직 따라가며 출력 쓰기"!)',
    title: '🚨 if-else 중괄호 {} 생략 함정 #1 (합격일 때)',
    code: `#include <stdio.h>
int main(void) {
    int score = 80;
    if (score >= 60)
        printf("합격\\n");
    else
        printf("불합격\\n");
        printf("재도전");
    return 0;
}`,
    answer: '합격\n재도전',
    fastAnswer: '합격 / 재도전',
    hint: '💡 5장 p.14 필기 핵심! else 뒤에 중괄호 {}가 없으면 바로 아래 1줄("불합격")만 else에 종속되고, "재도전"은 무조건 출력됩니다!',
    trace: [
      '3행: score = 80',
      '4행: (80 >= 60) 참 → 5행 "합격" 출력',
      '6~7행: else 블록(중괄호 없으므로 7행 딱 1줄만!)은 건너뜀',
      '8행: 들여쓰기가 돼 있어도 else 밖! 무조건 실행 → "재도전" 출력'
    ]
  },
  {
    id: 'q37',
    cats: ['weak', 'ch5'],
    source: '5장 p.14 약점 변형 (중괄호 있을 때 vs 없을 때)',
    title: '🚨 if 중괄호 {} 생략 함정 #2 (조건 거짓일 때)',
    code: `#include <stdio.h>
int main(void) {
    int x = 3;
    if (x > 5)
        printf("A\\n");
        printf("B\\n");
    printf("C");
    return 0;
}`,
    answer: 'B\nC',
    fastAnswer: 'B / C',
    hint: '💡 if 뒤에 중괄호가 없으니 A만 if 소속! 조건이 거짓이라 A만 건너뛰고 B와 C는 둘 다 출력됩니다.',
    trace: [
      '4행: (3 > 5) 거짓 → 5행("A") 딱 1줄만 건너뜀',
      '6행: if 바깥이므로 무조건 "B" 출력',
      '7행: "C" 출력 → 최종: B (줄바꿈) C'
    ]
  },
  {
    id: 'q38',
    cats: ['weak', 'ch5'],
    source: '5장 p.8 필기 ("세미콜론 X")',
    title: '🚨 if (조건); 세미콜론 함정!',
    code: `#include <stdio.h>
int main(void) {
    int score = 40;
    if (score >= 60);
    {
        printf("합격");
    }
    return 0;
}`,
    answer: '합격',
    hint: '💡 if (score >= 60); 끝에 세미콜론이 붙으면 "조건 참일 때 아무것도 안 함"으로 if문이 끝나버려, 아래 { printf("합격"); }이 무조건 실행됩니다!',
    trace: [
      '4행: score >= 60은 거짓이지만, 끝의 ; 때문에 빈 문장으로 if문이 종료됨',
      '5~7행: if와 무관한 일반 블록이므로 무조건 실행 → "합격" 출력'
    ]
  },
  {
    id: 'q39',
    cats: ['weak', 'ch5'],
    source: '5장 p.16–17 예제 (필기 공백 사각지대!)',
    title: '조건(삼항) 연산자 ? : 출력 예측',
    code: `#include <stdio.h>
int main(void) {
    int x = 15, y = 25;
    int max = (x > y) ? x : y;
    int min = (x < y) ? x : y;
    printf("%d %d", max, min);
    return 0;
}`,
    answer: '25 15',
    hint: '💡 (조건) ? 참일때값 : 거짓일때값 ! 조건이 참이면 물음표(?) 뒤, 거짓이면 콜론(:) 뒤를 선택합니다.',
    trace: [
      '4행: (15 > 25) 거짓 → 콜론 뒤 y(25) 선택 → max = 25',
      '5행: (15 < 25) 참 → 물음표 뒤 x(15) 선택 → min = 15',
      '6행: 25 15 출력'
    ]
  },
  {
    id: 'q40',
    cats: ['weak', 'ch5'],
    source: '5장 p.18–22 논리 연산자 (&&, ||, !)',
    title: '논리 연산자 &&, ||, ! 와 우선순위',
    code: `#include <stdio.h>
int main(void) {
    int a = 1, b = 0, c = 1;
    printf("%d %d %d", a && b, a || b, !b && c);
    return 0;
}`,
    answer: '0 1 1',
    hint: '💡 &&는 둘 다 참(1)이어야 1, ||는 하나만 참이어도 1, !는 참↔거짓 반전(!0 = 1)!',
    trace: [
      'a && b → 1 && 0 = 0',
      'a || b → 1 || 0 = 1',
      '!b && c → !가 &&보다 우선! (!0)=1 → 1 && 1 = 1',
      '최종 출력: 0 1 1'
    ]
  },
  {
    id: 'q41',
    cats: ['weak', 'ch5'],
    source: '5장 p.18 필기 ("연산자 순위 외우기")',
    title: '논리 연산자 우선순위: && 가 || 보다 높다!',
    code: `#include <stdio.h>
int main(void) {
    int r = 1 || 0 && 0;
    printf("%d", r);
    return 0;
}`,
    answer: '1',
    hint: '💡 &&가 ||보다 우선순위가 높습니다! 0 && 0을 먼저 계산해 0이 되고, 그다음 1 || 0 = 1!',
    trace: [
      '① && 먼저: 0 && 0 = 0',
      '② || 나중: 1 || 0 = 1',
      '③ 출력: 1'
    ]
  },
  {
    id: 'q42',
    cats: ['ch5'],
    source: '5장 p.23–24 Lab (윤년 판단)',
    title: '윤년 판단 복합 논리식 추적',
    inputGiven: '2000',
    code: `#include <stdio.h>
int main(void) {
    int year;
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)
        printf("윤년");
    else
        printf("평년");
    return 0;
}`,
    answer: '윤년',
    hint: '💡 2000은 100의 배수라 왼쪽 &&는 거짓이지만, 400의 배수라서 오른쪽(year % 400 == 0)이 참! ||는 하나만 참이면 참!',
    trace: [
      'year = 2000',
      '왼쪽: (2000%4==0 참) && (2000%100!=0 거짓) → 0(거짓)',
      '오른쪽: (2000%400==0) → 1(참)',
      '0 || 1 = 1(참) → "윤년" 출력'
    ]
  },
  {
    id: 'q43',
    cats: ['ch5'],
    source: '5장 p.23–24 Lab 변형 (1900년)',
    title: '윤년 판단 함정 연도 (1900년)',
    inputGiven: '1900',
    code: `#include <stdio.h>
int main(void) {
    int year;
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)
        printf("윤년");
    else
        printf("평년");
    return 0;
}`,
    answer: '평년',
    hint: '💡 1900은 4의 배수지만 100의 배수이고, 400으로는 안 나누어 떨어집니다(1900 % 400 = 300)!',
    trace: [
      '왼쪽: (1900%4==0 참) && (1900%100!=0 거짓) → 0',
      '오른쪽: (1900%400==0) → 300==0 거짓 → 0',
      '0 || 0 = 0(거짓) → "평년" 출력'
    ]
  },
  {
    id: 'q44',
    cats: ['weak', 'ch5'],
    source: '5장 p.35 중간 점검 1번 (필기 "이건 뭐지?" 직접 해결!)',
    title: '연속 if-else if 추적: n이 -1, 0, 5일 때 각각 출력',
    code: `#include <stdio.h>
int main(void) {
    int arr[3] = {-1, 0, 5};
    for (int i = 0; i < 3; i++) {
        int n = arr[i];
        if (n == 0) printf("A");
        else if (n > 3) printf("B");
        else printf("C");
    }
    return 0;
}`,
    answer: 'CAB',
    hint: '💡 n=-1, n=0, n=5를 차례로 넣어 위에서부터 처음 참인 것 1개만 고르세요! (for문은 그냥 3번 반복한다는 뜻)',
    trace: [
      'n = -1: (==0 거짓) → (>3 거짓) → else 실행 → C',
      'n = 0: (==0 참!) → A (아래 else if/else는 건너뜀)',
      'n = 5: (==0 거짓) → (>3 참!) → B',
      '차례로 이어 붙이면: CAB'
    ]
  },
  {
    id: 'q45',
    cats: ['ch5'],
    source: '5장 p.29–30 예제 (학점 부여)',
    title: '연속 else if 경계값 추적 (80점)',
    code: `#include <stdio.h>
int main(void) {
    int score = 80;
    char grade;
    if (score >= 90) grade = 'A';
    else if (score >= 80) grade = 'B';
    else if (score >= 70) grade = 'C';
    else grade = 'F';
    printf("%c", grade);
    return 0;
}`,
    answer: 'B',
    hint: '💡 else if는 위에서부터 검사해 처음 참인 블록 딱 하나만 실행하고 빠져나옵니다! 80 >= 70도 참이지만 이미 B에서 끝나요.',
    trace: [
      'score = 80',
      '5행: (80 >= 90) 거짓',
      '6행: (80 >= 80) 참! → grade = \'B\', 아래 else if는 검사 안 함',
      '9행: B 출력'
    ]
  },
  {
    id: 'q46',
    cats: ['weak', 'ch5'],
    source: '5장 p.29 변형 (else if 대신 if만 나열했을 때!)',
    title: '🚨 else if 대신 if를 여러 개 썼을 때 함정',
    code: `#include <stdio.h>
int main(void) {
    int score = 95;
    char grade = 'F';
    if (score >= 90) grade = 'A';
    if (score >= 80) grade = 'B';
    if (score >= 70) grade = 'C';
    printf("%c", grade);
    return 0;
}`,
    answer: 'C',
    hint: '💡 else가 없으면 3개의 if가 전부 독립적으로 실행됩니다! A → B → C로 계속 덮어씌워져요!',
    trace: [
      '5행: (95 >= 90) 참 → grade = \'A\'',
      '6행: else가 없으므로 또 검사! (95 >= 80) 참 → grade = \'B\' 덮어쓰기',
      '7행: 또 검사! (95 >= 70) 참 → grade = \'C\' 덮어쓰기',
      '8행: 최종 C 출력!'
    ]
  },
  {
    id: 'q47',
    cats: ['ch5'],
    source: '5장 p.32 예제 (계산기)',
    title: '문자 비교 (op == \'*\') 조건문 추적',
    inputGiven: '6 * 7',
    code: `#include <stdio.h>
int main(void) {
    int x, y;
    char op;
    scanf("%d %c %d", &x, &op, &y);
    if (op == '+') printf("%d", x + y);
    else if (op == '-') printf("%d", x - y);
    else if (op == '*') printf("%d", x * y);
    else printf("?");
    return 0;
}`,
    answer: '42',
    hint: '💡 입력 "6 * 7"이 x=6, op=\'*\'(작은따옴표 문자!), y=7로 들어갑니다.',
    trace: [
      '5행: x=6, op=\'*\', y=7',
      '6~7행: \'+\', \'-\' 거짓',
      '8행: op == \'*\' 참! → 6 * 7 = 42 출력'
    ]
  },
  {
    id: 'q48',
    cats: ['ch5'],
    source: '5장 p.33–34 Lab (세 수 중 가장 큰 수)',
    title: '순차적 if 갱신으로 최댓값 찾기',
    inputGiven: '15 40 25',
    code: `#include <stdio.h>
int main(void) {
    int a, b, c, largest;
    scanf("%d %d %d", &a, &b, &c);
    largest = a;
    if (largest < b) largest = b;
    if (largest < c) largest = c;
    printf("%d", largest);
    return 0;
}`,
    answer: '40',
    hint: '💡 일단 a를 1등(largest)으로 정해두고, b와 c를 차례로 비교해 더 크면 왕좌를 교체합니다!',
    trace: [
      '4행: a=15, b=40, c=25',
      '5행: largest = 15',
      '6행: (15 < 40) 참 → largest = 40',
      '7행: (40 < 25) 거짓 → 그대로 40',
      '8행: 40 출력'
    ]
  },
  {
    id: 'q49',
    cats: ['weak', 'ch5'],
    source: '5장 p.40 예제 (필기 공백 최다 함정!)',
    title: '🚨 switch문 break 누락 (fall-through 폭포수 실행!)',
    code: `#include <stdio.h>
int main(void) {
    int n = 1;
    switch (n) {
        case 0: printf("영"); break;
        case 1: printf("하나");
        case 2: printf("둘");
        default: printf("많음");
    }
    return 0;
}`,
    answer: '하나둘많음',
    hint: '💡 case 1에 break;가 없습니다! break를 만날 때까지 아래 case 2, default까지 줄줄이 전부 실행돼요!',
    trace: [
      '3행: n = 1 → case 1로 점프',
      '6행: "하나" 출력 (break 없음 → 아래로 계속 떨어짐!)',
      '7행: "둘" 출력 (break 없음 → 계속 떨어짐!)',
      '8행: "많음" 출력 후 switch 종료 → 최종: 하나둘많음'
    ]
  },
  {
    id: 'q50',
    cats: ['weak', 'ch5'],
    source: '5장 p.40–41 변형 (중간에 break가 있을 때)',
    title: '🚨 switch문 부분 break 누락 추적',
    code: `#include <stdio.h>
int main(void) {
    int n = 1, sum = 0;
    switch (n) {
        case 1: sum += 10;
        case 2: sum += 20; break;
        case 3: sum += 30;
        default: sum += 100;
    }
    printf("%d", sum);
    return 0;
}`,
    answer: '30',
    hint: '💡 case 1에는 break가 없어 case 2까지 실행되고, case 2 끝의 break에서 탈출합니다!',
    trace: [
      'case 1 점프 → sum = 0 + 10 = 10 (break 없음!)',
      'case 2 실행 → sum = 10 + 20 = 30 → break 만나 탈출!',
      'case 3, default는 실행 안 됨 → 출력: 30'
    ]
  },
  {
    id: 'q51',
    cats: ['ch5'],
    source: '5장 p.44–45 예제 (달의 일수 출력)',
    title: 'switch 의도적 break 생략 (case 묶어 처리)',
    inputGiven: '4',
    code: `#include <stdio.h>
int main(void) {
    int month, days;
    scanf("%d", &month);
    switch (month) {
        case 2: days = 28; break;
        case 4:
        case 6:
        case 9:
        case 11: days = 30; break;
        default: days = 31; break;
    }
    printf("%d월=%d일", month, days);
    return 0;
}`,
    answer: '4월=30일',
    fastAnswer: '4 30',
    hint: '💡 case 4, 6, 9, 11이 break 없이 묶여 있어 넷 중 어느 것이 와도 days = 30;을 실행하고 break로 나갑니다!',
    trace: [
      '4행: month = 4',
      '7~10행: case 4 → 6 → 9 → 11로 내려가 days = 30; 실행 후 break',
      '13행: %d 자리에 month(4), days(30) 들어가 "4월=30일" 출력'
    ]
  },
  {
    id: 'q52',
    cats: ['weak', 'ch5'],
    source: '5장 p.46–47 Lab ("시험볼 때 코드 읽고 출력 쓰기"!)',
    title: '중첩 if-else 회원 가입 조건 검사 (케이스 1)',
    inputGiven: '90 60 60',
    code: `#include <stdio.h>
int main(void) {
    int math, phy, chem;
    scanf("%d %d %d", &math, &phy, &chem);
    if (math >= 50 && phy >= 50 && chem >= 50) {
        if ((math + phy >= 150) || (math + chem >= 150))
            printf("가입 가능");
        else
            printf("다음 기회에");
    } else {
        printf("과락");
    }
    return 0;
}`,
    answer: '가입 가능',
    hint: '💡 바깥 if: 세 과목 모두 50점 이상인가? → 통과! 안쪽 if: (수학+물리>=150) 또는 (수학+화학>=150)?',
    trace: [
      '4행: math=90, phy=60, chem=60',
      '5행(바깥 if): 90>=50 && 60>=50 && 60>=50 → 모두 참! 안쪽 진입',
      '6행(안쪽 if): math+phy = 150 >= 150 (참!) → "가입 가능" 출력'
    ]
  },
  {
    id: 'q53',
    cats: ['weak', 'ch5'],
    source: '5장 p.46–47 Lab 변형 (과락 케이스)',
    title: '중첩 if-else 회원 가입 조건 검사 (케이스 2)',
    inputGiven: '100 100 40',
    code: `#include <stdio.h>
int main(void) {
    int math, phy, chem;
    scanf("%d %d %d", &math, &phy, &chem);
    if (math >= 50 && phy >= 50 && chem >= 50) {
        if ((math + phy >= 150) || (math + chem >= 150))
            printf("가입 가능");
        else
            printf("다음 기회에");
    } else {
        printf("과락");
    }
    return 0;
}`,
    answer: '과락',
    hint: '💡 수학+물리가 200점이어도 바깥 if(세 과목 모두 50 이상)에서 chem=40 때문에 탈락합니다!',
    trace: [
      '4행: math=100, phy=100, chem=40',
      '5행(바깥 if): chem>=50이 거짓! &&는 하나라도 거짓이면 전체 거짓',
      '10행(바깥 else): 안쪽 if는 아예 안 들어가고 바로 "과락" 출력'
    ]
  },
  {
    id: 'q54',
    cats: ['ch5'],
    source: '5장 p.48–49 Lab (온도별 날씨)',
    title: '6구간 연속 else if 경계값 추적',
    inputGiven: '20',
    code: `#include <stdio.h>
int main(void) {
    int t;
    scanf("%d", &t);
    if (t < -10) printf("매우 추움");
    else if (t < 0) printf("추움");
    else if (t < 10) printf("쌀쌀");
    else if (t < 20) printf("쾌적");
    else if (t < 30) printf("더움");
    else printf("폭염");
    return 0;
}`,
    answer: '더움',
    hint: '💡 부등호가 < (미만)인지 <= (이하)인지 꼼꼼히 보세요! 20 < 20은 거짓입니다!',
    trace: [
      '4행: t = 20',
      '5~7행: -10, 0, 10 미만 모두 거짓',
      '8행: (20 < 20)은 거짓! (등호 없음 주의)',
      '9행: (20 < 30) 참! → "더움" 출력'
    ]
  },

  // -------------------- 4~5장 고난도·고중요도 가중치 집중 추가 (10문제) --------------------
  {
    id: 'q55',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (전위/후위 + 산술 결합)',
    title: '🔥 전위(++a)와 후위(b--)가 수식에 섞였을 때',
    code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 5;
    int r = ++a + b--;
    printf("%d %d %d", a, b, r);
    return 0;
}`,
    answer: '4 4 9',
    hint: '💡 ++a는 먼저 4로 올린 값(4)을 쓰고, b--는 지금 값(5)을 먼저 더한 뒤 나중에 b를 4로 줄입니다!',
    trace: [
      '++a → a가 먼저 4가 되고 수식에 4 사용',
      'b-- → 수식에 현재 b(5)를 먼저 사용, 그 후 b가 4로 감소',
      'r = 4 + 5 = 9',
      '최종 출력: a=4, b=4, r=9 → 4 4 9'
    ]
  },
  {
    id: 'q56',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (연산자 우선순위 + 우결합)',
    title: '🔥 대입 우결합 + 복합 대입 + 산술 우선순위',
    code: `#include <stdio.h>
int main(void) {
    int a = 2, b = 3, c = 4;
    a += b *= c - 1;
    printf("%d %d", a, b);
    return 0;
}`,
    answer: '11 9',
    hint: '💡 복합 대입(+=, *=)도 우결합(오른쪽 → 왼쪽)! 먼저 b *= (c - 1)을 계산한 뒤 그 결과를 a에 더합니다.',
    trace: [
      '① 오른쪽부터: c - 1 = 3',
      '② b *= 3 → b = 3 * 3 = 9 (결과값 9)',
      '③ a += 9 → a = 2 + 9 = 11',
      '④ 출력: 11 9'
    ]
  },
  {
    id: 'q57',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (관계 + 산술 + 논리 우선순위 총정리)',
    title: '🔥 산술 > 관계 > 논리(&& > ||) 우선순위 종합',
    code: `#include <stdio.h>
int main(void) {
    int a = 5, b = 3, c = 2;
    printf("%d", a - b == c && b > 5 || c == 2);
    return 0;
}`,
    answer: '1',
    hint: '💡 우선순위: (-) 먼저 → (==, >) 관계 → (&&) 먼저 → (||) 마지막! 왼쪽 &&가 0이어도 오른쪽 c==2가 1이라 최종 1!',
    trace: [
      '① 산술: a - b = 2',
      '② 관계: (2 == 2)→1, (3 > 5)→0, (2 == 2)→1',
      '③ 논리 && 먼저: 1 && 0 = 0',
      '④ 논리 || 나중: 0 || 1 = 1 → 출력: 1'
    ]
  },
  {
    id: 'q58',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (형변환 괄호 종합 함정)',
    title: '🔥 명시적 형변환 3종 비교 (정수 나눗셈 vs 실수 나눗셈)',
    code: `#include <stdio.h>
int main(void) {
    int a = 9, b = 2;
    printf("%.1lf %.1lf %.1lf",
        (double)(a / b),
        (double)a / b,
        a / (double)b);
    return 0;
}`,
    answer: '4.0 4.5 4.5',
    hint: '💡 괄호로 (a / b)를 먼저 묶은 첫 번째만 4.0! 둘 중 하나라도 (double)로 먼저 바꾸면 나머지 하나도 자동 승급되어 4.5!',
    trace: [
      '(double)(9 / 2) → 정수 4 먼저 계산 → 4.0',
      '(double)9 / 2 → 9.0 / 2.0 = 4.5',
      '9 / (double)2 → 9.0 / 2.0 = 4.5',
      '최종 출력: 4.0 4.5 4.5'
    ]
  },
  {
    id: 'q59',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (형변환 + 나머지/나눗셈)',
    title: '🔥 (int) 형변환 우선순위: (int)x / 2 vs (int)(x / 2)',
    code: `#include <stdio.h>
int main(void) {
    double x = 5.9;
    printf("%d %d", (int)x / 2, (int)(x / 2));
    return 0;
}`,
    answer: '2 2',
    hint: '💡 둘 다 2가 나올까요, 다를까요? 하나씩 직접 계산해 보세요! (int)5.9=5 → 5/2=2, 5.9/2=2.95 → (int)2.95=2!',
    trace: [
      '(int)x / 2 → (int)5.9 = 5 → 정수 나눗셈 5 / 2 = 2',
      '(int)(x / 2) → 실수 나눗셈 5.9 / 2 = 2.95 → (int)2.95 = 2',
      '함정 역습! 둘 다 2 → 출력: 2 2'
    ]
  },
  {
    id: 'q60',
    cats: ['weak', 'ch14'],
    source: '4장 핵심 가중치 (형변환 결과가 달라지는 케이스!)',
    title: '🔥 (int)x * 2 vs (int)(x * 2) 차이',
    code: `#include <stdio.h>
int main(void) {
    double x = 2.7;
    printf("%d %d", (int)x * 2, (int)(x * 2));
    return 0;
}`,
    answer: '4 5',
    hint: '💡 (int)x * 2는 x를 먼저 2로 버린 뒤 ×2 = 4! (int)(x * 2)는 5.4를 먼저 만든 뒤 버림 = 5!',
    trace: [
      '(int)x * 2 → (int)2.7 = 2 → 2 * 2 = 4',
      '(int)(x * 2) → 2.7 * 2 = 5.4 → (int)5.4 = 5',
      '최종 출력: 4 5'
    ]
  },
  {
    id: 'q61',
    cats: ['weak', 'ch5'],
    source: '5장 핵심 가중치 (dangling else — else는 누구 짝?)',
    title: '🔥 중괄호 없는 중첩 if-else (else는 가장 가까운 if의 짝!)',
    code: `#include <stdio.h>
int main(void) {
    int a = 3, b = 10;
    if (a > 5)
        if (b > 5)
            printf("A");
    else
        printf("B");
    printf("C");
    return 0;
}`,
    answer: 'C',
    hint: '💡 엄청난 단골 함정! 들여쓰기에 속지 마세요! 중괄호가 없으면 else는 무조건 "가장 가까운 안쪽 if(b > 5)"와 짝입니다. 바깥 if(a > 5)가 거짓이면 안쪽 if-else 전체를 건너뛰어요!',
    trace: [
      '4행: a=3이므로 (a > 5)는 거짓!',
      '5~8행: else는 바깥 if가 아니라 안쪽 if(b > 5)에 붙어 있음 → 통째로 건너뜀!',
      '9행: 바깥 문장 "C"만 출력 → 최종: C'
    ]
  },
  {
    id: 'q62',
    cats: ['weak', 'ch5'],
    source: '5장 핵심 가중치 (조건 연산자 중첩 / 식 결합)',
    title: '🔥 삼항 연산자(? :)와 산술 연산 조합',
    code: `#include <stdio.h>
int main(void) {
    int x = 7, y = 4;
    int r = (x % 2 == 0) ? x / 2 : x * 3 + 1;
    printf("%d", r);
    return 0;
}`,
    answer: '22',
    hint: '💡 7은 홀수라 (7 % 2 == 0)이 거짓! 콜론(:) 뒤의 x * 3 + 1을 계산하세요.',
    trace: [
      'x = 7 → 7 % 2 = 1 → (1 == 0) 거짓!',
      '콜론(:) 뒤 선택: 7 * 3 + 1 = 22',
      '출력: 22'
    ]
  },
  {
    id: 'q63',
    cats: ['weak', 'ch5'],
    source: '5장 핵심 가중치 (switch + 수식 + fall-through)',
    title: '🔥 switch(수식) 계산 후 break 누락 추적',
    code: `#include <stdio.h>
int main(void) {
    int x = 8, res = 1;
    switch (x % 3) {
        case 0: res += 10; break;
        case 1: res += 20;
        case 2: res *= 2;
        default: res += 5;
    }
    printf("%d", res);
    return 0;
}`,
    answer: '7',
    hint: '💡 먼저 switch 괄호 안 8 % 3 = 2를 구하세요! case 2로 점프한 뒤 break가 없어서 default까지 실행됩니다!',
    trace: [
      '4행: 8 % 3 = 2 → case 2로 점프',
      '7행: res = 1 * 2 = 2 (break 없음 → 아래로 떨어짐!)',
      '8행: default 실행 → res = 2 + 5 = 7',
      '10행: 7 출력'
    ]
  },
  {
    id: 'q64',
    cats: ['weak', 'ch5'],
    source: '5장 핵심 가중치 (조건문 안 대입 = 실수 함정!)',
    title: '🔥 if (x = 0) vs if (x = 5) — == 대신 = 를 썼을 때!',
    code: `#include <stdio.h>
int main(void) {
    int x = 10;
    if (x = 0)
        printf("A");
    else
        printf("B");
    printf("%d", x);
    return 0;
}`,
    answer: 'B0',
    hint: '💡 C언어에서 0은 거짓, 0이 아닌 모든 숫자는 참! if (x = 0)은 비교가 아니라 x에 0을 대입하고, 그 결과값 0(거짓)으로 판단합니다!',
    trace: [
      '4행: x = 0 대입 실행 → x가 0으로 바뀜! 식의 값은 0(거짓)',
      '6~7행: 거짓이므로 else 실행 → "B" 출력',
      '8행: 바뀐 x값 0 출력 → 최종: B0'
    ]
  },

  // -------------------- 6장 반복문 (필기 PDF 전수 반영 + 고난도 함정) --------------------
  {
    id: 'q65',
    cats: ['weak', 'ch6'],
    source: '6장 p.10–11 필기',
    title: 'while(i < 3) 출력값과 루프 종료 직후 i',
    code: `#include <stdio.h>
int main(void) {
    int i = 0;
    while (i < 3) {
        printf("%d ", i);
        i++;
    }
    printf("\\n%d", i);
    return 0;
}`,
    answer: '0 1 2\n3',
    fastAnswer: '0 1 2 3',
    hint: '💡 i가 2일 때 출력하고 i++로 3이 된 뒤, 조건(3 < 3)이 거짓이라 빠져나옵니다! 탈출한 순간 i는 2가 아니라 3이에요.',
    trace: [
      'i=0 → (0 < 3) 참 → "0 " 출력 → i=1',
      'i=1 → (1 < 3) 참 → "1 " 출력 → i=2',
      'i=2 → (2 < 3) 참 → "2 " 출력 → i=3',
      'i=3 → (3 < 3) 거짓 → while 탈출!',
      '8행: 탈출 직후 i 값인 3 출력 → 최종: 0 1 2 / 3'
    ]
  },
  {
    id: 'q66',
    cats: ['weak', 'ch6'],
    source: '6장 p.12–13 필기 (빨간 별표! 잘 나오는 문제)',
    title: '🔥 팩토리얼 while(i >= 1) 결과와 종료 후 i',
    code: `#include <stdio.h>
int main(void) {
    int i = 5;
    int factorial = 1;
    while (i >= 1) {
        factorial *= i;
        i--;
    }
    printf("%d %d", factorial, i);
    return 0;
}`,
    answer: '120 0',
    hint: '💡 p.13 필기 질문("이때 값은 1인가, 0인가?")! i=1일 때도 조건(1 >= 1)이 참이라 한 번 더 돌고 i--가 실행되어 0이 되어야 탈출합니다!',
    trace: [
      '시작: i=5, factorial=1 (곱셈은 1로 초기화!)',
      'i=5 → factorial=5, i=4',
      'i=4 → factorial=20, i=3',
      'i=3 → factorial=60, i=2',
      'i=2 → factorial=120, i=1',
      'i=1 → (1 >= 1) 참! factorial=120, i=0',
      'i=0 → (0 >= 1) 거짓 → 탈출! 출력: 120 0'
    ]
  },
  {
    id: 'q67',
    cats: ['weak', 'ch6'],
    source: '6장 p.13 필기 (곱셈=1, 덧셈=0 초기화)',
    title: '🔥 팩토리얼을 0으로 초기화하면 생기는 대참사',
    code: `#include <stdio.h>
int main(void) {
    int i = 1, sum = 0, fact = 0;
    while (i <= 4) {
        sum += i;
        fact *= i;
        i++;
    }
    printf("%d %d", sum, fact);
    return 0;
}`,
    answer: '10 0',
    hint: '💡 덧셈은 빈 상자(0)에 더해야 제 값이 나오지만, 곱셈은 0에 아무리 곱해도 평생 0입니다! 곱셈 누적은 무조건 1로 시작해야 해요.',
    trace: [
      '시작: sum=0, fact=0 (fact 초기화 실수!)',
      'i=1..4 반복: sum = 0+1+2+3+4 = 10',
      'fact = 0*1*2*3*4 = 계속 0!',
      '최종 출력: 10 0'
    ]
  },
  {
    id: 'q68',
    cats: ['weak', 'ch6'],
    source: '6장 p.15 필기 (%5d vs %05d)',
    title: '너비 지정 %5d(오른쪽 정렬)와 %05d(0 채움)',
    code: `#include <stdio.h>
int main(void) {
    printf("[%5d]\\n", 7);
    printf("[%05d]", 7);
    return 0;
}`,
    answer: '[    7]\n[00007]',
    altAnswers: ['    7\n00007', '7\n00007'],
    fastAnswer: '7\n00007',
    hint: '💡 p.15 필기! %5d는 5칸을 만들고 숫자를 오른쪽 정렬(앞은 공백 4칸), %05d는 빈 4자리를 숫자 0으로 채웁니다.',
    trace: [
      '3행: 7은 1자리 → 총 5칸 맞추려고 앞에 공백 4칸 → [    7]',
      '4행: %05d → 빈 앞자리 4칸을 0으로 채움 → [00007]',
      '참고: 실제 코드에 대괄호 [ ]가 들어 있으므로 시험지에는 [    7] 처럼 기호까지 그대로 적어주세요!'
    ]
  },
  {
    id: 'q69',
    cats: ['weak', 'ch6'],
    source: '6장 p.17 필기 (누적합과 초기화)',
    title: '1부터 5까지 누적합 while (sum = 0의 이유)',
    code: `#include <stdio.h>
int main(void) {
    int i = 1, sum = 0;
    while (i <= 5) {
        sum += i;
        i++;
    }
    printf("%d %d", sum, i);
    return 0;
}`,
    answer: '15 6',
    hint: '💡 sum = 0은 "저금통을 깨끗이 비워두고 시작한다"는 뜻! 안 비우면 쓰레기값이 들어갑니다. 루프 종료 후 i는 5가 아니라 6!',
    trace: [
      '시작: sum=0, i=1',
      'i=1 → sum=1, i=2',
      'i=2 → sum=3, i=3',
      'i=3 → sum=6, i=4',
      'i=4 → sum=10, i=5',
      'i=5 → sum=15, i=6',
      'i=6 → (6 <= 5) 거짓 → 탈출! 출력: 15 6'
    ]
  },
  {
    id: 'q70',
    cats: ['weak', 'ch6'],
    source: '6장 p.18 필기 (while(0) vs while(-1))',
    title: '🔥 while(0) 거짓 vs while(-1) 참!',
    code: `#include <stdio.h>
int main(void) {
    int cnt = 0;
    while (0) {
        cnt += 10;
    }
    while (-1) {
        cnt += 1;
        break;
    }
    printf("%d", cnt);
    return 0;
}`,
    answer: '1',
    hint: '💡 C언어에서는 0만 거짓(False)이고, 양수든 음수(-1)든 0이 아니면 전부 참(True)입니다!',
    trace: [
      '4행: while(0) → 거짓이므로 실행 안 함 (cnt=0)',
      '7행: while(-1) → -1은 0이 아니므로 참! 진입 → cnt=1 → break로 탈출',
      '11행: 출력: 1'
    ]
  },
  {
    id: 'q71',
    cats: ['weak', 'ch6'],
    source: '6장 p.22 중간점검 (빨간 글씨: 다수 출제!)',
    title: '🔥 n = 0일 때 while(n > 0) 출력과 n',
    code: `#include <stdio.h>
int main(void) {
    int n = 0;
    while (n > 0) {
        printf("%d\\n", n);
        n = n - 3;
    }
    printf("끝:%d", n);
    return 0;
}`,
    answer: '끝:0',
    fastAnswer: '0',
    hint: '💡 while은 문지기처럼 "들어가기 전에" 먼저 조건을 검사합니다! 0 > 0은 처음부터 거짓이라 몸체를 한 번도 실행하지 않아요.',
    trace: [
      '3행: n = 0',
      '4행: 조건 (0 > 0) 거짓 → 반복문 몸체 0회 실행!',
      '8행: n은 그대로 0 → 출력: 끝:0'
    ]
  },
  {
    id: 'q72',
    cats: ['weak', 'ch6'],
    source: '6장 p.22 중간점검 (while → do-while 변형!)',
    title: '🔥 n = 0일 때 do-while(n > 0) 출력과 n',
    code: `#include <stdio.h>
int main(void) {
    int n = 0;
    do {
        printf("%d\\n", n);
        n = n - 3;
    } while (n > 0);
    printf("끝:%d", n);
    return 0;
}`,
    answer: '0\n끝:-3',
    fastAnswer: '0 -3',
    hint: '💡 p.22 필기("흠, 모르겠음") 해결! do-while은 "선(先) 실행, 후(後) 검사"라서 조건이 처음부터 거짓이어도 무조건 1번은 실행됩니다!',
    trace: [
      '3행: n = 0',
      '4~6행: 일단 무조건 1회 실행! "0" 출력 후 n = 0 - 3 = -3',
      '7행: 조건 (-3 > 0) 거짓 → 탈출!',
      '8행: 바뀐 n(-3) 출력 → 최종: 0 / 끝:-3'
    ]
  },
  {
    id: 'q73',
    cats: ['weak', 'ch6'],
    source: '6장 p.21 예제 (do-while 메뉴 검증)',
    title: 'do-while (i < 1 || i > 3) 메뉴 선택 반복 횟수',
    inputGiven: '5 0 2',
    code: `#include <stdio.h>
int main(void) {
    int i = 0, cnt = 0;
    do {
        cnt++;
        scanf("%d", &i);
    } while (i < 1 || i > 3);
    printf("반복:%d 메뉴:%d", cnt, i);
    return 0;
}`,
    answer: '반복:3 메뉴:2',
    fastAnswer: '3 2',
    hint: '💡 p.21 필기 해결! i < 1 || i > 3은 "1~3 범위를 벗어나면 계속 다시 물어봐!"라는 뜻. 즉 1, 2, 3 중 하나가 들어오면 멈춥니다.',
    trace: [
      '1회차: cnt=1, 입력 i=5 → (5<1 || 5>3) 참 → 다시 반복!',
      '2회차: cnt=2, 입력 i=0 → (0<1 || 0>3) 참 → 다시 반복!',
      '3회차: cnt=3, 입력 i=2 → (2<1 || 2>3) 거짓 → 탈출!',
      '출력: 반복:3 메뉴:2'
    ]
  },
  {
    id: 'q74',
    cats: ['weak', 'ch6'],
    source: '6장 p.28 Lab (정수 자릿수 계산)',
    title: 'do-while (num != 0) 자릿수 세기 (0 입력도 1자리!)',
    code: `#include <stdio.h>
int main(void) {
    long long num = 1205;
    int count = 0;
    do {
        count++;
        num /= 10;
    } while (num != 0);
    printf("%d", count);
    return 0;
}`,
    answer: '4',
    hint: '💡 p.28 필기("! = 뭐지?") 해결! !=는 "같지 않다"는 뜻입니다. 10으로 나눌 때마다 일의 자리가 하나씩 잘려 나가고, 0이 될 때까지 몇 번 잘랐는지 셉니다!',
    trace: [
      '1회차: count=1, num = 1205/10 = 120 → (120 != 0) 참',
      '2회차: count=2, num = 120/10 = 12 → (12 != 0) 참',
      '3회차: count=3, num = 12/10 = 1 → (1 != 0) 참',
      '4회차: count=4, num = 1/10 = 0 → (0 != 0) 거짓 → 탈출!',
      '출력: 4 (만약 num=0이어도 do-while이라 1자리로 출력됨!)'
    ]
  },
  {
    id: 'q75',
    cats: ['weak', 'ch6'],
    source: '6장 p.31–33 필기 (for 실행 순서)',
    title: 'for (i = 0; i < 4; i++) 출력과 탈출 후 i',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 0; i < 4; i++) {
        printf("%d ", i);
    }
    printf("\\n%d", i);
    return 0;
}`,
    answer: '0 1 2 3\n4',
    fastAnswer: '0 1 2 3 4',
    hint: '💡 for 실행 순서: ①초기화(딱 1번) → ②조건 → ③몸체 → ④증감 → ②조건! 탈출하는 순간 i는 4가 되어 있습니다.',
    trace: [
      'i=0 → 0<4 참 → "0 " 출력 → i++(1)',
      'i=1 → 1<4 참 → "1 " 출력 → i++(2)',
      'i=2 → 2<4 참 → "2 " 출력 → i++(3)',
      'i=3 → 3<4 참 → "3 " 출력 → i++(4)',
      'i=4 → 4<4 거짓 → 탈출! 7행에서 i=4 출력 → 0 1 2 3 / 4'
    ]
  },
  {
    id: 'q76',
    cats: ['weak', 'ch6'],
    source: '6장 p.38 예제 (for 복합 조건 &&)',
    title: '🔥 for 조건식에 논리 연산자(&&)가 들어간 누적합',
    code: `#include <stdio.h>
int main(void) {
    int i, sum = 0;
    for (i = 1; i < 10 && sum < 10; i++) {
        sum += i;
    }
    printf("%d %d", sum, i);
    return 0;
}`,
    answer: '10 5',
    hint: '💡 sum이 10 이상이 되는 순간 바로 멈추지 않고, 그 회차 끝의 i++까지 실행한 뒤 조건 검사(sum < 10 거짓)에서 탈출합니다!',
    trace: [
      'i=1: sum=0 < 10 참 → sum=1 → i=2',
      'i=2: sum=1 < 10 참 → sum=3 → i=3',
      'i=3: sum=3 < 10 참 → sum=6 → i=4',
      'i=4: sum=6 < 10 참 → sum=10 → i=5',
      'i=5: sum=10 < 10 거짓! → 탈출! 출력: 10 5'
    ]
  },
  {
    id: 'q77',
    cats: ['weak', 'ch6'],
    source: '6장 p.39 필기 (빨간 글씨: 몇 번 반복되는가?)',
    title: '🔥 감소하는 for 루프의 출력값과 반복 횟수',
    code: `#include <stdio.h>
int main(void) {
    int i, cnt = 0;
    for (i = 10; i > 0; i -= 3) {
        printf("%d ", i);
        cnt++;
    }
    printf("\\n%d회", cnt);
    return 0;
}`,
    answer: '10 7 4 1\n4회',
    fastAnswer: '10 7 4 1 4',
    hint: '💡 시험 단골 "for 루프가 몇 번 도는가?"! 손가락으로 i값을 3씩 빼면서 0보다 큰지 하나씩 세어 보세요.',
    trace: [
      '1회: i=10 (10>0 참) → "10 ", cnt=1 → i=7',
      '2회: i=7 (7>0 참) → "7 ", cnt=2 → i=4',
      '3회: i=4 (4>0 참) → "4 ", cnt=3 → i=1',
      '4회: i=1 (1>0 참) → "1 ", cnt=4 → i=-2',
      'i=-2 (-2>0 거짓) → 탈출! 총 4회'
    ]
  },
  {
    id: 'q78',
    cats: ['weak', 'ch6'],
    source: '6장 p.41 중간점검 2번',
    title: '감소 for문과 문자열 조합 출력 (Student 스타일)',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 10; i > 0; i = i - 2)
        printf("S%d\\n", i);
    return 0;
}`,
    answer: 'S10\nS8\nS6\nS4\nS2',
    fastAnswer: 'S10 S8 S6 S4 S2',
    hint: '💡 10부터 2씩 줄어들며 0보다 큰 동안(10, 8, 6, 4, 2) 총 5줄이 출력됩니다! i=0은 (0 > 0) 거짓이라 제외!',
    trace: [
      'i=10 → S10',
      'i=8 → S8',
      'i=6 → S6',
      'i=4 → S4',
      'i=2 → S2',
      'i=0 → (0 > 0) 거짓 → 종료!'
    ]
  },
  {
    id: 'q79',
    cats: ['weak', 'ch6'],
    source: '6장 킬러 함정 (for 뒤 세미콜론 ;)',
    title: '🔥 for (i = 1; i <= 5; i++); — 세미콜론 1개의 배신',
    code: `#include <stdio.h>
int main(void) {
    int i, sum = 0;
    for (i = 1; i <= 5; i++);
        sum += i;
    printf("%d %d", i, sum);
    return 0;
}`,
    answer: '6 6',
    hint: '💡 4행 끝의 세미콜론(;) 때문에 for문은 빈 공회전만 5번 돌고 끝납니다! sum += i;는 반복문 밖에서 딱 1번만 실행돼요.',
    trace: [
      '4행: for (i=1; i<=5; i++); → 빈 문장만 반복해 i가 6이 된 채 종료!',
      '5행: sum += i; 가 딱 1번 실행 → sum = 0 + 6 = 6',
      '6행: 최종 출력: 6 6'
    ]
  },
  {
    id: 'q80',
    cats: ['weak', 'ch6'],
    source: '6장 p.42 필기 (중첩 for 실행 횟수)',
    title: '중첩 for문 총 실행 횟수 (바깥 × 안쪽)',
    code: `#include <stdio.h>
int main(void) {
    int i, j, cnt = 0;
    for (i = 0; i < 4; i++) {
        for (j = 0; j < 3; j++) {
            cnt++;
        }
    }
    printf("%d", cnt);
    return 0;
}`,
    answer: '12',
    hint: '💡 시계의 시침과 분침! 시침(i)이 1칸 움직일 때마다 분침(j)이 3번 돕니다. 총 4 × 3 = 12번!',
    trace: [
      '바깥 루프 i: 0, 1, 2, 3 (총 4회)',
      '안쪽 루프 j: 각 i마다 0, 1, 2 (총 3회)',
      '전체 cnt++ 실행 횟수 = 4 × 3 = 12'
    ]
  },
  {
    id: 'q81',
    cats: ['weak', 'ch6'],
    source: '6장 p.43 필기 (printf("\\n") 위치 질문)',
    title: '중첩 for문 안쪽 괄호가 없을 때 \\n의 위치',
    code: `#include <stdio.h>
int main(void) {
    int x, y;
    for (y = 0; y < 2; y++) {
        for (x = 0; x < 3; x++)
            printf("*");
        printf("\\n");
    }
    return 0;
}`,
    answer: '***\n***',
    fastAnswer: '*** ***',
    hint: '💡 p.43 필기 해결! 안쪽 for문에 중괄호 {}가 없으므로 printf("*"); 1줄만 안쪽 소속이고, printf("\\n");은 바깥 for문에 속해 별 3개를 찍고 한 번만 줄바꿈합니다!',
    trace: [
      'y=0: 안쪽 x=0,1,2 → "***" 출력 → 바깥 printf("\\n") 실행(줄바꿈)',
      'y=1: 안쪽 x=0,1,2 → "***" 출력 → 바깥 printf("\\n") 실행(줄바꿈)',
      '최종 출력: *** / *** (만약 \\n을 안쪽 for에 넣으면 *이 세로로 6줄 찍힙니다!)'
    ]
  },
  {
    id: 'q82',
    cats: ['weak', 'ch6'],
    source: '6장 p.45 중간점검',
    title: '중첩 for문 (j가 3에서 1로 감소)',
    code: `#include <stdio.h>
int main(void) {
    int i, j;
    for (i = 1; i < 3; i++)
        for (j = 3; j >= 1; j--)
            printf("%d*%d=%d\\n", i, j, i * j);
    return 0;
}`,
    answer: '1*3=3\n1*2=2\n1*1=1\n2*3=6\n2*2=4\n2*1=2',
    fastAnswer: '1*3=3 1*2=2 1*1=1 2*3=6 2*2=4 2*1=2',
    hint: '💡 i는 1, 2 (2회), 각 i마다 j는 3, 2, 1 (3회)로 거꾸로 내려갑니다! 총 2×3 = 6줄.',
    trace: [
      'i=1, j=3→2→1: 1*3=3, 1*2=2, 1*1=1',
      'i=2, j=3→2→1: 2*3=6, 2*2=4, 2*1=2'
    ]
  },
  {
    id: 'q83',
    cats: ['weak', 'ch6'],
    source: '6장 p.45 필기 (★ 중첩 루프의 break 범위!)',
    title: '🔥 안쪽 for문의 break는 바깥 for문도 탈출할까?',
    code: `#include <stdio.h>
int main(void) {
    int i, j;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= 3; j++) {
            if (j == 2) break;
            printf("%d-%d ", i, j);
        }
    }
    return 0;
}`,
    answer: '1-1 2-1 3-1',
    hint: '💡 p.45 필기 핵심! break는 자기가 속한 "가장 가까운 안쪽 루프 딱 1개"만 탈출합니다. 바깥 for(i)는 끝까지 돕니다!',
    trace: [
      'i=1: j=1 → "1-1 " 출력 / j=2 → break(안쪽 j 루프만 탈출!)',
      'i=2: j=1 → "2-1 " 출력 / j=2 → break(안쪽 j 루프만 탈출!)',
      'i=3: j=1 → "3-1 " 출력 / j=2 → break(안쪽 j 루프만 탈출!)',
      '최종 출력: 1-1 2-1 3-1'
    ]
  },
  {
    id: 'q84',
    cats: ['weak', 'ch6'],
    source: '6장 p.51 중간점검 3번 (★ 빨간 별표! 시험 출제 형식)',
    title: '🔥 3의 배수에서 break — 줄바꿈 유무 주의!',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i < 10; i++) {
        if (i % 3 == 0) break;
        printf("%d\\n", i);
    }
    return 0;
}`,
    answer: '1\n2',
    fastAnswer: '1 2',
    hint: '💡 p.51 빨간 필기("시험문제 이렇게 출제, 줄바꿈 유무 중요!")! break는 i=3을 만나는 순간 반복문 전체를 완전히 종료시킵니다.',
    trace: [
      'i=1 → 1%3=1 (거짓) → "1" 출력 후 줄바꿈',
      'i=2 → 2%3=2 (거짓) → "2" 출력 후 줄바꿈',
      'i=3 → 3%3=0 (참) → break! 반복문 즉시 종료 → 최종: 1 / 2'
    ]
  },
  {
    id: 'q85',
    cats: ['weak', 'ch6'],
    source: '6장 p.51 중간점검 4번 (★ break → continue 변형!)',
    title: '🔥 3의 배수에서 continue — 줄바꿈 유무 주의!',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i < 10; i++) {
        if (i % 3 == 0) continue;
        printf("%d\\n", i);
    }
    return 0;
}`,
    answer: '1\n2\n4\n5\n7\n8',
    fastAnswer: '1 2 4 5 7 8',
    hint: '💡 continue는 "이번 역만 통과(무시)하고 다음 열차 타기"! i=3, 6, 9일 때만 printf를 건너뛰고 끝(9)까지 실행됩니다.',
    trace: [
      'i=1, 2: 출력 → 1, 2',
      'i=3: 3%3==0 참 → continue(printf 무시하고 i++로 이동!)',
      'i=4, 5: 출력 → 4, 5',
      'i=6: continue(무시)',
      'i=7, 8: 출력 → 7, 8',
      'i=9: continue(무시) → i=10 종료! 최종: 1 / 2 / 4 / 5 / 7 / 8'
    ]
  },
  {
    id: 'q86',
    cats: ['weak', 'ch6'],
    source: '6장 p.54 Quiz (숫자 삼각형 중첩 for)',
    title: '중첩 for문 숫자 삼각형 출력',
    code: `#include <stdio.h>
int main(void) {
    int i, j;
    for (i = 1; i <= 4; i++) {
        for (j = 1; j <= i; j++) {
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
    answer: '1\n12\n123\n1234',
    fastAnswer: '1 12 123 1234',
    hint: '💡 바깥 i는 "줄 번호"(1~4줄), 안쪽 j는 "그 줄에 1부터 i까지 나란히 찍기"! 한 줄이 끝날 때마다 \\n으로 줄을 바꿉니다.',
    trace: [
      'i=1: j=1 → "1" 출력 후 줄바꿈',
      'i=2: j=1,2 → "12" 출력 후 줄바꿈',
      'i=3: j=1,2,3 → "123" 출력 후 줄바꿈',
      'i=4: j=1,2,3,4 → "1234" 출력 후 줄바꿈'
    ]
  },

  // -------------------- 수업 Quiz #1~#5 + 바이트/범위 + 전 단원 중간점검 보강 (q87~q114) --------------------
  {
    id: 'q87',
    cats: ['quiz', 'ch14', 'weak'],
    source: '수업 Quiz #1 (여행 비용 계산)',
    title: '📝 Quiz #1: 괄호 우선순위 포함 여행 비용 계산',
    inputGiven: '3 1000000 200000 50000',
    code: `#include <stdio.h>
int main(void) {
    int sum, flight, hotel, money, nights;
    scanf("%d %d %d %d", &nights, &flight, &hotel, &money);
    sum = flight + (hotel + money) * nights;
    printf("총 여행 비용: %d", sum);
    return 0;
}`,
    answer: '총 여행 비용: 1750000',
    fastAnswer: '1750000',
    hint: '💡 (hotel + money) 괄호를 먼저 더한 뒤 * nights를 곱하고, 마지막에 flight를 더하세요!',
    trace: [
      'nights=3, flight=1000000, hotel=200000, money=50000',
      '(hotel + money) = 250000',
      '250000 * 3 = 750000',
      '1000000 + 750000 = 1750000'
    ]
  },
  {
    id: 'q88',
    cats: ['quiz', 'ch14', 'weak'],
    source: '수업 Quiz #2 (학번·이름 이스케이프 출력)',
    title: '📝 Quiz #2: \\" 와 \\\\\\\\ 이스케이프 출력 추적',
    inputGiven: '20221277 안진규',
    code: `#include <stdio.h>
int main(void) {
    int id;
    char name[10];
    scanf("%d %s", &id, name);
    printf("학번 : \\"%d\\" \\\\\\\\ 이름 : \\"%s\\"", id, name);
    return 0;
}`,
    answer: '학번 : "20221277" \\\\ 이름 : "안진규"',
    fastAnswer: '"20221277" \\\\ "안진규"',
    hint: '💡 큰따옴표 안의 \\"는 " 하나로, \\\\\\\\(역슬래시 4개)는 \\\\(역슬래시 2개)로 줄어들어 출력됩니다!',
    trace: [
      'id=20221277, name="안진규" 입력 (문자열 배열이라 scanf에 & 안 씀)',
      '\\"%d\\" → "20221277"',
      '\\\\\\\\ → \\\\ (역슬래시 2개 출력)',
      '\\"%s\\" → "안진규"'
    ]
  },
  {
    id: 'q89',
    cats: ['quiz', 'ch14', 'weak'],
    source: '수업 Quiz #2 변형 (이스케이프 & %%)',
    title: '📝 Quiz #2 변형: 큰따옴표, 역슬래시, 줄바꿈, %% 동시 출력',
    code: `#include <stdio.h>
int main(void) {
    printf("\\"C\\\\Lang\\"\\n100%%");
    return 0;
}`,
    answer: '"C\\Lang"\n100%',
    fastAnswer: '"C\\Lang" 100%',
    hint: '💡 \\"는 ", \\\\는 \\ 1개, \\n은 줄바꿈, %%는 % 1개로 바뀌어 찍힙니다!',
    trace: [
      '첫 줄: \\" → ", \\\\ → \\, \\" → " ⇒ "C\\Lang"',
      '\\n으로 다음 줄 이동',
      '둘째 줄: 100 + (%% → %) ⇒ 100%'
    ]
  },
  {
    id: 'q90',
    cats: ['quiz', 'ch14', 'weak'],
    source: '수업 Quiz #3 (자동 판매기 1000/500/100/10)',
    title: '📝 Quiz #3: 거스름돈 1000원·500원·100원·10원 계산',
    inputGiven: '10000 2750',
    code: `#include <stdio.h>
int main(void) {
    int money, price, change;
    scanf("%d %d", &money, &price);
    change = money - price;
    printf("%d\\n", change);
    int b1000 = change / 1000; change %= 1000;
    int c500 = change / 500;   change %= 500;
    int c100 = change / 100;   change %= 100;
    int c10 = change / 10;
    printf("%d %d %d %d", b1000, c500, c100, c10);
    return 0;
}`,
    answer: '7250\n7 0 2 5',
    fastAnswer: '7250 7 0 2 5',
    hint: '💡 큰 단위부터 나누고(/) 남은 잔돈(%)을 다음 단위로 넘깁니다! 7250 → 1000원 7장 → 250원 남음!',
    trace: [
      'change = 10000 - 2750 = 7250 (첫 줄 출력)',
      'b1000 = 7250/1000 = 7, 남은 change = 250',
      'c500 = 250/500 = 0, 남은 change = 250',
      'c100 = 250/100 = 2, 남은 change = 50',
      'c10 = 50/10 = 5 → 둘째 줄: 7 0 2 5'
    ]
  },
  {
    id: 'q91',
    cats: ['quiz', 'ch5', 'weak'],
    source: '수업 Quiz #4 (switch 계산기 % 추가)',
    title: '📝 Quiz #4: switch(op) 계산기에서 나머지(%) 연산',
    inputGiven: '100 % 30',
    code: `#include <stdio.h>
int main(void) {
    int x, y;
    char op;
    scanf("%d %c %d", &x, &op, &y);
    switch (op) {
        case '+': printf("%d", x + y); break;
        case '-': printf("%d", x - y); break;
        case '*': printf("%d", x * y); break;
        case '/': printf("%d", x / y); break;
        case '%': printf("%d", x % y); break;
        default: printf("ERR"); break;
    }
    return 0;
}`,
    answer: '10',
    hint: '💡 switch(op)는 op가 \'%\'이므로 case \'%\': 로 바로 점프해 100 % 30의 나머지를 출력합니다!',
    trace: [
      '입력: x=100, op=\'%\', y=30',
      'case \'%\': 진입 → 100 % 30 = 10 출력 후 break!'
    ]
  },
  {
    id: 'q92',
    cats: ['quiz', 'ch5', 'ch6', 'weak'],
    source: '수업 Quiz #4 (가위바위보 3판 전적)',
    title: '📝 Quiz #4: (user - comp + 3) % 3 승패 공식 3판 추적',
    code: `#include <stdio.h>
int main(void) {
    int u[3] = {0, 1, 2}, c[3] = {2, 1, 0};
    int win = 0, draw = 0, lose = 0;
    for (int i = 0; i < 3; i++) {
        if (u[i] == c[i]) draw++;
        else if ((u[i] - c[i] + 3) % 3 == 1) win++;
        else lose++;
    }
    printf("%d승 %d무 %d패", win, draw, lose);
    return 0;
}`,
    answer: '1승 1무 1패',
    fastAnswer: '1 1 1',
    hint: '💡 3판을 하나씩 대입! 음수가 나오지 않게 +3을 더한 뒤 %3을 계산합니다. (0-2+3)%3 = 1!',
    trace: [
      'i=0: u=0, c=2 → (0-2+3)%3 = 1%3 = 1 → win=1',
      'i=1: u=1, c=1 → 같음 → draw=1',
      'i=2: u=2, c=0 → (2-0+3)%3 = 5%3 = 2 ≠ 1 → lose=1',
      '최종 출력: 1승 1무 1패'
    ]
  },
  {
    id: 'q93',
    cats: ['quiz', 'ch6', 'weak'],
    source: '수업 Quiz #5 (숫자 역삼각형)',
    title: '📝 Quiz #5: 중첩 for문 숫자 역삼각형 (num = 4)',
    code: `#include <stdio.h>
int main(void) {
    int num = 4, i, k;
    for (i = 0; i < num; i++) {
        for (k = 1; k <= num - i; k++)
            printf("%d", k);
        printf("\\n");
    }
    return 0;
}`,
    answer: '1234\n123\n12\n1',
    fastAnswer: '1234 123 12 1',
    hint: '💡 바깥 i가 0, 1, 2, 3으로 커질수록 안쪽 끝(num - i)이 4 → 3 → 2 → 1로 한 칸씩 줄어듭니다!',
    trace: [
      'i=0: k=1..4 → 1234',
      'i=1: k=1..3 → 123',
      'i=2: k=1..2 → 12',
      'i=3: k=1..1 → 1'
    ]
  },
  {
    id: 'q94',
    cats: ['quiz', 'ch6', 'weak'],
    source: '수업 Quiz #5 (홀수 별 피라미드)',
    title: '📝 Quiz #5: 공백 + 홀수 개(*) 별 피라미드 (num = 5)',
    code: `#include <stdio.h>
int main(void) {
    int num = 5, i, k;
    for (i = 1; i <= num; i += 2) {
        for (k = 0; k < (num - i) / 2; k++) printf(" ");
        for (k = 0; k < i; k++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    answer: '  *\n ***\n*****',
    fastAnswer: '* *** *****',
    hint: '💡 i는 1, 3, 5로 2씩 증가! 별이 1개 → 3개 → 5개로 늘어나고, 앞 공백은 (5-i)/2 = 2개 → 1개 → 0개입니다.',
    trace: [
      'i=1: 공백 (5-1)/2=2칸 + 별 1개 → "  *"',
      'i=3: 공백 (5-3)/2=1칸 + 별 3개 → " ***"',
      'i=5: 공백 (5-5)/2=0칸 + 별 5개 → "*****"'
    ]
  },
  {
    id: 'q95',
    cats: ['quiz', 'ch6', 'weak'],
    source: '수업 Quiz #5 (홀수 입력 검증 do-while)',
    title: '📝 Quiz #5: 양의 홀수가 들어올 때까지 반복하는 do-while',
    inputGiven: '10 4 7',
    code: `#include <stdio.h>
int main(void) {
    int num, tries = 0;
    do {
        tries++;
        scanf("%d", &num);
    } while (num < 1 || num % 2 != 1);
    printf("시도:%d 홀수:%d", tries, num);
    return 0;
}`,
    answer: '시도:3 홀수:7',
    fastAnswer: '3 7',
    hint: '💡 num < 1 || num % 2 != 1 은 "1보다 작거나(음수/0) 홀수가 아니면(짝수면) 계속 다시 받아라!"라는 뜻입니다.',
    trace: [
      '1회: tries=1, num=10 → 10%2==0 (참! 다시)',
      '2회: tries=2, num=4 → 4%2==0 (참! 다시)',
      '3회: tries=3, num=7 → (7<1 거짓 || 7%2!=1 거짓) → 탈출!',
      '출력: 시도:3 홀수:7'
    ]
  },
  {
    id: 'q96',
    cats: ['weak', 'ch14'],
    source: '3장 p.14–17 (🔥 바이트 크기 1-2-4-4-8 암기!)',
    title: 'Visual Studio 기준 자료형 7종 sizeof 바이트 출력',
    code: `#include <stdio.h>
int main(void) {
    printf("%zu %zu %zu %zu %zu %zu %zu",
        sizeof(char), sizeof(short), sizeof(int),
        sizeof(long), sizeof(long long),
        sizeof(float), sizeof(double));
    return 0;
}`,
    answer: '1 2 4 4 8 4 8',
    hint: '💡 컵 크기 공식! 정수 5개는 "1-2-4-4-8", 실수 2개는 "4-8"!',
    trace: [
      'char=1, short=2, int=4, long=4(VS), long long=8',
      'float=4, double=8 → 출력: 1 2 4 4 8 4 8'
    ]
  },
  {
    id: 'q97',
    cats: ['weak', 'ch14'],
    source: '3장 p.22–28 (unsigned short vs short 오버플로우)',
    title: '🔥 unsigned short(65535+1) vs short(32767+1)',
    code: `#include <stdio.h>
int main(void) {
    unsigned short u = 65535;
    short s = 32767;
    u = u + 1;
    s = s + 1;
    printf("%u %d", u, s);
    return 0;
}`,
    answer: '0 -32768',
    hint: '💡 둘 다 2바이트지만 unsigned는 0~65535(최대+1=0), signed short는 -32768~32767(최대+1=-32768)!',
    trace: [
      'unsigned short u: 65535 + 1 → 0 (한 바퀴 돌아 최솟값 0)',
      'short s: 32767 + 1 → -32768 (최솟값 -32768)'
    ]
  },
  {
    id: 'q98',
    cats: ['weak', 'ch14'],
    source: '3장 p.14 (char 1바이트 범위 -128~127)',
    title: 'char형 오버플로우 (127 + 1)',
    code: `#include <stdio.h>
int main(void) {
    char c = 127;
    c = c + 1;
    printf("%d", c);
    return 0;
}`,
    answer: '-128',
    hint: '💡 char는 1바이트(-128 ~ 127)! 최댓값 127을 1 넘기면 최솟값 -128이 됩니다.',
    trace: [
      'c = 127 (char 최댓값)',
      'c + 1 → 오버플로우 발생 → -128'
    ]
  },
  {
    id: 'q99',
    cats: ['weak', 'ch14'],
    source: '4장 p.31 예제 (관계 연산자 6종)',
    title: '관계 연산자 ==, !=, >, <, >=, <= 결과(1/0)',
    code: `#include <stdio.h>
int main(void) {
    int x = 3, y = 4;
    printf("%d %d %d %d %d %d",
        x == y, x != y, x > y, x < y, x >= y, x <= y);
    return 0;
}`,
    answer: '0 1 0 1 0 1',
    hint: '💡 참은 1, 거짓은 0! x=3, y=4를 6개 비교식에 차례로 넣어보세요.',
    trace: [
      '3==4(0), 3!=4(1), 3>4(0), 3<4(1), 3>=4(0), 3<=4(1)',
      '출력: 0 1 0 1 0 1'
    ]
  },
  {
    id: 'q100',
    cats: ['weak', 'ch14'],
    source: '4장 p.42–43 예제 (비트 이동 15 << 2, 15 >> 2)',
    title: '15 << 2 (×4) 와 15 >> 2 (÷4 버림)',
    code: `#include <stdio.h>
int main(void) {
    printf("%d %d", 15 << 2, 15 >> 2);
    return 0;
}`,
    answer: '60 3',
    hint: '💡 << k 는 × 2^k, >> k 는 ÷ 2^k(소수점 버림)! k=2이므로 4를 곱하고 4로 나눕니다.',
    trace: [
      '15 << 2 = 15 * 4 = 60',
      '15 >> 2 = 15 / 4 = 3 (버림)'
    ]
  },
  {
    id: 'q101',
    cats: ['weak', 'ch14'],
    source: '4장 p.61 (pow vs ^ 비트 XOR 함정)',
    title: '🔥 pow(2.0, 3.0) 거듭제곱 vs 2 ^ 3 (XOR!)',
    code: `#include <stdio.h>
#include <math.h>
int main(void) {
    printf("%.1lf %d", pow(2.0, 3.0), 2 ^ 3);
    return 0;
}`,
    answer: '8.0 1',
    hint: '💡 C언어에서 ^는 거듭제곱이 아니라 비트 XOR입니다! 2(10) ^ 3(11) = 01(1)!',
    trace: [
      'pow(2.0, 3.0) = 2의 3제곱 = 8.0',
      '2 ^ 3 = 10(2진) ^ 11(2진) = 01(2진) = 1'
    ]
  },
  {
    id: 'q102',
    cats: ['weak', 'ch5'],
    source: '5장 p.35 중간점검 2번 (컵 사이즈 경계값)',
    title: '연속 else if 경계값 추적 (n = 100, n = 200)',
    code: `#include <stdio.h>
int main(void) {
    int a[2] = {100, 200};
    for (int i = 0; i < 2; i++) {
        int n = a[i];
        if (n < 100) printf("small ");
        else if (n < 200) printf("medium ");
        else printf("large ");
    }
    return 0;
}`,
    answer: 'medium large',
    hint: '💡 < (미만) 기호 주의! 100 < 100은 거짓이므로 medium, 200 < 200도 거짓이므로 large입니다.',
    trace: [
      'n=100: (100<100) 거짓 → (100<200) 참 → "medium "',
      'n=200: (200<100) 거짓 → (200<200) 거짓 → else → "large "'
    ]
  },
  {
    id: 'q103',
    cats: ['weak', 'ch6'],
    source: '6장 p.41 중간점검 1번',
    title: 'for(i=1; i<5; i++) printf("%d\\n", 2 * i)',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i < 5; i++)
        printf("%d\\n", 2 * i);
    return 0;
}`,
    answer: '2\n4\n6\n8',
    fastAnswer: '2 4 6 8',
    hint: '💡 i는 1, 2, 3, 4 (5 미만!)까지 4번 돌며 2*i를 줄바꿈(\\n)해 출력합니다.',
    trace: [
      'i=1 → 2',
      'i=2 → 4',
      'i=3 → 6',
      'i=4 → 8',
      'i=5 → (5 < 5) 거짓 종료'
    ]
  },
  {
    id: 'q104',
    cats: ['weak', 'ch6'],
    source: '6장 p.50 continue 예제 (짝수만 출력)',
    title: 'if (i % 2 == 1) continue; — 홀수 건너뛰기',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 0; i < 10; i++) {
        if (i % 2 == 1) continue;
        printf("%d ", i);
    }
    return 0;
}`,
    answer: '0 2 4 6 8',
    hint: '💡 i % 2 == 1이면 홀수! 홀수일 때만 continue로 printf를 건너뛰므로 짝수(0 포함)만 나옵니다.',
    trace: [
      'i=0, 2, 4, 6, 8: 조건 거짓 → 출력',
      'i=1, 3, 5, 7, 9: 조건 참 → continue로 건너뜀'
    ]
  },
  {
    id: 'q105',
    cats: ['weak', 'ch6'],
    source: '6장 콘솔 줄바꿈 함정 (p.51 시험 기준!)',
    title: '🔥 조건에 따라 \\n을 찍을 때의 콘솔 줄 모양',
    code: `#include <stdio.h>
int main(void) {
    int i;
    for (i = 1; i <= 4; i++) {
        printf("%d", i);
        if (i % 2 == 0) printf("\\n");
    }
    return 0;
}`,
    answer: '12\n34',
    fastAnswer: '12 34',
    hint: '💡 홀수 뒤에는 줄바꿈이 없어 붙어서 나오고, 짝수(2, 4)를 찍은 뒤에만 엔터(\\n)가 눌립니다!',
    trace: [
      'i=1: "1" 출력 (줄바꿈 X)',
      'i=2: "2" 출력 + 짝수라 \\n → 첫 줄 "12"',
      'i=3: "3" 출력 (줄바꿈 X)',
      'i=4: "4" 출력 + 짝수라 \\n → 둘째 줄 "34"'
    ]
  },
  {
    id: 'q106',
    cats: ['weak', 'ch6'],
    source: '6장 p.39 응용 (<= 조건 반복 횟수 & 종료 i)',
    title: '🔥 for (i = 0; i <= 10; i += 2) 반복 횟수와 최종 i',
    code: `#include <stdio.h>
int main(void) {
    int i, cnt = 0;
    for (i = 0; i <= 10; i += 2) {
        cnt++;
    }
    printf("%d %d", cnt, i);
    return 0;
}`,
    answer: '6 12',
    hint: '💡 <가 아니라 <= 10 이므로 i=10도 포함! 그리고 10 다음 i+=2 해서 12가 되어야 탈출합니다!',
    trace: [
      'i값: 0, 2, 4, 6, 8, 10 → 총 6번 (cnt=6)',
      'i=10 실행 후 i += 2 → i=12 → (12 <= 10) 거짓 탈출!',
      '출력: 6 12'
    ]
  },
  {
    id: 'q107',
    cats: ['weak', 'ch6'],
    source: '6장 while 증감 위치 함정',
    title: 'while문 안에서 i++가 printf보다 위에 있을 때!',
    code: `#include <stdio.h>
int main(void) {
    int i = 0;
    while (i < 3) {
        i++;
        printf("%d ", i);
    }
    return 0;
}`,
    answer: '1 2 3',
    hint: '💡 printf가 아래에 있어서 0부터가 아니라 먼저 1 증가시킨 값(1, 2, 3)이 출력됩니다!',
    trace: [
      'i=0 (0<3 참) → i=1 → "1 "',
      'i=1 (1<3 참) → i=2 → "2 "',
      'i=2 (2<3 참) → i=3 → "3 "',
      'i=3 (3<3 거짓) → 종료!'
    ]
  },
  {
    id: 'q108',
    cats: ['weak', 'ch6'],
    source: '6장 for + if-else 교대 누적',
    title: '짝수는 더하고 홀수는 빼기 (1~6)',
    code: `#include <stdio.h>
int main(void) {
    int i, sum = 0;
    for (i = 1; i <= 6; i++) {
        if (i % 2 == 0) sum += i;
        else sum -= i;
    }
    printf("%d", sum);
    return 0;
}`,
    answer: '3',
    hint: '💡 -1 + 2 - 3 + 4 - 5 + 6 을 앞에서부터 하나씩 sum에 누적해 보세요!',
    trace: [
      'i=1(홀): sum=-1 / i=2(짝): sum=1',
      'i=3(홀): sum=-2 / i=4(짝): sum=2',
      'i=5(홀): sum=-3 / i=6(짝): sum=3',
      '최종 출력: 3'
    ]
  },
  {
    id: 'q109',
    cats: ['weak', 'ch6'],
    source: '6장 do-while 누적합',
    title: 'do-while 홀수 누적합 (1+3+5+7) 과 종료 후 n',
    code: `#include <stdio.h>
int main(void) {
    int n = 1, sum = 0;
    do {
        sum += n;
        n += 2;
    } while (n <= 7);
    printf("%d %d", sum, n);
    return 0;
}`,
    answer: '16 9',
    hint: '💡 7까지 더한 뒤 n += 2가 한 번 더 실행되어 n=9가 되고 조건(9<=7) 거짓으로 빠져나옵니다.',
    trace: [
      'n=1 → sum=1, n=3 (3<=7 참)',
      'n=3 → sum=4, n=5 (5<=7 참)',
      'n=5 → sum=9, n=7 (7<=7 참)',
      'n=7 → sum=16, n=9 (9<=7 거짓 탈출!) → 16 9'
    ]
  },
  {
    id: 'q110',
    cats: ['weak', 'ch6'],
    source: '6장 중첩 for + 안쪽 continue',
    title: '🔥 중첩 for문 안쪽에서 if(j == 2) continue;',
    code: `#include <stdio.h>
int main(void) {
    int i, j;
    for (i = 1; i <= 2; i++) {
        for (j = 1; j <= 3; j++) {
            if (j == 2) continue;
            printf("%d-%d ", i, j);
        }
    }
    return 0;
}`,
    answer: '1-1 1-3 2-1 2-3',
    hint: '💡 break는 j=3까지 포기하지만, continue는 j=2만 건너뛰고 j=3을 출력합니다!',
    trace: [
      'i=1: j=1("1-1 "), j=2(건너뜀), j=3("1-3 ")',
      'i=2: j=1("2-1 "), j=2(건너뜀), j=3("2-3 ")',
      '출력: 1-1 1-3 2-1 2-3'
    ]
  },
  {
    id: 'q111',
    cats: ['weak', 'ch6'],
    source: '6장 중첩 for + 조건문 (단위 행렬 패턴)',
    title: '중첩 for문 대각선(i == j)만 1 출력',
    code: `#include <stdio.h>
int main(void) {
    int i, j;
    for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) {
            printf("%d ", (i == j) ? 1 : 0);
        }
        printf("\\n");
    }
    return 0;
}`,
    answer: '1 0 0\n0 1 0\n0 0 1',
    fastAnswer: '1 0 0 0 1 0 0 0 1',
    hint: '💡 삼항 연산자 (i == j) ? 1 : 0! 행 번호와 열 번호가 같은 대각선 칸만 1입니다.',
    trace: [
      'i=0: (0,0)만 1 → 1 0 0',
      'i=1: (1,1)만 1 → 0 1 0',
      'i=2: (2,2)만 1 → 0 0 1'
    ]
  },
  {
    id: 'q112',
    cats: ['weak', 'ch6'],
    source: '6장 중첩 for 삼각형 실행 횟수',
    title: '🔥 j <= i 삼각형 중첩 루프의 총 실행 횟수',
    code: `#include <stdio.h>
int main(void) {
    int i, j, cnt = 0;
    for (i = 1; i <= 4; i++) {
        for (j = 1; j <= i; j++) {
            cnt++;
        }
    }
    printf("%d", cnt);
    return 0;
}`,
    answer: '10',
    hint: '💡 4 × 4 = 16이 아닙니다! 안쪽 j가 i까지만 돌므로 1 + 2 + 3 + 4 를 더하세요!',
    trace: [
      'i=1: 1회 / i=2: 2회 / i=3: 3회 / i=4: 4회',
      '총 횟수 = 1 + 2 + 3 + 4 = 10'
    ]
  },
  {
    id: 'q113',
    cats: ['weak', 'ch6'],
    source: '6장 p.53 응용 (while(1) + 조건 break)',
    title: 'while(1) 무한 루프에서 sum >= 10 일 때 break',
    code: `#include <stdio.h>
int main(void) {
    int i = 0, sum = 0;
    while (1) {
        i++;
        sum += i;
        if (sum >= 10) break;
    }
    printf("%d %d", sum, i);
    return 0;
}`,
    answer: '10 4',
    hint: '💡 break는 조건문 없이 바로 탈출하므로 for문의 i++와 달리 i가 1 더 커지지 않고 딱 4에서 멈춥니다!',
    trace: [
      'i=1, sum=1 (<10)',
      'i=2, sum=3 (<10)',
      'i=3, sum=6 (<10)',
      'i=4, sum=10 (>=10 참!) → break! 출력: 10 4'
    ]
  },
  {
    id: 'q114',
    cats: ['weak', 'ch6', 'ch5'],
    source: '4~6장 종합 킬러 (for + switch break 누락 + %)',
    title: '🔥 종합 킬러: for 안에서 switch(i % 3) fall-through 누적',
    code: `#include <stdio.h>
int main(void) {
    int i, res = 0;
    for (i = 1; i <= 4; i++) {
        switch (i % 3) {
            case 0: res += 10; break;
            case 1: res += 1;
            case 2: res += 2; break;
        }
    }
    printf("%d", res);
    return 0;
}`,
    answer: '18',
    hint: '💡 i=1, 4일 때 i%3==1이라 case 1(+1) 후 break가 없어 case 2(+2)까지 합쳐 +3이 됩니다!',
    trace: [
      'i=1 (1%3=1): case 1(+1) → fall-through case 2(+2) ⇒ res=3',
      'i=2 (2%3=2): case 2(+2) ⇒ res=5',
      'i=3 (3%3=0): case 0(+10) ⇒ res=15',
      'i=4 (4%3=1): case 1(+1) → fall-through case 2(+2) ⇒ res=18',
      '최종 출력: 18'
    ]
  },

  // -------------------- 7장 배열 (q115~q124) --------------------
  {
    id: 'q115',
    cats: ['ch7', 'weak'],
    source: '7장 p.10 빨간필기 ("등호 파악 잘하기")',
    title: '배열 출력 — 등호(=) 앞뒤 공백 없는 서식 주의',
    code: `#include <stdio.h>
int main(void) {
    int scores[3] = {10, 20, 30};
    for (int i = 0; i < 3; i++)
        printf("scores[%d]=%d\\n", i, scores[i]);
    return 0;
}`,
    answer: 'scores[0]=10\nscores[1]=20\nscores[2]=30',
    fastAnswer: '10 20 30',
    hint: '💡 i < 3이므로 0, 1, 2 세 줄! printf 안의 = 앞뒤에 공백이 없습니다.',
    trace: [
      'i=0 → scores[0]=10',
      'i=1 → scores[1]=20',
      'i=2 → scores[2]=30'
    ]
  },
  {
    id: 'q116',
    cats: ['ch7', 'weak'],
    source: '7장 p.12 문자형 배열 변형',
    title: '대문자 문자 배열 (\'A\' + i) 출력',
    code: `#include <stdio.h>
int main(void) {
    char c[5];
    for (int i = 0; i < 5; i++) c[i] = 'A' + i;
    for (int i = 0; i < 5; i++) printf("%c ", c[i]);
    return 0;
}`,
    answer: 'A B C D E',
    hint: '💡 \'A\'(65)에 0, 1, 2, 3, 4를 더해 %c로 출력하면 A부터 E까지 나옵니다!',
    trace: [
      'c = {\'A\', \'B\', \'C\', \'D\', \'E\'}',
      '공백 구분 출력: A B C D E'
    ]
  },
  {
    id: 'q117',
    cats: ['ch7'],
    source: '7장 p.13 배열 예제 #3',
    title: '성적 배열 합계와 정수 평균',
    code: `#include <stdio.h>
int main(void) {
    int s[5] = {10, 20, 30, 40, 50}, sum = 0;
    for (int i = 0; i < 5; i++) sum += s[i];
    printf("%d", sum / 5);
    return 0;
}`,
    answer: '30',
    hint: '💡 10+20+30+40+50 = 150을 5로 나눈 정수 몫!',
    trace: [
      'sum = 10+20+30+40+50 = 150',
      '150 / 5 = 30'
    ]
  },
  {
    id: 'q118',
    cats: ['ch7', 'weak'],
    source: '7장 p.18 크기 생략 배열 + sizeof',
    title: 'sizeof(a) / sizeof(a[0]) 로 원소 개수 구하기',
    code: `#include <stdio.h>
int main(void) {
    int a[] = {5, 10, 15, 20};
    printf("%d", (int)(sizeof(a) / sizeof(a[0])));
    return 0;
}`,
    answer: '4',
    hint: '💡 sizeof(a)는 16, sizeof(a[0])은 4! 나누면 원소 개수가 나옵니다.',
    trace: [
      'sizeof(a) = 4 × 4 = 16',
      'sizeof(a[0]) = 4 → 16 / 4 = 4'
    ]
  },
  {
    id: 'q119',
    cats: ['ch7', 'weak'],
    source: '7장 p.25 Lab (출석부 {0} 초기화 & %%)',
    title: '부분 초기화 {0} 배열에서 결석 횟수 카운트 + %%',
    code: `#include <stdio.h>
int main(void) {
    int att[5] = {1, 0, 1};
    int absent = 0;
    for (int i = 0; i < 5; i++)
        if (att[i] == 0) absent++;
    printf("%d%%", absent * 20);
    return 0;
}`,
    answer: '60%',
    hint: '💡 att = {1, 0, 1, 0, 0}! 안 적은 뒤 2칸도 0(결석)으로 자동 초기화됩니다!',
    trace: [
      'att = {1, 0, 1, 0, 0} → 0이 3개 → absent = 3',
      '3 * 20 = 60, %% → % → 출력: 60%'
    ]
  },
  {
    id: 'q120',
    cats: ['ch7', 'weak'],
    source: '7장 p.28 Lab (최솟값 찾기)',
    title: '배열에서 최솟값 찾기 알고리즘 추적',
    code: `#include <stdio.h>
int main(void) {
    int p[6] = {12, 3, 19, 6, 1, 8};
    int min = p[0];
    for (int i = 1; i < 6; i++)
        if (p[i] < min) min = p[i];
    printf("%d", min);
    return 0;
}`,
    answer: '1',
    hint: '💡 첫 원소 12를 min으로 시작해 더 작은 값을 만날 때마다 min을 갈아끼웁니다!',
    trace: [
      '시작 min=12 → i=1(3<12) min=3 → i=2(19) 유지 → i=3(6) 유지 → i=4(1<3) min=1 → i=5(8) 유지',
      '최종 출력: 1'
    ]
  },
  {
    id: 'q121',
    cats: ['ch7', 'weak'],
    source: '7장 p.29 도전문제 (최댓값 찾기)',
    title: '배열에서 최댓값 찾기 (부등호 > 반전)',
    code: `#include <stdio.h>
int main(void) {
    int p[6] = {12, 3, 19, 6, 1, 8};
    int max = p[0];
    for (int i = 1; i < 6; i++)
        if (p[i] > max) max = p[i];
    printf("%d", max);
    return 0;
}`,
    answer: '19',
    hint: '💡 p.28 파란펜! > 부등호면 더 큰 값으로 계속 교체되어 최댓값이 남습니다.',
    trace: [
      '시작 max=12 → i=2(19>12) max=19 → 나머지 모두 19 이하',
      '최종 출력: 19'
    ]
  },
  {
    id: 'q122',
    cats: ['ch7', 'weak'],
    source: '7장 p.31 Lab (순차 탐색)',
    title: '순차 탐색으로 key = 40 의 인덱스 출력',
    code: `#include <stdio.h>
int main(void) {
    int list[5] = {10, 20, 30, 40, 50};
    int key = 40;
    for (int i = 0; i < 5; i++) {
        if (list[i] == key) {
            printf("%d", i);
            break;
        }
    }
    return 0;
}`,
    answer: '3',
    hint: '💡 인덱스는 0부터 시작! 10(0), 20(1), 30(2), 40(3)!',
    trace: [
      'i=0(10), i=1(20), i=2(30) 통과',
      'i=3(40 == 40 참) → 인덱스 3 출력 후 break'
    ]
  },
  {
    id: 'q123',
    cats: ['ch7', 'weak'],
    source: '7장 p.32 swap 실행 결과 추적',
    title: '배열 두 원소 교환(swap) 후 전체 출력',
    code: `#include <stdio.h>
int main(void) {
    int a[4] = {10, 20, 30, 40};
    int temp = a[0];
    a[0] = a[3];
    a[3] = temp;
    for (int i = 0; i < 4; i++) printf("%d ", a[i]);
    return 0;
}`,
    answer: '40 20 30 10',
    hint: '💡 a[0](10)과 a[3](40) 자리만 맞바꿉니다!',
    trace: [
      'temp=10, a[0]=40, a[3]=10',
      '최종 출력: 40 20 30 10'
    ]
  },
  {
    id: 'q124',
    cats: ['ch7', 'weak'],
    source: '7장 p.39 Lab (3×3 행렬 덧셈)',
    title: '2차원 배열 단위행렬 A + B 출력',
    code: `#include <stdio.h>
int main(void) {
    int A[3][3] = {{1,0,0},{0,1,0},{0,0,1}};
    int B[3][3] = {{1,0,0},{0,1,0},{0,0,1}};
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 3; c++)
            printf("%d ", A[r][c] + B[r][c]);
        printf("\\n");
    }
    return 0;
}`,
    answer: '2 0 0\n0 2 0\n0 0 2',
    fastAnswer: '2 0 0 0 2 0 0 0 2',
    hint: '💡 같은 (r, c) 자리끼리 더합니다! 대각선(1+1=2)만 2가 됩니다.',
    trace: [
      '0행: 2 0 0',
      '1행: 0 2 0',
      '2행: 0 0 2'
    ]
  }
];
