#!/usr/bin/env sh
set -e

host="$1"
shift
cmd="$@"

echo "Waiting for Postgres at $host..."
until pg_isready -h "$host" -p 5432 > /dev/null 2>&1; do
  sleep 1
done

echo "Postgres is up, executing command"
exec $cmd
