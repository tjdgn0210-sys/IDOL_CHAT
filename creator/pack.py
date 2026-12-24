from pathlib import Path
import base64
source=Path("index.html").read_text()
for name in ["frames/%s.jpg"%i for i in range(1,7)]+["teasers/yuna.mp4","teasers/siu.mp4"]:
    media=Path("assets")/name
    mime="image/jpeg" if name.endswith("jpg") else "video/mp4"
    uri="data:"+mime+";base64,"+base64.b64encode(media.read_bytes()).decode()
    source=source.replace(str(media),uri)
Path("Closer.html").write_text(source)
