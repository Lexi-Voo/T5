// js/line.js

function createLineChart(data) {
  const svg = d3.select("#line-chart")
    .append("svg")
    .attr("width", WIDTH)
    .attr("height", HEIGHT)
    .attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("class", "responsive-svg")
    .append("g")
    .attr("transform", `translate(${MARGIN.left}, ${MARGIN.top})`);

  // X scale
  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.year))
    .range([0, INNER_WIDTH]);

  // Y scale starting from 0 with consistent increments of 10
  const yMax = Math.ceil(d3.max(data, d => d.avg) / 10) * 10;

  const y = d3.scaleLinear()
    .domain([0, yMax])  // Start from 0
    .range([INNER_HEIGHT, 0]);

  // X axis
  svg.append("g")
    .attr("transform", `translate(0, ${INNER_HEIGHT})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));

  // Y axis with ticks every 10
  svg.append("g")
    .call(d3.axisLeft(y)
      .ticks(yMax / 10)  
      .tickFormat(d3.format("d"))
    );

  // Line generator
  const line = d3.line()
    .x(d => x(d.year))
    .y(d => y(d.avg));

  // Draw the line
  svg.append("path")
    .datum(data)
    .attr("class", "line")
    .attr("fill", "none")
    .attr("stroke", "#007acc")
    .attr("stroke-width", 2.5)
    .attr("d", line);

  // Chart title
  svg.append("text")
    .attr("x", INNER_WIDTH / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Electricity Prices Over Time");
}
