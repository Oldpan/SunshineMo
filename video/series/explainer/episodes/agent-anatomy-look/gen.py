# agent-anatomy-shorts 的画风样张（贴纸、蓝图、暗色发布会、电光蓝各三帧），只用来出静帧，不是一期视频。
# 本脚本生成 script.yaml；定下画风后整个目录可以删。
styles={'sticker':('sticker','stickerdark','sticker'),'blueprint':('blueprint',)*3,'keynote':('keynote',)*3,'pop':('pop',)*3}
o='''meta:
  title: look
  topic: look
  source: x
  voice: qwen-longanhuan
  fps: 30
  width: 1080
  height: 1920
scenes:
'''
L=['想一步，做一步，看看结果，再想下一步。','环境给出反馈：柜子上有一个花瓶。','只推理的方法，56% 的错误来自幻觉。']
for s,t in styles.items():
    for n,th,l in zip(('loop','trace','data'),t,L):
        o+=f'  - id: {n}_{s}\n    theme: {th}\n    beats: ["{l}"]\n    hold: 2\n'
open('script.yaml','w').write(o)
