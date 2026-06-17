import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profile-1.jpg';
import dayjs from 'dayjs';
import './ChatMessage.css'

export function ChatMessage({message, sender, time}){

  return (
    <div className={sender === 'user' 
        ? 'chat-message-user' 
        : 'chat-message-robot'}>
      {sender === 'robot' && <img className="chat-message-profile" src={RobotProfileImage} alt="ahoj" />}

      <div className="chat-message-text">
        {message}

        <p className='time'>{dayjs(time).format('HH:mm')}</p>
      </div>


      {sender === 'user' && <img className="chat-message-profile" src={UserProfileImage} alt="ahoj" />}
    </div>
  );
}