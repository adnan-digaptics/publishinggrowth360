/* PublishingGrowth360 brand mark: an open book inside a brass 360° growth loop.
   The same drawing is used for app/icon.svg (favicon) and app/apple-icon.jsx. */
export const markPaths={
  arc:'M33.16 15.21A14 14 0 1 1 24.79 6.84',
  arrow:'M27.6 7.9 23.7 9.4 25.4 4.6Z',
  left:'M12.5 15.4C15.2 14.4 17.8 14.7 19.4 16v10.2c-1.8-1.2-4.3-1.5-6.9-.7Z',
  right:'M27.5 15.4c-2.7-1-5.3-.7-6.9.6v10.2c1.8-1.2 4.3-1.5 6.9-.7Z',
};

export function BrandMark({size=36,className='brandmark'}){
  return <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <rect className="bm-tile" width="40" height="40" rx="10"/>
    <path className="bm-arc" d={markPaths.arc} fill="none" strokeWidth="2.2" strokeLinecap="round"/>
    <path className="bm-arrow" d={markPaths.arrow}/>
    <path className="bm-page" d={markPaths.left}/>
    <path className="bm-page bm-page-r" d={markPaths.right}/>
  </svg>;
}
