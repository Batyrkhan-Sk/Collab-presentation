import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function NicknamePage() {
  const [nickname, setNickname] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nickname.trim()) return;
    localStorage.setItem('nickname', nickname.trim());
    navigate('/presentations');
  };

  return (
  <div style={{ padding: 50 }}>
    <h2>Enter Your Nickname</h2>
    <form onSubmit={handleSubmit} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <input
        style={{ padding: 10, fontSize: 16 }}
        type="text"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        placeholder="Your nickname"
      />
      <button type="submit">Continue</button>
    </form>
  </div>
);

}

export default NicknamePage;
