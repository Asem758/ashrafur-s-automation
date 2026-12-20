import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { blogPostsData } from '../../data/portfolioData';
import { Badge } from '../common/Badge';
import { ProjectVisual } from '../common/ProjectVisual';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl';

interface BlogSectionProps {
  showAll?: boolean;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ showAll = false }) => {
  const posts = showAll ? blogPostsData : blogPostsData.slice(0, 3);

  return (
    <section id="blog" className="py-24 bg-brand-lightBg dark:bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badgeText="Engineering Insights"
          title="Articles on AI Automation, Agents & Vibe Coding"
          subtitle="Deep-dive tutorials, architecture patterns, and practical guides on building modern AI-driven software."
        />

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {posts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-brand-card border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/45 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-emerald-glow"
            >
              <div>
                {/* Bespoke Visual Cover */}
                <div className="relative h-44 overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
                  <ProjectVisual
                    slug={post.slug}
                    category={post.category}
                    className="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 z-20">
                    <Badge
                      variant="dark"
                      className="bg-slate-950/80 backdrop-blur-md border-emerald-500/30 text-emerald-300"
                    >
                      {post.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Read Action Footer */}
              <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-white/[0.015]">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full portrait-stage overflow-hidden border border-emerald-500/40 shrink-0">
                    <img
                      src={assetUrl(post.author.avatar)}
                      alt={post.author.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    {post.author.name}
                  </span>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Articles Link */}
        {!showAll && (
          <div className="mt-12 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white dark:bg-brand-card border border-emerald-500/35 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:shadow-emerald-glow transition-all"
            >
              <BookOpen className="w-4 h-4" />
              <span>View All {blogPostsData.length} Technical Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
