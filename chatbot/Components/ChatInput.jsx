import { useState } from "react"
import {Chatbot} from 'supersimpledev'
import '../src/index.css'
import loadingSpinner from '../src/assets/loading-spinner.gif'
import dayjs from "dayjs"

export default function ChatInput({ message, setMessage }) {

                const [inputText, setinputText] = useState("")

                // const [isLoading, setIsLoading] = useState(false);

                function saveInputText(e) {
                    setinputText(e.target.value)
                }

                const newChatMessage = [
                        ...message,
                        {
                            message: inputText,
                            sender: "user",
                            id: crypto.randomUUID(),
                            time: dayjs().valueOf()
                        }
                    ]

                async function sendMessage() {
                    setMessage(newChatMessage)

                    setinputText("")

                    let response = <img 
                        src={loadingSpinner} 
                        alt="Loading Spinner" 
                        className="loading-spinner"
                        />

                    setMessage([
                        ...newChatMessage,
                        {
                            message: response,
                            sender: "robot",
                            id: crypto.randomUUID(),
                            time: dayjs().valueOf()
                        }
                    ])

                    response = await Chatbot.getResponseAsync(inputText);
                    
                    setMessage([
                        ...newChatMessage,
                        {
                            message: response,
                            sender: "robot",
                            id: crypto.randomUUID(),
                            time: dayjs().valueOf()
                        }
                    ])
                }

                async function handleKey(e){
                    if (e.key === 'Enter') {
                        setMessage(newChatMessage);

                        setinputText("")

                        let response =  <img 
                            src={loadingSpinner} 
                            alt="Loading Spinner" 
                            className="loading-spinner"
                        />

                        setMessage([
                            ...newChatMessage,
                            {
                                message: response,
                                sender: "robot",
                                id: crypto.randomUUID(),
                                time: dayjs().valueOf()
                            }
                        ])

                        response = await Chatbot.getResponseAsync(inputText);

                        setMessage([
                            ...newChatMessage,
                            {
                                message: response,
                                sender: "robot",
                                id: crypto.randomUUID(),
                                time: dayjs().valueOf()
                            }
                        ])

                    }else if(e.key === 'Escape'){
                        setinputText("")
                        // console.log("escape key clicked")
                    }
                }

                function handleClear() {
                    setMessage([])
                    // console.log("Clear button clicked")
                }
                
                return (
                    <section className="chat-input">
                        <input
                            type="text"
                            placeholder="Hey, what do you have in mind?"
                            size={30}
                            onChange={saveInputText}
                            value={inputText}
                            className="input-box"
                            onKeyDown={handleKey}
                        />
                        <button 
                        onClick={sendMessage}
                        className= "send-button"
                        >
                        Send
                        </button>
                        <button 
                            onClick={handleClear}
                            className="clear-btn"
                        >
                            Clear
                        </button>
                    </section>

                )
            }
