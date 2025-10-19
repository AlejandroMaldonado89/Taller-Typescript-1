import { series } from "./data.js";
import { Serie } from "./Serie.js";

const seriesTbody = document.getElementById("series") as HTMLElement;
const averageSeasonsElm = document.getElementById("average-seasons") as HTMLElement;

function renderSeriesInTable(seriesList: Serie[]): void {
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

function getAverageSeasons(seriesList: Serie[]): number {
  if (!seriesList.length) return 0;
  const total = seriesList.reduce((acc, s) => acc + s.seasons, 0);
  return Math.round(total / seriesList.length);
}

renderSeriesInTable(series);
averageSeasonsElm.textContent = String(getAverageSeasons(series));
