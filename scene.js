// Local metres. x east, n north; all footprints and placements are approximate.
window.FARM = {
  width:145, depth:215,
  structures:[
    {id:"home",x:60,n:75,w:18,d:14,h:2.9,roof:1.7,kind:"house"},
    {id:"carport",x:45,n:75,w:9,d:8,h:3,kind:"carport"},
    {id:"north-home",x:64,n:132,w:12,d:31,h:2.8,roof:1.3,kind:"house"},
    {id:"south-home",x:63,n:29,w:18,d:16,h:3,roof:1.8,kind:"house"},
    {id:"barn",x:112,n:184,w:40,d:32,h:5.5,roof:1.7,kind:"barn"},
    {id:"block-shed",x:20,n:146,w:8,d:5,h:2.8,kind:"shed"}
  ],
  trees:[[44,60,12,10,"bare"],[49,85,10,8,"evergreen"],[35,80,9,7,"evergreen"],[42,47,12,11,"bare"],[49,25,10,8,"evergreen"],[73,20,12,10,"bare"],[73,46,11,9,"evergreen"],[97,64,8,7,"evergreen"],[107,85,6,5,"bare"],[94,111,7,5,"bare"],[102,140,10,8,"evergreen"],[71,145,9,7,"evergreen"],[39,151,9,7,"bare"],[117,10,7,6,"evergreen"],[106,13,8,6,"evergreen"],[92,37,5,4,"bare"],[103,48,5,4,"bare"],[95,98,6,4,"bare"],[110,122,4,3,"bare"]],
  windmill:[36,95], frame:[45,96], poles:[[30,88],[30,148],[76,151],[81,92],[82,35],[115,160]],
  points:{yard:[48,84,-0.75],windmill:[36,86,0],home:[59,58,0],barn:[110,159,0],field:[13,49,-1.4]},
  // Rectangles: xMin, northMin, xMax, northMax, surface type.
  surfaces:[[34,12,78,47,"grass"],[85,4,122,151,"grass"],[35,58,50,78,"grass"],[36,61,77,90,"gravel"],[0,152,145,166,"gravel"],[76,0,82,215,"road"],[0,0,27,150,"field"],[0,169,36,215,"field"]]
};
