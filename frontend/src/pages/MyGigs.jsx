import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function MyGigs() {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyGigs();
  }, []);

  const fetchMyGigs = async () => {
    try {
      const response = await fetch('/api/gigs/my-gigs', {
        credentials: 'include'
      });
      const data = await response.json();
      setGigs(data.gigs);
    } catch (error) {
      console.error('Error fetching gigs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Posted Gigs</h1>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : gigs.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">You haven't posted any gigs yet.</p>
          <Link
            to="/post-gig"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Post Your First Gig
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gigs.map((gig) => (
            <div
              key={gig._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-900">
                  {gig.title}
                </h3>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded ${
                    gig.status === 'open'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {gig.status}
                </span>
              </div>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {gig.description}
              </p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-green-600">
                  ${gig.budget}
                </span>
              </div>
              <Link
                to={`/gig/${gig._id}/bids`}
                className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                View Bids
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyGigs;
