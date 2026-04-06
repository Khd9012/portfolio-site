# Portfolio Site

Next.js 기반 포트폴리오/아카이브 사이트입니다. 현재는 샘플 데이터로 화면이 구성되어 있고, Supabase 연결을 위한 기본 클라이언트와 환경변수 예시가 포함되어 있습니다.

## 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다.

## Supabase 연결

1. `.env.example`을 복사해서 `.env.local`을 만듭니다.
2. 아래 값을 채웁니다.

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. 이후 `src/lib/supabase.ts`를 기준으로 데이터 조회 코드를 붙이면 됩니다.

## 다음 추천 작업

1. `portfolio_items` 테이블 생성
2. 관리자 로그인 방식 결정
3. 프로젝트 목록을 Supabase에서 읽도록 변경
4. 작성/수정 화면 추가
