import './globals.css';
import { Inter, Source_Serif_4 } from 'next/font/google';
import { Header, Footer } from '../components/site';
import { Motion } from '../components/motion';
import { Marquee } from '../components/marquee';
const sans=Inter({subsets:['latin'],display:'swap',variable:'--font-sans'});
const serif=Source_Serif_4({subsets:['latin'],display:'swap',variable:'--font-serif',style:['normal','italic']});
export const metadata={title:{default:'PublishingGrowth360 | CRM & Growth Systems for Publishers',template:'%s | PublishingGrowth360'},description:'CRM, lead generation and connected automation for publishing businesses.',openGraph:{title:'PublishingGrowth360',description:'Smarter growth systems for publishing businesses.',type:'website'}};
export default function RootLayout({children}){return <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning><body suppressHydrationWarning>
  <a className="skip" href="#main">Skip to content</a>
  <Header/><Motion/>
  <main id="main">{children}</main>
  <Marquee variant="outline" speed={55} items={['Let’s grow your publishing business','Connected CRM','Smarter automation','Qualified leads']}/>
  <Footer/>
</body></html>}
