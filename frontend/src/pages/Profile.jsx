import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import styles from './Profile.module.css';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className={`container ${styles.profile}`}>
      <div className="card p-4">
        <h3 className="mb-3">Profile</h3>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
      </div>
    </div>
  );
};

export default Profile;
