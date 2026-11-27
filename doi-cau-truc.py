#!/usr/bin/env python3
"""Đổi một thư mục bài giữa 2 kiểu, KHÔNG sửa bản gốc (ghi ra thư mục mới).

  python3 doi-cau-truc.py gop  <thư-mục-bài> [thư-mục-ra]   rời -> gộp 1 file index.html
  python3 doi-cau-truc.py tach <thư-mục-bài> [thư-mục-ra]   gộp -> rời (style.css, app.js, ảnh)
  thêm --tat-ca  : xử lý mọi thư mục con có index.html (vd. unit-1, unit-2, ...)

Chỉ cần Python 3, không cài thêm gì. Audio (mp3, wav...) luôn để nguyên là file rời.
Chỉ gộp file nằm CÙNG thư mục với index.html (không gộp ../khung/...).
"""
import sys,os,re,base64,hashlib,shutil
IMG={'jpg':'image/jpeg','jpeg':'image/jpeg','png':'image/png','webp':'image/webp','gif':'image/gif','svg':'image/svg+xml'}
EXT={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/svg+xml':'svg'}
rd=lambda p:open(p,encoding='utf-8').read()
def wr(p,t): open(p,'w',encoding='utf-8').write(t)

def gop(src,dst):
    os.makedirs(dst,exist_ok=True)
    files=os.listdir(src); imgs=[f for f in files if f.rsplit('.',1)[-1].lower() in IMG]
    cache={}
    def uri(f):
        if f not in cache:
            cache[f]='data:%s;base64,%s'%(IMG[f.rsplit('.',1)[-1].lower()],base64.b64encode(open(os.path.join(src,f),'rb').read()).decode())
        return cache[f]
    def sub(t):
        for f in imgs:
            t=re.sub(r'(?<![\w./-])'+re.escape(f)+r'(?![\w-])',lambda m:uri(f),t)
        return t
    h=rd(os.path.join(src,'index.html')); used={'index.html'}
    def css(m):
        p=os.path.join(src,m.group(1))
        if '/' in m.group(1) or not os.path.isfile(p): return m.group(0)
        used.add(m.group(1)); return '<style>\n'+sub(rd(p))+'\n</style>'
    h=re.sub(r'<link[^>]+rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)["\'][^>]*>|<link[^>]+href=["\']([^"\']+\.css)["\'][^>]*rel=["\']stylesheet["\'][^>]*>',
             lambda m:css(type('M',(),{'group':lambda s,i=0:m.group(0) if i==0 else (m.group(1) or m.group(2))})()),h)
    def js(m):
        p=os.path.join(src,m.group(1))
        if '/' in m.group(1) or not os.path.isfile(p) or re.search(r'type=["\'](?!text/javascript)',m.group(0)): return m.group(0)
        used.add(m.group(1)); return '<script>\n'+sub(rd(p)).replace('</script','<\\/script')+'\n</script>'
    h=re.sub(r'<script[^>]*src=["\']([^"\']+\.js)["\'][^>]*>\s*</script>',js,h)
    h=sub(h)
    wr(os.path.join(dst,'index.html'),h)
    for f in files:
        if f in used or (f in imgs and f!='index.html'): continue
        if os.path.isfile(os.path.join(src,f)): shutil.copy2(os.path.join(src,f),os.path.join(dst,f))
    return len(h)

def tach(src,dst):
    os.makedirs(dst,exist_ok=True)
    h=rd(os.path.join(src,'index.html')); seen={}; n=[0,0]
    def img(t):
        def r(m):
            raw=m.group(2).replace('\\/','/')
            if len(raw)<1500: return m.group(0)
            k=hashlib.md5(raw.encode()).hexdigest()
            if k not in seen:
                seen[k]='img-%03d.%s'%(len(seen)+1,EXT.get(m.group(1),m.group(1).split('/')[-1]))
                open(os.path.join(dst,seen[k]),'wb').write(base64.b64decode(raw+'='*(-len(raw)%4)))
            return seen[k]
        return re.sub(r'data:(image/[a-z0-9+.\-]+);base64,((?:[A-Za-z0-9+=]|\\?/)+)',r,t)
    def st(m):
        n[0]+=1; name='style.css' if n[0]==1 else 'style-%d.css'%n[0]
        wr(os.path.join(dst,name),img(m.group(1))); return '<link rel="stylesheet" href="%s">'%name
    h=re.sub(r'<style>(.*?)</style>',st,h,flags=re.S)
    def sc(m):
        if 'src=' in m.group(1) or re.search(r'type=["\'](?!text/javascript)',m.group(1)) or not m.group(2).strip(): return m.group(0)
        n[1]+=1; name='app.js' if n[1]==1 else 'app-%d.js'%n[1]
        wr(os.path.join(dst,name),img(m.group(2)).replace('<\\/script','</script')); return '<script src="%s"></script>'%name
    h=re.sub(r'<script([^>]*)>(.*?)</script>',sc,h,flags=re.S)
    wr(os.path.join(dst,'index.html'),img(h))
    for f in os.listdir(src):
        if f!='index.html' and os.path.isfile(os.path.join(src,f)): shutil.copy2(os.path.join(src,f),os.path.join(dst,f))
    return len(os.listdir(dst))

if __name__=='__main__':
    a=[x for x in sys.argv[1:] if not x.startswith('--')]
    if len(a)<2 or a[0] not in('gop','tach'): print(__doc__); sys.exit(1)
    fn=gop if a[0]=='gop' else tach; suf='-gop' if a[0]=='gop' else '-roi'
    src=a[1].rstrip('/\\')
    jobs=[(src,a[2] if len(a)>2 else src+suf)]
    if '--tat-ca' in sys.argv:
        out=a[2] if len(a)>2 else src+suf
        jobs=[(os.path.join(src,d),os.path.join(out,d)) for d in sorted(os.listdir(src)) if os.path.isfile(os.path.join(src,d,'index.html'))]
        if os.path.isfile(os.path.join(src,'index.html')): jobs.append((src,out+'/_goc'))  # trang chủ nếu có
    for s,d in jobs:
        r=fn(s,d); print('OK',s,'->',d,r)
