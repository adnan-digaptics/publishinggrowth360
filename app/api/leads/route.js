import {services} from '../../../components/data';

const serviceOptions=[...services.map(s=>s[1]),'Not sure yet'];

export async function POST(request){try{const d=await request.json();const fields=['name','email','company','message'];if(!d||fields.some(k=>typeof d[k]!=='string'||!d[k].trim())||d.name.length>100||d.email.length>254||d.company.length>150||d.message.length>2000||!/^\S+@\S+\.\S+$/.test(d.email)||d.consent!=='on'||!['contact','book-consultation','crm-demo'].includes(d.kind))return Response.json({error:'Invalid submission'},{status:400});
  // Service of interest: required on the consultation form, optional elsewhere, always from the known list.
  const service=typeof d.service==='string'?d.service.trim():'';
  if((d.kind==='book-consultation'&&!service)||(service&&!serviceOptions.includes(service)))return Response.json({error:'Invalid submission'},{status:400});
  const url=process.env.GHL_LEAD_WEBHOOK;if(!url)return Response.json({error:'Lead integration not configured'},{status:503});const result=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(fields.map(k=>[k,d[k].trim()])),...(service&&{service}),kind:d.kind,consent:true,source:'PublishingGrowth360'}),signal:AbortSignal.timeout(10000)});if(!result.ok)return Response.json({error:'Delivery failed'},{status:502});return Response.json({ok:true})}catch{return Response.json({error:'Unable to process submission'},{status:400})}}
