import './App.css'
import Header from './components/Header'
import Entry from './components/Entry'
import travelData from './data.js'

export default function App() {
  const travelEntries = travelData.map(entry => {
    return <Entry
      key={entry.id}
      {...entry}
    />
  })

  return (
    <>
      <Header />
      <main className='container'>
        {travelEntries}
      </main>
    </>
  )
}