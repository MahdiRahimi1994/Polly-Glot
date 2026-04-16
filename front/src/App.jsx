import { useState } from "react";
import frFlag from "./assets/fr-flag.png";
import jpnFlag from "./assets/jpn-flag.png";
import spFlag from "./assets/sp-flag.png";
import parrot from "./assets/parrot.png";
import persianFlag from "./assets/persianFlag.png";

import "./App.css";

function App() {
  const [userPrompt, setUserPrompt] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("");
  const [output, setOutput] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await fetch("/api/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: userPrompt,
        targetLanguage,
      }),
    });

    const data = await result.json();
    setOutput(data.translateResponse);
  };

  const handleChange = (e) => {
    setTargetLanguage(e.target.value);
  };

  return (
    <div className="app-shell">
      <div className="translator-card">
        <div className="hero">
          <div className="polly-glot">
            <img src={parrot} alt="Translator mascot" className="parrot" />
          </div>
          <h1>AI Translator</h1>
          <p>Translate your English text into your selected language.</p>
        </div>

        <form onSubmit={handleSubmit} className="translator-form">
          <div className="form-group">
            <label htmlFor="text-input" className="section-title">
              Text to translate
            </label>
            <textarea
              id="text-input"
              className="text-input"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Type your English text here..."
              rows="5"
            />
          </div>

          <div className="form-group">
            <h3 className="section-title">Select language</h3>

            <label className="language-option">
              <div className="language-left">
                <input
                  type="radio"
                  name="language"
                  value="French"
                  onChange={handleChange}
                />
                <span>French</span>
              </div>
              <img src={frFlag} className="flag" alt="French flag" />
            </label>

            <label className="language-option">
              <div className="language-left">
                <input
                  type="radio"
                  name="language"
                  value="Spanish"
                  onChange={handleChange}
                />
                <span>Spanish</span>
              </div>
              <img src={spFlag} className="flag" alt="Spanish flag" />
            </label>

            <label className="language-option">
              <div className="language-left">
                <input
                  type="radio"
                  name="language"
                  value="Japanese"
                  onChange={handleChange}
                />
                <span>Japanese</span>
              </div>
              <img src={jpnFlag} className="flag" alt="Japanese flag" />
            </label>

            <label className="language-option">
              <div className="language-left">
                <input
                  type="radio"
                  name="language"
                  value="Persian"
                  onChange={handleChange}
                />
                <span>Persian</span>
              </div>
              <img src={persianFlag} className="flag" alt="Persian flag" />
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Translate
          </button>
        </form>

        <div className="output-section">
          <h3 className="section-title">Translation</h3>
          <div className="output">
            {output || "Your translated text will appear here."}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
