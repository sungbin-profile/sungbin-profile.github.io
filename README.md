# sungbin-profile.github.io

Sungbin Kim의 개인 웹사이트입니다. 연구실 홈페이지([knu-p4c-lab.github.io](https://knu-p4c-lab.github.io))와 같은 색·글꼴 체계를 쓰는 Jekyll 사이트이며, 외부 테마 없이 직접 만든 레이아웃 두 개와 CSS 한 개로 되어 있습니다.

## 고치는 곳

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 이름, 소개 글, 링크, 연구 관심사, 학력, 논문 | `_data/profile.yml` |
| 수상 | `_data/profile.yml`의 `awards` (`date` 최신순 자동 정렬) |
| 갤러리 | `_gallery/`에 `.md` 파일 추가 (`date` 최신순 자동 정렬). 첫 페이지에는 최신 6개만 나오고, 전체는 `/gallery/`에 연도별로 표시. 사진은 `assets/gallery/`에 넣고 `images`에 파일 이름을 여러 장 적을 수 있음 |
| 프로젝트 | `_projects/`에 `.md` 파일 추가 (`order` 값 순서대로 표시) |
| 구글 캘린더 | `_data/profile.yml`의 `calendar.embed_url`에 삽입 주소 붙여넣기 |
| 프로필 사진 | `assets/`에 사진을 넣고 `_data/profile.yml`의 `photo`에 파일 이름 적기 |
| 색, 글꼴, 간격 | `assets/css/main.css` 맨 위 `:root` |
| 상단 메뉴, 하단 | `_layouts/default.html` |
| 사이트 주소 | `_config.yml`의 `url`, `baseurl` |

`master` 브랜치에 push하면 GitHub Pages가 자동으로 다시 빌드합니다.

## 로컬에서 미리보기

Ruby 3.x가 필요합니다.

```bash
bundle install
bundle exec jekyll serve
```

## 한국어 모드

오른쪽 위 버튼으로 영어(기본)와 한국어를 바꿀 수 있습니다. 한국어 문구는 영어 항목과 같은 이름 뒤에 `_ko`를 붙여 적습니다.

- `_data/profile.yml`: `role_ko`, `bio_ko`, `title_ko`, `text_ko`, `prize_ko` 등
- `_gallery/`, `_projects/`의 `.md`: `title_ko`, `kind_ko`, `period_ko`, `summary_ko`, 본문은 `body_ko: |` 아래에 마크다운으로 작성

`_ko` 항목이 없으면 한국어 모드에서도 영어가 그대로 나옵니다.
