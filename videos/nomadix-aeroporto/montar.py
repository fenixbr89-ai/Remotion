import subprocess, json, os
HQ=os.environ.get('HQ'); DIRC='cenas_hq' if HQ else 'cenas'
TM=json.load(open('src/timing.json'))
ids_old=['c01','c02','n01','n02','c03','n03','n04','c04','n05','n06','n07','c05','c06','c07','n08','n09','n10','n11','n12','c09','n13']
D_old=[2.2,2.7,2.3,2.7,3.6,3.6,3.6,3.8,2.4,4.4,4.6,3.2,3.8,3.6,5.0,2.8,2.6,3.2,5.0,3.0,4.6]
ids=[c for c,_ in TM['cenas']]
D=[d for _,d in TM['cenas']]
trans=['smoothup','smoothleft','smoothright','smoothleft','circleopen','fadeblack','smoothleft','smoothright','zoomin','circleopen','fade','smoothup','smoothleft','zoomin','smoothright','smoothleft','smoothright','zoomin','smoothup','circleopen']
T=0.5
inp=[]; 
for i in ids: inp+=['-i',f'{DIRC}/{i}.mp4']
inp+=['-i','audio/narracao.wav']
f=[]; prev='[0:v]'; off=0
for k in range(1,len(ids)):
    off+=D[k-1]
    out=f'[v{k}]'
    f.append(f'{prev}[{k}:v]xfade=transition={trans[k-1]}:duration={T}:offset={off:.3f}{out}')
    prev=out
cmd=['ffmpeg','-y','-v','error',*inp,'-filter_complex',';'.join(f),'-map',prev,'-map',f'{len(ids)}:a','-c:a','aac','-b:a','320k' if HQ else '192k','-shortest','-c:v','libx264','-crf','12' if HQ else '18','-preset','veryslow' if HQ else 'slow','-profile:v','high','-tune','animation','-pix_fmt','yuv420p','-movflags','+faststart','-r','30','nomadix_chegamos_hq.mp4' if HQ else 'nomadix_chegamos.mp4']
subprocess.run(cmd,check=True)
print('ok', sum(D))
