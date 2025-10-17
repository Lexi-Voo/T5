function createDonutChart(data) {
  const radius = Math.min(INNER_WIDTH, INNER_HEIGHT) / 2;

  const svg = d3.select("#donut-chart")
    .append("svg")
    .attr("width", WIDTH)
    .attr("height", HEIGHT)
    .attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("class", "responsive-svg")
    .append("g")
    .attr("transform", `translate(${MARGIN.left + INNER_WIDTH / 2}, ${MARGIN.top + INNER_HEIGHT / 2})`);

  const colorScale = d3.scaleOrdinal(d3.schemeCategory10)
    .domain(data.map(d => d.screen));

  // Total energy for percentage calculation
  const totalEnergy = d3.sum(data, d => d.energy);

  // --- Pie Generator ---
  const pie = d3.pie()
    .value(d => d.energy)
    .sort(null);

  const arc = d3.arc()
    .innerRadius(radius * 0.5)
    .outerRadius(radius * 0.9);

  // Draw Arcs 
  svg.selectAll("path")
    .data(pie(data))
    .join("path")
    .attr("fill", d => colorScale(d.data.screen))
    .attr("d", arc)
    .attr("stroke", "white")
    .attr("stroke-width", 2)
    .attr("opacity", 0.9);

  // Labels (Percentages)
  svg.selectAll("text")
    .data(pie(data))
    .join("text")
    .text(d => {
      const percent = (d.data.energy / totalEnergy) * 100;
      return percent.toFixed(1) + "%"; 
    })
    .attr("transform", d => `translate(${arc.centroid(d)})`)
    .attr("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "#000");

  // Title
  svg.append("text")
    .attr("x", 0)
    .attr("y", -radius - 20)
    .attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Average Energy Consumption by Screen Tech");

  // Legend
  drawLegend(d3.select("#donut-chart").select("svg"), colorScale);
}
