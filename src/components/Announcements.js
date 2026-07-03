import React from "react";

function Announcements({
  visibleAnnouncements,
  announcementText,
  setAnnouncementText,
  addAnnouncement,
  deleteAnnouncement,
  canManageAnnouncements
}) {
  return (
    <div className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Operations desk</p>
          <h2>Announcements</h2>
        </div>
      </div>

      {canManageAnnouncements && (
        <div className="announcement-composer">
          <textarea
            rows="4"
            placeholder="Enter announcement..."
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
          />
          <button onClick={addAnnouncement}>
            Publish
          </button>
        </div>
      )}

      <div className="announcement-list">
        {visibleAnnouncements.length === 0 ? (
          <div className="empty-state">
            No announcements yet.
          </div>
        ) : (
          visibleAnnouncements.map((item) => (
            <div key={item.id} className="announcement-item">
              <div className="announcement-content">
                <p>{item.message || item.title}</p>
                <small>Published by {item.owner || "team"}</small>
              </div>
              {canManageAnnouncements && (
                <button
                  className="announcement-delete"
                  onClick={() => deleteAnnouncement(item.id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Announcements;
