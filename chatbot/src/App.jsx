import { useEffect, useState } from 'react'
import './App.css'
import ChatMessage from '../Components/ChatMessage';
import ChatInput from '../Components/ChatInput';
import ChatMessages from '../Components/ChatMessages';
import { Chatbot } from 'supersimpledev';


function App() {

  let initialMessage = JSON.parse(localStorage.getItem('messages')) || [

      {
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1',
    time: 1736127385356
  }, {
    message: 'Today is September 27',
    sender: 'robot',
    id: 'id4',
    time: 1736127385500
  }
    ]

  const [message, setMessage] = useState(initialMessage);


  useEffect(() => {
    Chatbot.addResponses(
      {
        hey: "Hey, how are you dong?",
        'goodbye': 'Goodbye. Have a great day!',
        'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    }
    )
  }, [])

  useEffect(() => {

    localStorage.setItem('message', JSON.stringify(message))
  }, [message])

  return (
    <div className='app'>
      {message.length === 0 && <h4 className='wecome-msg'>Welcome to the chatbot project! Send a message using the textbox below</h4>}
      <ChatMessages 
        message={message}
        setMessage={setMessage}
      />

      <ChatInput 
        message= {message}
        setMessage= {setMessage}
      />
    </div>

  )
}

export default App;
