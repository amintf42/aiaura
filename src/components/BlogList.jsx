const BlogList = () => {
    const blogs = [
      { title: "Improve Your Hiring Process", description: "Tips to streamline recruitment.", date: "Jan 20, 2025" },
      { title: "The Future of AI in HR", description: "How AI is changing recruitment.", date: "Jan 18, 2025" }
    ];
  
    return (
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold text-blue-900">Our Blog</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog, index) => (
            <div key={index} className="p-6 border rounded-lg shadow-md bg-white">
              <h3 className="text-xl font-semibold">{blog.title}</h3>
              <p className="text-gray-600">{blog.description}</p>
              <span className="text-gray-400">{blog.date}</span>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default BlogList;
  