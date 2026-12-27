// Christmas & New Year programme (from the church flyers, December 2026).
// An event disappears from the page after its `ends` date. Leave `time` empty
// when no time has been announced. `start`/`end` (Amsterdam local time) feed the
// homepage countdown and calendar button; only set them when the time is known.
// `photo` is shown on the event card when there is no flyer.
// `end` may be left out when no end time was announced.
export type Seasonal={start?:string,end?:string,date:string,month:string,time:string,ends:string,title:string,place:string,text:string,flyer?:string,photo?:string};
export const seasonal:Seasonal[]=[
 {date:"20",month:"Sun · Dec",time:"11:00–13:30",start:"2026-12-20T11:00",end:"2026-12-20T13:30",ends:"2026-12-20",title:"Christmas Love Feast",place:"Savoiepad 14 · Eindhoven",text:"Celebrate Christmas with fellowship, food, gift-giving and togetherness. Bring a gift for the gift exchange.",flyer:"/christmas-love-feast-2026.jpeg"},
 {date:"27",month:"Sun · Dec",time:"",ends:"2026-12-27",title:"End-of-Year General Meeting",place:"Glory Tabernacle Parish",text:"The church family comes together for the end-of-year general meeting.",photo:"/archive-yt3.webp"},
 {date:"31",month:"Thu · Dec",time:"21:00",start:"2026-12-31T21:00",ends:"2027-01-01",title:"Crossover Service",place:"Glory Tabernacle Parish",text:"Cross over into the new year in praise, thanksgiving and prayer with your church family.",photo:"/archive-mu4.webp"},
 {date:"3–31",month:"Sundays · Jan 2027",time:"",ends:"2027-01-31",title:"Jericho Praise",place:"Savoiepad 14 · Eindhoven",text:"Five Sundays of praise and worship. When praise goes up, walls come down! (Joshua 6:20)",flyer:"/jericho-praise-2027.jpeg"}
];

export function upcomingSeasonal(){const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Amsterdam"});return seasonal.filter(item=>item.ends>=today)}

// The weekly rhythm, shown as the woven week on the homepage and in full on /events.
export type Gathering={day:string,time:string,title:string,place:string,text:string,action:string};
export const daily:Gathering={day:"Every day",time:"05:30–06:00",title:"Morning Prayers",place:"WhatsApp",text:"Start every day in prayer together with the church family.",action:"Ask to join"};
export const weekly:Gathering[]=[
 {day:"Monday",time:"21:00–21:15",title:"Men’s Prayer",place:"WhatsApp",text:"A short weekly time of prayer for the men of the church.",action:"Ask to join"},
 {day:"Tuesday",time:"21:00–21:30",title:"Women’s Prayer",place:"WhatsApp",text:"United in faith, strengthened by prayer: a weekly time of prayer and encouragement for women.",action:"Ask to join"},
 {day:"Wednesday",time:"19:00–20:00",title:"Bible Study",place:"Zoom",text:"Grow in the Word together through weekly Bible study, wherever you are.",action:"Request the link"},
 {day:"Friday",time:"18:00–19:00",title:"House Fellowship Helmond",place:"",text:"Connect with believers closer to home for prayer, the Word and fellowship.",action:"Ask for the address"},
 {day:"Friday",time:"20:00–21:00",title:"House Fellowship Best",place:"",text:"Weekly fellowship for the Best community.",action:"Ask for the address"},
 {day:"Friday",time:"1st and 3rd of the month",title:"Youth Bible Study",place:"",text:"Young people discovering God’s Word, purpose and friendship together.",action:"Ask for details"},
 {day:"Sunday",time:"11:00",title:"Sunday Celebration",place:"Wijkcentrum de Mortel, Eindhoven",text:"Sunday School, joyful worship, testimonies, prayer and the Word for every generation.",action:"Get directions"}
];
