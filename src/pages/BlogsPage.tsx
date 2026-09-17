import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { posts } from "@/data/posts";

const CATEGORY_COLOUR: Record<string, string> = {
  Finance: "text-emerald-400 border-emerald-400/30",
  Strategy: "text-sky-400 border-sky-400/30",
  Analytics: "text-purple-400 border-purple-400/30",
  Consultancy: "text-amber-400 border-amber-400/30",
  Economics: "text-rose-400 border-rose-400/30",
  Energy: "text-orange-400 border-orange-400/30",
  Technology: "text-cyan-400 border-cyan-400/30",
  General: "text-primary border-primary/30",
};

const BlogsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Insights & Ideas</p>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              Our <span className="accent-text">Blogs</span>
            </h1>
            <div className="section-divider mb-6" />
            <p className="text-foreground/60 font-body max-w-2xl mx-auto">
              Thoughtful analyses, industry insights and knowledge pieces crafted by our members.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {posts.map((blog) => (
              <Link
                to={`/blogs/${blog.slug}`}
                key={blog.slug}
                className="card-glass rounded-xl overflow-hidden group hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 flex flex-col"
              >
                {blog.hero && (
                  <div
                    className="h-48 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${blog.hero}')` }}
                  />
                )}
                <div className="p-8 flex flex-col flex-1">
                  <span
                    className={`text-xs font-body uppercase tracking-wider border px-3 py-1 rounded-full self-start ${
                      CATEGORY_COLOUR[blog.category] || "text-primary border-primary/30"
                    }`}
                  >
                    {blog.category}
                  </span>
                  <h3 className="text-xl font-display font-bold mt-4 mb-3 group-hover:text-primary transition-colors">
                    {blog.title}
                  </h3>
                  {blog.subtitle && (
                    <p className="text-foreground/40 text-sm font-body mb-2">{blog.subtitle}</p>
                  )}
                  <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4 flex-1">
                    {blog.excerpt.slice(0, 160)}
                    {blog.excerpt.length > 160 ? "…" : ""}
                  </p>
                  <div className="flex items-center justify-between text-xs text-foreground/40 font-body mt-auto pt-4 border-t border-white/5">
                    {blog.date && (
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {blog.date}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                      Read <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BlogsPage;
