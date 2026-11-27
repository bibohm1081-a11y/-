import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'فنجان قهوة مع أبوغزالة',description:'مساحة للحوار والفهم وقراءة ما وراء الخبر'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl" suppressHydrationWarning><body>{children}</body></html>}
