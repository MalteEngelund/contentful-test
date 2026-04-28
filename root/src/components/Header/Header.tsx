import { createClient } from "contentful"
import { useEffect, useState } from "react"
import type { dinoTypes } from "../../types/dinoTypes"

export function Header() {
  
  const [data, setData] = useState<dinoTypes | null>(null)
  
    const client = createClient({
      space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
      environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT,
      accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
    })
  
    useEffect(() => {
      client
      .getEntries({ content_type: 'header'})
      .then((response) => setData(response))
      .catch((err) => console.log(err))
  
    }, [])
    console.log("header data:", data)
  
  
  return (
    <header className="relative h-50 w-full flex items-center justify-center">
      <h1 className="text-4xl z-10">{data?.items[0]?.fields.title}</h1>
      <img className="absolute top-0 left-0 w-full h-full object-cover" src={'https:' + data?.items[0]?.fields.images.fields.file.url} alt={data?.items[0]?.fields.images.fields.description} />
    </header>
  )
}