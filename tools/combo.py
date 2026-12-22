import sys
from PIL import Image
out=sys.argv[1];ps=sys.argv[2:]
ims=[Image.open('demet/kt%03d.jpg'%int(p)) for p in ps]
w=sum(i.width for i in ims);h=max(i.height for i in ims);o=Image.new('RGB',(w,h),'white');x=0
for i in ims:o.paste(i,(x,0));x+=i.width
s=min(1.0,1800/w);o.resize((int(w*s),int(h*s))).save(out,quality=80)
