import robotProfileImg from '../src/assets/robot.jpg'
import userProfileImg from '../src/assets/profile-1.jpg'
import dayjs from 'dayjs'
import '../src/index.css'

export default function ChatMessage({ message, sender, time }) {

                return (
                    <div className={
                            sender === "user"
                            ? "user-message" 
                            : "robot-message"
                        }
                    >
                        {sender === "robot" && <img src={robotProfileImg} className="chat-meassage-profile" alt="robot-image" />}
                        <span>
                            {message}
                            {time && <div className='chat-message-time'>{dayjs(time).format('h:mma')}</div>}
                        </span>
                        {/* <div className="chat-message-text">
                        {time && <div className='chat-message-time'>{dayjs(time).format('h:mma')}</div>}
                        </div> */}
                        {sender === "user" && <img src={userProfileImg} className="chat-meassage-profile" alt="user-image" />}
                    </div>
                )
        }