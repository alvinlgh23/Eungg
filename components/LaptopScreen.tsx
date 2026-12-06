'use client';
import {useEffect,useRef} from 'react';
import {games} from '@/content/games';

/** The laptop's screen: a modal list of the games hosted around eungg. A native dialog, so focus
 * is trapped and Escape closes it. Clicking outside closes it; "shut the laptop" also shuts the lid. */
export default function LaptopScreen({open,onClose,onShut}:{open:boolean;onClose:()=>void;onShut:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dialog=ref.current;if(!dialog)return;if(open&&!dialog.open)dialog.showModal();else if(!open&&dialog.open)dialog.close();},[open]);
 return <dialog ref={ref} className="laptop-screen" aria-labelledby="laptop-title" onClose={onClose} onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
  <div className="laptop-frame">
   <div className="laptop-bar"><span className="laptop-dots" aria-hidden="true"><i/><i/><i/></span><h2 id="laptop-title">~/eungi/games</h2><button className="laptop-close" aria-label="Close the screen" onClick={onClose}>×</button></div>
   <p className="laptop-intro">things made when nobody asked.</p>
   {games.length?<ul className="laptop-list">{games.map(game=>{const external=game.href?.startsWith('http');const body=<><span className="laptop-title">{game.title}</span><span className="laptop-blurb">{game.blurb}</span>{game.status==='soon'&&<span className="laptop-tag">soon</span>}</>;
    return <li key={game.id}>{game.status==='live'&&game.href?<a href={game.href} target={external?'_blank':undefined} rel={external?'noopener':undefined}>{body}<span className="laptop-go" aria-hidden="true">→</span></a>:<div className="laptop-soon">{body}</div>}</li>;})}</ul>:<p className="laptop-empty">nothing here yet. whatever.</p>}
   <button className="laptop-shut" onClick={onShut}>Shut the laptop</button>
  </div>
 </dialog>;
}
