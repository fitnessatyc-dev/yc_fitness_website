import React from 'react';
import AppStoreImg from './app-store-icon.png';
import './mobileAppDownload.css'; 
import { TextCom } from '../../component';
import { useTheme } from 'styled-components';

const AppDownload = () => {
  const theme = useTheme()
  return (
    <div className="app-download-container">
        <div className="middle-text">
        <TextCom fontfamily='Times New Roman' color={theme.textColor} size='90'>
          YC
        </TextCom>
        <TextCom fontfamily='Italianno' color={theme.textColor} size='90'>
          Fitness
        </TextCom>
      </div>

      <div className='bg-gray-color pb-5'>
      <TextCom as='h1' color={theme.textColor} size='40'  className="fancy-text">
        Download our app from the corresponding site to get more user experience
      </TextCom>
      <div className="store-links">
        <a href="https://play.google.com/store/search?q=yc+fitness&c=apps" target="_blank" rel="noopener noreferrer">
          <img src='https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg' alt="Google Play Store" className="store-image" />
        </a>
        <a href="https://apps.apple.com/us/app/yc-fitness/id1666451656" target="_blank" rel="noopener noreferrer">
          <img src={AppStoreImg} alt="App Store" className="store-image" />
        </a>
      </div>
      </div>
    </div>
  );
};

export default AppDownload;
