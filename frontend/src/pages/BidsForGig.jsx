import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function BidsForGig() {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [gigRes, bidsRes] = await Promise.all([
        fetch(`/api/gigs/${id}`),
        fetch(`/api/bids/${id}`, { credentials: 'include' })
      ]);

      if (!gigRes.ok || !bidsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const gigData = await gigRes.json();
      const bidsData = await bidsRes.json();

      setGig(gigData.gig);
      setBids(bidsData.bids);
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to load bids. Make sure you own this gig.');
    } finally {
      setLoading(false);
    }
  };

  const handleHire = async (bidId) => {
    if (!confirm('Are you sure you want to hire this freelancer?')) {
      return;
    }

    try {
      const response = await fetch(`/api/bids/${bidId}/hire`, {
        method: 'PATCH',
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      alert('Freelancer hired successfully!');
      fetchData();
    } catch (error) {
      alert('Error: ' + error.message);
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

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">Loading...</div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
        <Link
          to="/my-gigs"
          className="inline-block mt-4 text-blue-600 hover:text-blue-800"
        >
          Back to My Gigs
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link to="/my-gigs" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Back to My Gigs
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{gig?.title}</h1>
            <p className="text-gray-600 mt-2">Budget: ${gig?.budget}</p>
          </div>
          <span
            className={`px-3 py-1 text-sm font-semibold rounded ${
              gig?.status === 'open'
                ? 'bg-green-100 text-green-800'
                : 'bg-blue-100 text-blue-800'
            }`}
          >
            {gig?.status}
          </span>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Bids ({bids.length})
      </h2>

      {bids.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
          No bids yet for this gig.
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
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {bid.freelancerId.name}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(
                        bid.status
                      )}`}
                    >
                      {bid.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    {bid.freelancerId.email}
                  </p>
                  <p className="text-gray-700">{bid.message}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <span className="text-2xl font-bold text-green-600">
                  ${bid.price}
                </span>
                {bid.status === 'pending' && gig?.status === 'open' && (
                  <button
                    onClick={() => handleHire(bid._id)}
                    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
                  >
                    Hire
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BidsForGig;
