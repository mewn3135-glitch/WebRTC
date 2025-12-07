#!/bin/bash
# 포트 5000을 사용 중인 모든 프로세스를 종료하는 스크립트

echo "포트 5000을 사용 중인 프로세스를 찾는 중..."
PIDS=$(lsof -ti:5000)

if [ -z "$PIDS" ]; then
  echo "✅ 포트 5000을 사용 중인 프로세스가 없습니다."
else
  echo "다음 프로세스를 종료합니다: $PIDS"
  echo "$PIDS" | xargs kill -9
  sleep 1
  echo "✅ 포트 5000이 정리되었습니다."
fi


