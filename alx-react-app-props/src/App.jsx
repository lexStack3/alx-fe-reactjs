import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Task 0
import WelcomeMessage from './components/WelcomeMessage'

// Task 1
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'

// Task 2
import UserProfile from './components/UserProfile'

// Task 5
import ProfilePage from './components/ProfilePage'
/**
 * Refactoring: 
 *  - Create a UserContext
 *  - Provide contect in App
 *  - Consume context in UserDetails
 *  - Remove unused Props
 * 

App.jsx:

import ProfilePage from './ProfilePage';

function App() {
  const userData = { name: "Jane Doe", email: "jane.doe@example.com" };

  return <ProfilePage userData={userData} />;
}

export default App;
ProfilePage.jsx:

import UserInfo from './UserInfo';

function ProfilePage({ userData }) {
  return <UserInfo userData={userData} />;
}

export default ProfilePage;
UserInfo.jsx:

import UserDetails from './UserDetails';

function UserInfo({ userData }) {
  return <UserDetails userData={userData} />;
}

export default UserInfo;
UserDetails.jsx:

function UserDetails({ userData }) {
  return (
    <div>
      <p>Name: {userData.name}</p>
      <p>Email: {userData.email}</p>
    </div>
  );
}

export default UserDetails;
 */


import { UserContext } from './Contexts/UserContext'

function App() {
  const [userData, setUserData] = useState({ name: "Jane Doe", email: "jane.doe@example.com" })

  return (
    <UserContext.Provider value={userData}>
      <ProfilePage />
    </UserContext.Provider>
  )
}

export default App
