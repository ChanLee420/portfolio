# Chan Lee · Portfolio

[GitHub Pages](https://chanlee420.github.io/portfolio/)

React, TypeScript, Vite, Tailwind CSS로 제작한 한국어·영어 개발자 포트폴리오입니다.

## 로컬 실행

Node.js 22.12 이상에서 `npm ci` 후 `npm run dev`로 실행합니다.
프로젝트 소개와 외부 링크는 `src/projects.ts`에서 관리합니다.

## 빌드 및 검증

- `npm run build`로 타입 검사와 프로덕션 빌드를 실행합니다.
- Chrome이 설치된 환경에서 빌드 후 `node verify.mjs`로 화면 크기별 동작을 확인합니다.
- `node standalone.mjs`로 로컬에서 열 수 있는 preview.html을 생성합니다.

main 브랜치에 푸시하면 GitHub Actions에서 새로 빌드한 dist 폴더를 Pages에 게시합니다.
