import { useEffect, useState } from "react";

function TestApi() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMessage() {
      try {
        const response = await fetch("http://localhost:3000/api/hello");

        if (!response.ok) {
          throw new Error("Failed to fetch API");
        }

        const data = await response.json();
        setMessage(data.message);
      } catch (error) {
        console.error(error);
        setError("Could not connect to the Hello API");
      }
    }

    fetchMessage();
  }, []);

  return <div>{error || message}</div>;
}

export default TestApi;