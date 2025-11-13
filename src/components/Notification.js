import React, { useState, useEffect, useContext } from 'react'
import noteContext from '../context/noteContext';

const Notification = () => {
  const context = useContext(noteContext);
  const { note } = context;
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const checkDeadlines = () => {
      const now = new Date();
      const upcomingDeadlines = note.filter(noteItem => {
        if (!noteItem.deadline) return false;
        const deadline = new Date(noteItem.deadline);
        const timeDiff = deadline - now;
        // Show notification for deadlines in the next 24 hours or past deadlines
        return timeDiff < 24 * 60 * 60 * 1000;
      });

      setNotifications(upcomingDeadlines);
    };

    checkDeadlines();
    // Check every minute
    const interval = setInterval(checkDeadlines, 60000);
    
    return () => clearInterval(interval);
  }, [note]);

  const formatTimeRemaining = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate - now;
    
    if (timeDiff < 0) {
      const hoursAgo = Math.floor(Math.abs(timeDiff) / (1000 * 60 * 60));
      if (hoursAgo < 24) {
        return `Overdue by ${hoursAgo} hour${hoursAgo !== 1 ? 's' : ''}`;
      } else {
        const daysAgo = Math.floor(hoursAgo / 24);
        return `Overdue by ${daysAgo} day${daysAgo !== 1 ? 's' : ''}`;
      }
    } else {
      const hoursRemaining = Math.floor(timeDiff / (1000 * 60 * 60));
      if (hoursRemaining < 24) {
        return `Due in ${hoursRemaining} hour${hoursRemaining !== 1 ? 's' : ''}`;
      } else {
        const daysRemaining = Math.floor(hoursRemaining / 24);
        return `Due in ${daysRemaining} day${daysRemaining !== 1 ? 's' : ''}`;
      }
    }
  };

  return (
    <div className="notification-container position-fixed top-0 end-0 p-3" style={{zIndex: 1050}}>
      <button 
        className="btn btn-primary position-relative"
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <i className="fas fa-bell"></i>
        {notifications.length > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {notifications.length}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="card mt-2" style={{width: '300px', maxHeight: '400px', overflowY: 'auto'}}>
          <div className="card-header d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Deadline Notifications</h6>
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setShowNotifications(false)}
            ></button>
          </div>
          <div className="card-body p-0">
            {notifications.length === 0 ? (
              <div className="p-3 text-center">No upcoming deadlines</div>
            ) : (
              <ul className="list-group list-group-flush">
                {notifications.map(notification => (
                  <li key={notification._id} className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h6 className="mb-1">{notification.title}</h6>
                      <small className={`text-${new Date(notification.deadline) < new Date() ? 'danger' : 'warning'}`}>
                        {formatTimeRemaining(notification.deadline)}
                      </small>
                    </div>
                    <p className="mb-1 small">{notification.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;