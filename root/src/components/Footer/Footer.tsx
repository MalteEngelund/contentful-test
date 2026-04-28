import { createClient } from "contentful"
import { useEffect, useState } from "react"
import type { dinoTypes } from "../../types/dinoTypes"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"

export function Footer() {

  const [data, setData] = useState<dinoTypes | null>(null)
    
      const client = createClient({
        space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
        environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT,
        accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
      })
    
      useEffect(() => {
        client
        .getEntries({ content_type: 'footer'})
        .then((response) => setData(response))
        .catch((err) => console.log(err))
    
      }, [])
      console.log("footer data:", data)

  return (
    <footer>
      <p>
      {data?.items[0]?.fields.description && documentToReactComponents(data.items[0].fields.description)}
      </p>
    </footer>
  )
}