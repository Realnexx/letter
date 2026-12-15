import { useEffect, useState } from 'react';
import { type ContactConfiguration } from '../utils/contact';

export function useContact() {
  const [configuration,setConfiguration]=useState<ContactConfiguration>({enabled:null});
  useEffect(()=>{
    let active=true;
    void fetch('/api/contact',{cache:'no-store'}).then(async r=>{if(!r.ok)throw new Error();const data=await r.json();if(active)setConfiguration({enabled:data.enabled===true && typeof data.endpoint==='string',endpoint:data.endpoint});}).catch(()=>{if(active)setConfiguration({enabled:false});});
    return()=>{active=false;};
  },[]);
  return configuration;
}
