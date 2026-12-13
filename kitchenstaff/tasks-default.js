// Starting task list. The live list is tasks.json in the data repo, edited in admin.html (任務 tab).
// photo: "required" (taking a photo completes the task), "optional", "none".
// daily group: "open" | "close". weekly day: 1=Mon … 7=Sun, 0 = any day this week.
window.DEFAULT_TASKS={
 daily:[
  {id:'d-rice',group:'open',photo:'required',name:'Rice check 檢查飯量',note:'雪櫃裏昨晚預備的飯少於 10 份 → 開店即煮。拍飯的相。'},
  {id:'d-temp-open',group:'open',photo:'optional',name:'Fridge & freezer temps 雪櫃冰櫃溫度',note:'雪櫃 ≤5°C，冰櫃 ≤-18°C。超標要寫處理方法。',
   temps:[{name:'Stock fridge 庫存雪櫃',max:5},{name:'Stock freezer 庫存冰櫃',max:-18},{name:'Station fridge 工作枱雪櫃',max:5},{name:'Station freezer 工作枱冰櫃',max:-18}]},
  {id:'d-refill',group:'open',photo:'required',name:'Refill station fridge & freezer 工作枱雪櫃冰櫃補貨',note:'由庫存雪櫃／冰櫃補滿工作枱旁的雪櫃和冰櫃。'},
  {id:'d-pack',group:'open',photo:'required',name:'Containers, bags, cutlery, sauces 外賣盒袋餐具醬包補足'},
  {id:'d-drinks',group:'open',photo:'required',name:'Drinks fridge refilled 飲品櫃補滿'},
  {id:'d-toilet',group:'open',photo:'none',name:'Toilet check 廁所檢查',note:'廁紙、擦手紙、洗手液足夠，地面乾淨。'},
  {id:'d-fryer',group:'close',photo:'required',name:'Fryer oil filtered 炸爐濾油'},
  {id:'d-temp-close',group:'close',photo:'optional',name:'Fridge & freezer temps (close) 收店溫度',note:'雪櫃 ≤5°C，冰櫃 ≤-18°C。',
   temps:[{name:'Stock fridge 庫存雪櫃',max:5},{name:'Stock freezer 庫存冰櫃',max:-18},{name:'Station fridge 工作枱雪櫃',max:5},{name:'Station freezer 工作枱冰櫃',max:-18}]},
  {id:'d-rice-next',group:'close',photo:'required',name:'Rice for tomorrow 預備明天的飯',note:'煮好放涼後入雪櫃。'},
  {id:'d-hob',group:'close',photo:'required',name:'Hob, wok & griddle cleaned 爐頭炒鑊鐵板清潔'},
  {id:'d-oven',group:'close',photo:'required',name:'Microwave, oven & hot cabinet wiped 微波爐焗爐熱櫃抹淨'},
  {id:'d-bench',group:'close',photo:'required',name:'Worktops & boards sanitised 工作枱砧板清潔消毒'},
  {id:'d-ricecooker',group:'close',photo:'required',name:'Rice cooker washed 飯煲清洗'},
  {id:'d-floor',group:'close',photo:'required',name:'Floor swept & mopped, bins emptied 地面掃拖、倒垃圾換袋'}
 ],
 weekly:[
  {id:'w-extractor',day:2,photo:'required',name:'Extractor fan degreased 抽油煙機／抽風扇除油'},
  {id:'w-filters',day:2,photo:'required',name:'Extractor filters soaked 油煙機濾網浸洗'},
  {id:'w-fryer',day:2,photo:'required',name:'Fryer oil change & deep clean 炸爐換油及深度清潔'},
  {id:'w-fridges',day:4,photo:'required',name:'Fridges & freezers cleaned 雪櫃冰櫃清潔（4 部）'},
  {id:'w-under',day:4,photo:'required',name:'Under tables & floor edges 枱底地面清潔',note:'不可有食物殘渣。'},
  {id:'w-bins',day:4,photo:'required',name:'Bins bleached 垃圾桶漂白'},
  {id:'w-toilet',day:0,photo:'required',name:'Toilet deep clean 廁所清潔'},
  {id:'w-walls',day:0,photo:'required',name:'Walls, doors & switches wiped 抹牆身、門、開關掣'}
 ]
};
