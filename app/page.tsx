import Link from 'next/link';

const SERVICES = [
  {
    title: '수출입 통관',
    desc: '업종/품목 특성에 맞춘 신고 구조 설계와 리스크 최소화',
  },
  {
    title: '품목분류(HS)',
    desc: '사전 분류 검토, 의견서, 분쟁 대응까지 논리적으로',
  },
  { title: 'FTA 컨설팅', desc: '원산지 판정·증빙·검증 대응, 사후관리 체계화' },
  {
    title: '관세 환급',
    desc: '과납/오납, 사후환급 가능성 검토 및 서류 일괄 지원',
  },
  {
    title: '관세조사 대응',
    desc: '사전 점검 → 대응 시나리오 → 자료 정리까지 동행',
  },
  {
    title: '프로젝트 자문',
    desc: '신규 수입/해외진출/물류 구조 변경 등 실무 설계',
  },
];

const FAQ = [
  {
    q: '개업 전인데 상담/자문만 먼저 가능해요?',
    a: "가능합니다. 현재 단계에선 '리스크 진단·전략 설계·문서 검토' 중심으로 진행하고, 통관 실행은 협력 관세사와 연계하는 방식도 설계 가능합니다.",
  },
  {
    q: '어떤 기업이 특히 도움을 받나요?',
    a: '신규 수입/품목 확장 기업, HS/원산지 리스크가 있는 제조·유통사, 반복적인 통관 이슈로 비용이 누수되는 기업에 효과가 큽니다.',
  },
  {
    q: '문의하면 어떤 정보가 필요하나요?',
    a: '품목/성분/용도, 거래 구조, 수입국/원산지, 예상 물량, 현재 이슈(있다면)를 알려주시면 가장 빠르게 진단이 가능합니다.',
  },
];

function cn(...s: (string | false | null | undefined)[]) {
  return s.filter(Boolean).join(' ');
}

function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200 bg-white/70 backdrop-blur shadow-sm',
        className
      )}
    >
      {children}
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600" />
            <span className="font-semibold tracking-tight">
              프로스 관세사무소
            </span>
            <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
              기업 관세·무역 실무
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a className="hover:text-slate-900" href="#services">
              Services
            </a>
            <a className="hover:text-slate-900" href="#process">
              Process
            </a>
            <a className="hover:text-slate-900" href="#insights">
              Insights
            </a>
            <a className="hover:text-slate-900" href="#faq">
              FAQ
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            기업 상담 문의
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-500/25 blur-3xl" />
          <div className="absolute -bottom-32 right-[-120px] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-violet-500/25 to-indigo-500/20 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              빠르고 명확한 실무 대응
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              관세·무역 실무를{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                시스템처럼
              </span>{' '}
              설계합니다
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
              수출입 통관, HS 품목분류, FTA/원산지 검증, 관세 리스크 관리까지.
              <br />
              “감(感)”이 아니라 <b>근거와 프로세스</b>로 일합니다.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                상담 요청하기
              </a>
              <a
                href="#services"
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
              >
                서비스 보기
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              <Card className="p-4">
                <div className="text-2xl font-bold text-slate-900">10+년</div>
                <div className="mt-1 text-xs text-slate-600">
                  실무 중심 경험
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-2xl font-bold text-slate-900">리스크</div>
                <div className="mt-1 text-xs text-slate-600">
                  사전 진단 우선
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-2xl font-bold text-slate-900">문서</div>
                <div className="mt-1 text-xs text-slate-600">증빙 체계화</div>
              </Card>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">
                    업무 대시보드 (샘플)
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    진행현황 · 리스크 체크 · 다음 액션
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
                  Live
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="text-xs text-slate-500">현재 이슈</div>
                  <div className="mt-2 text-sm font-semibold">
                    HS 분류 사전검토 필요
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600" />
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="text-xs text-slate-500">다음 액션</div>
                  <div className="mt-2 text-sm font-semibold">
                    증빙 목록 정리 &amp; 요청
                  </div>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700">
                      서류
                    </span>
                    <span className="rounded-full bg-violet-50 px-2 py-1 text-xs font-semibold text-violet-700">
                      원산지
                    </span>
                  </div>
                </Card>
                <Card className="col-span-2 p-4">
                  <div className="text-xs text-slate-500">요약</div>
                  <div className="mt-2 text-sm text-slate-700 leading-relaxed">
                    리스크 진단 → 대응 시나리오 → 문서 체계화로
                    <b> 반복 비용 누수</b>를 줄입니다.
                  </div>
                </Card>
              </div>
            </Card>

            <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-500">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                SLA: 24h 이내 1차 회신
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                체크리스트 기반 진단
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                문서/증빙 템플릿
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Services</h2>
              <p className="mt-2 text-slate-600">
                관세법인 사이트처럼 “업무를 명확하게” 보여주되, 윈들리처럼
                “가볍고 모던하게”.
              </p>
            </div>
            <a
              href="#contact"
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              문의로 바로 연결
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((s) => (
              <Card key={s.title} className="p-6 hover:shadow-md transition">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-600/15 to-violet-600/15 ring-1 ring-slate-200" />
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
                <Link
                  href="/services/customs-clearance"
                  className="mt-5 inline-block text-sm font-semibold text-indigo-700"
                >
                  자세히 보기 →
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">Process</h2>
          <p className="mt-2 text-slate-600">
            법무법인처럼 신뢰되는 진행 구조를, 더 간단하고 빠르게.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-900">
                01. 문의
              </div>
              <div className="mt-2 text-sm text-slate-600">
                이슈/품목/거래 구조를 간단히 공유
              </div>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-900">
                02. 진단
              </div>
              <div className="mt-2 text-sm text-slate-600">
                HS/원산지/서류/리스크 포인트 체크
              </div>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-900">
                03. 대응
              </div>
              <div className="mt-2 text-sm text-slate-600">
                시나리오 설계 → 자료 준비 → 실행 지원
              </div>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-900">
                04. 체계화
              </div>
              <div className="mt-2 text-sm text-slate-600">
                재발 방지: 템플릿/체크리스트/교육
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Insights</h2>
              <p className="mt-2 text-slate-600">
                고객이 “이 사람은 실무를 아는구나”라고 느끼게 만드는 짧은
                글/사례 영역
              </p>
            </div>
            <div className="hidden text-sm font-semibold text-indigo-700 md:block">
              더 보기 →
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="p-6">
              <div className="text-xs text-slate-500">LEGAL POST</div>
              <div className="mt-2 font-semibold">
                원산지 검증, 서류가 ‘왜’ 중요한가
              </div>
              <p className="mt-2 text-sm text-slate-600">
                검증은 결국 문서 싸움입니다. 준비 순서부터 잡아드립니다.
              </p>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-slate-500">CASE</div>
              <div className="mt-2 font-semibold">
                HS 분류 사전검토로 리스크 제거
              </div>
              <p className="mt-2 text-sm text-slate-600">
                신고 전 검토만으로 추징 가능성을 낮추는 방법을 정리합니다.
              </p>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-slate-500">GUIDE</div>
              <div className="mt-2 font-semibold">
                통관에서 반복 비용이 새는 구간
              </div>
              <p className="mt-2 text-sm text-slate-600">
                ‘매번 같은 실수’를 시스템으로 막는 체크리스트 방식.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">FAQ</h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((f) => (
              <Card key={f.q} className="p-6">
                <div className="font-semibold">{f.q}</div>
                <div className="mt-2 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Card className="p-8 md:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">
                  기업 상담 문의
                </h2>
                <p className="mt-3 text-slate-600">
                  상황을 간단히 남겨주시면 <b>24시간 이내 1차 회신</b>을
                  드립니다.
                  <br />
                  (실시간 문의는 채널톡 연동으로 대체 가능)
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    수출입 통관
                  </span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                    FTA/원산지
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    조사 대응
                  </span>
                </div>
              </div>

              <div className="grid gap-3">
                <a
                  className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 text-center text-sm font-semibold text-white hover:opacity-95"
                  href="#"
                >
                  Google Form / Tally로 문의 받기 (링크 연결)
                </a>
                <a
                  className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  href="#"
                >
                  채널톡 연결하기 (스크립트 삽입)
                </a>
                <div className="text-xs text-slate-500">
                  * 개인정보처리방침/이용약관 페이지를 하단에 추가하면 광고
                  승인에도 유리합니다.
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 text-sm text-slate-600">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              © {new Date().getFullYear()} Keun Customs. All rights reserved.
            </div>
            <div className="flex gap-4">
              <a className="hover:text-slate-900" href="#">
                개인정보처리방침
              </a>
              <a className="hover:text-slate-900" href="#">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
