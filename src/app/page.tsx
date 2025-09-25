const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-sky-700 mb-6">
        Welcome to Wanderlust Travels
      </h2>
      <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
        Explore the world’s most beautiful destinations with us. From tropical
        beaches to snowy mountains, we help you create memories that last
        forever.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        <img
          src="lali1"
          alt="Beach Destination"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
        <img
          src="lali2"
          alt="Mountain Destination"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
      </div>
    </section>
  );
};

export default HomePage;
