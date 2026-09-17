import { useParams, Link } from "react-router-dom";
import { posts } from "@/data/posts";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-32 pb-20 px-6 text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Post not found</h1>
          <Link to="/blogs" className="text-primary hover:underline">
            Back to Blog
          </Link>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {post.hero && (
        <div
          className="h-[420px] w-full bg-cover bg-center"
          style={{ backgroundImage: `url('${post.hero}')` }}
        />
      )}

      <article className="max-w-3xl mx-auto px-6 py-12">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-primary transition-colors mb-8 font-body"
        >
          <ArrowLeft size={14} />
          All Posts
        </Link>

        <span className="text-xs font-body uppercase tracking-wider text-primary border border-primary/30 px-3 py-1 rounded-full mb-4 inline-block">
          {post.category}
        </span>

        <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-4">
          {post.title}
        </h1>

        {post.subtitle && (
          <p className="text-lg text-foreground/50 font-body mb-6">{post.subtitle}</p>
        )}

        <div className="flex items-center gap-6 text-sm text-foreground/40 font-body mb-12">
          {post.date && (
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {post.date}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <User size={14} />
            B-Club, IIT Kharagpur
          </span>
        </div>

        <div className="space-y-6 font-body text-foreground/80 leading-relaxed">
          {post.blocks.map((block, i) => {
            switch (block.type) {
              case "paragraph":
                return (
                  <div
                    key={i}
                    className="[&_a]:text-primary [&_a]:underline [&_img]:w-full [&_img]:rounded-xl [&_img]:my-6"
                    dangerouslySetInnerHTML={{ __html: block.html }}
                  />
                );
              case "heading":
                return block.level <= 2 ? (
                  <h2
                    key={i}
                    className="text-2xl font-display font-bold mt-10 mb-4"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <h3
                    key={i}
                    className="text-xl font-display font-bold mt-8 mb-3"
                  >
                    {block.text}
                  </h3>
                );
              case "blockquote":
                return (
                  <blockquote
                    key={i}
                    className="border-l-4 border-primary pl-6 italic text-foreground/60 my-8"
                    dangerouslySetInnerHTML={{ __html: block.html }}
                  />
                );
              case "list":
                return block.ordered ? (
                  <ol key={i} className="list-decimal pl-6 space-y-2">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="[&_a]:text-primary"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    ))}
                  </ol>
                ) : (
                  <ul key={i} className="list-disc pl-6 space-y-2">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="[&_a]:text-primary"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    ))}
                  </ul>
                );
              case "image":
                return (
                  <figure key={i} className="my-8">
                    <img
                      src={block.src}
                      alt={block.caption || ""}
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                    {block.caption && (
                      <figcaption className="text-center text-sm text-foreground/40 mt-3 italic">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              case "table":
                return (
                  <div key={i} className="overflow-x-auto my-8">
                    <table className="w-full text-sm border border-white/10">
                      {block.rows.length > 0 && (
                        <thead>
                          <tr className="bg-white/5 border-b border-white/10">
                            {block.rows[0].map((cell, ci) => (
                              <th
                                key={ci}
                                className="px-4 py-2 text-left font-semibold"
                              >
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                      )}
                      <tbody>
                        {block.rows.slice(1).map((row, ri) => (
                          <tr
                            key={ri}
                            className="border-b border-white/5 last:border-0"
                          >
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-2">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              case "divider":
                return <hr key={i} className="border-white/10 my-8" />;
              default:
                return null;
            }
          })}
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPostPage;