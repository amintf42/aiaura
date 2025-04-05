const FeaturesList = () => {
    const features = [
      { title: "AI-Powered Matching", description: "Find top candidates instantly." },
      { title: "Automated Scheduling", description: "Reduce manual tasks with smart workflows." },
      { title: "Custom Reports & Analytics", description: "Make data-driven hiring decisions." }
    ];
  
    return (
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold text-blue-900">Why Choose AIAURA?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 border rounded-lg shadow-md bg-white">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default FeaturesList;
  