import React, { useState, useEffect } from 'react';

function FetchData() {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // New: State for error handling

  useEffect(() => {
    // New: AbortController to prevent memory leaks
    const controller = new AbortController();
    const signal = controller.signal;

    async function getData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', { signal });
        
        // If the response is not ok, throw an error
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const finalData = await response.json();
        setData(finalData);
        setError(null); // Data is fetched, clear the error
      } catch (err) {
        // Ignore AbortError, set other errors to state
        if (err.name !== 'AbortError') {
          console.error("Error fetching data: ", err);
          setError(err.message);
        }
      } finally {
        // Stop loading whether data arrives or an error occurs
        setLoading(false); 
      }
    }

    getData();

    // Cleanup function: Cancel API request when component unmounts
    return () => {
      controller.abort();
    };
  }, []);

  // UI/Display Logic
  if (loading) return <h2>Loading data... Please wait.</h2>;
  if (error) return <h2 style={{ color: 'red' }}>Error: {error}</h2>;

  return (
    <div>
      <h1>API Data List</h1>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {data.map((item) => (
          <li 
            key={item.id} 
            style={{ borderBottom: '1px solid #ccc', padding: '15px 0', marginBottom: '10px' }}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{item.id}. {item.title}</h3>
            <p style={{ margin: 0, color: '#666' }}>{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;
