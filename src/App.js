import React, { useState, useEffect } from "react";
import Login from "./components/login";
import Announcements from "./components/Announcements";
import "./App.css";
import { db,auth } from "./firebase";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  setDoc,
  getDoc
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

function App() {
  // Shared dashboard state used across fixtures, medical support, and announcements.
  const [firebaseFixtures, setFirebaseFixtures] = useState([]);
  const [openCard, setOpenCard] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [role, setRole] = useState("");
  const [openAddDay, setOpenAddDay] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [announcementText, setAnnouncementText] = useState("");

const [inlineFixture, setInlineFixture] = useState({
  sport: "",
  stage: "",
  time: "",
  venue: "",
  category: "",
  teams: "",
  status: "UPCOMING",
  score: "",
  result: ""
});
  const [fixtureSearch, setFixtureSearch] = useState("");
const [dayFilter, setDayFilter] = useState("all");
const [statusFilter, setStatusFilter] = useState("all");
  const [editingMedical, setEditingMedical]=useState(null);

// Reads the logged-in user's role from Firestore using their Firebase Auth uid.
const getRoleFromFirestore = async (uid) => {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data().role;
  }

  return "";
};

  // Realtime Firestore listeners keep fixtures, medical data, and announcements synced.
  useEffect(() => {
  const unsubscribeFixtures = onSnapshot(
  collection(db, "fixtures"),
  (querySnapshot) => {
    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    console.log("Fixtures updated:", data);
    console.log("Count:", data.length);

    setFirebaseFixtures(data);
  },
  (error) => {
    console.error(
      "Fixtures realtime fetch failed:",
      error.code,
      error.message
    );
  }
);
const unsubscribeMedical = onSnapshot(
  collection(db, "medical"),
  (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    console.log("Medical updated:", data);
    console.log("Count:", data.length);

    setMedicalData(data);
  },
  (error) => {
    console.error(
      "Medical realtime fetch failed:",
      error.code,
      error.message
    );
  }
);
const unsubscribeAnnouncements = onSnapshot(
  collection(db, "announcements"),
  (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setAnnouncements(data);
  },
  (error) => {
    console.error(
      "Announcements realtime fetch failed:",
      error.code,
      error.message
    );
  }
);

return () => {
    unsubscribeFixtures();
    unsubscribeMedical();
    unsubscribeAnnouncements();
  };
}, []);
useEffect(() => {
  const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
       const userRole = await getRoleFromFirestore(user.uid);

        if (userRole) {
          setRole(userRole);
        } else {
          alert("No role found for this user in Firestore");
          await signOut(auth);
          setRole("");
        }
      } catch (error) {
        console.error("Role fetch failed:", error);
        alert("Could not fetch user role. Check Firestore rules or user document.");
        await signOut(auth);
        setRole("");
      }
    } else {
      setRole("");
    }
  });

  return () => unsubscribeAuth();
}, []);
  const [page, setPage] = useState("dashboard");
  const [medicalData, setMedicalData] = useState([]); 
const deleteFixture = async (id) => {
   if (role === "viewer") return;
  try {
    await deleteDoc(doc(db, "fixtures", id));

    setFirebaseFixtures(
      firebaseFixtures.filter(f => f.id !== id)
    );

    alert("Fixture deleted!");
  } catch (error) {
    console.error(error);
    alert("Failed to delete fixture");
  }
};

const updateFixture = async (id, updatedData) => {
  if (role === "viewer") return;

  try {
    await updateDoc(doc(db, "fixtures", id), updatedData);
  } catch (error) {
    console.error(error);
    alert("Failed to update fixture");
  }
};
const saveMedical = async (item) => {
  await setDoc(
    doc(db, "medical", item.id),
    {
      sport:item.sport,
      location: item.location,
      ambulance1: item.ambulance1,
      ambulance2: item.ambulance2,
      requirements: item.requirements
    }
  );

  setEditingMedical(null);
};
const deleteMedical = async (id) => {
  try {
    await deleteDoc(doc(db, "medical", id));

    setMedicalData(prev =>
      prev.filter(item => item.id !== id)
    );

    alert("Sport deleted successfully");
  } catch (error) {
    console.error(error);
    alert("Error deleting sport");
  }
};
const canManageAnnouncements = ["mentor", "core", "coordinator"].includes(role);

const addAnnouncement = async () => {
  if (!canManageAnnouncements) return;

  const message = announcementText.trim();

  if (!message) {
    alert("Please enter an announcement");
    return;
  }

  try {
    const announcementData = {
      message,
      owner: role,
      createdAt: new Date().toISOString()
    };

    const docRef = await addDoc(collection(db, "announcements"), announcementData);

    setAnnouncements(prev => [
      {
        id: docRef.id,
        ...announcementData
      },
      ...prev
    ]);
    setAnnouncementText("");
  } catch (error) {
    console.error(error);
    alert(`Failed to publish announcement: ${error.code || error.message}`);
  }
};

const deleteAnnouncement = async (id) => {
  if (!canManageAnnouncements) return;

  try {
    await deleteDoc(doc(db, "announcements", id));
    setAnnouncements(prev => prev.filter(item => item.id !== id));
  } catch (error) {
    console.error(error);
    alert(`Failed to delete announcement: ${error.code || error.message}`);
  }
};

const addMedicalSport = () => {
  const newSport = {
    id: Date.now().toString(),
    sport: "",
    location: "",
    requirements: [],
    ambulance1: "",
    ambulance2: ""
  };

  setMedicalData(prev => [...prev, newSport]);
  setEditingMedical(newSport.id);
};
if (!role) {
  return <Login onLogin={setRole} />;
}

if (role === "loading") {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Loading dashboard...</h2>
    </div>
  );
}
const addInlineFixture = async (day) => {
  if (role === "viewer" || role === "coordinator") return;

  try {
    await addDoc(collection(db, "fixtures"), {
      ...inlineFixture,
      day
    });

    setInlineFixture({
      sport: "",
      stage: "",
      time: "",
      venue: "",
      category: "",
      teams: "",
      status: "UPCOMING",
      score: "",
      result: ""
    });

    setOpenAddDay(null);
  } catch (error) {
    console.error(error);
    alert("Failed to add fixture");
  }
};
const renderInlineAddForm = (day) => (
  role !== "viewer" && role !== "coordinator" && (
    <div className="inline-add-section">
      <button
        className="add-inline-btn"
        onClick={() => setOpenAddDay(openAddDay === day ? null : day)}
      >
        {openAddDay === day ? "Cancel" : "+ Add Fixture"}
      </button>

      {openAddDay === day && (
        <div className="inline-fixture-form">
          {["sport", "stage", "time", "venue", "category", "teams"].map((field) => (
            <input
              key={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={inlineFixture[field]}
              onChange={(e) =>
                setInlineFixture({
                  ...inlineFixture,
                  [field]: e.target.value
                })
              }
            />
          ))}

          <button onClick={() => addInlineFixture(day)}>
            Save Fixture
          </button>
        </div>
      )}
    </div>
  )
);
const filteredFixtures = firebaseFixtures.filter((fixture) => {
  const searchValue = fixtureSearch.toLowerCase();

  const matchesSearch =
    fixture.sport?.toLowerCase().includes(searchValue) ||
    fixture.teams?.toLowerCase().includes(searchValue) ||
    fixture.venue?.toLowerCase().includes(searchValue);

  const matchesDay =
    dayFilter === "all" ||
    fixture.day?.trim().toLowerCase() === dayFilter;

  const matchesStatus =
    statusFilter === "all" ||
    fixture.status === statusFilter;

  return matchesSearch && matchesDay && matchesStatus;
});
const liveMatchesCount = firebaseFixtures.filter(
  fixture => fixture.status === "LIVE"
).length;
const visibleAnnouncements = [...announcements]
  .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
console.log("Firebase Fixtures:", firebaseFixtures);

  return (
    
    <div>

  <div
  style={{
    background: "#1e293b",
    color: "white",
    padding: "30px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }}
>
  <h1>🏆 VRIDDHI SPORTS FEST</h1>
  <p>Live Match Tracking & Event Management</p>
</div>
      <div className="navbar">

  <div className="nav-links">

    <button onClick={() => setPage("dashboard")}>
      Dashboard
    </button>

  </div>

  <div>
<h2>👤 {role}</h2>
    <button
  onClick={() => signOut(auth)}
  style={{ marginLeft: "10px" }}
>
  Logout
</button>

  </div>

</div>
{page === "dashboard" && (
<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    margin: "20px",
    flexWrap: "wrap"
  }}
>
  <div className="dashboard-card" onClick={() => setPage("live")}>
    <h3>🔴 Live Matches</h3>
    <h2>{liveMatchesCount}</h2>
  </div>

  <div className="dashboard-card" onClick={() => setPage("fixtures")}>
    <h3>Fixtures</h3>
    <h2>{firebaseFixtures.length}</h2>
  </div>

  <div className="dashboard-card" onClick={() => setPage("medical")}>
    <h3>🚑 Medical Support</h3>
    <h2>{medicalData.length}</h2>
  </div>
</div>
)}

{page === "dashboard" && (
<div className="dashboard-row">
  <Announcements
    visibleAnnouncements={visibleAnnouncements}
    announcementText={announcementText}
    setAnnouncementText={setAnnouncementText}
    addAnnouncement={addAnnouncement}
    deleteAnnouncement={deleteAnnouncement}
    canManageAnnouncements={canManageAnnouncements}
  />
</div>
)}

{page === "fixtures" && (

<div style={{ padding: "20px" }}>
<div className="fixture-filters">
  <input
    type="text"
    placeholder="Search by sport, team, or venue..."
    value={fixtureSearch}
    onChange={(e) => setFixtureSearch(e.target.value)}
  />

  <select
    value={dayFilter}
    onChange={(e) => setDayFilter(e.target.value)}
  >
    <option value="all">All Days</option>
    <option value="day 1">Day 1</option>
    <option value="day 2">Day 2</option>
    <option value="day 3">Day 3</option>
  </select>

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="all">All Status</option>
    <option value="UPCOMING">Upcoming</option>
    <option value="LIVE">Live</option>
    <option value="COMPLETED">Completed</option>
  </select>
</div>
<h2 className="admin-title">
  Fixture Management
</h2>

<h3>Day 1</h3>

<table>
<thead>
<tr>
<th>Sport</th>
<th>Stage</th>
<th>Time</th>
<th>Venue</th>
<th>Category</th>
<th>Teams</th>
<th>Status</th>
<th>Actions</th>
<th>Score</th>
<th>Result</th>
</tr>
</thead>

<tbody>
{filteredFixtures
.filter( f => f.day?.trim().toLowerCase() === "day 1")
.map(f => (
<tr key={f.id}>
<td>{f.sport}</td>
<td>{f.stage}</td>
<td>{f.time}</td>
<td>{f.venue}</td>
<td>{f.category}</td>
<td>{f.teams}</td>
<td>
  <span className={`status-badge ${f.status?.toLowerCase()}`}>
    {f.status || "UPCOMING"}
  </span>
</td>
<td>
{role !== "viewer" && (
  <div className="action-buttons">

  <button
  onClick={() =>
    updateFixture(f.id, {
      status: "UPCOMING"
    })
  }
>
  Upcoming
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "LIVE"
    })
  }
>
  Live
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "COMPLETED"
    })
  }
>
  Completed
</button>

  <button
    className="delete-btn"
    onClick={() => deleteFixture(f.id)}
  >
    Delete
  </button>


</div>
)}
</td>
<td>
{role !== "viewer" ? (
  <input
    defaultValue={f.score}
    placeholder="Score"
    onBlur={(e) =>
      updateFixture(f.id,{
        score:e.target.value
      })
    }
  />
) : (
  f.score
)}
</td>

<td>
{role !== "viewer" ? (
  <input
    defaultValue={f.result}
    placeholder="Result"
    onBlur={(e) =>
      updateFixture(f.id,{
        result:e.target.value
      })
    }
  />
) : (
  f.result
)}
</td>
</tr>
))}
</tbody>
</table>
{renderInlineAddForm("Day 1")}
<h3>Day 2</h3>

<table>
<thead>
<tr>
<th>Sport</th>
<th>Stage</th>
<th>Time</th>
<th>Venue</th>
<th>Category</th>
<th>Teams</th>
<th>Status</th>
<th>Actions</th>
<th>Score</th>
<th>Result</th>


</tr>
</thead>
<tbody>
{filteredFixtures
.filter( f => f.day?.trim().toLowerCase() === "day 2")
.map(f => (
<tr key={f.id}>
<td>{f.sport}</td>
<td>{f.stage}</td>
<td>{f.time}</td>
<td>{f.venue}</td>
<td>{f.category}</td>
<td>{f.teams}</td>
<td>
  <span className={`status-badge ${f.status?.toLowerCase()}`}>
    {f.status || "UPCOMING"}
  </span>
</td>
<td>
{role !== "viewer" && (
   <div className="action-buttons">

  <button
  onClick={() =>
    updateFixture(f.id, {
      status: "UPCOMING"
    })
  }
>
  Upcoming
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "LIVE"
    })
  }
>
  Live
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "COMPLETED"
    })
  }
>
  Completed
</button>

  <button
    className="delete-btn"
    onClick={() => deleteFixture(f.id)}
  >
    Delete
  </button>

</div>
)}
</td>
<td>
{role !== "viewer" ? (
  <input
    defaultValue={f.score}
    placeholder="Score"
    onBlur={(e) =>
      updateFixture(f.id,{
        score:e.target.value
      })
    }
  />
) : (
  f.score
)}
</td>

<td>
  {role !== "viewer" ? (
  <input
    defaultValue={f.result}
    placeholder="Result"
    onBlur={(e) =>
      updateFixture(f.id,{
        result:e.target.value
      })
    }
  />
) : (
  f.result
)}
</td>
</tr>
))}
</tbody>
</table>
{renderInlineAddForm("Day 2")}
<h3>Day 3</h3>

<table>
<thead>
<tr>
<th>Sport</th>
<th>Stage</th>
<th>Time</th>
<th>Venue</th>
<th>Category</th>
<th>Teams</th>
<th>Status</th>
<th>Actions</th>
<th>Score</th>
<th>Result</th>

</tr>
</thead>
<tbody>
{filteredFixtures
.filter( f => f.day?.trim().toLowerCase() === "day 3")
.map(f => (
<tr key={f.id}>
<td>{f.sport}</td>
<td>{f.stage}</td>
<td>{f.time}</td>
<td>{f.venue}</td>
<td>{f.category}</td>
<td>{f.teams}</td>
<td>
  <span className={`status-badge ${f.status?.toLowerCase()}`}>
    {f.status || "UPCOMING"}
  </span>
</td>
<td>
{role !== "viewer" && (
  <div className="action-buttons">

  <button
  onClick={() =>
    updateFixture(f.id, {
      status: "UPCOMING"
    })
  }
>
  Upcoming
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "LIVE"
    })
  }
>
  Live
</button>

<button
  onClick={() =>
    updateFixture(f.id, {
      status: "COMPLETED"
    })
  }
>
  Completed
</button>

  <button
    className="delete-btn"
    onClick={() => deleteFixture(f.id)}
  >
    Delete
  </button>

</div>
)}
</td>
<td>
{role !== "viewer" ? (
  <input
    defaultValue={f.score}
    placeholder="Score"
    onBlur={(e) =>
      updateFixture(f.id,{
        score:e.target.value
      })
    }
  />
) : (
  f.score
)}
</td>

<td>
  {role !== "viewer" ? (
  <input
    defaultValue={f.result}
    placeholder="Result"
    onBlur={(e) =>
      updateFixture(f.id,{
        result:e.target.value
      })
    }
  />
) : (
  f.result
)}
</td>
</tr>
))}
</tbody>
</table>
{renderInlineAddForm("Day 3")}
</div>

)}


{page === "live" && (

<div style={{ padding: "20px" }}>

<h2>🔴 Live Matches</h2>

<table>

<thead>

<tr>
<th>Sport</th>
<th>Stage</th>

<th>Venue</th>
<th>Category</th>
<th>Teams</th>

<th>Score</th>
<th>Result</th>
</tr>

</thead>

<tbody>

{firebaseFixtures
.filter(match => match.status === "LIVE")
.map(match => (

<tr key={match.id}>
<td>{match.sport}</td>
<td>{match.stage}</td>

<td>{match.venue}</td>
<td>{match.category}</td>
<td>{match.teams}</td>
<td>{match.score || "0-0"}</td>
<td>{match.result || "Match in Progress"}</td>
</tr>


))}

</tbody>

</table>

</div>

)}

{page === "medical" && (

<div style={{ padding: "20px" }}>

<h2>🚑 Medical Support</h2>
<input
  type="text"
  placeholder="Search sport..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="search-input"
/>
{role !== "viewer" && (
  <button
    onClick={addMedicalSport}
    style={{ marginBottom: "20px" }}
  >
    + Add Sport
  </button>
)}
{medicalData.filter(item =>
    item.sport?.toLowerCase().includes(searchTerm.toLowerCase())
  ).map((item) => (

  <div key={item.id} className="medical-card">

    <h3
      style={{ cursor: "pointer" }}
      onClick={() =>
        setOpenCard(openCard === item.id ? null : item.id)
      }
    >
      {item.sport || "New Sport"}{" "}
      {openCard === item.id ? "▼" : "▶"}
    </h3>

    {openCard === item.id && (
      <>

        {/* Sport Name */}
        <p><strong>🏅 Sport:</strong></p>

        {editingMedical === item.id ? (
          <input
            value={item.sport}
            onChange={(e) =>
              setMedicalData(prev =>
                prev.map(m =>
                  m.id === item.id
                    ? { ...m, sport: e.target.value }
                    : m
                )
              )
            }
          />
        ) : (
          <p>{item.sport}</p>
        )}

        {/* Location */}
        <p><strong>📍 Location:</strong></p>

        {editingMedical === item.id ? (
          <input
            value={item.location}
            onChange={(e) =>
              setMedicalData(prev =>
                prev.map(m =>
                  m.id === item.id
                    ? { ...m, location: e.target.value }
                    : m
                )
              )
            }
          />
        ) : (
          <p>{item.location}</p>
        )}

        {/* Requirements */}
        <p><strong>Requirements:</strong></p>

        {editingMedical === item.id ? (
          <textarea
            rows="5"
            value={(item.requirements || []).join("\n")}
            onChange={(e) =>
              setMedicalData(prev =>
                prev.map(m =>
                  m.id === item.id
                    ? {
                        ...m,
                        requirements: e.target.value
                          .split("\n")
                          .filter(r => r.trim())
                      }
                    : m
                )
              )
            }
          />
        ) : (
          <ul>
            {item.requirements?.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        )}

        {/* Ambulance 1 */}
        <p><strong>🚑 Ambulance No 1:</strong></p>

        {editingMedical === item.id ? (
          <input
            value={item.ambulance1}
            onChange={(e) =>
              setMedicalData(prev =>
                prev.map(m =>
                  m.id === item.id
                    ? { ...m, ambulance1: e.target.value }
                    : m
                )
              )
            }
          />
        ) : (
          <p>{item.ambulance1}</p>
        )}

        {/* Ambulance 2 */}
        <p><strong>🚑 Ambulance No 2:</strong></p>

        {editingMedical === item.id ? (
          <input
            value={item.ambulance2}
            onChange={(e) =>
              setMedicalData(prev =>
                prev.map(m =>
                  m.id === item.id
                    ? { ...m, ambulance2: e.target.value }
                    : m
                )
              )
            }
          />
        ) : (
          <p>{item.ambulance2}</p>
        )}

        {/* Buttons */}
        {role !== "viewer" && (
          <div className="button-group">

            <button
              className="edit-btn"
              onClick={() => setEditingMedical(item.id)}
            >
              Edit
            </button>

            <button
              className="save-btn"
              onClick={() => saveMedical(item)}
            >
              Save
            </button>
            <button
  className="delete-btn"
  onClick={() => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${item.sport}?`
    );

    if (confirmed) {
      deleteMedical(item.id);
    }
  }}
>
  Delete
</button> 

          </div>
        )}

      </>
    )}

  </div>

))}

</div>

)}


</div>
);
}

export default App;
