import type {Front} from './dashboard-schema';
export type FrontKey='m1'|'m2'|'m5'|'half';
export const FRONT_POINTS:{key:FrontKey;label:string}[]=[{key:'m1',label:'1分'},{key:'m2',label:'2分'},{key:'m5',label:'5分'},{key:'half',label:'前半の終わり'}];
export type Level='low'|'usual'|'high'|'none';
export const LEVEL_LABEL:Record<Level,string>={low:'低め',usual:'いつもどおり',high:'高め',none:'比較なし'};
export function frontLevel(front:Front,key:FrontKey):Level{
  const range=front.usual?.[key];if(!range)return 'none';
  return front.values[key]<range[0]?'low':front.values[key]>range[2]?'high':'usual';
}
export function frontSeconds(key:FrontKey,duration:number){return key==='m1'?60:key==='m2'?120:key==='m5'?300:duration/2;}
export function frontHeadline(front:Front){
  if(!front.usual)return '似た作品が少ないため、比べずに数字だけ表示しています';
  const pick=(level:Level)=>FRONT_POINTS.filter(p=>frontLevel(front,p.key)===level).map(p=>p.label);
  const low=pick('low'),high=pick('high');
  if(low.length===FRONT_POINTS.length)return '前半を通して、いつもより残っていません';
  if(high.length===FRONT_POINTS.length)return '前半を通して、いつもより残っています';
  if(low.length&&high.length)return low.join('・')+'は低め、'+high.join('・')+'は高めです';
  if(low.length)return low.join('・')+'で、いつもより残っていません';
  if(high.length)return high.join('・')+'で、いつもより残っています';
  return '前半は、いつもどおり残っています';
}
