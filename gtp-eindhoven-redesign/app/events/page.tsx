import FlyerButton from"./FlyerButton";
import{pageMetadata}from"../seo";
export const metadata=pageMetadata({path:"/events",title:"Events & services",description:"Sunday service at 11:00 in Wijkcentrum de Mortel, weekly prayer, Bible study and house fellowships in Helmond and Best, and special programmes at GTP Eindhoven."});
import{InnerCta,PageHero,Shell,map}from"../components/SiteChrome";

const gatherings=[
 {day:"SUN",time:"11:00",title:"Sunday Celebration",place:"Wijkcentrum de Mortel · Eindhoven",text:"Sunday School, joyful worship, testimonies, prayer and the Word for every generation.",action:"Get directions",href:map},
 {day:"DAILY",time:"05:30",title:"Morning Prayers",place:"Online · WhatsApp · 05:30–06:00",text:"Start every day in prayer together with the church family.",action:"Ask to join",href:"/contact"},
 {day:"MON",time:"21:00",title:"Men’s Prayer",place:"Online · WhatsApp · 21:00–21:15",text:"A short weekly time of prayer for the men of the church.",action:"Ask to join",href:"/contact"},
 {day:"TUE",time:"21:00",title:"Women’s Prayer",place:"Online · WhatsApp · 21:00–21:30",text:"United in faith, strengthened by prayer: a weekly time of prayer and encouragement for women.",action:"Ask to join",href:"/contact"},
 {day:"WED",time:"19:00",title:"Bible Study",place:"Online · Zoom · 19:00–20:00",text:"Grow in the Word together through weekly Bible study.",action:"Request the link",href:"/contact"},
 {day:"FRI",time:"18:00",title:"House Fellowship Helmond",place:"Helmond · 18:00–19:00",text:"Connect with believers closer to home for prayer, the Word and fellowship.",action:"Ask for the address",href:"/contact"},
 {day:"FRI",time:"20:00",title:"House Fellowship Best",place:"Best · 20:00–21:00",text:"Weekly fellowship for the Best community.",action:"Ask for the address",href:"/contact"},
 {day:"1ST & 3RD",time:"FRI",title:"Youth Bible Study",place:"Every 1st and 3rd Friday of the month",text:"Young people discovering God’s Word, purpose and friendship together.",action:"Ask for details",href:"/contact"}
];

// Christmas & New Year programme (from the church flyers, December 2026).
// An event disappears from the page after its `ends` date. Leave `time` empty
// when no time has been announced.
type Seasonal={date:string,month:string,time:string,ends:string,title:string,place:string,text:string,flyer?:string};
const seasonal:Seasonal[]=[
 {date:"20",month:"Sun · Dec",time:"11:00–13:30",ends:"2026-12-20",title:"Christmas Love Feast",place:"Savoiepad 14 · Eindhoven",text:"Celebrate Christmas with fellowship, food, gift-giving and togetherness. Bring a gift for the gift exchange.",flyer:"/christmas-love-feast-2026.jpeg"},
 {date:"27",month:"Sun · Dec",time:"",ends:"2026-12-27",title:"End-of-Year General Meeting",place:"Glory Tabernacle Parish",text:"The church family comes together for the end-of-year general meeting."},
 {date:"31",month:"Thu · Dec",time:"",ends:"2027-01-01",title:"Crossover Service",place:"Glory Tabernacle Parish",text:"Cross over into the new year in praise, thanksgiving and prayer with your church family."},
 {date:"3–31",month:"Sundays · Jan 2027",time:"",ends:"2027-01-31",title:"Jericho Praise",place:"Savoiepad 14 · Eindhoven",text:"Five Sundays of praise and worship. When praise goes up, walls come down! (Joshua 6:20)",flyer:"/jericho-praise-2027.jpeg"}
];

function upcomingSeasonal(){const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Amsterdam"});return seasonal.filter(item=>item.ends>=today)}

export default function Events(){const upcoming=upcomingSeasonal();return <Shell><PageHero visual="events" kicker="Gather with us" title="What’s happening at GTP?" text="Weekly worship, prayer, Bible study and special programmes for the whole family."/>
 <section className="eventIntro pad"><div><p className="eyebrow">Come as you are</p><h2>There is always room for you.</h2></div><p>Whether it is your first Sunday or you are looking for a smaller community during the week, every gathering is an opportunity to encounter God and build lasting friendships.</p></section>
 <section className="eventFeature"><div className="eventFeaturePhoto" role="img" aria-label="Glory Tabernacle Parish worship service"/><div className="eventFeatureCopy"><p className="eyebrow pale">Every Sunday</p><div className="featureTime"><strong>11:00</strong><span>AM<br/>Eindhoven</span></div><h2>Start your week in His presence.</h2><p>Expect heartfelt worship, practical teaching, prayer and a warm multicultural church family. Children are welcome and you do not need to register.</p><div className="actions"><a className="btn gold" href={map} target="_blank" rel="noreferrer">Get directions</a><a className="btn outline" href="/contact">Ask a question</a></div></div></section>
 <section className="upcomingEvents pad"><div className="upcomingHead"><div><p className="eyebrow">Christmas &amp; New Year</p><h2>Celebrate the season with us.</h2></div><p>Join our church family as we give thanks for the birth of Jesus Christ and step into the new year together. Everyone is warmly invited.</p></div>
 <div className="upcomingGrid seasonGrid">
  {upcoming.length>0?upcoming.map(item=><article key={item.title}><div className="upcomingBody"><div className="upcomingDate"><strong>{item.date}</strong><span>{item.month}<br/>{item.time||"Time to be announced"}</span></div><small>{item.place}</small><h3>{item.title}</h3><p>{item.text}</p>{item.flyer?<FlyerButton src={item.flyer} title={item.title}/>:<a href="tel:+31634146688">More information</a>}</div></article>)
  :<article className="upcomingSoon"><div><p className="eyebrow pale">Coming up</p><span className="upcomingMark">✦</span><h3>New programme follows soon.</h3><p>Our next special services will be announced here. Call us for the latest information.</p></div><a href="tel:+31634146688">+31 6 34146688</a></article>}
 </div></section>
 <section className="weeklyEvents pad"><div className="weeklyHead"><div><p className="eyebrow">Our weekly rhythm</p><h2>Meet. Pray. Grow.</h2></div><p>A healthy week of faith is built through connection, prayer and the Word. Choose the gathering that works for you.</p></div><div className="rhythmPillars"><article><span>01</span><strong>Meet.</strong><p>Find your people and experience a warm, multicultural church family.</p></article><article><span>02</span><strong>Pray.</strong><p>Bring every season of life to God, together with people who care.</p></article><article><span>03</span><strong>Grow.</strong><p>Build a practical, lasting faith through Scripture and community.</p></article></div><div className="scheduleLabel"><span>Weekly schedule</span><small>Contact us for house-fellowship addresses or the WhatsApp and Zoom links</small></div><div className="eventList">{gatherings.map((item,index)=><article key={item.title}><div className="eventDate"><small>{item.day}</small><strong>{item.time}</strong></div><span className="eventNumber">0{index+1}</span><div className="eventDetails"><small>{item.place}</small><h3>{item.title}</h3><p>{item.text}</p></div><a href={item.href} target={item.href===map?"_blank":undefined} rel={item.href===map?"noreferrer":undefined}>{item.action}</a></article>)}</div></section>
 <section className="specialEvents pad"><div className="specialIntro"><p className="eyebrow pale">Throughout the year</p><h2>Special moments.<br/>Shared together.</h2><p>Women’s gatherings, children’s programmes, worship nights, conferences and family celebrations are announced during the year.</p><a href="/contact">Contact us for the latest programme</a></div><div className="specialMosaic"><div className="specialPhoto specialPhoto1" role="img" aria-label="GTP family celebration"/><div className="specialPhoto specialPhoto2" role="img" aria-label="GTP children’s programme"/></div></section>
 <InnerCta kicker="This Sunday · 11:00 AM" title="Come and worship with us."/></Shell>}
