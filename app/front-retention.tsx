'use client';
import type {CatalogVideo,Video} from '@/lib/dashboard-schema';
import {pendingLabel} from '@/lib/data-state';
import {FRONT_POINTS,LEVEL_LABEL,frontHeadline,frontLevel,frontSeconds} from '@/lib/front-retention';
const percent=(n:number)=>Math.round(n*100);
const clock=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
const signed=(n:number)=>n===0?'±0':n>0?'+'+n:'−'+Math.abs(n);

export default function FrontRetention({video,onSeek}:{video:Video;onSeek:(n:number)=>void}){
  const front=video.front;
  if(!front){
    if(video.retention.points.length)return null;
    return <section className="panel front-panel"><h2>前半で何％残ったか</h2><p className="front-headline">{pendingLabel(video.retention.status,video.publishedAt)}</p><p className="data-note">維持率はYouTube側の集計が終わってから表示します。公開からおよそ3日後が目安です。</p></section>;
  }
  return <section className="panel front-panel" aria-label="前半で何％残ったか">
    <h2>前半で何％残ったか</h2>
    <p className="front-headline">{frontHeadline(front)}</p>
    <div className="front-tiles">{FRONT_POINTS.map(({key,label})=>{
      const level=frontLevel(front,key),usual=front.usual?.[key],value=percent(front.values[key]),seconds=frontSeconds(key,video.durationSeconds);
      return <button key={key} className={'front-tile '+level} onClick={()=>onSeek(Math.max(0,seconds-10))} aria-label={`${label}時点 ${value}％、${LEVEL_LABEL[level]}。この少し前から再生`}>
        <span>{label}{key==='half'&&<small>（{clock(seconds)}）</small>}</span><strong>{value}<i>%</i></strong><b>{LEVEL_LABEL[level]}</b>
        {usual&&<small>いつも {percent(usual[1])}%（{signed(value-percent(usual[1]))}）</small>}
      </button>;})}</div>
    <details className="data-note"><summary>「いつも」とは</summary><p>長さ（±20％）と公開時期が近い{front.peers}本の真ん中の値です。その半分が入る範囲を「いつもどおり」、下を「低め」、上を「高め」としています。{front.peers<10&&'10本に満たないため比べていません。'}</p><p>維持率は約{Math.round(video.durationSeconds/100)}秒ごとの値から計算した目安です。アバンの終わりは作品ごとに違うため、1分を目安にしてください。再生が広がると率は下がりやすく、「低め」だけで出来の悪さは判断できません。</p></details>
  </section>;
}
export function FrontChips({video}:{video:CatalogVideo}){
  const front=video.front;if(!front)return null;
  return <div className="front-chips" aria-label="前半の残り率"><span>残った割合</span>{FRONT_POINTS.filter(p=>p.key!=='m2').map(({key,label})=>{const level=frontLevel(front,key);return <span key={key} className={'front-chip '+level}>{label} <b>{percent(front.values[key])}%</b>{level!=='none'&&' '+LEVEL_LABEL[level]}</span>;})}</div>;
}
