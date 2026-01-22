// ========================================
// DOLARBUGUN - Comments Bileşeni
// Yorum Formu ve Yorum Listesi
// ========================================

import { Comment } from '@/types';
import { formatTurkishDate } from '@/lib/seo-utils';

interface CommentsProps {
  comments: Comment[];
  articleId: string;
}

/**
 * Yorum bölümü - Form ve liste
 */
export default function Comments({ comments, articleId }: CommentsProps) {
  return (
    <section className="py-8">
      <h2 className="section-title">Yorumlar ({comments.length})</h2>

      {/* Yorum Formu */}
      <CommentForm articleId={articleId} />

      {/* Yorum Listesi */}
      <div className="mt-8 space-y-6">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <svg
              className="w-12 h-12 mx-auto text-gray-300 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <p className="text-gray-500">Henüz yorum yapılmamış.</p>
            <p className="text-sm text-gray-400 mt-1">İlk yorumu siz yapın!</p>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Yorum Formu
 */
function CommentForm({ articleId }: { articleId: string }) {
  return (
    <form className="bg-gray-50 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Yorum Yap</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* İsim */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Adınız *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Adınızı girin"
            className="comment-input"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            E-posta *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="E-posta adresiniz (yayınlanmaz)"
            className="comment-input"
          />
        </div>
      </div>

      {/* Yorum */}
      <div className="mb-4">
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">
          Yorumunuz *
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          required
          placeholder="Düşüncelerinizi paylaşın..."
          className="comment-input resize-none"
        />
      </div>

      {/* Bilgilendirme */}
      <p className="text-xs text-gray-500 mb-4">
        Yorumunuz moderatör onayından sonra yayınlanacaktır. Lütfen hakaret ve küfür içeren
        ifadelerden kaçının.
      </p>

      {/* Gönder Butonu */}
      <button
        type="submit"
        className="px-6 py-3 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Yorum Gönder
      </button>

      {/* Hidden article ID */}
      <input type="hidden" name="articleId" value={articleId} />
    </form>
  );
}

/**
 * Tek Yorum Kartı
 */
function CommentCard({ comment }: { comment: Comment }) {
  // İsmin baş harfleri (avatar için)
  const initials = comment.author
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <article className="flex gap-4">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-semibold">
          {initials}
        </div>
      </div>

      {/* İçerik */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gray-900">{comment.author}</span>
          <span className="text-sm text-gray-400">•</span>
          <time className="text-sm text-gray-500">{formatTurkishDate(comment.createdAt)}</time>
        </div>

        <p className="text-gray-700 leading-relaxed">{comment.content}</p>

        {/* Yanıtla butonu */}
        <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
          Yanıtla
        </button>

        {/* Alt yorumlar (replies) */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 pl-4 border-l-2 border-gray-100 space-y-4">
            {comment.replies.map((reply) => (
              <CommentCard key={reply.id} comment={reply} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * Yorum sayısı göstergesi
 */
export function CommentCount({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-gray-500">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      <span>{count} yorum</span>
    </span>
  );
}
