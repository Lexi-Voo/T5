function createBarChart(data) {
  const svg = d3.select("#bar-chart")
    .append("svg")
    .attr("width", WIDTH)
    .attr("height", HEIGHT)
    .attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("class", "responsive-svg")
    .append("g")
    .attr("transform", `translate(${MARGIN.left}, ${MARGIN.top})`);

  const x = d3.scaleBand()
    .domain(data.map(d => d.tech))
    .range([0, INNER_WIDTH])
    .padding(0.2);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.value) * 1.1]) // extend top slightly
    .range([INNER_HEIGHT, 0]);

  // --- Color Scale ---
  const colorScale = d3.scaleOrdinal()
    .domain(data.map(d => d.tech))
    .range(d3.schemeSet2);

  // --- Axes ---
  svg.append("g")
    .attr("transform", `translate(0, ${INNER_HEIGHT})`)
    .call(d3.axisBottom(x));

  svg.append("g")
    .call(d3.axisLeft(y));

  // --- Bars ---
  svg.selectAll("rect")
    .data(data)
    .join("rect")
    .attr("x", d => x(d.tech))
    .attr("y", d => y(d.value))
    .attr("width", x.bandwidth())
    .attr("height", d => INNER_HEIGHT - y(d.value))
    .attr("fill", d => colorScale(d.tech));

  // X-axis label
  svg.append("text")
    .attr("x", INNER_WIDTH / 2)
    .attr("y", INNER_HEIGHT + 50)
    .attr("text-anchor", "middle")
    .style("font-size", "14px")
    .text("Screen Technology");

  // Y-axis label
  svg.append("text")
    .attr("x", -20) 
    .attr("y", -10) 
    .attr("text-anchor", "start")
    .style("font-size", "14px")
    .text("Energy Consumption");

  // --- Title ---
  svg.append("text")
    .attr("x", INNER_WIDTH / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Energy Consumption by Screen Tech");
}
