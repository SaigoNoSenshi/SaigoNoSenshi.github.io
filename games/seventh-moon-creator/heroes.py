# The twelve people one starts from. -> js/heroes.json  (python3 heroes.py [snap])
import json,sys
M0={"0":-.5,"1":-1.15,"2":-.2};F0={"0":-.85,"1":1.25,"20":-1.35}
def H(id,name,sex,c,scale,face,skin,eyes,hair,moon,mk={},meas={},bodym={},cl={},fig={}):
    base=dict(M0 if sex=='m' else F0);base.update({str(k):v for k,v in c.items()})
    e=dict(color=eyes[0],inner=eyes[1],ring=.85,red=.06,pupil=.38)
    wear=dict(top='bare',bottom='wide',feet='bare',jeans='#33241c',bottomFabric='linen') if sex=='m' else dict(top='sports',bottom='wide',feet='bare',tee='#4a1f1c',jeans='#1f2a38',bottomFabric='linen')
    wear.update(cl);h=dict(color='#14100e',front=.0,gloss=.4,lashes=1.45 if sex=='f' else 1.05,brows=1.25 if sex=='f' else 1.45);h.update(hair)
    s=dict(relief=1.0 if sex=='f' else 1.55,freckles=.05,moles=.35,oil=1.1,redness=.9,lips=.6 if sex=='f' else .42,stubble=0);s.update(skin)
    return dict(id=id,name=name,meas=meas,bodym=bodym,r=dict(v=1,name=name,sex=sex,coef=base,scale=scale,face=face,figure={**(dict(chest=.3) if sex=='m' else dict(waist=.85,hips=0,bust=.4,legs=-.5,arms=-.9,slope=.7)),**fig},skin=s,eyes=e,hair=h,moon=moon,makeup=mk,clothes=wear,light='moon',asym=.5))
W=lambda **k:{**dict(lean=.9,hollow=.35,cheek=.45,chinSlim=.8,eyeSize=.5,eyeTall=-.05,eyeTilt=.45,noseSlim=.7,noseTip=.35,noseBridge=.3,lipUpper=.45,lipLower=.5,smile=.45,browHigh=-.35,browFierce=.18),**k}
A=lambda **k:{**dict(lean=.8,hollow=.45,cheek=.45,jaw=.55,chinOut=.5,eyeSize=.25,eyeTall=-.1,eyeTilt=.15,browFierce=.5,browRidge=.45,noseSlim=.45,noseBridge=.5,lipLower=.2,smile=.15),**k}
br,dk,am,gy,gn=('#3d2412','#5a3518'),('#24140b','#3a2010'),('#7a4a1c','#9a6a2c'),('#69767a','#86807a'),('#56653f','#7f6f38')
wb=dict(weight=-.35,arms=-1.0,shoulders=-.5,waist=-1.0,hips=-.3,thigh=-.2);mb=dict(shoulders=1.2,chest=.8,waist=-1.0,arms=.7)
L=[
 H('dayang','Dayang','f',{22:-.3,24:.5},dict(height=170,legs=.5,shoulders=-.5),W(),dict(tone=2.0),br,dict(front=.2,style='long',length=1.25,volume=.95),dict(muscle=.35,cut=.45),dict(base=.35,blush=.3,mascara=.7,liner=.45,wing=.4,lip=.45,lipColor='#9c4a44',shadow=.25,shadowColor='#8c5a42',shadowDeep='#4a2c22'),{},wb),
 H('hiraya','Hiraya','f',{21:-.5,25:-.6},dict(height=166,legs=.35,shoulders=-.55),W(eyeSize=.75,eyeTall=.08,eyeTilt=.2,hollow=.05,cheek=.2,lean=.6,noseTip=.7,browHigh=-.1,chinSlim=.95),dict(tone=1.15,freckles=.5),am,dict(front=.35,style='waves',color='#3a2014',length=1.1),dict(muscle=.2,cut=.25),dict(base=.2,blush=.4,mascara=.6,lip=.3,lipColor='#b5685e'),{},wb),
 H('urduja','Urduja','f',{20:-1.0,23:.5},dict(height=176,legs=.5,shoulders=-.2),W(jaw=.5,cheek=.9,hollow=.8,eyeTilt=.9,eyeTall=-.2,browFierce=.6,noseBridge=.8,chinSlim=.5,lipUpper=.7,lipLower=.8),dict(tone=3.3),dk,dict(style='pony',tie=.85,length=1.3),dict(muscle=.75,cut=.9,tattoo=3),dict(base=.3,contour=.35,mascara=.7,liner=.7,wing=.85,kohl=.4,lip=.5,lipColor='#7a332e'),{},dict(wb,shoulders=.3,arms=-.4),{},dict(arms=-.5,waist=.7,hips=.1,bust=.2,legs=-.2,slope=.3)),
 H('alunsina','Alunsina','f',{24:.8,26:.5},dict(height=172,legs=.55,shoulders=-.5),W(eyeTilt=.7,eyeSize=.5,browHigh=-.15,lean=1.1,chinSlim=1.1,mouthWide=-.3,lipUpper=.8,lipLower=.7),dict(tone=.75,redness=.8),gy,dict(front=.4,style='long',color='#b9b3a6',length=1.4,brows=1.1),dict(muscle=.25,cut=.3),dict(base=.4,mascara=.7,liner=.4,wing=.6,shadow=.45,shadowColor='#5f7fa0',shadowDeep='#28405a',shimmer=.5,lip=.35,lipColor='#a65a5e'),{},wb),
 H('tala','Tala','f',{21:.4,28:.6},dict(height=162,legs=.25,shoulders=-.5),W(lean=.5,hollow=0,cheek=.3,eyeSize=.6,noseSlim=.3,noseTip=.5,mouthWide=.35,smile=.7,lipLower=.7),dict(tone=2.7),br,dict(style='bob',length=.9,front=.1),dict(muscle=.4,cut=.4),dict(blush=.3,mascara=.5,lip=.3,lipColor='#a4544a'),{},dict(wb,hips=.1),{},dict(hips=.3,bust=.6,waist=.7)),
 H('mayari','Mayari','f',{20:-1.2,29:-.6},dict(height=174,legs=.5,shoulders=-.4),W(eyeTall=-.2,eyeTilt=.6,cheek=.7,hollow=.55,noseBridge=.6,browFierce=.35),dict(tone=4.6,oil=1.35),am,dict(style='coils',length=1.1,volume=1.1),dict(muscle=.55,cut=.7,tattoo=2),dict(base=.2,mascara=.6,shadow=.35,shadowColor='#b5683a',shadowDeep='#5a2a18',shimmer=.7,lip=.4,lipColor='#7e3b34',gloss=.5),{},wb),
 H('lapu','Lapu','m',{20:-.1,24:-.6},dict(height=181,legs=.2,shoulders=.6,neck=.45,hands=.2),A(),dict(tone=3.0,stubble=.25),dk,dict(style='swept',length=1.15),dict(muscle=.85,cut=.9,tattoo=1),{},{},mb),
 H('bayani','Bayani','m',{21:-1.1,22:-.9,25:-1.1},dict(height=178,legs=.3,shoulders=.4,neck=.25),A(hollow=.1,eyeSize=.5,eyeTall=.15,browFierce=.15,jaw=.1,chinSlim=.35,lipUpper=.3,lipLower=.4,smile=.35,browRidge=.2,noseSlim=.7),dict(tone=1.9),br,dict(style='curly',length=.9,volume=.9),dict(muscle=.55,cut=.6),{},{},dict(mb,shoulders=.8,chest=.3)),
 H('agila','Agila','m',{20:.5,23:1.2,29:1.0},dict(height=188,legs=.3,shoulders=.8,neck=.7,hands=.4),A(jaw=1.0,browRidge=.9,browFierce=.8,hollow=.8,cheek=.8,noseBridge=.9,chinLong=.35,eyeSize=.05),dict(tone=3.9,stubble=.9,relief=2.1),am,dict(style='buzz'),dict(muscle=1.15,cut=1.1,tattoo=1),{},{},dict(shoulders=1.9,chest=1.5,waist=-.7,arms=1.6,thigh=.8)),
 H('sulayman','Sulayman','m',{20:-.5,22:1.3,23:-1.3,27:.9},dict(height=184,legs=.35,shoulders=.5,neck=.3),A(eyeTilt=.45,cheek=.8,hollow=.7,lean=1.1,chinSlim=.4,browFierce=.6,lipUpper=.35),dict(tone=2.4,stubble=.6),dk,dict(style='bun',tie=.8),dict(muscle=.7,cut=.85,tattoo=3),{},{},mb),
 H('balatik','Balatik','m',{21:1.2,24:1.0,26:-.9},dict(height=176,shoulders=.3,neck=.2),A(eyeSize=.35,noseSlim=.1,jaw=.3,lean=.5,hollow=.2,smile=.4,mouthWide=.3),dict(tone=1.4,freckles=.35,stubble=.15),gn,dict(style='crop',color='#4a2c1a',length=1.1),dict(muscle=.5,cut=.5),{},{},dict(mb,shoulders=.6,chest=.2)),
 H('datu','Datu','m',{20:.2,24:-1.3,25:1.1,30:.9},dict(height=183,shoulders=.7,neck=.6,hands=.3),A(browRidge=.8,jaw=.8,noseBridge=.7,hollow=.6,eyeTall=-.25),dict(tone=2.9,stubble=1.2,relief=2.6,sun=.7),gy,dict(style='swept',grey=.75,length=1.0),dict(muscle=.9,cut=.8,tattoo=2),{},{},dict(mb,chest=1.2)),
]
json.dump(L,open('js/heroes.json','w'),separators=(',',':'))
J=[]
for h in L:
    if len(sys.argv)>1 and h['id'] not in sys.argv[1:]: continue
    m={**h['meas'],**h['bodym']};J.append(dict(n='h_'+h['id'],r=h['r'],meas=m,w=330,h=420,v='face',steps=14))
    J.append(dict(n='b_'+h['id'],r=h['r'],meas=m,w=330,h=640,v='front',steps=45))
json.dump(J,open('j.json','w'));open('hl.txt','w').write(' '.join(f'out/h_{h["id"]}.png' for h in L));open('bl.txt','w').write(' '.join(f'out/b_{h["id"]}.png' for h in L))
