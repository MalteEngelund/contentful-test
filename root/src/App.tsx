import { useState, useEffect } from 'react'
import './App.css'
import { createClient } from 'contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import type { dinoTypes } from './types/dinoTypes'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'

// contentful rich text react renderer

function App() {

  const [data, setData] = useState<dinoTypes | null>(null)

  const client = createClient({
    space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
    environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT,
    accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
  })

  useEffect(() => {
    client
    .getEntries({ content_type: 'blogPost'})
    .then((response) => setData(response))
    .catch((err) => console.log(err))
  }, [])

  console.log(data)
  console.log(`Image URL: ${data?.items[0]?.fields.images.fields.file.url}`)

  return (
    <main className="flex flex-col items-center gap-8">
    <Header />
      <div className="grid grid-cols-3 gap-8">
        {/* <h2>{data?.items[0]?.fields.title}</h2>
        <img
          src={'https:' + data?.items[0]?.fields.images.fields.file.url}
          alt={data?.items[0]?.fields.images.fields.description}
        /> */}
        {data?.items?.map((item) => (
          <div key={item.sys.id} className="flex flex-col items-center gap-4 ">
          <h2>{item.fields.title}</h2>
          {item.fields.images && (
            <img
            src={'https:' + item.fields.images.fields.file.url}
            alt={item.fields.images.fields.description}
            className="rounded-lg h-60"
            />
           
          )}
          {item.fields.description && documentToReactComponents(item.fields.description)}
          </div>
))}
      </div>
      <Footer />
    </main>
  )
}

export default App
