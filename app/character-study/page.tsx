import {notFound} from 'next/navigation';
import CharacterStudy from '@/components/study/CharacterStudy';
export default function Page(){if(process.env.NODE_ENV!=='development')notFound();return <CharacterStudy/>}
