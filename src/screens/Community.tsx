import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { feedPosts } from '../data';

export function Community() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-6 px-4 max-w-md mx-auto space-y-6"
    >
      <div className="px-2 mb-2">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Community</h1>
        <p className="text-gray-500 mt-2 text-sm font-medium">Updates from Ahmed and our volunteers.</p>
      </div>

      <div className="space-y-6">
        {feedPosts.map((post, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={post.id}
            className="bg-surface rounded-3xl shadow-sm border border-light-gray overflow-hidden"
          >
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full object-cover border-2 border-surface shadow-sm" />
                <div>
                  <h4 className="text-base font-bold text-gray-900 leading-tight">{post.author.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{post.time}</p>
                </div>
              </div>
              <button className="text-gray-400 p-2 hover:bg-gray-50 rounded-full transition-colors active:scale-95">
                <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-5 pb-4">
              <p className="text-[15px] text-gray-800 leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="w-full h-72 bg-gray-100">
                <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
              </div>
            )}

            {/* Post Actions */}
            <div className="p-2 flex items-center justify-between border-t border-gray-50/80 mx-2">
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 hover:bg-red-50 px-4 py-2.5 rounded-full transition-all active:scale-95">
                  <Heart size={20} />
                  <span className="text-sm font-bold">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-primary hover:bg-primary/5 px-4 py-2.5 rounded-full transition-all active:scale-95">
                  <MessageCircle size={20} />
                  <span className="text-sm font-bold">{post.comments}</span>
                </button>
              </div>
              <button className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 px-4 py-2.5 rounded-full transition-all active:scale-95">
                <Share2 size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
