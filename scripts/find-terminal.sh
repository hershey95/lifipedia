#!/bin/bash
# Lifipedia 세션의 Orca 터미널 핸들을 역할로 찾는다. 사용: scripts/find-terminal.sh claude|regular|video
# 1) 탭 이름으로 찾는다: regular = antigravity 이고 이름에 "정기", video = 이름에 "영상", claude = agentIdentity claude.
#    후보가 정확히 1개일 때만 쓴다(추측 금지).
# 2) 탭 이름은 agy 가 덮어쓴다(12-05 "안티-영상"→"Terminal 1"). 그때는 ~/.lifipedia-terminals 의 고정값(role=handle)을
#    쓰되, 그 핸들이 지금 목록에 있고 종류가 맞을 때만 쓴다. 핸들은 재시작마다 바뀌므로 대화형 Claude 가 갱신한다.
# 못 찾으면 이유를 stderr 에 쓰고 종료코드 1.
set -u
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
ROLE="${1:?claude|regular|video}"
orca terminal list --json 2>/dev/null | ROLE="$ROLE" PIN="$HOME/.lifipedia-terminals" python3 -c '
import json, os, sys
role = os.environ["ROLE"]
try:
    ts = json.load(sys.stdin)["result"]["terminals"]
except Exception:
    sys.exit("orca terminal list 실패(Orca 미실행?)")
ts = [t for t in ts if "/worktrees/Lifipedia/" in (t.get("worktreePath") or "") + "/"]
kind = "claude" if role == "claude" else "antigravity"
word = {"regular": "정기", "video": "영상"}.get(role)
mine = [t for t in ts if t.get("agentIdentity") == kind]
hit = [t for t in mine if word is None or word in (t.get("title") or "")]
if len(hit) == 1:
    print(hit[0]["handle"]); sys.exit(0)
pins = {}
try:
    for line in open(os.environ["PIN"]):
        k, _, v = line.strip().partition("=")
        pins[k] = v
except OSError:
    pass
p = pins.get(role)
if p and any(t["handle"] == p for t in mine):
    print(p); sys.exit(0)
sys.exit("%s 터미널을 못 찾음: 이름 일치 %d개, 고정값 %s" % (role, len(hit), p or "없음"))
'
