'use client';
import Script from 'next/script';

import {ghlForms} from './ghl-config';

/* GoHighLevel inline form. form_embed.js resizes the iframe to fit its form. */

export function GhlForm({form}){
  const {id,name,height}=ghlForms[form];
  return <div className="ghlform" style={{minHeight:height+26}}>
    <iframe
      src={`https://links.360growthlab.com/widget/form/${id}`}
      style={{width:'100%',height:'100%',minHeight:height,border:'none',borderRadius:8}}
      id={`inline-${id}`}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-trigger-value=""
      data-activation-type="alwaysActivated"
      data-activation-value=""
      data-deactivation-type="neverDeactivate"
      data-deactivation-value=""
      data-form-name={name}
      data-height={String(height)}
      data-layout-iframe-id={`inline-${id}`}
      data-form-id={id}
      data-cookie-consent="true"
      data-cookie-consent-provider="auto"
      title={name}
    />
    <Script src="https://links.360growthlab.com/js/form_embed.js" strategy="afterInteractive"/>
  </div>;
}
