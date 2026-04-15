import re
import json

filepath = "src/data.ts"
with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

out_lines = []

in_place = False
place_buffer = []
is_junk = False

for line in lines:
    if 'id:' in line and 'name:' in line:
        in_place = True
        
    if in_place:
        place_buffer.append(line)
        if 'image:' in line:
            # If the image is Unsplash (which are the random/repeated fallbacks) it's junk
            if 'unsplash.com' in line and not any(safe in ''.join(place_buffer) for safe in ['Mahadev Waterfalls']):
                is_junk = True
                
        # Check end of block
        if line.strip() == "}," or line.strip() == "}":
            in_place = False
            if not is_junk:
                out_lines.extend(place_buffer)
            else:
                # We skip place_buffer
                pass
            place_buffer = []
            is_junk = False
    else:
        out_lines.append(line)

with open(filepath, "w", encoding="utf-8") as f:
    f.writelines(out_lines)

print(f"Removed junk places!")
