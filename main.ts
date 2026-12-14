G=require("fs"),p='/input/',f=G.readdirSync(p)[0];
G.writeFileSync('/output/'+f.slice(0,-2)+"out",(G.readFileSync(p+f)+'').replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))