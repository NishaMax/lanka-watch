import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useLanguage } from '../LanguageContext';

export default function Auth() {
  const { t, language, setLanguage } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = isRegistering 
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) alert(error.message);
    else if (isRegistering) alert(t('checkEmailConfirmation'));
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      {/* Language Selector */}
      <div style={{ background: 'white', borderRadius: '8px', padding: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
        <label style={{ marginRight: '10px', color: '#000', fontSize: '14px' }}>🌐</label>
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer', color: '#000' }}
        >
          <option value="en">English</option>
          <option value="si">සිංහල</option>
          <option value="ta">தமிழ்</option>
        </select>
      </div>
      
      {/* Auth Form */}
      <div style={{ padding: '20px', background: 'white', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', width: '300px' }}>
        <h2 style={{color: '#000'}}>{isRegistering ? t('register') : t('login')}</h2>
        <form onSubmit={handleAuth}>
          <input type="email" placeholder={t('email')} style={{width: '100%', marginBottom: '10px', padding: '8px', color: '#000'}} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder={t('password')} style={{width: '100%', marginBottom: '10px', padding: '8px', color: '#000'}} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" disabled={loading} style={{width: '100%', background: '#007bff', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer'}}>
            {loading ? t('processing') : (isRegistering ? t('signUp') : t('signIn'))}
          </button>
        </form>
        <button onClick={() => setIsRegistering(!isRegistering)} style={{marginTop: '10px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer'}}>
          {isRegistering ? t('alreadyHaveAccount') : t('needAccount')}
        </button>
      </div>
    </div>
  );
}