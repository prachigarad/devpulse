export const iso=(d:Date)=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
export const daysAgo=(n:number)=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
