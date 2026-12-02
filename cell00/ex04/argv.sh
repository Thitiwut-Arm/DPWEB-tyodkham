#!/bin/sh
if [ "$#" -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

i=0
for arg in "$@"; do
	if [ "$i" -ge 3 ]; then
		break
	fi
	echo "$arg"
	i=$((i + 1))
done