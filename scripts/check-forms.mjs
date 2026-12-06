// Explicit launch verification: writes one clearly labelled test lead and subscriber.
// Never logs credentials and never attempts to read public customer data.
import {loadEnv} from 'vite';
import {createClient} from '@supabase/supabase-js';
import {writeFileSync} from 'node:fs';
const env=loadEnv('production',process.cwd(),'VITE_');
if(!env.VITE_SUPABASE_URL||!env.VITE_SUPABASE_ANON_KEY) throw new Error('Supabase environment is not configured');
const client=createClient(env.VITE_SUPABASE_URL,env.VITE_SUPABASE_ANON_KEY,{auth:{persistSession:false},global:{fetch:(url,options)=>fetch(url,{...options,signal:AbortSignal.timeout(15000)})}});
const email=`arah-site-qa-${Date.now()}@example.invalid`;
const results=[];
for(const [table,payload] of [['leads',{name:'ARAH QA test',email,service:'Website Development',budget:'',message:'Automated site validation: this is a test record, not a customer enquiry. No reply is needed.'}],['subscribers',{email}]]) {
 const {error,status}=await client.from(table).insert(payload);
 results.push({table,passed:!error,status,errorCode:error?.code||null,error: error ? (error.message.includes('fetch') ? 'Network request failed' : error.message) : null});
}
writeFileSync('reports/forms.json',JSON.stringify({testEmail:email,results},null,2));
console.log(results);
if(results.some(r=>!r.passed))process.exitCode=1;
