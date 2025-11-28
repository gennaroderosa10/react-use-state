import 'bootstrap/dist/css/bootstrap.min.css'
import languages from '../assets/languages'

import { useState } from "react";


export default function Button() {
    const [selectedLanguage, setSelectedLanguage] = useState(null);

    // const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

    return (
        <div className="container pt-3 ">
            {languages.map((language) => {
                return (
                    <button className='mx-3 btn btn-primary' key={language.id} onClick={() => setSelectedLanguage(language)}> {language.title}</button>
                )
            })}
            <div className='border border-black mt-3'>
                <h2>{selectedLanguage ? selectedLanguage.title : "SCEGLI UN LINGUAGGIO"}</h2>
                <h3>{selectedLanguage ? selectedLanguage.description : ""}</h3>
            </div>


            {/* 
        {languages.map((language) => {
          return (
            <button key={language.id} onClick={() => setSelectedLanguage(language)}> {language.title}</button>
          )
        })}

        <h1>{selectedLanguage}</h1>
        <h1>{selectedLanguage}</h1> */}



        </div>

    )

}