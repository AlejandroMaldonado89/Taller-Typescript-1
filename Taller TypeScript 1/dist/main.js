import { series } from "./data.js";
import { Serie } from "./Serie.js";
const seriesTbody = document.getElementById("series");
const averageSeasonsElm = document.getElementById("average-seasons");
function renderSeriesInTable(seriesList) {
    seriesTbody.innerHTML = "";
    seriesList.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${s.id}</td>
      <td class="series-name">${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
        seriesTbody.appendChild(tr);
    });
}
function getAverageSeasons(seriesList) {
    if (!seriesList.length)
        return 0;
    const total = seriesList.reduce((acc, s) => acc + s.seasons, 0);
    return Math.round(total / seriesList.length);
}
renderSeriesInTable(series);
averageSeasonsElm.textContent = String(getAverageSeasons(series));
//# sourceMappingURL=main.js.map