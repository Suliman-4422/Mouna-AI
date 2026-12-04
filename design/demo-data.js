/* Presentation fixtures only. Replace at the integration boundary, never copy prices into production UI. */
window.MOUNA_DEMO = {
  // Signed-in demo person. The real app replaces this with the user's profile and household from Supabase.
  profile:{first:['Mahmud','محمود'], name:['Mahmud Salah','محمود صلاح'], initials:'MS', household:['The Hassan home','بيت حسن']},
  stores: [
    {id:'nour', name:['El Nour Market','النور ماركت'], area:['Smouha','سموحة'], mark:'EN', delivery:15, eta:35, open:true, color:'violet'},
    {id:'bahary', name:['Bahary Supermarket','بحري سوبرماركت'], area:['Bahary','بحري'], mark:'BS', delivery:20, eta:45, open:true, color:'green'},
    {id:'green', name:['Green Basket','السلة الخضرا'], area:['Sidi Gaber','سيدي جابر'], mark:'GB', delivery:12, eta:30, open:false, color:'amber'}
  ],
  products: [
    {id:'milk', name:['Full-cream milk','لبن كامل الدسم'], size:['1 L','1 لتر'], category:'dairy', icon:'milk', price:34, stock:32},
    {id:'rice', name:['Egyptian rice','أرز مصري'], size:['1 kg','1 كيلو'], category:'grains', icon:'rice', price:38, stock:24},
    {id:'eggs', name:['Eggs','بيض'], size:['Tray of 30','كرتونة 30 بيضة'], category:'dairy', icon:'eggs', price:165, stock:12},
    {id:'yogurt', name:['Plain yogurt','زبادي سادة'], size:['4 × 100 g','4 × 100 جرام'], category:'dairy', icon:'yogurt', price:56, stock:18},
    {id:'oil', name:['Sunflower oil','زيت عباد الشمس'], size:['1 L','1 لتر'], category:'other', icon:'oil', price:92, stock:4},
    {id:'sugar', name:['Sugar','سكر'], size:['1 kg','1 كيلو'], category:'grains', icon:'rice', price:32, stock:0}
  ],
  offers: [
    {store:'nour',product:'yogurt',price:56,pack:0.4,unit:'kg',stock:18,available:true},
    {store:'bahary',product:'yogurt',price:52,pack:0.4,unit:'kg',stock:23,available:true},
    {store:'green',product:'yogurt',price:49,pack:0.4,unit:'kg',stock:0,available:false}
  ],
  cart:[{store:'nour',product:'milk',qty:1,price:34},{store:'nour',product:'rice',qty:1,price:38},{store:'nour',product:'eggs',qty:1,price:165},{store:'bahary',product:'yogurt',qty:1,price:52}]
};

// Additional sample offers let the search and comparison screens demonstrate all fixture products.
for (const p of window.MOUNA_DEMO.products.filter(p=>p.id!=='yogurt')) {
  const [pack,unit] = p.id==='eggs'?[30,'pc']:['milk','oil'].includes(p.id)?[1,'L']:[1,'kg'];
  window.MOUNA_DEMO.offers.push(...window.MOUNA_DEMO.stores.map((s,i)=>({store:s.id,product:p.id,price:p.price+(i===1?2:i===2?-1:0),pack,unit,stock:s.open?p.stock:0,available:s.open&&p.stock>0})));
}
