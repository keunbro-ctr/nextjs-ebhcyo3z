import Link from 'next/link';

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link href="/" className="text-sm font-semibold text-indigo-700">
          ← 홈으로
        </Link>

        <h1 className="mt-6 text-4xl font-bold tracking-tight">수출입 통관</h1>
        <p className="mt-4 text-slate-600">
          업종/품목/거래 구조에 맞춘 통관 전략 설계와 리스크 최소화.
        </p>

        <div className="mt-10 grid gap-6">
          <section className="rounded-2xl border bg-white p-6">
            <h2 className="text-lg font-semibold">이런 기업에 적합해요</h2>
            <ul className="mt-3 list-disc pl-5 text-slate-600 space-y-1">
              <li>신규 수입/첫 통관을 진행하는 기업</li>
              <li>반복 오류/추가 비용이 자주 발생하는 기업</li>
              <li>품목/원산지 이슈로 리스크가 있는 기업</li>
            </ul>
          </section>

          <section className="rounded-2xl border bg-white p-6">
            <h2 className="text-lg font-semibold">진행 방식</h2>
            <ol className="mt-3 list-decimal pl-5 text-slate-600 space-y-1">
              <li>현황 파악 (품목/성분/용도/계약 구조)</li>
              <li>리스크 진단 (HS/서류/요건)</li>
              <li>대응 설계 및 실행 지원</li>
              <li>재발 방지 체크리스트 제공</li>
            </ol>
          </section>

          <section className="rounded-2xl border bg-white p-6">
            <h2 className="text-lg font-semibold">상담</h2>
            <p className="mt-2 text-slate-600">
              문의 폼/채널톡으로 연결하세요.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="/#contact"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                상담 문의
              </a>
              <a
                href="/#services"
                className="rounded-xl border bg-white px-4 py-2 text-sm font-semibold"
              >
                서비스 목록
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
