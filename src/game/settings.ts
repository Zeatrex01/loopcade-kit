import {Game} from '../engine'
import {mountMenu} from '../../integrations/mobile/menu.js'
import '../../integrations/mobile/menu.css'
import './settings.css'
import {isEN} from './i18n'
import {MenuScene} from './scenes/MenuScene'
import {PlayScene} from './scenes/PlayScene'

export function settings(game:Game){
 const root=document.createElement('div')
 root.className='lc-menu runner'
 document.body.append(root)
 const lang=()=>isEN()?'en':'tr'
 document.documentElement.lang=lang()
 const menu=mountMenu(root,{
   title:game.manifest.title,lang:lang(),
   labels:(language):Record<string,string>=>language==='en'?{play:'Play',back:'Back',pause:'Pause',paused:'Paused',settings:'Settings',graphics:'Graphics',
     audio:'Audio',continue:'Resume',menu:'Home',leave:'Leave this round?',yes:'Leave',no:'Stay',
     reset:'Reset',unsaved:'Settings apply to this session only.'}:{},
   apply:p=>game.preferences(p.graphics,p.audio),
   releaseInput:()=>game.input.clear(),
   pause:()=>game.holdMenu(true),
   resume:()=>game.holdMenu(false),
   start:()=>game.go(new PlayScene()),
   home:()=>{
     if(game.run.active)game.run.quit()
     game.go(new MenuScene())
     game.holdMenu(false)
   }
 })
 window.Loopcade.on('welcome',()=>{
   document.documentElement.lang=lang()
   menu.setLocale(lang())
 })
 game.onScene=scene=>{
   if(scene instanceof PlayScene)menu.syncPlaying()
   root.hidden=game.run.replaying
 }
 game.onInterrupt=()=>menu.pause()
}
