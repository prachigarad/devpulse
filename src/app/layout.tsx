import './globals.css';import {Shell} from '@/components/layout/Shell';
export const metadata={title:'DevPulse',description:'Developer productivity and growth'};
const s=`try{var t=localStorage.getItem('devpulse:theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:s}}/></head><body className="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100"><Shell>{children}</Shell></body></html>}
