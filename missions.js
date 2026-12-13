/* Coordinates in graph units. Every mission has one correct selectable planet. */
const W=[
{title:"Coordinate Galaxy",character:"Skeleton",asset:"skeleton",color:"#a68bfa",xp:100,description:"Read the cosmic grid.",missions:[
{prompt:"Land at (2, 4).",hint:"Move 2 right and 4 up from the origin.",points:[[-3,1],[-1,3],[2,4],[3,-2],[-2,-3]],answer:2},
{prompt:"Find (-3, -2).",hint:"Negative x is left; negative y is down.",points:[[-3,2],[3,-2],[-2,-3],[-3,-2],[0,3]],answer:3},
{prompt:"Find the planet on the y-axis.",hint:"Points on the y-axis have x = 0.",points:[[2,0],[0,3],[-3,-1],[3,3]],answer:1}]},
{title:"Function Factory",character:"Goblin",asset:"goblin",color:"#a8dc65",xp:150,description:"Find the factory's secret rule.",missions:[
{prompt:"The machine uses y = 2x + 1. Find its output planet when x = 2.",hint:"Double 2, then add 1.",points:[[2,1],[2,5],[2,3],[-2,-3]],answer:1,curve:"2*x+1"},
{prompt:"For y = x², choose the output planet for x = -2.",hint:"(-2) × (-2) = 4.",points:[[-2,-4],[2,4],[-2,4],[-2,2]],answer:2,curve:"x*x"},
{prompt:"Which planet lies on y = -x + 2?",hint:"Subtract each x from 2 and compare with y.",points:[[-2,1],[1,3],[3,1],[-1,3]],answer:3,curve:"-x+2"}]},
{title:"Slope Speedway",character:"Tin Can",asset:"tin-can",color:"#78c7f2",xp:200,description:"Build a spaceship route.",missions:[
{prompt:"Launch from (0, 0). Choose a destination with slope 2.",hint:"Rise / run = 2.",points:[[2,2],[2,4],[4,2],[-2,4]],answer:1,anchor:[0,0],slope:2},
{prompt:"Start at (0, 1). Choose a planet on a route with slope -1.",hint:"For each step right, move one down.",points:[[2,3],[3,1],[3,-2],[-2,0]],answer:2,anchor:[0,1],slope:-1},
{prompt:"Choose the y-intercept of y = ½x - 2.",hint:"The intercept is where x = 0.",points:[[-2,0],[0,2],[0,-2],[4,0]],answer:2,curve:"x/2-2"}]},
{title:"Trigonometry Orbit",character:"Snake",asset:"snake",color:"#65dfbd",xp:250,description:"Navigate the circular orbit.",missions:[
{prompt:"Find the planet at 90° counterclockwise from the positive x-axis.",hint:"90° points straight up.",points:[[4,0],[0,4],[-4,0],[0,-4]],answer:1,orbit:true},
{prompt:"Choose the planet where cosine is -1.",hint:"Cosine is the horizontal coordinate divided by orbit radius.",points:[[0,4],[4,0],[0,-4],[-4,0]],answer:3,orbit:true},
{prompt:"Choose the 45° planet. It has equal positive sine and cosine.",hint:"The first quadrant is upper right.",points:[[-2.83,2.83],[2.83,-2.83],[2.83,2.83],[-2.83,-2.83]],answer:2,orbit:true}]},
{title:"Polynomial Nebula",character:"Automaton",asset:"automaton",color:"#ffac50",xp:300,description:"Discover cosmic curves.",missions:[
{prompt:"Which planet is the vertex of y = x² - 2?",hint:"The lowest point is directly on the y-axis.",points:[[-2,2],[0,2],[0,-2],[2,2]],answer:2,curve:"x*x-2"},
{prompt:"Find the planet on y = x³ when x = -1.",hint:"Three negative factors make a negative result.",points:[[-1,1],[1,1],[-1,-1],[1,-1]],answer:2,curve:"x*x*x"},
{prompt:"Which planet is a root of y = x² - 4?",hint:"A root has y = 0 and satisfies the equation.",points:[[0,-4],[1,0],[-2,0],[3,0]],answer:2,curve:"x*x-4"}]},
{title:"Infinity Kingdom",character:"The King",asset:"king",color:"#fc7880",xp:500,description:"Approach infinity and conquer the final challenge.",missions:[
{prompt:"On y = x², which marked x-value is closest to 2?",hint:"Compare the horizontal distance to x = 2.",points:[[-1,1],[0,0],[1.9,3.61],[-2,4]],answer:2,curve:"x*x"},
{prompt:"As x approaches 1 on y = 2x + 1, which planet represents the limit point?",hint:"The nearby output approaches 3.",points:[[1,-1],[1,3],[0,1],[-1,-1]],answer:1,curve:"2*x+1"},
{prompt:"The King's final route follows y = x² - 1. Find the planet where x = -2.",hint:"Square -2, then subtract 1.",points:[[-2,-3],[2,3],[-2,3],[0,-1]],answer:2,curve:"x*x-1"}]}
];

/* Generate fresh problems from mathematical rules, not from a fixed question bank. */
function generateMissions(world, rng=Math.random){
  const pick=a=>a[Math.floor(rng()*a.length)], ints=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), nz=[-3,-2,-1,1,2,3], round=x=>Math.round(x*100)/100;
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const grid=ints(-4,4).flatMap(x=>ints(-4,4).map(y=>[x,y]));
  const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  const fmt=p=>"("+p.join(", ")+")";
  const linear=(a,b)=>"y = "+(a===1?"x":a===-1?"−x":a+"x")+(b>0?" + "+b:b<0?" − "+(-b):"");
  const shift=b=>b>0?" + "+b:b<0?" − "+(-b):"";
  function make(prompt,hint,target,correct,extra={},pool=grid){
    // Separate planet centers by at least 44 screen units; avoid the launch marker.
    const far=(a,b)=>Math.hypot(45*(a[0]-b[0]),34*(a[1]-b[1]))>=45;
    const points=[target];
    for(const p of shuffle(pool)){
      if(!correct(p)&&points.every(t=>far(p,t))&&(!extra.anchor||far(p,extra.anchor)))points.push(p);
      if(points.length===4)break;
    }
    if(points.length!==4)throw Error("Insufficient distinct planets: "+prompt);
    const options=shuffle(points);
    return {prompt,hint,points:options,answer:options.findIndex(p=>same(p,target)),...extra};
  }
  const coord=()=>{const t=[pick(nz),pick(nz)];return make("Land at "+fmt(t)+".","Read x first, then y. Negative means left or down.",t,p=>same(p,t));};
  const axis=()=>{const a=pick(["x","y"]),k=a==="x"?1:0,t=a==="x"?[pick(nz),0]:[0,pick(nz)];return make("Find the planet on the "+a+"-axis.","The "+(a==="x"?"y":"x")+" coordinate must be zero.",t,p=>p[k]===0);};
  const output=(a,b)=>{const f=x=>a*x+b,x=pick(nz.filter(x=>Math.abs(f(x))<=4)),t=[x,f(x)];return make("For "+linear(a,b)+", find the output planet when x = "+x+".","Multiply "+x+" by "+a+", then add "+b+".",t,p=>same(p,t),{curve:f},grid.filter(p=>p[0]===x).concat(grid));};
  const onLine=()=>{const a=pick([-2,-1,1,2]),b=pick(ints(-2,2)),f=x=>a*x+b,t=pick(grid.filter(p=>p[1]===f(p[0])));return make("Which planet lies on "+linear(a,b)+"?","Substitute each x into the rule and compare y.",t,p=>p[1]===f(p[0]),{curve:f});};
  const square=()=>{const b=pick(ints(-2,0)),x=pick([-2,-1,1,2]),f=x=>x*x+b,t=[x,f(x)];return make("For y = x²"+shift(b)+", find the planet when x = "+x+".","Square "+x+" first, then add "+b+".",t,p=>same(p,t),{curve:f});};
  const slope=()=>{const a=pick([-2,-1,1,2]),anchor=[0,pick(ints(-1,1))],f=x=>anchor[1]+a*x,t=pick(grid.filter(p=>Math.abs(p[0])>=1&&p[1]===f(p[0])));return make("Launch from "+fmt(anchor)+". Choose a destination with slope "+a+".","Rise divided by run must equal "+a+".",t,p=>p[1]===f(p[0]),{anchor,slope:a});};
  const intercept=()=>{const a=pick([-2,-1,1,2]),b=pick(nz),t=[0,b];return make("Choose the y-intercept of "+linear(a,b)+".","The y-intercept has x = 0.",t,p=>same(p,t),{curve:x=>a*x+b});};
  const orbitPoints=[0,45,90,135,180,225,270,315].map(a=>[round(4*Math.cos(a*Math.PI/180)),round(4*Math.sin(a*Math.PI/180))]);
  const angle=()=>{const a=pick([0,45,90,135,180,225,270,315]),t=orbitPoints[a/45];return make("Find the planet at "+a+"° counterclockwise from the positive x-axis.","Start on the positive x-axis and turn counterclockwise.",t,p=>same(p,t),{orbit:true},orbitPoints);};
  const trig=()=>{const kind=pick(["sine","cosine"]),k=kind==="sine"?1:0,v=pick([-1,1]),t=orbitPoints.find(p=>p[k]===4*v);return make("Choose the planet where "+kind+" is "+v+".",kind==="sine"?"Sine is y divided by the orbit radius.":"Cosine is x divided by the orbit radius.",t,p=>p[k]===4*v,{orbit:true},orbitPoints);};
  const quadrant=()=>{const n=pick([1,2,3,4]),t=orbitPoints[[1,3,5,7][n-1]],correct=p=>p[0]*t[0]>0&&p[1]*t[1]>0;return make("Choose the planet in quadrant "+["I","II","III","IV"][n-1]+".","Quadrants run counterclockwise from the upper right.",t,correct,{orbit:true},orbitPoints);};
  const vertex=()=>{const h=pick(ints(-2,2)),b=pick(ints(-3,1)),t=[h,b],f=x=>(x-h)**2+b;return make("Find the vertex of y = (x"+shift(-h)+")²"+shift(b)+".","The parabola reaches its minimum at x = "+h+".",t,p=>same(p,t),{curve:f});};
  const cubic=()=>{const x=pick([-1,1]),b=pick(ints(-2,2)),f=x=>x*x*x+b,t=[x,f(x)];return make("For y = x³"+shift(b)+", find the planet when x = "+x+".","Cube "+x+", then add "+b+".",t,p=>same(p,t),{curve:f});};
  const root=()=>{const k=pick([1,2]),t=[pick([-k,k]),0];return make("Which planet is a root of y = x² − "+k*k+"?","A root has y = 0 and satisfies the rule.",t,p=>p[1]===0&&p[0]*p[0]===k*k,{curve:x=>x*x-k*k});};
  const near=()=>{const x=pick(nz),t=[x+pick([-.2,.2]),pick([-2,0,2])];return make("Which planet has an x-coordinate closest to "+x+"?","Compare horizontal distance to x = "+x+".",t,p=>Math.abs(p[0]-x)<=Math.abs(t[0]-x)+1e-8);};
  const limit=()=>{const a=pick([-2,-1,1,2]),b=pick(ints(-2,2)),f=x=>a*x+b,x=pick(nz.filter(x=>Math.abs(f(x))<=4)),t=[x,f(x)];return make("As x approaches "+x+" on "+linear(a,b)+", choose the limit point.","The output approaches "+a+" × "+x+" + "+b+".",t,p=>same(p,t),{curve:f});};
  return [[coord,coord,axis],[()=>output(pick([-2,-1,1,2]),pick(ints(-2,2))),square,onLine],[slope,slope,intercept],[angle,trig,quadrant],[vertex,cubic,root],[near,limit,square]][world].map(fn=>fn());
}
function freshMissions(world, previous="", rng=Math.random){
  let missions,signature;
  // Avoid immediately repeating a complete set, even after a browser refresh.
  for(let i=0;i<12;i++){
    missions=generateMissions(world,rng);
    signature=JSON.stringify(missions);
    if(signature!==previous)return {missions,signature};
  }
  return {missions,signature};
}
if(typeof module!=="undefined")module.exports={generateMissions,freshMissions};
