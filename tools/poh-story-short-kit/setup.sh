#!/bin/bash
# once per container, about 2 minutes. Pass "3d" to add Blender for scenes made by code.
set -e
pip install --break-system-packages -q opencv-python-headless numpy pillow onnxruntime kokoro-onnx espeakng-loader > /tmp/pip.log 2>&1
mkdir -p ~/kokoro; U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s ~/kokoro/$f ] || curl -sSfL -o ~/kokoro/$f $U/$f; done
if [ "$1" = 3d ] && ! ~/bl/bin/python -c "import bpy" 2>/dev/null; then python3 -m venv ~/bl; ~/bl/bin/pip install -q bpy numpy > /tmp/bpy.log 2>&1; fi
command -v ffmpeg >/dev/null || echo "ffmpeg missing: apt-get install -y ffmpeg"
echo setup ok
