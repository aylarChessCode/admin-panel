import React from "react";

const NewDashboard = () => {
  const cards = [
    { label: "Jemi harytlar", value: 24 },
    { label: "Jemi sargytlar", value: 156 },
    { label: "Jemi girdeji", value: "12,450 man" },
    { label: "Ulanyjylar", value: 89 },
  ];
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <h1 className="text-2xl font-bold tracking-tight mb-6 text-white">
        Dashboard
      </h1>

      {/* Grid Layout: Ekran ulaldygyça 3 bagana bölünýär */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1: Jemi Girdeji */}
          {cards.map((card, index) => (
        <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-xl shadow-lg hover:border-amber-500/50 transition-all duration-300">
            <div className="" key={index}>
              <p className="text-sm font-medium text-slate-400 flex flex-col gap-2">
                {card.label}{" "}
                <span className="text-3xl font-extrabold text-amber-400 tracking-wide">
                  {card.value}
                </span>
              </p>
            </div>
        </div>
          ))}
      </div>
    </div>
  );
};

export default NewDashboard;
