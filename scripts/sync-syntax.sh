#!/bin/sh
# 从 rxlang/x-lang-syntax 同步 TextMate 语法到官网构建期高亮目录。
# 用法（在官网仓库根执行）：
#   sh scripts/sync-syntax.sh ../x-lang-syntax
# 不传参数时优先读取 ../x-lang-syntax，找不到则从 GitHub main 拉取。
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DST="$ROOT/src/highlight/x-lang.tmLanguage.json"
SRC="${1:-}"

if [ -z "$SRC" ]; then
    if [ -f "../x-lang-syntax/x-lang.tmLanguage.json" ]; then
        SRC="../x-lang-syntax"
    else
        echo "用法: sh scripts/sync-syntax.sh <x-lang-syntax 本地路径>" >&2
        echo "或先克隆 https://github.com/rxlang/x-lang-syntax.git 到 ../x-lang-syntax" >&2
        exit 2
    fi
fi

if [ ! -f "$SRC/x-lang.tmLanguage.json" ]; then
    echo "错误: $SRC/x-lang.tmLanguage.json 不存在" >&2
    exit 1
fi

cp "$SRC/x-lang.tmLanguage.json" "$DST"
node -e "const g=require('$DST'); if(g.scopeName!=='source.xlang') throw new Error('scopeName mismatch'); console.log('语法已同步:', g.name, g.scopeName, Object.keys(g.repository).length, '条规则')"
