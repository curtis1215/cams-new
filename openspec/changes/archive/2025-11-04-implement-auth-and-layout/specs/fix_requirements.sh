#!/bin/bash
# 在每個 Requirement 描述的第一行添加 "The system MUST: "

for dir in */; do
  spec_file="${dir}spec.md"
  if [ -f "$spec_file" ]; then
    # 在每個 Requirement 的下一行（描述行）添加 MUST
    sed -i '/^### Requirement:/{ n; s/^/The system MUST provide: / }' "$spec_file"
    echo "Fixed: $spec_file"
  fi
done
