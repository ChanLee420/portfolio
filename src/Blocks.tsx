export function Blocks(){
 const blocks=[]
 for(let z=0;z<3;z++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const x=(i-j)*37, y=(i+j)*21-z*44
   const dark=(i===1&&j===1&&z===2)||(i===2&&j===0&&z===1)||(j===2&&i===1&&z===0)
   const offset=z===2&&i===1&&j===1?-24:0
   if(z===2&&i===2&&j===0)continue
   blocks.push(<g key={blocks.length} transform={`translate(${x} ${y+offset})`} stroke={dark?'#141414':'#373737'} strokeWidth=".95" strokeLinejoin="round">
     <path fill={dark?'#393939':'white'} d="M0 -36 32 -18 0 0 -32 -18Z"/>
     <path fill={dark?'#222':'#ededed'} d="M-32 -18 0 0 0 37 -32 19Z"/>
     <path fill={dark?'#101010':'#bcbcbc'} d="M32 -18 0 0 0 37 32 19Z"/>
   </g>)
 }
 return <svg aria-hidden="true" viewBox="-220 -165 440 330" className="blocks">
 <defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle r=".85" cx="8" cy="8" fill="#d0d0d0"/></pattern></defs>
 <rect x="-216" y="-152" width="432" height="304" fill="url(#dots)"/>
 <g stroke="#999" strokeWidth=".8" strokeDasharray="4 5">
 <path d="M-180 102 180 -102 M-180 -102 180 102 M0 -155V155 M-106 -105V100 M106 -105V100"/>
 </g>
 {[-180,180].flatMap(x=>[-102,102].map(y=><path key={x+','+y} stroke="#333" d={`M${x-5} ${y}h10m-5 -5v10`}/>))}
 {blocks}</svg>
}
