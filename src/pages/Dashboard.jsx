function Dashboard() {
  const stats = [
    { title: "Questions Solved", value: 24 },
    { title: "Quiz Score", value: "82%" },
    { title: "Resume Reviews", value: 4 },
    { title: "HR Practice", value: 7 },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        AI Interview Prep Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-xl shadow-lg"
          >
            <h2 className="text-xl mb-3">{stat.title}</h2>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;