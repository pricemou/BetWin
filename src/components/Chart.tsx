import React from 'react';


interface ChartData {
  name: string;
  value: number;
}

interface ChartProps {
  data: ChartData[];
  className?: string;
}
//Bar Chart Component
const BarChartComponent = ({ data }: ChartProps) => {
  const maxValue = Math.max(...data.map(d => d.value));
  const chartHeight = 200;
  const chartWidth = 300;
  const barWidth = chartWidth / data.length - 10;

  // Définir les couleurs et styles selon l'index
  const getBarStyle = (index: number, value: number) => {
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const dayName = dayNames[index];
    
    // Barres striées grises pour S, T (jeudi), F, S
    if (dayName === 'S' || dayName === 'T' || dayName === 'F') {
      return {
        fill: 'url(#stripes)',
        stroke: '#d1d5db',
        strokeWidth: 1
      };
    }
    
    // Barres vertes unies pour M, T (mardi), W
    if (dayName === 'M' || dayName === 'W') {
      return {
        fill: '#185d3d', // vert foncé
        stroke: 'none'
      };
    }
    
    // Barre du mardi (T) avec vert clair
    if (dayName === 'T' && value > 0) {
      return {
        fill: '#22c55e', // vert clair
        stroke: 'none'
      };
    }
    
    return {
      fill: '#10b981',
      stroke: 'none'
    };
  };

  return (
    <div className="w-full h-64 flex items-center justify-center">
      <svg width={chartWidth} height={chartHeight} className="overflow-visible">
        {/* Définir le motif de rayures */}
        <defs>
          <pattern id="stripes" patternUnits="userSpaceOnUse" width="4" height="4">
            <rect width="4" height="4" fill="#f3f4f6"/>
            <path d="M0,4 L4,0" stroke="#d1d5db" strokeWidth="1"/>
          </pattern>
        </defs>
        
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * (chartHeight - 40);
          const x = index * (barWidth + 10) + 5;
          const y = chartHeight - barHeight - 20;
          const barStyle = getBarStyle(index, item.value);
          
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={barStyle.fill}
                stroke={barStyle.stroke}
                strokeWidth={barStyle.strokeWidth}
                rx={4}
                ry={4}
              />
              <text
                x={x + barWidth / 2}
                y={chartHeight - 5}
                textAnchor="middle"
                className="text-xs fill-gray-600"
                fontSize="12"
              >
                {item.name}
              </text>
              
              {/* Afficher le pourcentage pour la barre du mardi */}
              {item.name === 'T' && item.value > 0 && (
                <g>
                  <rect
                    x={x + barWidth / 2 - 15}
                    y={y - 25}
                    width="30"
                    height="18"
                    fill="white"
                    stroke="#22c55e"
                    strokeWidth="1"
                    rx="3"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={y - 12}
                    textAnchor="middle"
                    className="text-xs fill-gray-800"
                    fontSize="11"
                    fontWeight="500"
                  >
                    {item.value}%
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const PieChartComponent = ({ data }: ChartProps) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#10b981', '#185d3d', '#e5e7eb', '#f3f4f6', '#6b7280'];

  let currentAngle = 0;
  const radius = 60;
  const centerX = 120;
  const centerY = 120;

  // Calcul du pourcentage complété pour affichage central
  const completed = data.find(d => d.name.toLowerCase() === 'completed');
  const percent = completed ? Math.round((completed.value / total) * 100) : 0;

  return (
    <div className="">
      <div className="text-lg font-semibold mb-2">Project Progress</div>
      <div className="relative flex items-center justify-center">
        <svg width={240} height={240} className="overflow-visible">
          {data.map((item, index) => {
            const percentage = item.value / total;
            const angle = percentage * 360;
            const endAngle = currentAngle + angle;

            const x1 = centerX + radius * Math.cos((currentAngle * Math.PI) / 180);
            const y1 = centerY + radius * Math.sin((currentAngle * Math.PI) / 180);
            const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
            const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);

            const largeArcFlag = angle > 180 ? 1 : 0;

            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');

            currentAngle = endAngle;
            return (
              <g key={index}>
                <path
                  d={pathData}
                  fill={colors[index % colors.length]}
                  stroke="white"
                  strokeWidth="2"
                />
              </g>
            );
          })}
          {/* Pourcentage central */}
          <text
            x={centerX}
            y={centerY + 10}
            textAnchor="middle"
            fontSize="38"
            fontWeight="bold"
            fill="#111"
          >
            {percent}%
          </text>
          <text
            x={centerX}
            y={centerY + 40}
            textAnchor="middle"
            fontSize="16"
            fill="#10b981"
          >
            Project Ended
          </text>
        </svg>
      </div>
      {/* Légende */}
      <div className="flex justify-center gap-4 mt-4 text-sm">
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full" style={{ background: "#10b981" }}></span> Completed
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full" style={{ background: "#185d3d" }}></span> In Progress
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full border-2 border-gray-400 bg-white"></span> Pending
        </div>
      </div>
    </div>
  );
};



const ProjectProgressCard = ({ data }: ChartProps) => {
  const completed = data.find((d) => d.name === "Completed")?.value || 0;
  const remaining = data.find((d) => d.name === "Remaining")?.value || 0;

  const total = completed + remaining;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4"></h2>

      {/* Progress semi-circle */}
      <div className="relative w-48 h-24 mx-auto">
        <div
          className="absolute inset-0 rounded-t-full"
          style={{
            background: `conic-gradient(
              #15803d 0% ${progress}%,
              #e5e7eb ${progress}% 100%
            )`,
            transform: "rotate(-90deg)",
            clipPath: "inset(0 0 50% 0)", // demi-cercle
          }}
        ></div>

        {/* Texte au centre */}
        <div className="absolute inset-0 flex flex-col items-center justify-center mt-6">
          <p className="text-3xl font-bold">{progress}%</p>
          <p className="text-sm text-gray-500">Project Ended</p>
        </div>
      </div>

      {/* Légende dynamique */}
      <div className="flex justify-center gap-6 mt-6">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={`w-3 h-3 rounded-full ${
                item.name === "Completed" ? "bg-green-800" : "bg-gray-300"
              }`}
            ></span>
            <span className="text-sm">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};




export { BarChartComponent, PieChartComponent , ProjectProgressCard};