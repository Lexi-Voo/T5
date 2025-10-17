//Bar chart
d3.csv("./data/Ex5_TV_energy_Allsizes_byScreenType.csv", d => ({
  tech: d["Screen_Tech"],
  value: +d["Mean(Labelled energy consumption (kWh/year))"]
})).then(data => {
  console.log(" Donut Chart Data:", data);
  createBarChart(data);
});

// Line Chart
d3.csv("./data/Ex5_ARE_Spot_Prices.csv", d => ({
  year: +d.Year, // 
  QLD: +d["Queensland ($ per megawatt hour)"],
  NSW: +d["New South Wales ($ per megawatt hour)"],
  VIC: +d["Victoria ($ per megawatt hour)"],
  SA: +d["South Australia ($ per megawatt hour)"],
  TAS: d["Tasmania ($ per megawatt hour)"] ? +d["Tasmania ($ per megawatt hour)"] : null,
  Snowy: d["Snowy ($ per megawatt hour)"] ? +d["Snowy ($ per megawatt hour)"] : null,
  avg: +d["Average Price (notTas-Snowy)"]
})).then(data => {
  console.log("Line Chart Data:", data);
  createLineChart(data);
});

// Scatter Plot
d3.csv("./data/Ex5_TV_energy.csv", d => ({
  brand: d.brand,
  screen_tech: d.screen_tech,
  screensize: +d.screensize,
  energy: +d.energy_consumpt,
  star: +d.star2,
  count: +d.count
})).then(data => {
  console.log("Scatter Plot Data:", data);
  createScatterPlot(data);
});


// Donut Chart
d3.csv("./data/Ex5_TV_energy_55inchtv_byScreenType.csv" , d => {
  return {
    screen: d["Screen_Tech"], 
    energy: +d["Mean(Labelled energy consumption (kWh/year))"] 
  };
}).then(data => {
  console.log("Donut Chart Data:", data);
  createDonutChart(data);
});
