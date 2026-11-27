// Run in a browser after loading the reference and sizing scripts.
function assert(condition,message){if(!condition)throw Error(message);}
assert(sizeOperations(700,140000,0).some(x=>x.name==="Extra Small"&&x.n===1),"Single-node boundary");
assert(!sizeOperations(701,140000,0).some(x=>x.name==="Extra Small"),"Object limit");
assert(!sizeOperations(576000,81600001,0).some(x=>x.name==="Large"),"Cluster metric cap");
assert(!sizeOperations(700,140000,20).some(x=>x.name==="Extra Small"),"Capacity margin");
assert(sizeOperations(1056001,1,0).length===0,"Global object limit");
console.log("Operations sizing tests passed");