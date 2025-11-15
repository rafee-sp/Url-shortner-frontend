import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

const Redirect = () => {
  const { id } = useParams();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchUrl = async () => {
        try {
          const response = await api.get(`/${id}`);
          if (response.status === 200) {
            window.location.href = response.data.longUrl;
          } else {
            setError(true);
          }
        } catch (error) {
          console.error("Error fetching URL:", error);
          setError(true);
        }
      };
      fetchUrl();
    }
  }, [id]);

  if (error) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-white">
        <h2>404 - URL Not Found</h2>
        <p>The requested URL does not exist.</p>
        <a href="/" className="btn btn-primary mt-3">Go to Home</a>
      </div>
    );
  }

  return <>Redirecting...</>;
};

export default Redirect;
