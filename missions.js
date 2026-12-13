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