import base64
d='/tmp/apollo2/'
head=open(d+'head.html',encoding='utf-8').read()
three=open('/tmp/threedl/package/build/three.min.js',encoding='utf-8').read()
tex={k:'data:image/jpeg;base64,'+base64.b64encode(open(f'/tmp/tex/out_{k}.jpg','rb').read()).decode() for k in ['day','night','clouds','water','moon','moonbump','mercury','venus','mars','jupiter','saturn','uranus','neptune']}
js=''.join(open(d+f,encoding='utf-8').read()+'\n' for f in ['a_core.js','b_world.js','b2_astro.js','b3_solar.js','c_stages.js'])
import json
out=head+'<script>'+three+'</script>\n<script>const TEXSRC='+json.dumps(tex)+';</script>\n<script>\n(()=>{\n'+js+'})();\n</script>\n</body>\n</html>\n'
open('/tmp/apollo2/espace.html','w',encoding='utf-8').write(out);print(len(out))
