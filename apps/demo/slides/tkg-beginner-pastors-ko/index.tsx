import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { ImagePlaceholder } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// ──────────────────────────────────────────────────────────────────────────
// TKG 입문 — 목회자반 (90분 강의 덱)
// 소스 교안: projects/Theology_Knowledge_Graph/ideation/tkg_beginner_class_lecture_notes.md
// 테마: theological-archive (미색 양피지 · 오닉스 잉크 · 테라코타 레드 · 세리프 본문)
// 22 페이지 = 교안의 📊 슬라이드 1~22. 발표자 노트 = ▶멘트 + 🗒️강사노트.
// ──────────────────────────────────────────────────────────────────────────

export const design: DesignSystem = {
  palette: {
    bg: '#F5F4ED', // aged paper
    text: '#141413', // onyx ink
    accent: '#C96442', // terracotta red
  },
  fonts: {
    display:
      '"Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif',
    body: '"Noto Serif KR", "Nanum Myeongjo", "Apple SD Gothic Neo", "Batang", serif',
  },
  typeScale: { hero: 150, body: 36 },
  radius: 12,
};

const paper = 'var(--osd-bg)';
const ink = 'var(--osd-text)';
const terra = 'var(--osd-accent)';
const surface = '#FAFAFA';
const line = '#E2DFD3';
const muted = '#6E6A5E';
const display = 'var(--osd-font-display)';
const serif = 'var(--osd-font-body)';

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  boxSizing: 'border-box',
  background: paper,
  color: ink,
  fontFamily: serif,
  wordBreak: 'keep-all',
  overflowWrap: 'anywhere',
};

const eyebrowStyle: CSSProperties = {
  fontFamily: display,
  fontSize: 24,
  fontWeight: 700,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: terra,
};

function Shell({
  children,
  eyebrow,
}: {
  children: ReactNode;
  eyebrow: string;
  page?: number;
}) {
  return (
    <div style={fill}>
      {/* header */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <span style={eyebrowStyle}>{eyebrow}</span>
        <span
          style={{
            fontFamily: display,
            fontSize: 22,
            letterSpacing: '0.18em',
            color: muted,
            textTransform: 'uppercase',
          }}
        >
          TKG · 목회자반
        </span>
      </div>
      {/* content */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 120,
          right: 120,
          bottom: 132,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
      {/* footer */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderTop: `1px dashed ${ink}`,
          paddingTop: 18,
          fontFamily: display,
          fontSize: 20,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: muted,
        }}
      >
        <span>읽기의 차원을 바꾸다 · TKG</span>
        <span>thkg.app</span>
      </div>
    </div>
  );
}

function HeadingBar({ children, size = 76 }: { children: ReactNode; size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 28 }}>
      <div style={{ width: 6, alignSelf: 'stretch', minHeight: size, background: terra }} />
      <h2
        style={{
          fontFamily: display,
          fontSize: size,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
          margin: 0,
          color: ink,
        }}
      >
        {children}
      </h2>
    </div>
  );
}

function Node({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px 30px',
        borderRadius: 999,
        border: `2px solid ${accent ? terra : ink}`,
        background: accent ? terra : surface,
        color: accent ? '#fff' : ink,
        fontFamily: display,
        fontSize: 34,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <span style={{ fontFamily: display, fontSize: 26, fontWeight: 700, color: terra }}>
        {label}
      </span>
      <span style={{ fontSize: 30, color: ink, lineHeight: 1 }}>───▶</span>
    </span>
  );
}

function Pull({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        borderLeft: `6px solid ${terra}`,
        background: surface,
        borderRadius: 12,
        padding: '28px 34px',
        fontFamily: serif,
        fontSize: 36,
        lineHeight: 1.5,
        color: ink,
      }}
    >
      {children}
    </div>
  );
}

const bodyP: CSSProperties = {
  fontFamily: serif,
  fontSize: 36,
  lineHeight: 1.62,
  color: ink,
  margin: 0,
  maxWidth: 1400,
};

// ───────────────────────────── 페이지 1 — 표지 / God loves me ─────────────────────────────
const P01_Cover: Page = () => (
  <div style={{ ...fill, display: 'flex' }}>
    <div
      style={{
        flex: '1 1 58%',
        padding: '120px 90px 120px 120px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      <span style={eyebrowStyle}>TKG 입문 · 목회자반 · 90분</span>
      <h1
        style={{
          fontFamily: display,
          fontSize: 132,
          fontWeight: 900,
          lineHeight: 1.02,
          letterSpacing: '-0.03em',
          margin: 0,
        }}
      >
        God <span style={{ color: terra }}>loves</span> me.
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <Node>하나님</Node>
        <Arrow label="사랑한다" />
        <Node>나</Node>
      </div>
      <div style={{ height: 1, background: ink, maxWidth: 760 }} />
      <p style={{ ...bodyP, fontSize: 38, color: muted }}>
        세 단어 안에 세계를 이해하는 구조가 들어 있다.
        <br />
        텍스트가 <b style={{ color: ink }}>지식의 지도</b>로 펼쳐지는 순간 — 읽기의 차원을 바꾸다.
      </p>
    </div>
    <div style={{ flex: '1 1 42%', position: 'relative', padding: '80px 120px 80px 0' }}>
      <ImagePlaceholder
        hint="오래된 신학 서적의 펼쳐진 양피지 페이지 위로, 별자리처럼 빛나는 지식 그래프의 노드와 엣지가 떠오르는 이미지. 딥네이비 배경에 골드·테라코타 빛. 고서와 현대 데이터의 결합, 시네마틱."
        width={760}
        height={920}
        style={{ width: '100%', height: '100%', borderRadius: 12, border: `1px solid ${line}` }}
      />
    </div>
  </div>
);

// ───────────────────────────── 페이지 2 — 오늘의 약속 ─────────────────────────────
const P02_Promise: Page = () => (
  <Shell eyebrow="여는 말" page={2}>
    <HeadingBar>오늘의 약속</HeadingBar>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, marginTop: 64 }}>
      {[
        ['①', '코딩 한 줄 몰라도 됩니다.'],
        ['②', "'온톨로지'라는 말, 오늘 처음이어도 됩니다."],
        ['③', '끝나면 — 당신의 본문이 설교 골격이 되어 손에 들립니다.'],
      ].map(([n, t]) => (
        <div key={n} style={{ display: 'flex', alignItems: 'baseline', gap: 28 }}>
          <span style={{ fontFamily: display, fontSize: 56, fontWeight: 800, color: terra }}>
            {n}
          </span>
          <span style={{ fontFamily: serif, fontSize: 44, lineHeight: 1.4 }}>{t}</span>
        </div>
      ))}
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 3 — 존재론의 뿌리 ─────────────────────────────
const P03_Aristotle: Page = () => (
  <Shell eyebrow="온톨로지란? ①  존재론에서 팔란티어까지" page={3}>
    <div style={{ display: 'flex', gap: 60, height: '100%', alignItems: 'center' }}>
      <div style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', gap: 40 }}>
        <HeadingBar>존재로서의 존재</HeadingBar>
        <p style={bodyP}>
          온톨로지(ontology)의 뿌리는 그리스 철학. 아리스토텔레스 『형이상학』은 묻는다 —
          <b> "있다는 것은 무엇인가?"</b> 개별 사물 말고, 존재 그 자체.
        </p>
        <Pull>존재론 = 무엇이 있는지, 그리고 그것들이 어떻게 관계 맺는지를 따지는 학문.</Pull>
      </div>
      <div style={{ flex: '1 1 40%' }}>
        <ImagePlaceholder
          hint="아리스토텔레스 대리석 흉상. 따뜻한 측광, 미색·아이보리 배경, 고전적이고 사색적인 분위기. 박물관 도록 느낌."
          width={620}
          height={680}
          style={{ width: '100%', height: 680, borderRadius: 12, border: `1px solid ${line}` }}
        />
      </div>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 4 — 정보과학·AI의 온톨로지 ─────────────────────────────
const P04_KG: Page = () => (
  <Shell eyebrow="온톨로지란? ②" page={4}>
    <HeadingBar>지식 그래프로 건너오다</HeadingBar>
    <p style={{ ...bodyP, marginTop: 56 }}>
      20세기에 이 단어가 컴퓨터과학으로 건너온다. 정의는 이렇게 바뀐다 —
      <b> "무엇이 존재하고(개념), 어떻게 연결되는가를 명시적으로 적어둔 것."</b>
    </p>
    <div
      style={{
        marginTop: 48,
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        background: surface,
        border: `1px solid ${line}`,
        borderRadius: 12,
        padding: '34px 40px',
      }}
    >
      <span style={{ fontFamily: display, fontSize: 32, fontWeight: 700 }}>🔎 "아인슈타인"</span>
      <span style={{ fontSize: 30, color: terra }}>───▶</span>
      <span style={{ fontFamily: serif, fontSize: 32, color: muted }}>
        생몰연도 · 논문 · 스승이 카드로 = <b style={{ color: ink }}>지식 그래프</b> = 점과 선의 망.
      </span>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 5 — 팔란티어 Ontology ─────────────────────────────
const P05_Palantir: Page = () => (
  <Shell eyebrow="온톨로지란? ③" page={5}>
    <div style={{ display: 'flex', gap: 60, height: '100%', alignItems: 'center' }}>
      <div style={{ flex: '1 1 56%', display: 'flex', flexDirection: 'column', gap: 38 }}>
        <HeadingBar>팔란티어의 Ontology</HeadingBar>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {['객체 (Object)', '관계 (Link)', '행동 (Action)'].map((t) => (
            <span
              key={t}
              style={{
                fontFamily: display,
                fontSize: 30,
                fontWeight: 700,
                padding: '14px 24px',
                border: `2px solid ${ink}`,
                borderRadius: 12,
                background: surface,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <p style={bodyP}>
          현실의 모든 것을 객체로 놓고, 관계로 잇고, 행동을 붙여 <b>현실의 디지털 쌍둥이</b>를
          만든다. 그 위에서 의사결정이 돈다.
        </p>
        <Pull>결국 또 — 노드와 엣지.</Pull>
      </div>
      <div style={{ flex: '1 1 44%' }}>
        <ImagePlaceholder
          hint="현실 세계(도시·공급망·조직)가 빛나는 노드-링크 네트워크의 디지털 트윈으로 변환되는 추상 시각화. 어두운 배경에 청록·테라코타 데이터 라인, 고급 SF UI 느낌."
          width={660}
          height={680}
          style={{ width: '100%', height: 680, borderRadius: 12, border: `1px solid ${line}` }}
        />
      </div>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 6 — 관통선 + 반전 ─────────────────────────────
const P06_Through: Page = () => (
  <Shell eyebrow="온톨로지란? ④  하나의 질문" page={6}>
    <h2
      style={{
        fontFamily: display,
        fontSize: 84,
        fontWeight: 900,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
        margin: 0,
      }}
    >
      무엇이 있고<span style={{ color: terra }}>(노드)</span>,
      <br />
      어떻게 엮이나<span style={{ color: terra }}>(엣지)</span>.
    </h2>
    <p style={{ ...bodyP, marginTop: 36 }}>
      아리스토텔레스부터 팔란티어까지 2,400년 — 같은 질문이다. 그런데 교회는 이걸 처음부터 해왔다.
    </p>
    <Pull>
      <b>신조와 교리 = 교회의 온톨로지.</b> 삼위일체 = 성부·성자·성령(노드)이 낳고·나오고·보내는
      관계의 지도. <b>목사님은 이미 평생 온톨로지를 다뤄오셨다</b> — 다만 종이 위에서.
    </Pull>
  </Shell>
);

// ───────────────────────────── 페이지 7 — 스키마 = 설계도 ─────────────────────────────
const P07_Schema: Page = () => (
  <Shell eyebrow="분석의 핵심" page={7}>
    <HeadingBar>스키마 = 설계도</HeadingBar>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 60 }}>
      {['해체', '분류', '재구성'].map((t, i) => (
        <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 24 }}>
          <span
            style={{
              fontFamily: display,
              fontSize: 48,
              fontWeight: 800,
              color: '#fff',
              background: terra,
              borderRadius: 12,
              padding: '18px 40px',
            }}
          >
            {t}
          </span>
          {i < 2 && <span style={{ fontSize: 44, color: ink }}>→</span>}
        </span>
      ))}
    </div>
    <p style={{ ...bodyP, marginTop: 56 }}>
      텍스트를 온톨로지로 분석하는 일의 핵심은 분석 틀, 곧 <b>스키마</b>다. 같은 본문이라도 설계도가
      빈약하면 빈약한 지도가, 정밀하면 정밀한 지도가 나온다.
    </p>
  </Shell>
);

// ───────────────────────────── 페이지 8 — 노드 vs 엣지, 승부처 ─────────────────────────────
const P08_Edge: Page = () => (
  <Shell eyebrow="노드 · 엣지 · 주객 구조" page={8}>
    <HeadingBar>진짜 승부는 엣지 분류</HeadingBar>
    <div style={{ display: 'flex', gap: 32, marginTop: 52 }}>
      {[
        ['노드 (명사 · 개념)', '하나님 · 죄 · 은혜 · 언약 · 교회', ink],
        ['엣지 (동사 · 관계)', '사랑한다 · 심판한다 · 택한다 · 용서한다', terra],
      ].map(([h, b, c]) => (
        <div
          key={h}
          style={{
            flex: 1,
            background: surface,
            border: `1px solid ${line}`,
            borderRadius: 12,
            borderTop: `6px solid ${c}`,
            padding: '30px 34px',
          }}
        >
          <div style={{ fontFamily: display, fontSize: 30, fontWeight: 800, color: c as string }}>
            {h}
          </div>
          <div style={{ fontFamily: serif, fontSize: 33, marginTop: 16, lineHeight: 1.5 }}>{b}</div>
        </div>
      ))}
    </div>
    <p style={{ ...bodyP, fontSize: 33, marginTop: 36 }}>
      이 동사의 분류가 곧 신학이다. 노드-엣지 구조엔 서양 인지논리의 DNA, <b>주객(主客) 구조</b>가
      박혀 있다 — 주체(하나님)가 객체(나)를 향해 <b>사랑한다</b>.
    </p>
  </Shell>
);

// ───────────────────────────── 페이지 8B — 노드·엣지의 어원 ─────────────────────────────
const P08b_Etymology: Page = () => (
  <Shell eyebrow="노드 · 엣지의 뿌리">
    <HeadingBar size={64}>노드와 엣지는 어디서 왔나 — 어원</HeadingBar>
    <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
      {[
        [
          '노드 (Node)',
          '라틴어 nodus = ‘매듭(knot)’ — 그물·끈이 교차해 묶이는 지점. 수학의 정점(Vertex)과 같은 개념이며, 컴퓨터과학·지식그래프에서 Node로 정착.',
        ],
        [
          '엣지 (Edge)',
          '고대 영어 ecg(모서리·날) → 라틴어 acies(칼날·선). 다면체에서 두 면이 만나는 ‘모서리’ — 오일러가 입체의 뼈대를 점·선 망으로 추상화하며 Edge로.',
        ],
      ].map(([h, b]) => (
        <div
          key={h}
          style={{
            flex: 1,
            background: surface,
            border: `1px solid ${line}`,
            borderRadius: 12,
            borderTop: `6px solid ${terra}`,
            padding: '28px 32px',
          }}
        >
          <div style={{ fontFamily: display, fontSize: 30, fontWeight: 800, color: terra }}>{h}</div>
          <div style={{ fontFamily: serif, fontSize: 29, marginTop: 14, lineHeight: 1.55 }}>{b}</div>
        </div>
      ))}
    </div>
    <Pull>
      <span style={{ fontSize: 32 }}>
        개념(엔티티)은 그물이 묶이는 <b>매듭 = 노드</b>, 관계는 기하학의 <b>모서리 = 엣지</b>. 둘이
        엮여 거대한 의미망(Semantic Network)이 된다.
      </span>
    </Pull>
  </Shell>
);

// ───────────────────────────── 페이지 9 — 14 카테고리 108 술어 ─────────────────────────────
const P09_108: Page = () => (
  <Shell eyebrow="TKG의 엣지 스키마" page={9}>
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 40 }}>
      <div style={{ fontFamily: display, fontSize: 150, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em' }}>
        14 <span style={{ color: muted, fontSize: 60 }}>카테고리</span> · 108{' '}
        <span style={{ color: terra }}>술어</span>
      </div>
      <p style={bodyP}>
        관계를 14개 범주, 108개 술어로 쪼개 분석한다.
        <br />
        <span style={{ color: muted }}>
          108 — 불교가 인생의 고(苦)를 108번뇌라 했듯, 우리는 신학적 관계를 108개로 번뇌하는 셈. 🙂
        </span>
      </p>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 10 — 통계가 말해주는 은혜 (막대) ─────────────────────────────
const CHART: [string, string, number][] = [
  ['구원론', 'soteriological', 13],
  ['중보·역할', 'functional', 11],
  ['인식론', 'epistemology', 11],
  ['참여', 'participation', 10],
  ['논증', 'argumentation', 10],
  ['비교신학', 'cross_scope', 9],
  ['언약', 'covenantal', 9],
  ['시간·인과', 'temporal', 8],
  ['삼위일체', 'trinitarian', 7],
  ['아포리아', 'aporetic', 6],
  ['명제', 'propositional', 5],
  ['부분-전체', 'mereology', 4],
  ['예표론', 'typology', 3],
  ['존재·동일성', 'ontological', 2],
];

const P10_Chart: Page = () => (
  <Shell eyebrow="정점 — 데이터가 증언한다" page={10}>
    <HeadingBar size={60}>통계가 말해주는 은혜</HeadingBar>
    <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {CHART.map(([ko, en, v]) => {
        const top = v === 13;
        const bottom = v === 2;
        const hot = top || bottom;
        return (
          <div key={en} style={{ display: 'flex', alignItems: 'center', gap: 16, height: 38 }}>
            <span
              style={{
                width: 190,
                fontFamily: display,
                fontSize: 24,
                fontWeight: hot ? 800 : 500,
                color: hot ? terra : ink,
                textAlign: 'right',
              }}
            >
              {ko}
            </span>
            <div style={{ flex: 1, background: '#EAE7DC', borderRadius: 4, height: 24 }}>
              <div
                style={{
                  width: `${(v / 13) * 100}%`,
                  height: '100%',
                  borderRadius: 4,
                  background: hot ? terra : '#B9B3A2',
                }}
              />
            </div>
            <span
              style={{
                width: 44,
                fontFamily: display,
                fontSize: 26,
                fontWeight: 800,
                color: hot ? terra : muted,
              }}
            >
              {v}
            </span>
            {top && <span style={{ fontSize: 22, color: terra, fontFamily: display }}>← 최다</span>}
            {bottom && <span style={{ fontSize: 22, color: terra, fontFamily: display }}>← 최소</span>}
            {!top && !bottom && <span style={{ width: 70 }} />}
          </div>
        );
      })}
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 11 — 6.5배 ─────────────────────────────
const P11_Grace: Page = () => (
  <Shell eyebrow="정점 — 은혜의 산술" page={11}>
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 44 }}>
      <div style={{ fontFamily: display, fontSize: 96, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
        구원론 <span style={{ color: terra }}>13</span> : 존재론 <span style={{ color: terra }}>2</span>
        <span style={{ fontSize: 64, color: muted }}>  ≈  6.5배</span>
      </div>
      <p style={{ ...bodyP, fontSize: 38 }}>
        하나님은 분석할 것 없는 신실한 단독 본질 → <b>술어 최소</b>.
        <br />
        인간은 존재의 세계에선 늘 실격, 구원은 다양하게 논의되어야 → <b>술어 최다</b>.
      </p>
      <Pull>108개 관계망을 다 따라가도, 종착지는 풍성한 <b>구원의 은혜</b>. 스키마 데이터가 그대로 증언한다.</Pull>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 12 — Author-Mind ─────────────────────────────
const P12_AuthorMind: Page = () => (
  <Shell eyebrow="킬러 특징 ①" page={12}>
    <HeadingBar>저자의 머릿속을 들여다본다</HeadingBar>
    <div style={{ display: 'flex', gap: 32, marginTop: 52 }}>
      <div style={{ flex: 1, border: `1px solid ${line}`, borderRadius: 12, padding: '28px 32px', background: surface }}>
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: muted }}>보통의 AI 요약</div>
        <div style={{ fontFamily: serif, fontSize: 33, marginTop: 14 }}>무엇을 결론지었나</div>
      </div>
      <div style={{ flex: 1.3, border: `2px solid ${terra}`, borderRadius: 12, padding: '28px 32px', background: '#fff' }}>
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: terra }}>TKG (저자정신)</div>
        <div style={{ fontFamily: serif, fontSize: 33, marginTop: 14, lineHeight: 1.5 }}>
          <b>어떻게</b> 거기에 도달했나 — 질문 → 전제 → 반론 → 목소리
        </div>
      </div>
    </div>
    <Pull>
      <span style={{ fontSize: 34 }}>
        온톨로지 분석 = 저자의 <b>사유 운동</b>을 복원하는 일. '무엇을'이 아니라 '어떻게'를 보면 설교가
        깊어진다.
      </span>
    </Pull>
  </Shell>
);

// ───────────────────────────── 페이지 13 — 아포리아 ─────────────────────────────
const P13_Aporia: Page = () => (
  <Shell eyebrow="킬러 특징 ②" page={13}>
    <HeadingBar size={60}>긴장을 해소하지 않고 보존한다</HeadingBar>
    <p style={{ ...bodyP, fontSize: 33, marginTop: 36 }}>
      삼위일체 · 성육신 · 칭의 = 풀어야 할 <b>문제</b>가 아니라 지켜야 할 <b>긴장</b>. TKG는 이 역설을
      1급 노드로 승격해, 양 극과 '무너뜨리면 무엇을 잃는지'까지 기록한다.
    </p>
    <div
      style={{
        marginTop: 32,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        background: surface,
        border: `1px solid ${line}`,
        borderRadius: 12,
        padding: '28px 34px',
      }}
    >
      <div style={{ fontFamily: display, fontSize: 27, fontWeight: 800, color: terra, width: 230 }}>
        아모스 1장<br />‘예언적 연합’
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontFamily: serif, fontSize: 30 }}>
        <span>극A · 신적 기원<br /><span style={{ color: muted, fontSize: 25 }}>사자의 포효처럼</span></span>
        <span style={{ fontSize: 38, color: terra }}>⇆</span>
        <span>극B · 인간 매개<br /><span style={{ color: muted, fontSize: 25 }}>아모스를 통해</span></span>
      </div>
    </div>
    <p style={{ ...bodyP, fontSize: 30, marginTop: 26, color: muted }}>
      한쪽만 강조하면 꼭두각시(기계적 영감)거나 들러리(인간의 투사) — 둘 다 지켜야 신비가 산다.
    </p>
  </Shell>
);

// ───────────────────────────── 페이지 14 — Gemini 키 발급 ─────────────────────────────
const P14_Key: Page = () => (
  <Shell eyebrow="★ 설교 준비 · 사전 준비" page={14}>
    <HeadingBar>5분이면 끝나는 키 발급</HeadingBar>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 36 }}>
      {[
        'aistudio.google.com 접속 → Google 로그인',
        'Get API key (API 키 가져오기) 클릭',
        'Create API key (키 만들기)',
        '생성된 키(AIza…) 복사',
        'thkg.app 의 API 키 칸에 붙여넣기 · 모델 = Gemini Flash-Lite',
      ].map((t, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
          <span style={{ fontFamily: display, fontSize: 34, fontWeight: 800, color: terra, width: 44 }}>
            {i + 1}
          </span>
          <span style={{ fontFamily: serif, fontSize: 32, lineHeight: 1.4 }}>{t}</span>
        </div>
      ))}
    </div>
    <Pull>
      <span style={{ fontSize: 32 }}>
        <b>"엔진은 판사, LLM은 번역기."</b> 키는 비밀번호 — 서버에 저장·기록하지 않고 <b>내 브라우저에만</b>.
        비용은 본인 키로 커피값 이하.
      </span>
    </Pull>
  </Shell>
);

// ───────────────────────────── 페이지 15 — 렌즈 18종 ─────────────────────────────
const P15_Lens: Page = () => (
  <Shell eyebrow="★ 설교 준비 · 라이브 thkg.app" page={15}>
    <HeadingBar size={64}>같은 본문, 다른 가중치 — 렌즈 18종</HeadingBar>
    <div style={{ display: 'flex', gap: 28, marginTop: 40 }}>
      {[
        ['전통 9', '개혁 · 루터 · 가톨릭 · 정교회 · 성공회 · 웨슬리 · 오순절 · 재세례파 · 공의회'],
        ['방법 9', '학술 · 변증법 · 역사 · 위상 · 논증 · 목회 · 예전 · 해방 · 예언자'],
      ].map(([h, b]) => (
        <div key={h} style={{ flex: 1, background: surface, border: `1px solid ${line}`, borderRadius: 12, padding: '26px 30px' }}>
          <div style={{ fontFamily: display, fontSize: 30, fontWeight: 800, color: terra }}>{h}</div>
          <div style={{ fontFamily: serif, fontSize: 30, marginTop: 16, lineHeight: 1.55 }}>{b}</div>
        </div>
      ))}
    </div>
    <Pull>
      <span style={{ fontSize: 32 }}>
        데이터를 바꾸지 않는다 — <b>다른 가중치</b>를 줄 뿐. 왜 그렇게 읽히는지가 <b>투명</b>하다.
        블랙박스 요약이 아니다.
      </span>
    </Pull>
  </Shell>
);

// ───────────────────────────── 페이지 16 — 한 번 분석, N개 산출 ─────────────────────────────
const FANOUT = ['설교문', '성경공부', '묵상 · QT', '슬라이드', '카드뉴스', '뉴스레터', '쇼츠 대본'];
const P16_Reuse: Page = () => (
  <Shell eyebrow="★ 설교 준비 · 킬러 메시지" page={16}>
    <HeadingBar size={64}>한 번 분석, 한 주 콘텐츠</HeadingBar>
    <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 44 }}>
      <div
        style={{
          fontFamily: display,
          fontSize: 30,
          fontWeight: 800,
          color: '#fff',
          background: ink,
          borderRadius: 12,
          padding: '24px 28px',
          lineHeight: 1.3,
          flex: '0 0 auto',
          maxWidth: 320,
        }}
      >
        본문 1단락
        <br />→ 온톨로지 1회
      </div>
      <span style={{ fontSize: 44, color: terra }}>───▶</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, flex: 1 }}>
        {FANOUT.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: display,
              fontSize: 28,
              fontWeight: 700,
              border: `2px solid ${terra}`,
              color: terra,
              borderRadius: 999,
              padding: '12px 24px',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
    <Pull>분석은 한 번, 콘텐츠는 한 주 내내. <b>목사님의 목요일 밤이 바뀐다.</b></Pull>
  </Shell>
);

// ───────────────────────────── 페이지 17 — 연구의 지평 진입 ─────────────────────────────
const P17_ResearchOpen: Page = () => (
  <Shell eyebrow="연구의 지평" page={17}>
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 40 }}>
      <h2 style={{ fontFamily: display, fontSize: 80, fontWeight: 900, lineHeight: 1.12, letterSpacing: '-0.02em', margin: 0 }}>
        분석은 시작일 뿐 —<br />그 위에서 <span style={{ color: terra }}>연구</span>가 열린다
      </h2>
      <p style={bodyP}>
        thkg.app의 <b>연구</b> 탭은 — 다시 <b>키 없이</b> — 다리 개념 · 숨은 관계 · 가설 · 상호텍스트를
        돌려준다. 포스터가 약속한 ‘AI 리서치 파트너’가 이것.
      </p>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 18 — 연구 도구 묶음 ─────────────────────────────
const P18_ResearchTools: Page = () => (
  <Shell eyebrow="연구의 지평" page={18}>
    <HeadingBar>온톨로지가 여는 연구</HeadingBar>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 44 }}>
      {[
        ['개념의 통시적 추적', "'성전' · '칭의'가 여러 본문을 거치며 발전하는 체인"],
        ['아포리아 미러링', '서로 다른 영역의 긴장이 같은 구조임을 발견'],
        ['논증 추적', '전제→결론의 운동 · 숨은 전제 · 반론의 사슬'],
        ['중심성 · 교량 분석', '어떤 개념이 허브이고 어떤 게 다리인가'],
        ['교파 간 비교', '같은 교리를 전통별로 나란히 대화·비교'],
        ['RDF / SPARQL 내보내기', '학술 도구 · 링크드 데이터로 연결'],
      ].map(([h, b]) => (
        <div key={h} style={{ background: surface, border: `1px solid ${line}`, borderRadius: 12, padding: '22px 26px' }}>
          <div style={{ fontFamily: display, fontSize: 27, fontWeight: 800, color: terra }}>{h}</div>
          <div style={{ fontFamily: serif, fontSize: 26, marginTop: 12, lineHeight: 1.5, color: ink }}>{b}</div>
        </div>
      ))}
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 19 — 출처추적 결정타 ─────────────────────────────
const P19_Grounding: Page = () => (
  <Shell eyebrow="연구의 지평 · 결정타" page={19}>
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 40 }}>
      <h2 style={{ fontFamily: display, fontSize: 76, fontWeight: 900, lineHeight: 1.14, letterSpacing: '-0.02em', margin: 0 }}>
        모든 주장에 <span style={{ color: terra }}>출처</span>가 달린다.<br />그래서 ‘연구’가 된다.
      </h2>
      <p style={bodyP}>
        환각 절대 금지 + grounding → <b>재현 가능 · 검증 가능</b>. 같은 본문, 같은 렌즈면 같은 분석이
        나온다.
      </p>
      <Pull>‘은혜로운 느낌’이 아니라 <b>‘검증되는 구조’</b> — 설교와 연구를 단단하게 만든다.</Pull>
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 20 — 5대 가치 ─────────────────────────────
const VALUES: [string, string][] = [
  ['Hybrid BFO', '존재(Continuant) / 사건(Occurrent)만 구분하는 가벼운 상위 틀'],
  ['논증 중심', '사실 나열이 아니라 주장 + 근거의 논증적 깊이를 구조화'],
  ['구조화된 아포리아', '신학적 역설을 해소하지 않고 1급 노드로 보존'],
  ['에이전트-네이티브', '사람은 설계, AI가 읽고 풍성하게 한다'],
  ['저자정신', '결론이 아니라 저자의 사유 운동을 복원'],
];
const P20_Values: Page = () => (
  <Shell eyebrow="종합" page={20}>
    <HeadingBar>TKG의 5대 가치</HeadingBar>
    <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column' }}>
      {VALUES.map(([h, b], i) => (
        <div
          key={h}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 28,
            padding: '20px 4px',
            borderTop: i === 0 ? 'none' : `1px solid ${line}`,
          }}
        >
          <span style={{ fontFamily: display, fontSize: 30, fontWeight: 800, color: terra, width: 360 }}>
            {h}
          </span>
          <span style={{ fontFamily: serif, fontSize: 31, lineHeight: 1.4 }}>{b}</span>
        </div>
      ))}
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 21 — 킬러 기능 ─────────────────────────────
const KILLERS: [string, string][] = [
  ['무가입 · BYOK 웹앱', '카톡 쓸 줄 알면 끝. 키는 내 브라우저에만'],
  ['키 0원 분석 · 리서치', '돈 들이기 전에 충분히 체험'],
  ['렌즈 18종', '같은 본문을 내 교파/관점으로 재조명'],
  ['프레임워크 32종 (공개 4)', "설교·성경공부·묵상·칼럼… '무엇을 만들까'"],
  ['설교 10유형 + 자동 융합', '본문에 맞는 설교 꼴을 엔진이 추천·조립'],
  ['한 번 분석, N개 산출', '한 주 콘텐츠가 한 본문에서'],
  ['출처추적 (OKF grounding)', '환각 아님 — 반박당하지 않는 설교'],
];
const P21_Killers: Page = () => (
  <Shell eyebrow="종합" page={21}>
    <HeadingBar size={64}>킬러 기능 한눈에</HeadingBar>
    <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column' }}>
      {KILLERS.map(([h, b], i) => (
        <div
          key={h}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 24,
            padding: '15px 4px',
            borderTop: i === 0 ? 'none' : `1px solid ${line}`,
          }}
        >
          <span style={{ fontFamily: display, fontSize: 27, fontWeight: 800, width: 440 }}>{h}</span>
          <span style={{ fontFamily: serif, fontSize: 27, color: muted, lineHeight: 1.35 }}>{b}</span>
        </div>
      ))}
    </div>
  </Shell>
);

// ───────────────────────────── 페이지 22 — CTA ─────────────────────────────
const P22_CTA: Page = () => (
  <div
    style={{
      ...fill,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 130px',
      gap: 44,
    }}
  >
    <span style={eyebrowStyle}>지금 바로</span>
    <div style={{ fontFamily: display, fontSize: 150, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1 }}>
      www.<span style={{ color: terra }}>thkg</span>.app
    </div>
    <p style={{ ...bodyP, fontSize: 44 }}>오늘, 키 없이 <b>아모스 3장</b>부터 열어보세요.</p>
    <div style={{ height: 1, background: ink, maxWidth: 820 }} />
    <p style={{ ...bodyP, fontSize: 36, color: muted }}>
      필요한 건 코딩도, 온톨로지 학위도 아닙니다 — 본문 한 단락과 여는 마음 하나.
    </p>
  </div>
);

export const meta: SlideMeta = {
  title: '읽기의 차원을 바꾸다 — TKG 입문 (목회자반)',
};

export const notes: (string | undefined)[] = [
  // 1 표지 / God loves me
  '▶ "세 단어입니다. 신학교 1학년도 아는 문장이죠. 그런데 이 문장 안에는 세계를 이해하는 구조가 통째로 들어 있습니다. 같이 분해해 볼까요?" — 하나님●(노드)—사랑한다(엣지)→●나. 점이 모이고 선이 엮이면 지도가 된다. 🗒️ 아직 TKG라는 이름은 말하지 않는다(경험 먼저). 기계치/온톨로지 불안을 곧 해체한다고 예고.',
  // 2 오늘의 약속
  "▶ 두 불안을 먼저 해체. \"저는 기계치예요\" → \"오늘 쓰는 건 웹사이트 하나, 카톡 쓰실 줄 알면 충분합니다.\" \"온톨로지요? 철학 아닌가요?\" → \"맞습니다. 그게 좋은 소식입니다 — 다음 10분이면 왜 목사님이 이미 온톨로지 전문가인지 아시게 됩니다.\"",
  // 3 존재론의 뿌리
  '▶ 온톨로지의 뿌리는 그리스 철학. 아리스토텔레스 『형이상학』 — "있다는 것은 무엇인가?" 🗒️ 날짜·인명 트리비아는 생략(청중은 목회자). 핵심 한 줄만: 존재론 = 무엇이 있고, 어떻게 관계 맺는지.',
  // 4 지식 그래프
  '▶ 20세기, 이 단어가 컴퓨터과학으로 건너온다 — "무엇이 존재하고(개념), 어떻게 연결되는가." 구글 "아인슈타인" 검색 카드 = 지식 그래프 = 점과 선의 망.',
  // 5 팔란티어
  '▶ 세계에서 가장 비싼 소프트웨어 회사 중 하나인 팔란티어는 핵심 기술을 아예 "Ontology"라 부른다. 객체+관계+행동 = 현실의 디지털 쌍둥이. 결국 또 노드와 엣지.',
  // 6 관통선 + 반전
  '▶ 2,400년 같은 질문 — 무엇이 있고, 어떻게 엮이나. 그런데 교회는 처음부터 이걸 해왔다. 신조와 교리 = 교회의 온톨로지. 목사님은 이미 평생 온톨로지를 다뤄오셨다 — 종이 위에서. 🗒️ 여기서 처음으로 도구 이름 공개: "그 지도를 살아 움직이게 하는 도구가 오늘의 주인공, TKG입니다." (박수 포인트)',
  // 7 스키마
  '▶ 분석의 핵심은 분석 틀, 곧 스키마 — 텍스트를 해체·분류·재구성하는 설계도. 설계도가 빈약하면 빈약한 지도, 정밀하면 정밀한 지도.',
  // 8 노드 vs 엣지
  '▶ 노드는 쉽다(명사). 진짜 승부는 엣지(동사)를 어떻게 분류하느냐. 사랑한다/심판한다/택한다/용서한다 — 이 동사의 분류가 곧 신학. 🗒️ 주객 구조: 노드-엣지엔 서양 인지논리의 DNA가 박혀 있다(주체→객체). 분석을 가능케 하는 동시에 한계(서구 편향)이기도 함을 한 문장만 흘리면 신뢰↑.',
  // 8B 노드·엣지 어원
  '▶ 이 두 단어는 수학 그래프 이론·기하학에서 왔다. 노드=라틴어 nodus(매듭), 정점(Vertex)과 같은 개념. 엣지=고대영어 ecg→라틴어 acies, 다면체의 모서리를 오일러가 점-선 망으로 추상화. 🗒️ 요약: 개념=매듭(노드), 관계=모서리(엣지) → 의미망(Semantic Network).',
  // 9 14×108
  '▶ 제가 애정하는 이 스키마는 관계를 14 카테고리, 108 술어로 쪼갠다. 🗒️ "108 — 불교가 인생의 고를 108번뇌라 했는데, 우리는 신학적 관계를 108개로 번뇌하는 셈입니다." (가벼운 웃음 한 박자 후 정점으로)',
  // 10 막대그래프
  '▶ (천천히) 여기서 통계가 은혜를 설교합니다. 최다 = 구원론 13. 최소 = 존재·동일성 단 2 (equivalent_to, same_essence_as=호모우시오스). 🗒️ 멈춤(pause)을 둔다. 다음 장에서 6.5배로 정점.',
  // 11 6.5배
  '▶ (정점) 6.5배. 하나님은 분석할 것 없는 신실한 단독 본질 → 술어 최소. 인간은 존재의 세계에선 실격, 구원은 다양하게 논의되어야 → 술어 최다. 108개 관계망의 종착지는 풍성한 구원의 은혜 — 스키마 데이터가 증언한다. 🗒️ 강의의 영적 정점. 두 번 멈춘다. (보강: 구원론13+언약9+참여10=32가 메마른 존재2를 압도.)',
  // 12 Author-Mind
  '▶ 요약은 "무엇을 결론지었나"만 뽑는다. TKG는 "어떻게 거기에 도달했나"(질문→전제→반론→목소리)를 복원한다. 신학 텍스트 온톨로지 분석 = 저자의 머릿속을 들여다보는 일. 🗒️ TKG는 본문에 없는 관계를 지어내지 않는다(Zero-Hallucination, 보이는 대로만).',
  // 13 아포리아
  '▶ 가장 중요한 개념은 대개 역설(아포리아). 삼위일체·성육신·칭의 — 한쪽으로 정리하면 이단. TKG는 1급 노드로 보존(양 극 + 무엇을 잃는지). 예: 아모스 1장 예언적 연합(신적 기원↔인간 매개). 🗒️ 목회 함의: 우리는 역설을 납작하게 만들려는 유혹을 받는다. TKG는 그 긴장을 눈에 보이게 지켜준다 — 역설을 역설로 설교.',
  // 14 Gemini 키
  '▶ 목요일 밤, 빈 화면의 공포 — 오늘 30분 만에 채운다. 🖥️ 라이브 시작 전 키 발급(미리 발급해 두는 게 안전). 안심 3종: 키=비밀번호(재발급 가능)/서버 무저장·내 브라우저만/본인 키로 소액. 🗒️ "엔진은 판사, LLM은 번역기" — 분석·추천은 공짜 결정론 엔진, 키는 번역·작성에만.',
  // 15 렌즈
  '▶ 🖥️ thkg.app 라이브: ① 샘플 "아모스 3장(키 불필요)" → 분석 시작 → 그래프가 펼쳐짐(여기까지 0원). ② 렌즈 개혁주의 → 목회로 바꿔 강조 이동. 데이터는 그대로, 가중치만. 18가지 관점. 왜 그렇게 읽히는지가 투명 — 블랙박스가 아니다.',
  // 16 N개 산출
  '▶ 🖥️ 라이브 클라이맥스: 직접 해보기 → 이번 주 본문 붙여넣기 → 모델 Gemini Flash-Lite + 키 → 분석 → 렌즈 → 프레임워크=설교문 → 산출물 생성 → 다운로드. frontmatter의 grounding(어떤 근거에서 왔는지) 펼쳐 보이며 "환각 아님". 🗒️ 한 번 분석해두면 설교·성경공부·묵상·슬라이드·카드뉴스·뉴스레터로 재사용. 비용 감각은 리허설에서 본인 키로 확인해 멘트 보정(과장 금지).',
  // 17 연구 진입
  '▶ 분석은 시작일 뿐. thkg.app 연구 탭은 키 없이 다리 개념·숨은 관계·가설·상호텍스트를 돌려준다(엔튀메메=본문에 암시된 전제 드러내기). 🗒️ 휘발성 추론 — 지어내기가 아니라 이미 있는 점들 사이의 가능한 선을 비춰주는 것.',
  // 18 연구 도구
  '▶ 설교를 넘어선 연구 능력: 개념의 통시 추적 · 아포리아 미러링 · 논증 추적(숨은 전제·반론 사슬) · 중심성/교량 · 교파 간 비교 · RDF/SPARQL 내보내기. 🗒️ 학구적 청중에겐 RDF/SPARQL·통시 추적이 강하게 어필.',
  // 19 출처추적
  '▶ 여기서 다른 "AI 놀이"와 결정적으로 갈린다. 환각 금지 + grounding → 재현·검증 가능. 같은 본문·같은 렌즈 = 같은 분석. "은혜로운 느낌"이 아니라 "검증되는 구조". 🗒️ 일반 목회자에겐 "출처가 달려 반박당하지 않는 설교"로 번역해 전달.',
  // 20 5대 가치
  '▶ 종합 — 5대 가치: Hybrid BFO / 논증 중심 / 구조화된 아포리아 / 에이전트-네이티브 / 저자정신.',
  // 21 킬러 기능
  '▶ 킬러 기능 요약. 🗒️ 주간 워크플로우로 닫기: 월=온톨로지 빌드, 화=렌즈·연구, 수=설교문 골격→다듬기, 목=성경공부·묵상·카드뉴스, 금=설교 완성. 빈 화면의 공포 대신 지도를 따라 걷는 한 주.',
  // 22 CTA
  '▶ 코딩도, 온톨로지 학위도 필요 없습니다. 필요한 건 본문 한 단락과 여는 마음 하나. 읽기의 차원이 바뀌는 자리에 함께해 주셔서 감사합니다. 🗒️ Q&A로 자연스럽게(부록 A 대비). 자료: USER_GUIDE.md(3분 워크플로우).',
];

export default [
  P01_Cover,
  P02_Promise,
  P03_Aristotle,
  P04_KG,
  P05_Palantir,
  P06_Through,
  P07_Schema,
  P08_Edge,
  P08b_Etymology,
  P09_108,
  P10_Chart,
  P11_Grace,
  P12_AuthorMind,
  P13_Aporia,
  P14_Key,
  P15_Lens,
  P16_Reuse,
  P17_ResearchOpen,
  P18_ResearchTools,
  P19_Grounding,
  P20_Values,
  P21_Killers,
  P22_CTA,
] satisfies Page[];
