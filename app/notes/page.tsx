import Link from 'next/link'
import {GET} from '../api/notes/route'

export type notesDetail = {
    id: number,
    title: string,
    description: string
}

export default async function Notes() {
    const response = await GET()
    const data: notesDetail[] = await response.json()
    


    return (
        <div className="min-h-[calc(100vh-48px)] pt-20 justify-center bg-zinc-100 font-sans dark:bg-black">
            <div className='flex justify-center gap-200'>
            <div className='font-bold text-2xl'>Notes</div>
            <Link href='/notes/new' className='bg-green-900 p-2 rounded text-white font-medium hover:underline'>New Note</Link>
            </div>
            <div className='flex justify-center mt-15'>
                
                {data.length ? (<div className='space-y-8'>
                    {
                        data.map(d => (
                            <div key={d.id} className='bg-white p-5 w-230 flex justify-between'>
                                <div>
                                    <div className='font-bold'>{d.title}</div>
                                    
                                    <div>{d.description}</div>
                                </div>
                                <Link href={`/notes/${d.id}`} className='bg-gray-500 hover:bg-gray-600 p-1 rounded text-white font-medium h-10 w-15 text-center hover:underline'>Edit</Link>
                            </div>
                            
                        ))
                    }
                </div>) : null}
            </div>
        </div>
    )
}