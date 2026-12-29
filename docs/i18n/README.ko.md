<!-- Generated from site/i18n/ko.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>한국어</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**고객보다 먼저 장애를 알아차리세요**

Nodrella는 모든 서버의 앱을 직접 호스팅하는 대시보드 하나에서 지켜봅니다. 앱을 자동으로 찾고, 문제가 생기면 알려 주며, 휴대폰에서 바로 재시작할 수 있습니다.

[라이브 데모 체험하기](https://nodrella.bridgeapi.top/demo/) · [웹사이트](https://nodrella.bridgeapi.top/ko/) · [릴리스](https://github.com/nourddinak/nodrella/releases) · [문서](../install.md)

[![Nodrella 개요: 서버 5대와 앱, 진행 중인 인시던트, 리소스 사용량](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## 서버 한 대 설치, VPS마다 명령어 하나

**1. 중앙 서버 설치.** 작은 VPS에 도메인을 연결하고 이 명령어를 실행하세요. 대시보드, HTTPS, 매일 백업이 설정됩니다.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **실행하기 전에 ops.example.com을 내 도메인으로 바꾸세요.**

**2. 서버 추가.** 대시보드가 일회용 토큰이 포함된 명령어를 제공합니다. 각 VPS에서 실행하면 자동으로 연결됩니다.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. 앱 선택.** PM2, systemd, Docker, Caddy로 실행 중인 앱을 자동으로 찾아 줍니다. 모니터링할 앱을 고르세요.

개인 용도로는 무료입니다. Ubuntu와 Debian에서 실행됩니다.

## 서버에서 일어나는 모든 일을 한곳에서

### 모니터링

- 서버와 앱별 CPU, RAM, 디스크, 네트워크
- 실시간 로그와 7일간의 전문 검색
- 여러 내 서버에서 매분 웹사이트 확인
- SSL 인증서, 도메인 갱신, 실행되지 않은 cron 작업

### 알림

- 푸시, Telegram, Discord, WhatsApp, ntfy, 웹훅
- 응답이 없으면 다음 사람에게 넘어가는 당직 순번
- 자동으로 열리고 닫히는 인시던트
- 디스크가 가득 차기 며칠 전에 경고

### 제어

- 클릭 한 번으로 앱 시작, 중지, 재시작, 리로드
- 푸시할 때마다 GitHub에서 사이트와 Docker 앱 배포
- 데이터베이스와 폴더를 원하는 저장소에 매일 백업
- PostgreSQL, MySQL, SQLite 읽기 전용 쿼리

### 보안

- 열린 포트, 누락된 업데이트, 노출된 .env 파일을 하루 두 번 점검
- SSH 로그인의 국가 표시와 새로운 국가 알림
- 앱 패키지의 알려진 취약점을 매일 확인
- 반복되는 SSH 무차별 시도를 모든 서버에서 차단

### 공유

- 내 도메인에서 여는 공개 상태 페이지와 가동 기록
- 선택한 서버로 제한되는 팀 계정
- 읽기 전용 API 토큰과 Grafana용 Prometheus 지표
- 월간 가동률 보고서

## 모니터링 도구가 침입 통로가 되어서는 안 됩니다

- 서버에 포트를 열 필요가 없습니다. 에이전트는 외부로만 연결합니다.
- 브라우저에 셸이 없습니다. 직접 정의한 작업만 실행할 수 있습니다.
- 2단계 로그인, argon2id 비밀번호, 감사 로그.
- 비밀 정보는 AES-256으로 암호화하고, 모든 업데이트는 SHA-256으로 검증합니다.
- 데이터는 내 서버의 SQLite 데이터베이스에 남습니다.

## 자주 묻는 질문

**Nodrella는 무료인가요?**

네. 개인 및 비상업적 용도라면 서버 수에 관계없이 무료로 쓸 수 있습니다. 단, 기업이 사업에 사용할 수는 없습니다.

**오픈 소스인가요?**

소스 코드는 공개되어 있습니다. 비상업적 목적으로 읽고, 수정하고, 공유할 수 있지만, 라이선스상 상업적 사용은 허용되지 않습니다.

**무엇이 필요한가요?**

Ubuntu 22.04 또는 Debian 12 이상이 설치된 작은 VPS와 도메인이 필요합니다. 모니터링할 서버에도 같은 운영체제가 필요하며 Intel, AMD, ARM을 지원합니다.

**어떤 앱을 모니터링할 수 있나요?**

PM2, systemd, Docker로 실행되는 모든 것, Caddy가 제공하는 정적 사이트, 그리고 모든 웹 주소입니다. 프로그래밍 언어는 상관없습니다.

**Nodrella 서버가 멈추면 어떻게 되나요?**

앱은 계속 실행되고, 에이전트는 서버가 돌아올 때까지 최근 로그를 보관합니다. 그동안 알림이 오지 않으므로 앱과 다른 VPS에 설치하세요.

**업데이트나 제거는 어떻게 하나요?**

업데이트는 대시보드에서 클릭 한 번입니다. 제거는 명령어 하나로 끝나며 앱은 건드리지 않습니다.

## 함께 더 좋게 만들어 주세요

Nodrella는 사용하는 사람들과 함께 성장합니다. 코드를 작성하지 않아도 도울 수 있습니다.

- [문제 신고 또는 아이디어 제안](https://github.com/nourddinak/nodrella/issues/new)
- [번역 수정 또는 추가](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [코드 변경 보내기](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## 문서

전체 문서는 영어로 제공됩니다.

- [설치](../install.md)
- [Docker로 설치하기](../docker.md)
- [문서](../operations.md)
- [명령어](../../COMMANDS.md)
- [라이선스](../../LICENSE)
