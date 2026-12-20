import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPostsData } from '../data/portfolioData';
import { Badge } from '../components/common/Badge';
import { ProjectVisual } from '../components/common/ProjectVisual';
import { ArrowLeft, Clock, Calendar, Facebook, Linkedin } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = blogPostsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 font-display">
          Article Not Found
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          The requested blog post could not be located.
        </p>
        <Link
          to="/blog"
          className="px-6 py-3 rounded-full bg-emerald-500 text-white font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  const shareUrl = window.location.href;

  return (
    <div className="min-h-screen pt-28 pb-20 bg-brand-lightBg dark:bg-brand-dark text-slate-800 dark:text-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>

        <div className="space-y-4 mb-10">
          <Badge variant="emerald">{post.category}</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 dark:border-slate-800 py-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full portrait-stage overflow-hidden border border-emerald-500/40 shrink-0">
                <img
                  src={assetUrl(post.author.avatar)}
                  alt={post.author.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="text-slate-900 dark:text-white font-bold">{post.author.name}</div>
                <div className="text-slate-500 text-xs">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-500" />
                {post.publishedAt}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Cover Banner */}
        <div className="rounded-3xl overflow-hidden border border-emerald-500/20 shadow-2xl mb-12 h-64 sm:h-[320px]">
          <ProjectVisual slug={post.slug} category={post.category} />
        </div>

        {/* Article Body */}
        <article className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('# ')) {
              return (
                <h1
                  key={idx}
                  className="text-3xl font-extrabold text-slate-900 dark:text-white font-display mt-8 mb-4"
                >
                  {paragraph.replace('# ', '')}
                </h1>
              );
            }
            if (paragraph.startsWith('## ')) {
              return (
                <h2
                  key={idx}
                  className="text-2xl font-bold text-slate-900 dark:text-white font-display mt-6 mb-3"
                >
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('### ')) {
              return (
                <h3
                  key={idx}
                  className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-display mt-4 mb-2"
                >
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.startsWith('```')) {
              const codeText = paragraph.replace(/```[a-z]*/g, '').trim();
              return (
                <pre
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto my-4"
                >
                  <code>{codeText}</code>
                </pre>
              );
            }
            return (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </article>

        {/* Tags & Social Share */}
        <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Article Tags:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 text-xs font-medium text-emerald-600 dark:text-emerald-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Share:</span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 hover:text-emerald-500 text-slate-500 dark:text-slate-400 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white dark:bg-brand-card border border-slate-200 dark:border-slate-800 hover:text-emerald-500 text-slate-500 dark:text-slate-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
