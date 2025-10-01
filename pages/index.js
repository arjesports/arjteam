import React from 'react';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#181C3B',
      color: '#fff',
      fontFamily: 'sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: 60
    }}>
      <h1 style={{fontSize: 36, marginBottom: 24}}>Digital Store</h1>
      <div style={{
        background: '#1d2247',
        borderRadius: 18,
        width: 360,
        maxWidth: '95vw',
        minHeight: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 24px 2px #111c50'
      }}>
        <span role="img" aria-label="sad" style={{fontSize: 48, marginBottom: 16}}>😔</span>
        <h2 style={{ fontWeight: 600 }}>No Products Found</h2>
        <p style={{ color: '#c0c4e2' }}>
          Be the first to sell an account!
        </p>
        <button style={{
          marginTop: 20,
          background: '#7367f0',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          padding: '10px 30px',
          fontWeight: 500,
          fontSize: 18,
          cursor: 'pointer'
        }}>
          Sell
        </button>
      </div>
    </div>
  );
            }
