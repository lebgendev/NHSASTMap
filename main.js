let groundMap = L.map("groundMap", {
  crs: L.CRS.Simple  
});
groundMap.setView([0,0], 1);
const bounds = [[0, 0], [480, 800]]; 

L.imageOverlay("map.png", bounds).addTo(groundMap);



const blue = [
[213, 410],
[325, 410],
[440, 410],
[550, 410],
[674, 410]
];

const green = [
[360, 195],
[360, 325]
];

const red = [
[58, 33],
[58, 420],
[567, 33]
];

const yellow = [
  [360, 250],
  [73, 250]
];

for (let i of blue) {
  let k = L.circleMarker([i[1], i[0]], {  
    color: "blue"
  }).addTo(groundMap);
  k.bindPopup(`
    <div style="background-image: url(auditorium.jpg);"></div>
    <nav>
      <h1>The Auditorium</h1>
      <h4>A large hall for lectures, seminars, and events.<br>
      Equipped with a projector, sound system, and seating for 100 students.</h4>
    </nav>
    `);

}

for (let i of green) {
  let k = L.circleMarker([i[1], i[0]],
  {
    color: "lime"
  }).addTo(groundMap);
  k.bindPopup(`
    <div style="background-image: url(auditorium.jpg);"></div>
    <nav>
      <h1>The Garden/Benches</h1>
      <h4>A comfortable space for students to sit, relax, and socialize.<br>
      Equipped with benches and nature itself.</h4>
    </nav>
    `);
}

for (let i of red) {
  let k = L.circleMarker([i[1], i[0]], {
    color: "red"
  }).addTo(groundMap);
  k.bindPopup(`
    <div style="border: none;">No!</div>
    <nav>
      <h1>This area is prohibited!</h1>
      <h4>It seems the area you're looking for is prohibited from the public. We apologize, but you must check out somewhere else.</h4>
    </nav>
    `);
}

for (let i of yellow) {
  let k = L.circleMarker([i[1], i[0]], {
    color: "yellow"
  }).addTo(groundMap);
  k.bindPopup(`
    <div></div>
    <nav>
      <h1>Coffee Break!</h1>
      <h4>Relax and recharge!<br>
      Features coffee machines, seating, and snack stations.</h4>
    </nav>
    `);
}

let i = L.circleMarker([450, 440], {
    color: "brown"
  }).addTo(groundMap);
  i.bindPopup(`
    <div></div>
    <nav>
      <h1>The Library 📚</h1>
      <h4>A quiet place for study and research.<br>
      Equipped with books, computers, and comfortable reading areas.
      </h4>
    </nav>
    `);