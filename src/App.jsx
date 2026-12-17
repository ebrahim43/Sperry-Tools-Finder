import { useState } from 'react'
import './App.css'

// Components
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ToolCard from './components/ToolCard'
import EmptyState from './components/EmptyState'
import Footer from './components/Footer'

// Tool Images
import hr from './tools-images/Hr.jpg'
import motor from './tools-images/motor.jpg'
import afr from './tools-images/AFR.jpg'
import downHoleScreen from './tools-images/down-hole-screen.jpg'
import floatSub from './tools-images/float-sub.jpg'
import flowTube from './tools-images/flow-tube.jpg'
import geospanKit from './tools-images/geospan-kit.jpg'
import geospanUnit from './tools-images/geospan-unit.jpg'
import hangOffCollar from './tools-images/hang-of-collar.jpg'
import icruse from './tools-images/icruse.jpg'
import lwdKit from './tools-images/LWD-Kit.jpg'
import mwdKit from './tools-images/MWD-Kit.jpg'
import pulser from './tools-images/pulser.jpg'
import sm from './tools-images/SM-الحمرا تقريبا.jpg'
import stabilizer from './tools-images/stabilizer-img.jpg'
import unit from './tools-images/Unit-img.jpg'
import wantedList from './tools-images/wanted-list.jpg'
import workshop from './tools-images/workshop.jpg'

// Tools Data
  const initialTools  = {
    offShoreMiniContainer: { description: 'Workshop', img: workshop },
    workshop: { description: 'Workshop', img: workshop },

    offshoreUnit: { description: 'LWD Unit', img: unit },
    unit: { description: 'LWD Unit', img: unit },
    
    str: { description: 'IB String Stabilizer', img: stabilizer },
    stab: { description: 'IB String Stabilizer', img: stabilizer },

    icruse: { description: 'Rot Streetable Device With Git Inclination ic', img: icruse },
    ic: { description: 'Rot Streetable Device With Git Inclination ic', img: icruse },

    afr: { description: 'LWD Resistivity AFR', img: afr },
    r: { description: 'LWD Resistivity AFR', img: afr },

    g12: { description: 'LWD Gamma Ray ', img: 'black box' },
    pm: { description: 'LWD Gamma Ray ', img: afr },
    pcgk: { description: 'LWD Gamma Ray ', img: 'black box' },

    hr: { description: 'LWD high freq res-low freq res with MWD data trans', img: hr },
    adr: { description: 'LWD high freq res-low freq res with MWD data trans', img: hr },

    motor: { description: 'Stan Motor', img: motor },
    hoc: { description: 'Non Magnetic Hang Off Collar', img: hangOffCollar },
    dhs: { description: 'Down Hole Screen', img: downHoleScreen },
    floatSub: { description: 'Float Sub W VLV', img: floatSub },
    lwdKit: { description: 'LWD Kit', img: lwdKit },
    mwdKit: { description: 'MWD Kit', img: mwdKit },
    icKit: { description: 'IC Kit', img: 'small box contain accessories of ic' },
    sm: { description: 'Non Magnetic Short Monel', img: sm },
    flowTube: { description: 'Flow Tube', img: flowTube },

    pulser: { description: 'MWD Data Trans', img: pulser },
    pcm: { description: 'MWD Data Trans', img: pulser },
    pcdc: { description: 'MWD Data Trans', img: pulser },

    gsKit: { description: 'Geospan Kit', img: geospanKit },
    gs: { description: 'Geospan Unit', img: geospanUnit },

    connectionCable: {description: 'Connection Cable', img:'cable'},
    reel: {description: 'Connection Cable', img:'cable'},

    restKit: {description: 'Restrictor Kit', img:'small accessories of tool'},

    geotap: {description: 'LWD (from pr.While.dr)', img: 'same as hr or ic'},
    geotapKit: {description: 'Geotap Kit', img: 'small black box or bag'},
    
    wantedList: { description: 'Wanted List', img: wantedList },
    ahc: { description: 'Wanted List', img: 'small accessories of tool' }
  }

function App() {
  
  // States
  const [tool, setTool] = useState('')
  const [desc, setDesc] = useState('')
  const [img, setImg] = useState(null)
  const [isNotFound, setIsNotFound] = useState(false)

  const tools = initialTools

  // Suggestion
  const suggestions = tool.trim()
    ? Object.entries(tools)
        .filter(([key, value]) =>
          key.toLowerCase().includes(tool.trim().toLowerCase()) ||
          value.description.toLowerCase().includes(tool.trim().toLowerCase())
        )
        .filter((item, index, arr) =>
          arr.findIndex(
            ([, value]) =>
              value.description === item[1].description
          ) === index
        )
        .map(([key, value]) => ({
          key,
          name: value.description
        }))
    : [];

  // Select Suggestion
  const selectSuggestion = (key) => {
  const selectedTool = tools[key];

  setTool(selectedTool.description);
  setDesc(selectedTool.description);
  setImg(selectedTool.img);
  setIsNotFound(false);
};

  // Search Function
  const searchFun = (e) => {
    e.preventDefault()

    const search = tool.trim().toLowerCase()

    if (!search) {
      setDesc('')
      setImg(null)
      setIsNotFound(false)
      return
    }

    const allTools = Object.entries(tools)

    let foundTool = allTools.find(([key, value]) =>
      key.toLowerCase() === search ||
      value.description.toLowerCase() === search
    )

    if (!foundTool) {
      foundTool = allTools.find(([key, value]) =>
        key.toLowerCase().includes(search) ||
        value.description.toLowerCase().includes(search)
      )
    }

    if (foundTool) {
      setDesc(foundTool[1].description)
      setImg(foundTool[1].img)
      setIsNotFound(false)
    } else {
      setDesc('Tool Not Found')
      setImg(null)
      setIsNotFound(true)
    }
  }

  // Clear Function
  const clearSearch = () => {
    setTool('')
    setDesc('')
    setImg(null)
    setIsNotFound(false)
  }

  return (
    <main className="app">

      <Header />

      <SearchBar
        tool={tool}
        setTool={setTool}
        searchFun={searchFun}
        clearSearch={clearSearch}
        suggestions={suggestions}
        selectSuggestion={selectSuggestion}
      />

      <section className="result-section">
        {desc ? (
          <ToolCard
            desc={desc}
            img={img}
            isNotFound={isNotFound}
          />
        ) : (
          <EmptyState />
        )}
      </section>

      <Footer />

    </main>
  )
}

export default App
