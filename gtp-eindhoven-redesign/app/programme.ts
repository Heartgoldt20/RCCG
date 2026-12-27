// Christmas & New Year programme (from the church flyers, December 2026).
// An event disappears from the page after its `ends` date. Leave `time` empty
// when no time has been announced. `start`/`end` (Amsterdam local time) feed the
// homepage countdown and calendar button; only set them when the time is known.
// `end` may be left out when no end time was announced.
export type Seasonal={start?:string,end?:string,date:string,month:string,time:string,ends:string,title:string,place:string,text:string,flyer?:string};
export const seasonal:Seasonal[]=[
 {date:"20",month:"Sun · Dec",time:"11:00–13:30",start:"2026-12-20T11:00",end:"2026-12-20T13:30",ends:"2026-12-20",title:"Christmas Love Feast",place:"Savoiepad 14 · Eindhoven",text:"Celebrate Christmas with fellowship, food, gift-giving and togetherness. Bring a gift for the gift exchange.",flyer:"/christmas-love-feast-2026.jpeg"},
 {date:"27",month:"Sun · Dec",time:"",ends:"2026-12-27",title:"End-of-Year General Meeting",place:"Glory Tabernacle Parish",text:"The church family comes together for the end-of-year general meeting."},
 {date:"31",month:"Thu · Dec",time:"21:00",start:"2026-12-31T21:00",ends:"2027-01-01",title:"Crossover Service",place:"Glory Tabernacle Parish",text:"Cross over into the new year in praise, thanksgiving and prayer with your church family."},
 {date:"3–31",month:"Sundays · Jan 2027",time:"",ends:"2027-01-31",title:"Jericho Praise",place:"Savoiepad 14 · Eindhoven",text:"Five Sundays of praise and worship. When praise goes up, walls come down! (Joshua 6:20)",flyer:"/jericho-praise-2027.jpeg"}
];

export function upcomingSeasonal(){const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Amsterdam"});return seasonal.filter(item=>item.ends>=today)}

