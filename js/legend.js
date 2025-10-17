function drawLegend(svg, colorScale, options = {}) {
  const padding = options.padding || 20;
  const rectSize = options.rectSize || 15;
  const spacing = options.spacing || 10;
  const fontSize = options.fontSize || 12;

  const keys = colorScale.domain();

  const legend = svg.append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${padding}, ${HEIGHT - rectSize - padding})`);

  const items = legend.selectAll(".legend-item")
    .data(keys)
    .join("g")
    .attr("class", "legend-item")
    .attr("transform", (d, i) => `translate(${i * (rectSize + spacing + 60)}, 0)`);

  items.append("rect")
    .attr("width", rectSize)
    .attr("height", rectSize)
    .attr("fill", d => colorScale(d))
    .attr("stroke", "#333")
    .attr("stroke-width", 1);

  items.append("text")
    .attr("x", rectSize + 5)
    .attr("y", rectSize / 2 + 4)
    .text(d => d)
    .style("font-size", `${fontSize}px`)
    .style("alignment-baseline", "middle");
}
