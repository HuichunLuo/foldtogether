import React from "react";

const StandaloneTest = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#1f2937', 
      color: 'white', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>折纸网站测试</h1>
      <p style={{ marginBottom: '1rem' }}>如果您能看到这个页面，说明React正常工作。</p>
      <p style={{ marginBottom: '1rem' }}>当前时间: {new Date().toLocaleString()}</p>
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={() => alert('按钮点击成功！')}
          style={{
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          测试按钮
        </button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <a 
          href="/search" 
          style={{ 
            color: '#60a5fa', 
            textDecoration: 'underline',
            marginRight: '20px'
          }}
        >
          搜索页面
        </a>
        <a 
          href="/test" 
          style={{ 
            color: '#60a5fa', 
            textDecoration: 'underline'
          }}
        >
          测试页面
        </a>
      </div>
    </div>
  );
};

export default StandaloneTest;
