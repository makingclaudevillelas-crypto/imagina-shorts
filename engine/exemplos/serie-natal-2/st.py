import json,re
s=open('web/story.js').read(); F=json.loads(re.search(r'const T_ = (\{.*?\});',s)[1])
k=dict(hook=0,a=30); pts=[0,30]+[F[x]+14 for x in ('presente','real','quinh','c58','tem','sanf','escola','sol','oferta','duz','fechado','iguz','dormiu','cocos','devol','fuga','noite','cade','gelou','parede','sozinha','sanf2','ped2')]
print(','.join(map(str,pts)))
