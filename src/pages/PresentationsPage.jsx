import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

function PresentationsPage() {
  const [presentations, setPresentations] = useState([]);
  const navigate = useNavigate();

  const nickname = localStorage.getItem('nickname');
  if (!nickname) navigate('/');

  useEffect(() => {
    fetch('http://localhost:3001/presentations')
      .then(res => res.json())
      .then(data => setPresentations(data));
  }, []);

  const createPresentation = async () => {
    const title = prompt('Enter presentation title');
    if (!title) return;

    const res = await fetch('http://localhost:3001/presentations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, creator: uuidv4() })
    });

    const data = await res.json();
    navigate(`/presentations/${data.id}`);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Welcome, {nickname}</h2>
      <button onClick={createPresentation}>Create New Presentation</button>
      <h3>Available Presentations:</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {presentations.map(p => (
            <li key={p.id} style={{ marginBottom: '10px' }}>
            {p.title}
            <button
                style={{ marginLeft: '10px' }}
                onClick={() => navigate(`/presentations/${p.id}`)}
            >
                Join
            </button>
            </li>
        ))}
        </ul>
    </div>
  );
}

export default PresentationsPage;
