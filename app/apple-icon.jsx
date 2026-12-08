import {ImageResponse} from 'next/og';
import {markPaths} from '../components/brand';

export const size={width:180,height:180};
export const contentType='image/png';
export const dynamic='force-static';

/* Home-screen icon (iOS): same mark as the favicon, on a full-bleed navy tile. */
export default function AppleIcon(){
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',background:'#0b1b33'}}>
      <svg width="180" height="180" viewBox="0 0 40 40">
        <path d={markPaths.arc} fill="none" stroke="#d4b483" strokeWidth="2.2" strokeLinecap="round"/>
        <path d={markPaths.arrow} fill="#d4b483"/>
        <path d={markPaths.left} fill="#ffffff"/>
        <path d={markPaths.right} fill="#e9eef6"/>
      </svg>
    </div>,
    {...size}
  );
}
