import React, { useState } from 'react';
import { useModerators } from '../../hooks/useModerators';
import { useTheme } from '../../contexts/ThemeContext';
import RejectionModal from './RejectionModal';

interface AdminApprovalsProps {
  showMessage: (type: 'success' | 'error', text: string) => void;
}

export default function AdminApprovals({ showMessage }: AdminApprovalsProps) {
  const { theme } = useTheme();
  const { pendingStories, pendingAuthors, approvePendingStory, approvePendingAuthor, rejectPendingItem } = useModerators();
  const [loading, setLoading] = useState(false);
  const [rejectingItem, setRejectingItem] = useState<{
    type: 'pending_stories' | 'pending_authors' | 'pending_story_parts';
    id: string;
  } | null>(null);

  const handleApprovePendingStory = async (id: string) => {
    setLoading(true);
    try {
      const { error } = await approvePendingStory(id);
      if (error) {
        showMessage('error', error);
      } else {
        showMessage('success', 'Story approved successfully!');
      }
    } catch (err) {
      showMessage('error', 'Failed to approve story');
    } finally {
      setLoading(false);
    }
  };

  const handleApprovePendingAuthor = async (id: string) => {
    setLoading(true);
    try {
      const { error } = await approvePendingAuthor(id);
      if (error) {
        showMessage('error', error);
      } else {
        showMessage('success', 'Author approved successfully!');
      }
    } catch (err) {
      showMessage('error', 'Failed to approve author');
    } finally {
      setLoading(false);
    }
  };

  const handleRejectItem = async (reason: string) => {
    if (!rejectingItem || !reason.trim()) return;

    setLoading(true);
    try {
      const { error } = await rejectPendingItem(
        rejectingItem.type,
        rejectingItem.id,
        reason
      );
      
      if (error) {
        showMessage('error', error);
      } else {
        showMessage('success', 'Item rejected successfully!');
        setRejectingItem(null);
      }
    } catch (err) {
      showMessage('error', 'Failed to reject item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="space-y-8">
        <h2 className={`text-2xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          Pending Approvals
        </h2>

        {/* Pending Stories */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Pending Stories ({pendingStories.filter(s => s.status === 'pending').length})
          </h3>
          
          <div className="space-y-4">
            {pendingStories.filter(story => story.status === 'pending').map((story) => (
              <div
                key={story.id}
                className={`p-6 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-dark-700 border-dark-600' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className={`text-lg font-semibold mb-2 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {story.title}
                    </h4>
                    <p className={`text-sm mb-2 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      by {story.author?.display_name} • {story.parts?.length || 0} parts
                    </p>
                    <p className={`text-xs ${
                      theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      Submitted by {story.created_by_type} on {new Date(story.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {story.cover_image && (
                    <img
                      src={story.cover_image}
                      alt={story.title}
                      className="w-20 h-20 rounded-lg object-cover ml-4"
                    />
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleApprovePendingStory(story.id)}
                    disabled={loading}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-green-400 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => setRejectingItem({ type: 'pending_stories', id: story.id })}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Authors */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Pending Authors ({pendingAuthors.filter(a => a.status === 'pending').length})
          </h3>
          
          <div className="space-y-4">
            {pendingAuthors.filter(author => author.status === 'pending').map((author) => (
              <div
                key={author.id}
                className={`p-6 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-dark-700 border-dark-600' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className={`text-lg font-semibold mb-2 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {author.display_name}
                    </h4>
                    <p className={`text-sm mb-2 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      @{author.username}
                    </p>
                    {author.bio && (
                      <p className={`text-sm mb-2 ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {author.bio}
                      </p>
                    )}
                    <p className={`text-xs ${
                      theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      Submitted by {author.created_by_type} on {new Date(author.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {author.avatar && (
                    <img
                      src={author.avatar}
                      alt={author.display_name}
                      className="w-16 h-16 rounded-full object-cover ml-4"
                    />
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleApprovePendingAuthor(author.id)}
                    disabled={loading}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-green-400 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => setRejectingItem({ type: 'pending_authors', id: author.id })}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rejection Modal */}
      {rejectingItem && (
        <RejectionModal
          onReject={handleRejectItem}
          onClose={() => setRejectingItem(null)}
          loading={loading}
        />
      )}
    </>
  );
}