import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function MyBids() {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBids();
  }, []);

  const fetchMyBids = async () => {
    try {
      const response = await fetch('/api/bids/my-bids/all', {
        credentials: 'include'
      });
      const data = await response.json();
      setBids(data.bids);
    } catch (error) {
      console.error('Error fetching bids:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'hired':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bids</h1>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : bids.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">You haven't submitted any bids yet.</p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Browse Gigs
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bids.map((bid) => (
            <div
              key={bid._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {bid.gigId?.title}
                  </h3>
                  <p className="text-gray-600 mb-2">{bid.message}</p>
                </div>
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded ${getStatusColor(
                    bid.status
                  )}`}
                >
                  {bid.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">
                  Your Bid: ${bid.price}
                </span>
                <span className="text-sm text-gray-500">
                  Budget: ${bid.gigId?.budget}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBids;
