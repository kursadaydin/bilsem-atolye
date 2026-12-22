import sys,pymupdf
f,pg,x0,y0,x1,y1,out=sys.argv[1:8]
d=pymupdf.open(f);p=d[int(pg)-1];W,H=p.rect.width,p.rect.height
p.get_pixmap(matrix=pymupdf.Matrix(3.5,3.5),clip=pymupdf.Rect(W*float(x0),H*float(y0),W*float(x1),H*float(y1))).save(out)
