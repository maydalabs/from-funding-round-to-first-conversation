'use strict';
function createModel(){
  'use strict';
  const teams=[
    {name:'Brasshill',amount:'$12M',stage:'Series A',business:'Bitcoin lending',theme:'clay',brand:'ridge',
     weeks:[
       {source:'Funding announcement',date:'03 Jun',headline:'Capital for engineering hires',excerpt:'We’re adding six engineers to our Bitcoin lending team. We’ll share our launch schedule later this year.',person:'Eli Park',role:'Head of Engineering',owns:false,window:'unknown',event:'Launch date pending',why:'The announcement funds hiring. Eli leads engineering and the team hasn’t named a liquidity lead or set a launch date.',next:'Watch for a launch plan that names the person choosing trading partners.'},
       {source:'Partner brief',date:'11 Jun',headline:'Applications open for the July launch',excerpt:'We’re shortlisting liquidity partners for our 8 July token launch. Jo Vale will review proposals on trading depth through 18 June.',person:'Jo Vale',role:'Head of Markets',owns:true,window:'open',event:'Proposals close 18 Jun',why:'Jo is comparing proposals this week. An example showing how your team measures depth would answer a question in the brief.',line:'Jo, would a one-page depth comparison help with your 18 June shortlist?',body:'I can show the orders on each side of a sample book within 1% of the midpoint, so your team can compare the gaps before the July launch.',answer:'Yes, please. Could you include a quiet hour and a busy one so we can see the difference?'}
     ]},
    {name:'Tideframe',amount:'$2M',stage:'Seed',business:'Payments network',theme:'sea',brand:'wave',
     weeks:[
       {source:'Launch update',date:'05 Jun',headline:'Liquidity partners wanted for launch',excerpt:'Our token goes live on 1 July. Mina Reed is reviewing market makers through 12 June. We’d like to see how teams handle a sudden drop in trading depth.',person:'Mina Reed',role:'Liquidity Lead',owns:true,window:'open',event:'Reviews close 12 Jun',why:'Mina has a deadline and a specific question about trading depth. That gives her a reason to read a short note this week.',line:'Mina, I saw your 12 June brief about sudden drops in trading depth.',body:'Would it help if I sent a one-page example of what our desk would check first if half the bids disappeared?',answer:'Yes, please. Could you show how you’d tell a sudden cancellation from a data delay?'},
       {source:'Selection update',date:'13 Jun',headline:'The launch partner has been selected',excerpt:'We’ve selected our liquidity partner for 1 July. Mina Reed will lead the launch. Our review is now closed.',person:'Mina Reed',role:'Liquidity Lead',owns:true,window:'closed',event:'Review closed 12 Jun',why:'Mina is still the right person, but she has already selected a partner. A personalised note about a closed review would be badly timed.',next:'Wait for a new request. A launch date alone doesn’t mean the team is still choosing partners.'}
     ]}
  ];
  const dates=['06 Jun','13 Jun'];
  const subjects=['$12M vs. $2M. Which raise caught your eye?', 'Which team is still looking for a market maker?'];
  const cohorts=[
    {label:'A',theme:'Round size',delivered:1000,day:[[124,74,19,8],[160,98,27,11]]},
    {label:'B',theme:'Partner search',delivered:1000,day:[[83,53,15,5],[112,85,36,23]]}
  ];
  const rowNames=['Delivered emails','Unique visitors','Completed the test','Created an account','Ran a first search'];
  function read(week,index){
    if(![0,1].includes(week)||![0,1].includes(index))throw new RangeError('Invalid news edition or team');
    const {weeks,...team}=teams[index];
    const s=weeks[week];
    const ready=s.owns && s.window==='open' && Boolean(s.line);
    return {...team,...s,ready,first:s.person.split(' ')[0],generic:`Congrats on raising ${team.amount}! Do you have 15 minutes to hear about our firm?`};
  }
  function report(day){
    if(![0,1].includes(day))throw new RangeError('Invalid observation period');
    const rows=cohorts.map((c,i)=>{
      const vals=[c.delivered,...c.day[day]];
      return {label:c.label,theme:c.theme,subject:subjects[i],vals,rates:vals.map(n=>100*n/c.delivered)};
    });
    return {rows,visits:rows[0].vals[1]-rows[1].vals[1],extra:rows[1].vals[4]-rows[0].vals[4],gap:Math.round((rows[1].rates[4]-rows[0].rates[4])*10)/10};
  }
  return {read,report,dates,subjects,rowNames};
}
if(typeof module!=='undefined')module.exports=createModel;
