import { readFile } from 'node:fs/promises'
import snapshot from '../../generated/content.json'


export function getStaticPaths() {
  if(snapshot.mode!=='sample')return []
  return (snapshot.public.Photos).flatMap(({src})=>{
    const match=src.match(/^\/event-preview\/([A-Za-z0-9_-]+)\.webp$/)
    return match ? [{params:{id:match[1]}}] : []
  })
}
export const GET=async({params})=>{
  const bytes=await readFile('.build/event-media/'+params.id+'.webp')
  return new Response(new Uint8Array(bytes),{headers:{'Content-Type':'image/webp'}})
}

