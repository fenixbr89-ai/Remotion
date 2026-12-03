import subprocess
ids=['c01','c02','c03','c04','c05','c06','c07','c08','c09','c10']
D=[3.0, 3.3, 3.8, 3.8, 3.8, 2.9, 4.3, 3.1, 3.0, 4.2]
trans=['smoothup','zoomin','smoothleft','fade','circleopen','smoothright','fadeblack','smoothup','circleopen']
T=0.5
inp=[]; 
for i in ids: inp+=['-i',f'cenas/{i}.mp4']
f=[]; prev='[0:v]'; off=0
for k in range(1,len(ids)):
    off+=D[k-1]
    out=f'[v{k}]'
    f.append(f'{prev}[{k}:v]xfade=transition={trans[k-1]}:duration={T}:offset={off:.3f}{out}')
    prev=out
cmd=['ffmpeg','-y','-v','error',*inp,'-filter_complex',';'.join(f),'-map',prev,'-c:v','libx264','-crf','18','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','-r','30','nomadix_chegamos.mp4']
subprocess.run(cmd,check=True)
print('ok', sum(D))
