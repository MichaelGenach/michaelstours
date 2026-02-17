import './App.css';
import { useState } from 'react';
import { useEffect } from 'react';
import TagManager from 'react-gtm-module'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Menu from './components/Menu';
import Home from './components/Tours';
import HazharatNegishut from './components/HazharatNegishut';
// import ShareButton from './components/ShareButton';
import Contact from './components/Contact';
import StickyWhatsappButton from './components/StickyWhatsappButton';
import Menu from './components/Menu';







function App() {

  const [language, setLanguage] = useState('he'); // 'he' עברית, 'en' אנגלית

  const languageSettings = {
    he: {
      direction: 'rtl',
      textAlign: 'right'
    },
    en: {
      direction: 'ltr',
      textAlign: 'left'
    },
  }

  const fontsByLanguage = {
    he: "'Segoe UI', 'Helvetica Neue', sans-serif",
    en: "'Segoe UI', 'Helvetica Neue', sans-serif"
  };


  useEffect(() => {
    TagManager.initialize({ gtmId: 'AW-638219189'
    }); // הכנס את ה-GTM שלך כאן
    console.log('Google tag works!')
  }, []);





  return (
    <div className="App" style={{ fontFamily: fontsByLanguage[language] }}>


      <BrowserRouter>
        {/* <Menu language={language} setLanguage={setLanguage} languageSettings={languageSettings} /> */}
        {/* <ShareButton /> */}
        <StickyWhatsappButton/>
<Menu language={language} languageSettings={languageSettings} setLanguage={setLanguage} />
        <Routes>
          <Route path='/' element={<Home language={language} languageSettings={languageSettings} />} />
          <Route path='/hazharatNegishut' element={<HazharatNegishut language={language} languageSettings={languageSettings} />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
