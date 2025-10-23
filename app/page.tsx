'use client';

import { useState } from 'react';

// Main page component
export default function Home() {
  const [val, setval] = useState('');
  const [res, setres] = useState('');
  const [loading, setloading] = useState(false);
  const [err, seterr] = useState('');
  const [hist, sethist] = useState<any[]>([]);

  console.log('Component rendered');

  // Handle submit
  const handlesubmit = async () => {
    console.log('Button clicked');
    console.log('Input value:', val);

    if (val === '') {
      console.log('Empty input');
      seterr('Please enter something');
      return;
    }

    seterr('');
    setloading(true);
    console.log('Making API call...');

    try {
      var response = await fetch('/api/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ str: val }),
      });

      var data = await response.json();
      console.log('Got response:', data);

      if (data.success) {
        setres(data.result);
        console.log('Result set');
      } else {
        seterr('Something went wrong');
        console.log('Error in response');
      }
    } catch (e) {
      console.log('Error:', e);
      seterr('Failed to process');
    }

    setloading(false);
    console.log('Done');
  };

  // Load history
  const loadhist = async () => {
    console.log('Loading history');
    try {
      var response = await fetch('/api/process');
      var data = await response.json();
      console.log('History loaded:', data);
      sethist(data.history || []);
    } catch (e) {
      console.log('Error loading history:', e);
    }
  };

  // Inline styles - not reusable
  var containerStyle = {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif'
  };

  var inputStyle = {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '10px'
  };

  var buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '10px'
  };

  var resultBoxStyle = {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    border: '1px solid #ddd'
  };

  var errorStyle = {
    color: 'red',
    marginTop: '10px',
    fontSize: '14px'
  };

  var historyItemStyle = {
    padding: '10px',
    marginBottom: '10px',
    backgroundColor: '#fff',
    border: '1px solid #eee',
    borderRadius: '4px'
  };

  return (
    <div style={containerStyle}>
      <h1>String Processor Application</h1>
      
      {/* Input section - all in one component, not separated */}
      <div style={{ marginTop: '30px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Enter your string:
        </label>
        <input
          type="text"
          value={val}
          onChange={(e) => {
            console.log('Input changed:', e.target.value);
            setval(e.target.value);
          }}
          style={inputStyle}
          placeholder="Type something here..."
        />
        
        <div>
          <button 
            onClick={handlesubmit} 
            style={buttonStyle}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Submit'}
          </button>
          
          <button 
            onClick={loadhist} 
            style={{...buttonStyle, backgroundColor: '#666'}}
          >
            Load History
          </button>
        </div>

        {err && <div style={errorStyle}>{err}</div>}
      </div>

      {/* Result section - should be a separate component */}
      {res && (
        <div style={resultBoxStyle}>
          <h3 style={{ marginTop: 0 }}>Result:</h3>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>
            {res}
          </div>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
            Original: {val}
          </div>
        </div>
      )}

      {/* History section - also should be separate */}
      {hist.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h2>History ({hist.length} items)</h2>
          <div>
            {hist.map((item, idx) => (
              <div key={idx} style={historyItemStyle}>
                <div style={{ fontSize: '12px', color: '#999' }}>
                  {new Date(item.timestamp).toLocaleString()}
                </div>
                <div style={{ marginTop: '5px' }}>
                  <strong>Input:</strong> {item.input}
                </div>
                <div>
                  <strong>Output:</strong> {item.output}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer - hardcoded, not reusable */}
      <div style={{ 
        marginTop: '50px', 
        paddingTop: '20px', 
        borderTop: '1px solid #eee',
        textAlign: 'center',
        color: '#666',
        fontSize: '14px'
      }}>
        <p>String Processing Application v1.0</p>
      </div>
    </div>
  );
}

