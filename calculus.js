/* Calculus worlds: procedural questions with unique answer choices. */
const CALC=[
["Limit Portal","Limits and continuity"],["Tangent Laser","Tangent slopes"],["Cosmic Speed","Instantaneous rates"],["Power Planet","Power rule"],["Twin Star Fusion","Product rule"],["Quantum Divider","Quotient rule"],["Chain Reaction","Chain rule"],["Trig Warp","Trigonometric derivatives"],["Exponential Blast","Exponential and logarithmic derivatives"],["Mountain Explorer","Increasing and decreasing functions"],["Peak Hunter","Critical points and extrema"],["Curvature Galaxy","Concavity and inflection"],["Rocket Acceleration","Position, velocity and acceleration"],["Space Station Builder","Optimization"],["Expanding Universe","Related rates"],
["Reverse Time","Antiderivatives"],["Energy Harvest","Riemann sums"],["Cosmic Territory","Definite integrals"],["Dark Energy","Signed area"],["Universe Bridge","Fundamental theorem"],["Variable Portal","Substitution"],["Twin Galaxy","Area between curves"],["Fuel Collector","Accumulation"],["Space Journey","Displacement and distance"],["Planet Builder","Volumes of revolution"],["Cosmic Balance","Average value"],["Infinite Expedition","Improper integrals"],["Growth Simulator","Differential equations"],
["Star Integration","Integration by parts"],["Fraction Splitter","Partial fractions"],["Euler Navigation","Euler's method"],["Parametric Flight","Parametric derivatives"],["Polar Universe","Polar area"],["Infinite Stars","Sequences"],["Cosmic Convergence","Series convergence"],["Taylor Telescope","Taylor series"],["Infinity Master","Mixed calculus challenges"]];
const GALAXIES=[["Pre-Calculus Galaxy",0,6],["Derivative Galaxy",6,21],["Integral Galaxy",21,34],["Advanced Calculus Galaxy · AP BC",34,43]];
const supers=n=>String(n).split("").map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
function calculusMissions(index,rng=Math.random){
 const rand=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),pick=a=>a[rand(0,a.length-1)];
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rand(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
 const num=x=>String(Math.round(x*10000)/10000), pow=(c,n)=>c+"x"+(n===1?"":supers(n)),frac=(a,b)=>{const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);const d=gcd(a,b);return b/d===1?String(a/d):a/d+"/"+b/d;};
 function q(prompt,answer,wrong,hint,extra={}){
  answer=String(answer);const unique=[...new Set(wrong.map(String))].filter(x=>x!==answer);
  if(unique.length<3)throw Error("Not enough distinct choices: "+prompt);
  const choices=shuffle([answer,...unique.slice(0,3)]);
  return {prompt,choices,answer:choices.indexOf(answer),hint,...extra};
 }
 function n(prompt,value,hint,extra={}){return q(prompt,num(value),[1,-1,2,-2,3,-3,5].map(d=>num(value+d)),hint,extra);}
 function one(k,j){
  const a=rand(2,5),b=rand(1,4),c=rand(2,4),t=rand(1,3),p=rand(3,5);
  switch(k){
  case 0:return n("Find lim as x → "+t+" of (x² − "+t*t+")/(x − "+t+").",2*t,"Factor the numerator and cancel x − "+t+".",{plot:{kind:"limit",a:t}});
  case 1:return n("Choose the tangent laser slope for y = x² at x = "+t+".",2*t,"Differentiate x² to get 2x.",{plot:{kind:"tangent",a:t}});
  case 2:return n("A rocket travels s(t) = "+a+"t² + "+b+"t. Find its velocity at t = "+t+".",2*a*t+b,"Velocity is ds/dt.");
  case 3:return q("Differentiate "+pow(a,p)+".",pow(a*p,p-1),[pow(a,p-1),pow(a*p,p),pow(a,p+1)],"Multiply by the exponent, then subtract one from it.");
  case 4:return q("Differentiate x²(x + "+b+").","3x² + "+2*b+"x",["2x² + "+b+"x","3x² + "+b+"x","2x"],"Use (uv)' = u'v + uv'.");
  case 5:return q("Differentiate x/(x + "+b+").",b+"/(x + "+b+")²",["1/(x + "+b+")²","−"+b+"/(x + "+b+")²","1/(x + "+b+")","0"],"Use (u'v − uv')/v².",{plot:null});
  case 6:return q("Differentiate ("+a+"x + "+b+")³.",3*a+"("+a+"x + "+b+")²",["3("+a+"x + "+b+")²",a+"("+a+"x + "+b+")²",3*a+"("+a+"x + "+b+")³"],"Differentiate outside, then multiply by the inside derivative.");
  case 7:return j%2===0?q("Differentiate sin("+a+"x).",a+"cos("+a+"x)",["cos("+a+"x)","−"+a+"cos("+a+"x)",a+"sin("+a+"x)"],"Apply the chain rule to sine."):q("Differentiate cos("+a+"x).","−"+a+"sin("+a+"x)",[a+"sin("+a+"x)","−sin("+a+"x)",a+"cos("+a+"x)"],"The derivative of cosine is negative sine.");
  case 8:return j%2===0?q("Differentiate e^("+a+"x).",a+"e^("+a+"x)",["e^("+a+"x)",a+"x e^("+a+"x)","e^x"],"Multiply the exponential by its exponent's derivative."):q("Differentiate ln(x + "+b+").","1/(x + "+b+")",["ln(x + "+b+")","1/x","x + "+b],"For ln(u), use u'/u.");
  case 9:return q("Where is y = (x − "+t+")² increasing?","x > "+t,["x < "+t,"All real x","Nowhere"],"The derivative 2(x − "+t+") is positive to the right.",{plot:{kind:"vertex",a:t}});
  case 10:return n("Find the x-coordinate of the minimum of y = (x − "+t+")² + "+b+".",t,"Set the first derivative equal to zero.",{plot:{kind:"vertex",a:t}});
  case 11:return n("Find the inflection x-coordinate of y = (x − "+t+")³.",t,"Set the second derivative to zero and check its sign change.",{plot:{kind:"cubic",a:t}});
  case 12:return n("Position is s(t) = "+a+"t³ + "+b+"t². Find acceleration at t = "+t+".",6*a*t+2*b,"Differentiate position twice.");
  case 13:return n("A rectangular space station has perimeter "+4*a+" m. What width maximizes area?",a,"A square maximizes area for a fixed perimeter.");
  case 14:return n("A circular shield has radius "+a+" m growing at "+b+" m/s. Find dA/dt divided by π.",2*a*b,"Differentiate A = πr² with respect to time.");
  case 15:return q("Find an antiderivative of "+pow(a*p,p-1)+".",pow(a,p)+" + C",[pow(a*p,p)+" + C",pow(a,p-1)+" + C",pow(a*p,p-2)+" + C"],"Raise the exponent by one and divide by the new exponent.");
  case 16:return n("Harvest the right-endpoint sum for f(x) = "+a+"x on [0, "+t+"] using "+t+" rectangles.",a*t*(t+1)/2,"Each rectangle has width 1; sum f(1), …, f("+t+").",{plot:{kind:"riemann",a,t}});
  case 17:return n("Evaluate ∫ from 0 to "+t+" of "+2*a+"x dx.",a*t*t,"An antiderivative is "+a+"x².",{plot:{kind:"area",a:2*a,t}});
  case 18:return n("Evaluate ∫ from −"+t+" to "+t+" of "+a+"x dx.",0,"The negative and positive signed areas cancel.",{plot:{kind:"signed",a,t}});
  case 19:return n("F(x) = ∫ from 0 to x of ("+a+"u² + "+b+") du. Find F'("+t+").",a*t*t+b,"The fundamental theorem gives F'(x) = "+a+"x² + "+b+".");
  case 20:return q("Integrate "+2*a+"x(x² + "+b+")² dx.",frac(a,3)+"(x² + "+b+")³ + C",[a+"(x² + "+b+")³ + C",frac(a,2)+"(x² + "+b+")² + C",frac(a,3)+"(x² + "+b+")² + C"],"Substitute u = x² + "+b+", du = 2x dx.");
  case 21:return n("Find the area between y = "+a+" and y = 0 from x = 0 to "+t+".",a*t,"Integrate upper minus lower.",{plot:{kind:"rectangle",a,t}});
  case 22:return n("Fuel enters at rate "+2*a+"t + "+b+" L/s. How much enters from 0 to "+t+" seconds?",a*t*t+b*t,"Integrate the flow rate over time.");
  case 23:return j%2===0?n("Velocity is "+a+"(t − "+t+"). Find displacement from time 0 to "+2*t+".",0,"Signed areas cancel."):n("Velocity is "+a+"(t − "+t+"). Find total distance from time 0 to "+2*t+".",a*t*t,"Split at the turning point and add absolute areas.",{plot:{kind:"distance",a,t}});
  case 24:return n("Rotate y = "+a+" about the x-axis on [0, "+t+"]. Find volume divided by π.",a*a*t,"Use the disk method: integrate radius squared.");
  case 25:return n("Find the average value of f(x) = "+2*a+"x + "+b+" on [0, "+t+"].",a*t+b,"Divide the definite integral by interval length.");
  case 26:return q("Evaluate ∫ from "+a+" to ∞ of 1/x² dx.",frac(1,a),["0","1","Diverges",frac(1,a+1)],"Use the antiderivative −1/x and take the upper limit.");
  case 27:return n("A population satisfies P' = "+a+"P. If P(0) = "+b+", find P'(0).",a*b,"Substitute the initial population into the differential equation.");
  case 28:return q("Integrate "+a+"x e^x dx.",a+"(x − 1)e^x + C",[a+"xe^x + C",a+"(x + 1)e^x + C",a+"e^x + C"],"Use integration by parts with u = x and dv = e^x dx.");
  case 29:return q("Decompose "+b+"/[x(x + "+a+")] into partial fractions.",frac(b,a)+"/x − "+frac(b,a)+"/(x + "+a+")",[frac(b,a)+"/x + "+frac(b,a)+"/(x + "+a+")",b+"/x",b+"/(x + "+a+")"],"Multiply by the denominator and compare coefficients.");
  case 30:return n("Euler navigation: y' = "+a+"x + y, y(0) = "+b+". Use one step h = 0.5 to estimate y(0.5).",1.5*b,"Next y = current y + h × slope.");
  case 31:return n("For x(t) = t², y(t) = "+a+"t² + "+b+"t, find dy/dx at t = 1.",a+b/2,"Divide dy/dt by dx/dt.");
  case 32:return n("A polar circle has r = "+a+". Find its area divided by π.",a*a,"Integrate r²/2 from 0 to 2π.");
  case 33:return n("Find lim as n → ∞ of ("+a+"n + "+b+")/("+c+"n + 1).",a/c,"Divide top and bottom by n; round to four decimals if needed.");
  case 34:return j%2===0?q("Does Σ 1/n^"+p+" from n = 1 to ∞ converge?","Converges (p > 1)",["Diverges (p > 1)","Diverges by the term test","Oscillates"],"A p-series converges when p > 1."):q("Find the sum Σ ("+frac(1,a)+")^n from n = 0 to ∞.",frac(a,a-1),[frac(1,a),String(a),"0","Diverges"],"Use the geometric sum 1/(1 − r).");
  case 35:return q("Find the x² coefficient in the Maclaurin series of e^("+a+"x).",frac(a*a,2),[String(a*a),String(a),frac(a,2),"1","0"],"The coefficient is f''(0)/2!.");
  case 36:return one(pick([1,6,17,19,28,31,34,35]),j);
  default:throw Error("Unknown calculus game "+k);
 }}
 return Array.from({length:3},(_,j)=>one(index,j));
}
if(typeof module!=="undefined")module.exports={CALC,GALAXIES,calculusMissions};
