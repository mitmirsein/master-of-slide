import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// ──────────────────────────────────────────────────────────────────────────
// 목회자와 AI: AI를 대하는 태도와 Gemini Notebook으로 스마트 목회비서 구축하기
// 테마: Warm Paper & Terracotta (따뜻한 미색 양피지 · 테라코타 · 세이지 그린)
// ──────────────────────────────────────────────────────────────────────────

export const design: DesignSystem = {
  palette: {
    bg: '#FAF8F3', // warm cream paper
    text: '#1F1D1A', // deep charcoal ink
    accent: '#C86432', // warm terracotta
  },
  fonts: {
    display: '"Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", system-ui, sans-serif',
    body: '"Noto Serif KR", "Nanum Myeongjo", "Apple SD Gothic Neo", serif',
  },
  typeScale: { hero: 104, body: 32 },
  radius: 16,
};

const paper = 'var(--osd-bg)';
const ink = 'var(--osd-text)';
const terra = 'var(--osd-accent)';
const green = '#2D6A4F';
const cardBg = '#FFFFFF';
const subtleBg = '#F3EFE6';
const borderCol = '#E5DFD1';
const muted = '#706A5E';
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
  fontSize: 22,
  fontWeight: 700,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: terra,
};

function Shell({
  children,
  eyebrow,
  title,
  page,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  page?: number;
}) {
  return (
    <div style={fill}>
      {/* Top Header */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 100,
          right: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1.5px solid ${borderCol}`,
          paddingBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={eyebrowStyle}>{eyebrow}</span>
          <span style={{ color: borderCol }}>|</span>
          <span style={{ fontFamily: display, fontSize: 22, fontWeight: 600, color: muted }}>
            {title}
          </span>
        </div>
        <div
          style={{
            fontFamily: display,
            fontSize: 20,
            letterSpacing: '0.15em',
            color: muted,
            fontWeight: 600,
          }}
        >
          {page ? `0${page} / 08` : '목회자 AI 특강'}
        </div>
      </div>

      {/* Main Content Body */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 100,
          right: 100,
          bottom: 60,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 1: Cover (타이틀)
// ──────────────────────────────────────────────────────────────────────────
const Slide1Cover: Page = () => (
  <div
    style={{
      ...fill,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 120px',
    }}
  >
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        background: '#F0ECE1',
        border: `1.5px solid ${borderCol}`,
        borderRadius: 30,
        padding: '10px 24px',
        width: 'fit-content',
        marginBottom: 32,
      }}
    >
      <span style={{ fontSize: 20 }}>🌱</span>
      <span
        style={{
          fontFamily: display,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: '0.15em',
          color: terra,
        }}
      >
        PASTORAL AI WORKSHOP · GEMINI NOTEBOOK
      </span>
    </div>

    <h1
      style={{
        fontFamily: display,
        fontSize: 78,
        fontWeight: 800,
        lineHeight: 1.2,
        margin: '0 0 28px 0',
        letterSpacing: '-0.02em',
        color: ink,
      }}
    >
      목회자와 AI:<br />
      <span style={{ color: terra }}>AI를 대하는 태도</span>와 <span style={{ color: green }}>Gemini Notebook</span>으로<br />
      스마트 목회비서 구축하기
    </h1>

    <p
      style={{
        fontFamily: serif,
        fontSize: 34,
        color: '#4A463D',
        lineHeight: 1.55,
        margin: '0 0 44px 0',
        maxWidth: 1400,
      }}
    >
      나의 <b>거친 묵상(씨앗)</b>에 최고의 주석과 AI가 물을 주는 스마트 목회비서
    </p>

    <div
      style={{
        display: 'flex',
        gap: 24,
        alignItems: 'center',
        padding: '20px 32px',
        background: cardBg,
        border: `1.5px solid ${borderCol}`,
        borderRadius: 16,
        maxWidth: 1250,
      }}
    >
      <span style={{ fontSize: 32 }}>📖</span>
      <div style={{ fontFamily: serif, fontSize: 24, color: muted, lineHeight: 1.5 }}>
        <b style={{ color: ink }}>"나는 심었고 아볼로는 물을 주었으되 오직 하나님께서 자라나게 하셨나니"</b>
        <span style={{ marginLeft: 16, color: terra, fontWeight: 600 }}>(고전 3:6 & 요 15:1)</span>
      </div>
    </div>
  </div>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 2: 설교 준비의 현실적 한계 (Hooking 1)
// ──────────────────────────────────────────────────────────────────────────
const Slide2Bottlenecks: Page = () => (
  <Shell eyebrow="PROBLEM" title="설교 준비의 현실적 한계" page={2}>
    <div style={{ marginBottom: 36 }}>
      <h2
        style={{
          fontFamily: display,
          fontSize: 64,
          fontWeight: 800,
          margin: '0 0 12px 0',
          lineHeight: 1.2,
        }}
      >
        "목사님, 지금까지 <span style={{ color: terra }}>설교 준비</span> 어떻게 해오셨습니까?"
      </h2>
      <p style={{ fontFamily: display, fontSize: 26, color: muted, margin: 0 }}>
        매주 강단에 서기까지 목회자가 마주하는 피할 수 없는 3대 병목
      </p>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28 }}>
      {/* Card 1 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 16,
          padding: '36px 32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 16 }}>📚</div>
        <div style={{ fontFamily: display, fontSize: 30, fontWeight: 700, color: terra, marginBottom: 12 }}>
          1. 주석의 벽
        </div>
        <div style={{ fontFamily: display, fontSize: 22, color: muted, marginBottom: 16, fontWeight: 600 }}>
          지식과 언어의 한계
        </div>
        <p style={{ fontFamily: serif, fontSize: 24, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          좋은 학술 주석을 펼쳐도 난해한 전문 용어와 외국어로 인해 당장 이번 주 강단에서 선포할 <b>생명의 양식</b>으로 전환하기 어렵습니다.
        </p>
      </div>

      {/* Card 2 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 16,
          padding: '36px 32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 16 }}>💧</div>
        <div style={{ fontFamily: display, fontSize: 30, fontWeight: 700, color: terra, marginBottom: 12 }}>
          2. 적용의 갈증
        </div>
        <div style={{ fontFamily: display, fontSize: 22, color: muted, marginBottom: 16, fontWeight: 600 }}>
          깊이와 공감의 부재
        </div>
        <p style={{ fontFamily: serif, fontSize: 24, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          쉬운 적용 주석은 신학적 뿌리가 얕고, 남의 예화는 내 체험과 멀어 공허합니다. 좋은 말을 덧붙여도 공허함은 해결되지 않습니다.
        </p>
      </div>

      {/* Card 3 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 16,
          padding: '36px 32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 16 }}>⏳</div>
        <div style={{ fontFamily: display, fontSize: 30, fontWeight: 700, color: terra, marginBottom: 12 }}>
          3. 시간과 역량의 한계
        </div>
        <div style={{ fontFamily: display, fontSize: 22, color: muted, marginBottom: 16, fontWeight: 600 }}>
          목양 일정과 체력의 한계
        </div>
        <p style={{ fontFamily: serif, fontSize: 24, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          원어 사전과 문법을 깊이 파고들자니 심방과 목양에 쫓겨 시간이 턱없이 부족하고, 매주 반복되는 일정 속에 소진됩니다.
        </p>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 3: 설교의 민낯과 커뮤니케이션 (Hooking 2)
// ──────────────────────────────────────────────────────────────────────────
const Slide3Essence: Page = () => (
  <Shell eyebrow="ESSENCE" title="설교의 민낯과 커뮤니케이션" page={3}>
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 48, alignItems: 'center' }}>
      <div>
        <div
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#FCEBE3',
            color: terra,
            fontFamily: display,
            fontWeight: 700,
            fontSize: 20,
            borderRadius: 8,
            marginBottom: 20,
          }}
        >
          설교의 본질에 대한 냉정한 직시
        </div>
        <h2
          style={{
            fontFamily: display,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.25,
            margin: '0 0 28px 0',
          }}
        >
          영적인 부분을 걷어내면,<br />
          설교는 <span style={{ color: terra }}>치열한 설득의 현장</span>입니다.
        </h2>
        <div
          style={{
            background: cardBg,
            borderLeft: `6px solid ${terra}`,
            border: `1.5px solid ${borderCol}`,
            borderLeftWidth: 6,
            borderRadius: '0 16px 16px 0',
            padding: '28px 32px',
            marginBottom: 24,
          }}
        >
          <p
            style={{
              fontFamily: serif,
              fontSize: 28,
              lineHeight: 1.6,
              color: ink,
              margin: 0,
              fontWeight: 600,
            }}
          >
            "설교는 매주 20~30분간 회중의 지성과 감성을 진리로 설득해야 하는 치열한 커뮤니케이션 현장입니다."
          </p>
        </div>
        <p style={{ fontFamily: display, fontSize: 24, color: muted, lineHeight: 1.55, margin: 0 }}>
          영적 감동은 목회자의 <b>설득력 있는 논리</b>와 <b>진실한 언어</b>라는 그릇 위에 임합니다.
        </p>
      </div>

      {/* Right Infographic Card */}
      <div
        style={{
          background: subtleBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 24,
          padding: '44px 36px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: display,
            fontSize: 76,
            fontWeight: 900,
            color: terra,
            letterSpacing: '0.05em',
            marginBottom: 8,
          }}
        >
          25 : 00
        </div>
        <div style={{ fontFamily: display, fontSize: 22, fontWeight: 700, color: muted, marginBottom: 28 }}>
          주일 강단에 주어지는 단 한 번의 기회
        </div>
        <div
          style={{
            background: cardBg,
            borderRadius: 14,
            padding: '20px 24px',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: '#D9534F', fontSize: 20 }}>✕</span>
            <span style={{ fontFamily: display, fontSize: 21, color: muted }}>빈약한 논리와 급조된 묵상</span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: '#D9534F', fontSize: 20 }}>✕</span>
            <span style={{ fontFamily: display, fontSize: 21, color: muted }}>출처 불명의 남의 예화 짜깁기</span>
          </div>
          <div style={{ height: 1, background: borderCol, margin: '4px 0' }}></div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: green, fontSize: 20 }}>✓</span>
            <span style={{ fontFamily: display, fontSize: 22, fontWeight: 700, color: green }}>
              깊은 본문 주해 + 치밀한 설득의 뼈대
            </span>
          </div>
        </div>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 4: AI에 대한 목회자의 3대 태도 (Attitude)
// ──────────────────────────────────────────────────────────────────────────
const Slide4Attitude: Page = () => (
  <Shell eyebrow="ATTITUDE" title="AI를 대하는 목회자의 3대 태도" page={4}>
    <div style={{ marginBottom: 32 }}>
      <h2
        style={{
          fontFamily: display,
          fontSize: 60,
          fontWeight: 800,
          margin: '0 0 8px 0',
        }}
      >
        AI 시대를 살아가는 <span style={{ color: terra }}>3대 태도 공식</span>
      </h2>
      <p style={{ fontFamily: display, fontSize: 24, color: muted, margin: 0 }}>
        도구는 매달 바뀌지만, 목회자의 본질적 태도는 영원합니다.
      </p>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
      {/* 1. AI = 전기 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 20,
          padding: '36px 30px',
        }}
      >
        <div
          style={{
            fontFamily: display,
            fontSize: 22,
            fontWeight: 800,
            color: '#B8860B',
            background: '#FEF9E7',
            padding: '4px 14px',
            borderRadius: 20,
            width: 'fit-content',
            marginBottom: 16,
          }}
        >
          공식 01
        </div>
        <div style={{ fontFamily: display, fontSize: 34, fontWeight: 800, color: ink, marginBottom: 12 }}>
          AI = 전기
        </div>
        <div style={{ fontFamily: display, fontSize: 22, fontWeight: 700, color: muted, marginBottom: 16 }}>
          피할 수 없는 기본 인프라
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          AI는 쓸 것인가 말 것인가의 선택지가 아닙니다. 모든 사회·지식 인프라 밑바닥에 흐르는 <b>시대의 기본 동력</b>입니다.
        </p>
      </div>

      {/* 2. 목회자 = 오케스트레이터 */}
      <div
        style={{
          background: cardBg,
          border: `2px solid ${terra}`,
          borderRadius: 20,
          padding: '36px 30px',
          boxShadow: '0 8px 24px rgba(200,100,50,0.08)',
        }}
      >
        <div
          style={{
            fontFamily: display,
            fontSize: 22,
            fontWeight: 800,
            color: terra,
            background: '#FCEBE3',
            padding: '4px 14px',
            borderRadius: 20,
            width: 'fit-content',
            marginBottom: 16,
          }}
        >
          공식 02 · 핵심
        </div>
        <div style={{ fontFamily: display, fontSize: 34, fontWeight: 800, color: terra, marginBottom: 12 }}>
          목회자 = 지휘자
        </div>
        <div style={{ fontFamily: display, fontSize: 22, fontWeight: 700, color: muted, marginBottom: 16 }}>
          오케스트레이터 (Orchestrator)
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          신학적 방향과 영성을 총괄 지휘하는 주체는 목회자입니다. AI가 똑똑해질수록 <b>어떻게 지휘하느냐</b>가 결정적입니다.
        </p>
      </div>

      {/* 3. AI = 스마트 목회비서 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 20,
          padding: '36px 30px',
        }}
      >
        <div
          style={{
            fontFamily: display,
            fontSize: 22,
            fontWeight: 800,
            color: green,
            background: '#EAF3ED',
            padding: '4px 14px',
            borderRadius: 20,
            width: 'fit-content',
            marginBottom: 16,
          }}
        >
          공식 03
        </div>
        <div style={{ fontFamily: display, fontSize: 34, fontWeight: 800, color: green, marginBottom: 12 }}>
          AI = 목회비서
        </div>
        <div style={{ fontFamily: display, fontSize: 22, fontWeight: 700, color: muted, marginBottom: 16 }}>
          세계 최고 석학을 읽는 조교
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          대필시키는 것도 허무하지만 가르치려 드는 것도 헛수고입니다. 석학의 원서를 읽고 <b>내 묵상에 물을 주는 조교</b>로 대하십시오.
        </p>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 5: 가장 위대한 출발점: 목회자의 거친 묵상 (Foundation)
// ──────────────────────────────────────────────────────────────────────────
const Slide5Foundation: Page = () => (
  <Shell eyebrow="FOUNDATION" title="가장 위대한 출발점" page={5}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 44, alignItems: 'center' }}>
      <div>
        <div
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#EAF3ED',
            color: green,
            fontFamily: display,
            fontWeight: 700,
            fontSize: 20,
            borderRadius: 8,
            marginBottom: 18,
          }}
        >
          성경적 농부의 원리 (요 15:1 & 고전 3:6)
        </div>
        <h2
          style={{
            fontFamily: display,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.25,
            margin: '0 0 24px 0',
          }}
        >
          가장 중요한 것은<br />
          목회자의 <span style={{ color: terra }}>거친 묵상(씨앗)</span>입니다.
        </h2>
        <p style={{ fontFamily: serif, fontSize: 25, lineHeight: 1.65, color: '#3A3730', margin: '0 0 24px 0' }}>
          비록 어설프고 부족해 보일지라도, 목회자가 매일 성경 앞에서 고뇌하고 <b>기도한 흔적</b>이 설교의 참된 씨앗입니다.
        </p>
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(204,85,37,0.09), rgba(204,85,37,0.02))',
            border: '1.5px solid rgba(204,85,37,0.35)',
            borderLeft: `5px solid ${terra}`,
            borderRadius: 12,
            padding: '20px 24px',
            marginTop: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: display, fontWeight: 800, fontSize: 21, color: terra, marginBottom: 8 }}>
            <span>🛡️</span>
            <span>대필(Ghostwriting) 방지의 절대 원칙</span>
          </div>
          <div style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.5, color: ink, marginBottom: 8 }}>
            <b>내가 씨앗(묵상)을 심지 않으면,</b><br />
            결국 AI에게 <span style={{ background: '#FFE3D8', color: terra, padding: '2px 8px', borderRadius: 4, fontWeight: 800 }}>"설교 한 편 써줘"</span> 하게 됩니다.
          </div>
          <div style={{ fontFamily: display, fontSize: 18, color: '#5C5449', lineHeight: 1.45 }}>
            👉 어설픈 내 묵상 한 줄이 AI를 <b>대필자</b>가 아닌 <b>스마트 목회비서</b>로 부리는 유일한 힘입니다.
          </div>
        </div>
      </div>

      {/* 3대 역할 분담 다이어그램 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          style={{
            background: cardBg,
            border: `1.5px solid ${borderCol}`,
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#FCEBE3',
              color: terra,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            1
          </div>
          <div>
            <div style={{ fontFamily: display, fontSize: 22, fontWeight: 800, color: terra }}>
              목회자의 몫 (씨앗 심기)
            </div>
            <div style={{ fontFamily: serif, fontSize: 22, color: ink }}>
              매일 성경 앞에서의 거친 묵상과 눈물의 기도 <i>("나는 심었고")</i>
            </div>
          </div>
        </div>

        <div
          style={{
            background: cardBg,
            border: `1.5px solid ${borderCol}`,
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#EAF3ED',
              color: green,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            2
          </div>
          <div>
            <div style={{ fontFamily: display, fontSize: 22, fontWeight: 800, color: green }}>
              도구의 몫 (물과 비계)
            </div>
            <div style={{ fontFamily: serif, fontSize: 22, color: ink }}>
              세계 최고 주석과 AI 비서가 물을 주고 뼈대를 세움 <i>("아볼로는 물을 주었으되")</i>
            </div>
          </div>
        </div>

        <div
          style={{
            background: cardBg,
            border: `1.5px solid ${borderCol}`,
            borderRadius: 16,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#FEF9E7',
              color: '#B8860B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            3
          </div>
          <div>
            <div style={{ fontFamily: display, fontSize: 22, fontWeight: 800, color: '#B8860B' }}>
              하나님의 몫 (자라나게 하심)
            </div>
            <div style={{ fontFamily: serif, fontSize: 22, color: ink }}>
              참 농부이신 아버지께서 강단에서 자라나게 하심 <i>("오직 하나님이 자라나게 하셨나니")</i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 6: Gemini Notebook 3대 혁신 (Tool)
// ──────────────────────────────────────────────────────────────────────────
const Slide6Tool: Page = () => (
  <Shell eyebrow="TOOL" title="생각의 서재, Gemini Notebook" page={6}>
    <div style={{ marginBottom: 30 }}>
      <h2
        style={{
          fontFamily: display,
          fontSize: 58,
          fontWeight: 800,
          margin: '0 0 8px 0',
        }}
      >
        목회자에게 최적화된 서재형 AI, <span style={{ color: terra }}>Gemini Notebook</span>
      </h2>
      <p style={{ fontFamily: display, fontSize: 24, color: muted, margin: 0 }}>
        인터넷의 뜬소문 대신, 오직 '내 묵상 메모'와 '내가 올린 권위 있는 주석'만을 참조합니다.
      </p>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 18,
          padding: '32px 28px',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>📚</div>
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: terra, marginBottom: 12 }}>
          1. 묵상 + 주석의 결합
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          나의 거친 묵상 메모(John17.md)와 4대 명주석 PDF가 한 공간에서 상호작용하며 묵상의 신학적 지평을 넓힙니다.
        </p>
      </div>

      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 18,
          padding: '32px 28px',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>🎯</div>
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: green, marginBottom: 12 }}>
          2. 소스 기반 무환각
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          근거 없는 거짓말(환각) 없이, 오직 탑재된 주석과 자료에 근거하여 답변마다 <b>출처 각주 번호</b>를 제공합니다.
        </p>
      </div>

      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 18,
          padding: '32px 28px',
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>🎧</div>
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: '#B8860B', marginBottom: 12 }}>
          3. 원클릭 오디오 변환
        </div>
        <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.6, color: '#3A3730', margin: 0 }}>
          수백 페이지 외국어 원서 주석을 즉시 요약하고, 2인 AI 호스트가 대화하는 <b>오디오 팟캐스트</b>로 영감을 듣습니다.
        </p>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 7: 요한복음 17장 설교 준비 6단계 시연 워크플로우 (Live Demo)
// ──────────────────────────────────────────────────────────────────────────
const Slide7Workflow: Page = () => (
  <Shell eyebrow="LIVE DEMO" title="요한복음 17:20-26 설교 준비 6단계" page={7}>
    <div style={{ marginBottom: 24 }}>
      <h2
        style={{
          fontFamily: display,
          fontSize: 54,
          fontWeight: 800,
          margin: '0 0 6px 0',
        }}
      >
        실전 워크플로우: <span style={{ color: terra }}>씨앗에서 설교 개요까지</span>
      </h2>
      <p style={{ fontFamily: display, fontSize: 22, color: muted, margin: 0 }}>
        시연 본문: 요 17:20-26 (나의 묵상 + BECNT, BNT, ACCS 교부, Ford 주석 결합)
      </p>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
      {/* Step 1 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: terra, marginBottom: 6 }}>
          STEP 01 · 서재 탑재
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          묵상(씨앗) + 주석 4권
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          나의 메모(John17.md)와 원서 주석 4권을 하나의 연구 데스크에 업로드
        </p>
      </div>

      {/* Step 2 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: terra, marginBottom: 6 }}>
          STEP 02 · 지평 대조
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          4대 주석 렌즈 비교
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          역사문법(BECNT), 교회론(BNT), 교부(ACCS), 생태신학(Ford) 비교
        </p>
      </div>

      {/* Step 3 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: terra, marginBottom: 6 }}>
          STEP 03 · 위치 확인
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          묵상에 맑은 물 붓기
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          내 묵상이 석학 데이비드 포드의 관계적·생태적 신학과 닿아있음을 확인
        </p>
      </div>

      {/* Step 4 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: green, marginBottom: 6 }}>
          STEP 04 · 주제 도출
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          강력한 설교 대지
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          "내가 나를 잊을 때에도, 나를 기억하시는 하나님의 신실하심" 도출
        </p>
      </div>

      {/* Step 5 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: green, marginBottom: 6 }}>
          STEP 05 · 근거 결합
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          주석학적 뼈대 완성
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          대지마다 클라이버, 아우구스티누스, 제롬, 포드의 논거 결합
        </p>
      </div>

      {/* Step 6 */}
      <div style={{ background: cardBg, border: `1.5px solid ${borderCol}`, borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ fontFamily: display, fontSize: 18, fontWeight: 800, color: green, marginBottom: 6 }}>
          STEP 06 · 교부 & 청취
        </div>
        <div style={{ fontFamily: display, fontSize: 23, fontWeight: 700, color: ink, marginBottom: 8 }}>
          2천 년 전통 & 오디오
        </div>
        <p style={{ fontFamily: serif, fontSize: 19, color: muted, margin: 0, lineHeight: 1.5 }}>
          교부들과의 일치점 확인 및 이동 중 Audio Overview 팟캐스트 청취
        </p>
      </div>
    </div>
  </Shell>
);

// ──────────────────────────────────────────────────────────────────────────
// SLIDE 8: 결론 및 실천 로드맵 (Action)
// ──────────────────────────────────────────────────────────────────────────
const Slide8Action: Page = () => (
  <Shell eyebrow="TAKEAWAY" title="결론 및 실천 로드맵" page={8}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
      {/* Left: 목양의 본질 */}
      <div
        style={{
          background: cardBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 20,
          padding: '36px 32px',
        }}
      >
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: terra, marginBottom: 16 }}>
          기계가 대체할 수 없는 목양의 본질
        </div>
        <div
          style={{
            background: '#FDF7F4',
            borderLeft: `4px solid ${terra}`,
            padding: '16px 20px',
            fontFamily: serif,
            fontSize: 24,
            lineHeight: 1.6,
            color: ink,
            marginBottom: 20,
          }}
        >
          <b>"기억과 정리는 기계에게, 영적 스파크와 양 떼를 향한 눈물은 목자에게"</b>
        </div>
        <p style={{ fontFamily: serif, fontSize: 22, color: muted, lineHeight: 1.6, margin: 0 }}>
          아무리 AI가 발전해도 교우들의 아픔을 알고 흘리는 <b>목자의 눈물</b>과 매일 아침의 <b>기도 묵상</b>은 결코 대신할 수 없습니다. 묵상 씨앗을 심고, 남은 시간 성도들을 더 깊이 사랑하십시오.
        </p>
      </div>

      {/* Right: 실천 3단계 & 특별 과제 */}
      <div
        style={{
          background: subtleBg,
          border: `1.5px solid ${borderCol}`,
          borderRadius: 20,
          padding: '36px 32px',
        }}
      >
        <div style={{ fontFamily: display, fontSize: 28, fontWeight: 800, color: green, marginBottom: 16 }}>
          오늘 시작하는 3단계 실천 로드맵
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, fontFamily: display, fontSize: 21, color: ink }}>
            <span style={{ fontWeight: 800, color: green }}>1단계:</span>
            <span>Gemini Notebook 접속 (https://notebook.google.com/)</span>
          </div>
          <div style={{ display: 'flex', gap: 12, fontFamily: display, fontSize: 21, color: ink }}>
            <span style={{ fontWeight: 800, color: green }}>2단계:</span>
            <span>오늘의 거친 묵상 메모(씨앗) + 주석 소스 업로드</span>
          </div>
          <div style={{ display: 'flex', gap: 12, fontFamily: display, fontSize: 21, color: ink }}>
            <span style={{ fontWeight: 800, color: green }}>3단계:</span>
            <span>질문으로 비서 지휘 & 오디오 팟캐스트 청취</span>
          </div>
        </div>

        <div
          style={{
            background: cardBg,
            border: `1.5px solid ${borderCol}`,
            borderRadius: 12,
            padding: '16px 20px',
          }}
        >
          <div style={{ fontFamily: display, fontSize: 20, fontWeight: 800, color: '#B8860B', marginBottom: 4 }}>
            🎁 [특별 과제] 잠자는 서재의 부활 프로젝트
          </div>
          <div style={{ fontFamily: serif, fontSize: 19, color: muted, lineHeight: 1.5 }}>
            양면 고속 스캐너와 작두로 책장 속 먼지 쌓인 원서 주석들을 24시간 나를 돕는 AI 서재로 부활시키십시오!
          </div>
        </div>
      </div>
    </div>
  </Shell>
);

export const meta: SlideMeta = {
  title: '목회자와 AI: Gemini Notebook 스마트 목회비서 구축하기',
};

// 발표자 전용 대본 (고딕 서체 · 블릿 기호 · 내어쓰기 정렬)
export const notes: (string | undefined)[] = [
  `• 강연 오프닝 큐:
  - 차분하고 진솔한 톤으로 목회 현장의 현실적인 공감대를 형성하며 시작
• 핵심 메시지:
  - 매주 쏟아지는 AI 기술보다 중요한 것은 매주 서야 하는 '목회자의 강단'
  - 기술이 목회를 삼키는 것이 아니라, 목회자가 기술을 '스마트한 비서'로 지휘해야 함
• 출발점 상기:
  - 화려한 프롬프트가 아니라, 매일 아침 성경 앞에서 흘리는 목회자의 고뇌와 묵상에서 출발함을 천명
• 다음 슬라이드 브릿지:
  - "먼저 우리가 매주 겪는 설교 준비의 가장 고통스러운 현실적 한계부터 짚어보겠습니다."`,

  `• 청중 공감 질문:
  - "비싼 돈 주고 산 원서 주석들이 지금 서재 책장 어디에 꽂혀 있습니까?"
• 3대 병목의 실체 규명:
  - 1) 학술 주석의 벽: 권위 있는 주석은 전문 용어가 너무 어려워 설교 언어로 전환하기 막막함
  - 2) 적용의 한계 & 공허함: 쉬운 주석은 깊이가 얕고, 남의 예화는 내 삶과 괴리되어 설교 후 공허함 초래
  - 3) 시간과 역량의 절대 부족: 심방과 행정에 쫓겨 원어 사전과 주석을 대조할 시간이 턱없이 부족
• 핵심 진단:
  - 목회자의 열정이 부족해서가 아니라 도구와 시스템의 한계 때문임을 위로하고 공감대 형성
• 다음 슬라이드 브릿지:
  - "이러한 한계 속에서 우리가 마주하는 설교의 진짜 본질은 무엇일까요?"`,

  `• 강단 현장의 민낯 직시:
  - 피곤에 지친 몸으로 주일 예배당에 앉아 있는 현대 성도들의 현실을 상기
  - 20~25분이라는 짧은 시간 안에 하나님의 진리를 조리 있게 증명하고 삶의 결단을 이끌어내야 하는 치열한 커뮤니케이션
• 설득 실패의 원인 경고:
  - 빈약한 논리, 급조된 묵상, 인터넷 짜깁기 예화로는 지친 성도의 지성과 심장을 깨울 수 없음
  - 깊이 있는 원문 주해와 치밀한 설득의 뼈대가 반드시 뒷받침되어야 함
• AI의 역할 정의:
  - AI는 설교를 가로채는 괴물이 아니라, 이 치열한 설득을 돕는 '가장 충성스러운 연구 비서'
• 다음 슬라이드 브릿지:
  - "그렇다면 우리는 AI 시대를 어떤 태도로 맞이해야 할까요? 3대 공식을 제시합니다."`,

  `• 목회자의 3대 태도 공식 선언:
  - 1) AI는 '전기'다: 두려워하거나 피할 수 없는 시대의 기본 인프라로 수용
  - 2) 목회자는 '오케스트레이터'다: 방향 설정과 영적 분별권은 오직 목회자의 몫, 결코 설교 대필을 맡기지 말 것
  - 3) AI는 '스마트한 비서'다: AI를 가르치려 하지 말고, 석학의 주석을 분석·요약하는 연구 조교로 부릴 것
• 강조 톤:
  - 확신에 찬 어조로 "지휘권을 목회자가 확고히 쥘 때 AI는 비로소 최고의 도구가 됩니다"를 강조
• 다음 슬라이드 브릿지:
  - "이 협업에서 가장 중요한 첫 단추는 무엇일까요? 바로 목회자의 거친 묵상입니다."`,

  `• 결정적 진실 선포:
  - 세계 최고의 주석이나 화려한 AI 프롬프트보다 위대한 것은 '목회자 자신의 눈물과 묵상 흔적'
• AI 대필 유혹을 차단하는 비결:
  - 내 묵상의 씨앗이 없으면 시간에 쫓겨 위험한 '대필 요구'로 전락하게 됨
  - 거칠고 투박하더라도 오늘 아침 말씀 앞에서 씨름한 '내 한 줄의 묵상 씨앗'을 먼저 심어야 함
• 신학적 협업 원리 인용 (고전 3:6):
  - "목회자가 씨앗을 심고, 석학의 주석과 AI 비서가 물을 주어 뼈대를 세우며, 자라나게 하시는 분은 하나님이십니다"
• 다음 슬라이드 브릿지:
  - "이 묵상의 씨앗과 주석을 결합시키는 강력한 도구, Gemini Notebook을 소개합니다."`,

  `• Gemini Notebook의 본질 규명:
  - 인터넷의 불확실한 환각 정보가 아닌, 오직 내가 업로드한 자료만을 기반으로 답변하는 폐쇄형 신뢰 도구(Grounded AI)
• 3대 핵심 혁신 상세 설명:
  - 1) 폐쇄형 신뢰성: 목회자의 묵상 메모 + 검증된 학술 주석 PDF만을 안전하게 분석
  - 2) 관점 교차 대조: 복음주의, 비평학, 교부 등 다양한 주석의 해석학적 차이를 수초 만에 비교
  - 3) 멀티모달 영감: 텍스트 개요 정리부터 오디오 팟캐스트 대화 브리핑까지 다채로운 영감 제공
• 다음 슬라이드 브릿지:
  - "말씀으로만 듣던 이 시스템이 실제로 어떻게 작동하는지 요한복음 17장 실전 시연을 보여드리겠습니다."`,

  `• 라이브 시연 6단계 흐름 가이드:
  - 1단계 (소스 탑재): 내 묵상 메모(John17.md) + 4대 주석(BECNT, BNT, ACCS 교부주석, David Ford) 업로드
  - 2단계 (관점 대조): 4대 주석의 해석학적 렌즈와 핵심 주장을 표와 개요로 즉각 비교
  - 3단계 (인사이트 연결): 내 거친 묵상과 데이비드 포드의 관계적 신학 사이의 놀라운 접점 발견
  - 4단계 (설교 뼈대 구축): '내가 나를 잊을 때에도 기억하시는 하나님' 대지에 교부/현대 신학 논거 결합
  - 5단계 (오디오 브리핑): 이동 중 들을 수 있는 심층 팟캐스트 대화 생성 청취
  - 6단계 (원전 검증): AI 답변의 각주 번호를 직접 클릭하여 주석 원문 페이지 확인
• 시연 진행 팁:
  - 실제 화면을 보여주며 주석 원문 인용 각주가 정확히 연결되는 신뢰성을 청중에게 직접 확인시킬 것
• 다음 슬라이드 브릿지:
  - "이제 오늘 강의를 마무리하며 우리가 붙잡아야 할 실천 로드맵을 나누겠습니다."`,

  `• 대체 불가능한 목회의 2대 본질 재확인:
  - 1) 성도들의 아픔을 알고 흘리는 목자의 눈물
  - 2) 매일 아침 성경 앞에서 씨름하는 목회자의 기도와 묵상
• 실천 로드맵 3단계:
  - 1) 씨앗 심기: 두려움 없이 거친 묵상 메모를 먼저 기록
  - 2) 비서 지휘: 자료 정리와 뼈대 구축은 Gemini Notebook 비서에게 위임
  - 3) 목양 집중: 아낀 시간으로 성도를 더 깊이 심방하고 사랑하며 목양에 전념
• 특별 과제 제안:
  - 서재 책장에 잠자는 원서 주석들을 고속 스캔하여 '24시간 나를 돕는 AI 신학 서재'로 부활시키기
• 마무리 축복 및 파송 멘트:
  - 하나님이 주신 현대의 도구를 지혜롭게 활용하여 여러분의 강단이 더욱 풍성한 생명력으로 채워지길 축복합니다.`
];

export default [
  Slide1Cover,
  Slide2Bottlenecks,
  Slide3Essence,
  Slide4Attitude,
  Slide5Foundation,
  Slide6Tool,
  Slide7Workflow,
  Slide8Action,
] satisfies Page[];
