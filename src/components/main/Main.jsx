import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
  const {
    input,
    setInput,
    recentPrompt,
    showResult,
    loading,
    resultData,
    onSent,
    loadPromptCard,
    handleKeyPress,
  } = useContext(Context);

  return (
    <div>
      <div className="main">
        <div className="nav">
          <p>Gemini</p>
          <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">
          {!showResult ? (
            <>
              <div className="greet">
                <p>
                  <span>Hello, Devraj</span>
                </p>
                <p>How can I help you today?</p>
              </div>
              <div className="cards">
                <div
                  onClick={() => {
                    loadPromptCard(
                      "suggest beutiful places to see on an upcoming road trip"
                    );
                  }}
                  className="card"
                >
                  <p>suggest beutiful places to see on an upcoming road trip</p>
                  <img src={assets.compass_icon} alt="" />
                </div>
                <div
                  onClick={() =>
                    loadPromptCard(
                      "Briefly summerize this concept: urban planning"
                    )
                  }
                  className="card"
                >
                  <p>Briefly summerize this concept: urban planning</p>
                  <img src={assets.bulb_icon} alt="" />
                </div>
                <div
                  onClick={() =>
                    loadPromptCard(
                      "Brainstorm team bonding activities for our work retreat"
                    )
                  }
                  className="card"
                >
                  <p>Brainstorm team bonding activities for our work retreat</p>
                  <img src={assets.message_icon} alt="" />
                </div>
                <div
                  onClick={() =>
                    loadPromptCard("Improve the readability of following code")
                  }
                  className="card"
                >
                  <p>Improve the readability of following code</p>
                  <img src={assets.code_icon} alt="" />
                </div>
              </div>
            </>
          ) : (
            <div className="result">
              <div className="result-title">
                <img src={assets.user_icon} alt="" />
                <p>{recentPrompt}</p>
              </div>
              <div className="result-data">
                <img src={assets.gemini_icon} alt="" />
                {loading ? (
                  <div className="loader">
                    <hr />
                    <hr />
                    <hr />
                  </div>
                ) : (
                  <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                )}
              </div>
            </div>
          )}

          <div className="main-bottom">
            <div className="search-box">
              <input
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e)}
                value={input}
                type="text"
                placeholder="Enter a prompt here"
              />
              <div>
                <img src={assets.gallery_icon} alt="" />
                <img src={assets.mic_icon} alt="" />
                {input ? (
                  <img onClick={() => onSent()} src={assets.send_icon} alt="" />
                ) : null}
              </div>
            </div>
            <p className="bottom-info">
              Gemini, may display inaccurate info, including about people, so
              double-check, it's responses. Your privacy and Gemini Apps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
