#!/bin/bash
cd "$(dirname "$0")" && find . -type f ! -name MANIFEST ! -path './work/*' ! -path '*/__pycache__/*' | sed 's#^\./##' | sort > MANIFEST && wc -l < MANIFEST
