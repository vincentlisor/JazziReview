const topics=[
{id:"gdm",title:"Gestational Diabetes Mellitus",short:"GDM",icon:"◈",sections:[
["Mechanism & risk factors",7,[["Insulin resistance","Pregnancy-related insulin resistance exceeds pancreatic insulin reserve."],["Human placental lactogen (hPL)","Placental hormone associated with increased insulin resistance."],["Risk factors","Advanced maternal age, obesity, family history and a history of large-for-gestational-age infants."]]],
["Maternal manifestations",11,[["Polyuria","Frequent urination."],["Polyphagia","Increased hunger."],["Polydipsia","Increased thirst."],["Polyhydramnios","Excess amniotic fluid, associated with increased fetal urine production."],["Candidiasis","Yeast infection associated with elevated glucose."]]],
["Fetal and neonatal complications",12,[["Neonatal hypoglycemia","Low neonatal blood glucose after delivery."],["Hyperinsulinemia","Excess fetal insulin in response to maternal hyperglycemia."],["Macrosomia","Excessive fetal growth associated with fetal hyperinsulinemia."],["Shoulder dystocia","Difficulty delivering the fetal shoulders, associated with macrosomia."],["Heel prick","A method of sampling neonatal blood glucose."]]],
["Assessment and management",17,[["24–28 weeks","Usual window for GDM screening when diabetes has not already been identified."],["OGTT","Oral glucose tolerance test; interpretation depends on the testing protocol."],["Lifestyle management","Individualized nutrition and appropriate physical activity are essential first steps."],["Insulin","Preferred medication when pharmacological treatment is needed."],["Lipodystrophy","Injection-site tissue changes that can be reduced by rotating insulin injection sites."]]]
]},
{id:"rh",title:"Rh Incompatibility",short:"Rh",icon:"✚",sections:[
["Mechanism and sensitization",5,[["Rh incompatibility","An Rh-negative mother carries an Rh-positive fetus."],["Sensitization","Maternal immune response after exposure to Rh-positive fetal red cells."],["Anti-D IgG","Maternal antibody that can cross the placenta and destroy fetal red blood cells."],["Fetomaternal hemorrhage","Transfer of fetal blood into maternal circulation."]]],
["Risk events",7,[["Delivery","An event that can expose the mother to fetal blood."],["Placental abruption","Premature separation of the placenta; may cause fetomaternal bleeding."],["Amniocentesis","Prenatal sampling procedure that may cause sensitization."],["Chorionic villus sampling","Placental sampling procedure that may cause sensitization."]]],
["Fetal and neonatal complications",9,[["HDFN","Hemolytic disease of the fetus and newborn due to maternal antibodies destroying fetal red cells."],["Pathologic jaundice","Abnormal neonatal jaundice associated with red cell breakdown."],["Fetal anemia","Reduced fetal red cell mass due to hemolysis."],["Fetal hypoxia","Inadequate oxygen delivery associated with severe anemia."],["Hydrops fetalis","Life-threatening fetal fluid accumulation associated with severe disease."]]],
["Screening and prevention",12,[["Indirect Coombs test","Maternal antibody screening test."],["Positive antibody screen","Indicates detectable antibodies; further identification is needed."],["Rho(D) immune globulin","Passive anti-D prophylaxis for eligible unsensitized Rh-negative patients."],["28 weeks","Typical antenatal prophylaxis timing for eligible patients."],["72 hours","Typical postpartum prophylaxis window following delivery of an Rh-positive infant, when indicated."]]]
]}
];
const names=["Guren","Killua","RVJ","NightAxo","Jazzmine","LilSprained","Sprained","Kimmzzy","SunnyKram","Jahren","Lilith","Mitsuki","Seam"];
const types=["Multiple choice","Identification","Enumeration","True or false","Situational"];
const levels=["Easy","Medium","Hard"];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function bank(t,l){let facts=t.sections.flatMap(([section,slide,items])=>items.map(([term,desc])=>({term,desc,section,slide})));let all=[];const add=(type,prompt,answer,options,explanation,slide)=>all.push({id:t.id+"-"+l+"-"+all.length,type,prompt,answer,options,explanation,slide});facts.forEach((f,i)=>{let other=facts.filter(x=>x!==f);let distract=other.slice(i%Math.max(1,other.length-3),i%Math.max(1,other.length-3)+3);let opts=[f.term,...distract.map(x=>x.term)];add(types[0],l==="Easy"?"Which term matches this description? "+f.desc:l==="Medium"?"Select the concept explained by: "+f.desc:"During a clinical review, identify the most precise concept: "+f.desc,f.term,opts,f.desc,f.slide);add(types[1],"Identify: "+f.desc,f.term,null,f.desc,f.slide);let truth=i%2===0;add(types[3],f.term+" — "+(truth?f.desc:other[0].desc),truth?"True":"False",["True","False"],f.term+": "+f.desc,f.slide);if(i%2===0)add(types[4],names[i%names.length]+" is reviewing a maternal nursing case. The case highlights "+f.desc+" Which concept should be documented?",f.term,opts,f.desc,f.slide)});t.sections.forEach(([s,n,items])=>add(types[2],"List any two concepts from "+s+".",items.map(x=>x[0]),null,items.map(x=>x[0]).join("; "),n));return all}
const additions={
gdm:[
["Third trimester","Insulin requirements in preexisting type 1 diabetes typically reach their highest levels late in pregnancy.",8],
["First trimester","Insulin needs may be lower early in pregnancy in people with preexisting type 1 diabetes.",8],
["Candida albicans","A yeast associated with candidiasis.",11],
["Clavicular fracture","A possible birth injury associated with difficult shoulder delivery.",12],
["Family history","A hereditary risk factor for gestational diabetes.",7],
["Obesity","A maternal metabolic risk factor for gestational diabetes.",7],
["Injection-site rotation","A technique to reduce insulin-related tissue changes.",10]],
rh:[
["Rh-negative maternal blood","The maternal Rh status associated with classic Rh(D) incompatibility.",5],
["Rh-positive fetal blood","Fetal Rh status that can trigger anti-D sensitization in an Rh-negative mother.",5],
["Passive immunity","Immunity provided by administered antibodies rather than the recipient's own immune response.",6],
["Pregnancy loss","A pregnancy event that can involve exposure to fetal blood.",7],
["Negative antibody screen","No antibodies detected by the screening test at the time of testing.",12],
["Hemolysis","Breakdown of red blood cells.",9],
["Placental bleeding","Bleeding that can allow mixing of fetal and maternal blood.",7]]
};
for(const t of topics)t.sections.push(["Additional high-yield concepts",t.id==="gdm"?7:5,additions[t.id].map(([a,b])=>[a,b])]);
const caseStems={
gdm:[
["Polyuria","A pregnant patient reports waking repeatedly to pass urine and urinating unusually often."],
["Polydipsia","A patient reports persistent unusual thirst and asks for water frequently."],
["Polyphagia","During a nutrition interview, the patient reports unusually increased hunger."],
["Polyhydramnios","An ultrasound report identifies excessive amniotic fluid."],
["Candidiasis","A chart documents a yeast infection in a patient with elevated glucose."],
["Neonatal hypoglycemia","A newborn of a mother with diabetes has a low glucose measurement several hours after birth."],
["Hyperinsulinemia","Maternal glucose exposure has stimulated excessive fetal insulin production."],
["Macrosomia","An ultrasound suggests excessive fetal size in a pregnancy complicated by diabetes."],
["Shoulder dystocia","After the fetal head delivers, the shoulders are difficult to deliver."],
["Heel prick","The nurse needs a small capillary blood sample from the newborn."],
["24-28 weeks","A pregnant patient without previously identified diabetes asks when routine gestational diabetes testing is usually scheduled."],
["OGTT","The care team evaluates glucose handling after a measured oral glucose load."],
["Lifestyle management","A newly diagnosed patient discusses individualized eating and appropriate physical activity with the care team."],
["Lipodystrophy","The nurse notices tissue changes at repeatedly used insulin injection sites."],
["Insulin resistance","During pregnancy the body requires more insulin to maintain glucose control."]
],
rh:[
["Rh incompatibility","A prenatal record identifies an Rh-negative mother carrying an Rh-positive fetus."],
["Sensitization","Following exposure to fetal red cells, a maternal immune response to the D antigen develops."],
["Anti-D IgG","A maternal antibody crosses the placenta and targets fetal D-positive red cells."],
["Fetomaternal hemorrhage","Fetal blood enters the maternal circulation following a pregnancy event."],
["Placental abruption","A clinical record describes premature separation of the placenta."],
["Amniocentesis","A procedure samples amniotic fluid and may expose the mother to fetal blood."],
["Chorionic villus sampling","A prenatal procedure obtains placental villi."],
["HDFN","Maternal antibodies are destroying fetal red cells and causing hemolytic disease."],
["Pathologic jaundice","A newborn develops abnormal jaundice related to red cell destruction."],
["Fetal anemia","A fetus has a reduced red-cell mass after immune-mediated destruction."],
["Fetal hypoxia","Severe fetal anemia is compromising oxygen delivery."],
["Hydrops fetalis","A fetus with severe hemolytic disease develops excessive fluid accumulation."],
["Indirect Coombs test","The clinician requests maternal blood testing for unexpected red-cell antibodies."],
["Rho(D) immune globulin","An eligible unsensitized Rh-negative patient is offered passive anti-D prophylaxis."],
["72 hours","After birth of an Rh-positive infant, an eligible unsensitized Rh-negative mother needs timely postpartum prophylaxis."]
]};
function bank(t,l){
 const facts=t.sections.flatMap(([section,slide,items])=>items.map(([term,desc])=>({term,desc,section,slide:additions[t.id].find(x=>x[0]===term)?.[2]||slide})));
 const all=[],level=levels.indexOf(l),add=(type,prompt,answer,options,explanation,slide)=>all.push({id:t.id+"-"+l+"-"+all.length,type,prompt,answer,options,explanation,slide});
 function options(f,field,i){let pool=facts.filter(x=>x!==f);return [f[field],...Array.from({length:3},(_,j)=>pool[(i*3+j)%pool.length][field])]}
 facts.forEach((f,i)=>{add(types[0],["Which term matches this description? ","Which concept best accounts for the finding? ","Identify the concept that best fits the following clinical distinction: "][level]+f.desc,f.term,options(f,"term",i),f.desc,f.slide);add(types[0],["What does "+f.term+" mean?","Which statement correctly relates to "+f.term+"?","Which explanation of "+f.term+" is most accurate?"][level],f.desc,options(f,"desc",i+level),f.desc,f.slide)});
 facts.forEach(f=>add(types[1],["Identify the term: ","Name the concept described: ","Provide the most specific nursing term for this description: "][level]+f.desc,f.term,null,f.desc,f.slide));
 let groups=t.sections.map(([s,n,items])=>({s,n,items}));
 groups.forEach(({s,n,items})=>{let terms=items.map(x=>x[0]);add(types[2],"List any two concepts from the lecture section: "+s+".",terms,null,terms.join("; "),n);add(types[2],"Name two other concepts in "+s+" besides "+terms[0]+".",terms.slice(1),null,terms.slice(1).join("; "),n);add(types[2],"Name two concepts in "+s+" other than "+terms[terms.length-1]+".",terms.slice(0,-1),null,terms.slice(0,-1).join("; "),n)});
 for(let i=0;i<10;i++){let f=facts[(i*2+level)%facts.length],truth=(i+level)%2===0;add(types[3],f.term+" — "+(truth?f.desc:facts[(i*2+level+7)%facts.length].desc),truth?"True":"False",["True","False"],f.term+": "+f.desc,f.slide)}
 caseStems[t.id].forEach(([term,stem],i)=>{let f=facts.find(x=>x.term.replace(/[^a-zA-Z0-9]/g,"")===term.replace(/[^a-zA-Z0-9]/g,""));if(!f)return;let name=names[(i+level*4)%names.length];add(types[4],name+" is reviewing this case: "+stem+" "+["Which finding or term applies?","Which concept explains the situation?","Which interpretation is most relevant?"][level],f.term,options(f,"term",i+level),f.desc,f.slide);add(types[4],names[(i+6+level)%names.length]+" is discussing a case in class: "+stem+" Which explanation should be included in the case notes?",f.desc,options(f,"desc",i+level+2),f.desc,f.slide)});
 return all;
}

