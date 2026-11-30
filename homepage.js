// This ensures the code runs after the entire page has loaded
document.addEventListener('DOMContentLoaded', () => {
  // get tabs and content element (Pattern Game is now a corner button, not a tab)
  const tabs = [
    document.getElementById('tab1'),
    document.getElementById('tab2'),
    document.getElementById('tab3')
  ];
  const contentDiv = document.getElementById('mainContent');
  const gameBtn = document.getElementById('gameCornerBtn');

  if (tabs.includes(null) || !contentDiv) {
    console.error("Could not find necessary tabs or content area.");
    return;
  }

  function deactivateAll() {
    tabs.forEach(t => t.classList.remove('active'));
  }

  // define content for each tab (simple innerHTML)
  function setContent(htmlContent) {
    if (contentDiv) {
      contentDiv.innerHTML = htmlContent;
    }
  }

  // Sub-content definitions
  // subContent1 = Murder Masquerade
const subContent1 = `
  <h3>Murder Masquarade Game Jam Project</h3>
  <p><strong><a href="https://globalgamejam.org/games/2026/murder-masquerade-0-0">Murder Masquerade</a></strong> is an arcade style game made for Global Game Jam Spring 2026</p>
  <div style="position: relative; padding-bottom: 56.25%; height: 0; margin: 1rem 0;">
    <iframe
      src="https://www.youtube.com/embed/BQIDvmnW6Sc"
      title="Murder Masquerade Demo"
      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; border-radius: 12px;"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>
  </div>
  <img class="screenshot" src="images/MurderImage1.png" alt="Title Screenshot">
  <img class="screenshot" src="images/MurderImage2.png" alt="Gameplay Screenshot">
  <img class="screenshot" src="images/MurderImage3.png" alt="Win Screenshot">
`;

  // subContent2 = Constellation Visualizer
  const subContent2 = `
    <h3>Constellation Vizualizer</h3>
    <ul>
      <li><strong><a href="https://vlvanhalsema.itch.io/hashmapvisualizer">Hashmap Visualizer</a></strong> - A tool made in Processing explains hashmaps to a beginning coder all through stars and constellations. It also includes a sandbox mode which allows the player to create their own constellations with highly customizable stars.</li>
      <img class="screenshot" src="images/ConstellationImage1.png" alt="Title Screenshot">
      <img class="screenshot" src="images/ConstellationImage2.png" alt="Tutorial Screenshot">
      <img class="screenshot" src="images/ConstellationImage3.png" alt="Customization Screenshot">
    </ul>
  `;
  // subContent3 = Other Projects
  const subContent3 = `
    <h3>Other Game Jam Projects</h3>
    <ul>
      <li><strong><a href="https://thegreatbanana753.itch.io/caw-llector">Caw-llector</a></strong> - An arcade style game made for Ludem Dare Fall 2025</li>
      <li><strong><a href="https://lyle-joslyn.itch.io/garden-garrision">Garden Garrison</a></strong> - A tower defense game made for Ludem Dare Spring 2024</li>
    </ul>
  `;

  // subContent4 = Tower Defense
  const subContent4 = `
    <h3>Haunted Havoc</h3>
    <ul>
      <li><strong><a href="https://github.com/VivianVanHalsema/Stealth-Tycoon-TowerDefense-DeckBuilding-DatingSim/tree/main/STTDDDS">Haunted Havoc</a></strong> - A tower defense game made in Processing set in a haunted house. Place the scare actors to sufficiently scare your guests and get 5 star ratings! Created with a focus on realtime pathfinding, status effects, and clean, modular code.</li>
      <div style="position: relative; padding-bottom: 56.25%; height: 0; margin: 1rem 0;">
    <iframe
      src="https://www.youtube.com/embed/NaY7QLQUGzM"
      title="Haunted Havoc Showcase"
      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; border-radius: 12px;"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>
  </div>
      <img class="screenshot" src="images/HauntedHavoc3.png" alt="Title Screenshot">
      <img class="screenshot" src="images/HauntedHavoc1.png" alt="Gameplay Screenshot">
      <img class="screenshot" src="images/HauntedHavoc2.png" alt="Breakroom Screenshot">
    </ul>
  `;

  // Function to setup project sub-tabs (called after projects content is injected)
  function setupProjectSubTabs() {
    const subTabs = [
      document.getElementById('projectSub1'),
      document.getElementById('projectSub2'),
      document.getElementById('projectSub3'),
      document.getElementById('projectSub4')
    ];
    const projectSubContent = document.getElementById('projectSubContent');

    if (subTabs.includes(null) || !projectSubContent) {
      console.error("Could not find sub-tab elements");
      return;
    }

    function deactivateAllSub() {
      subTabs.forEach(t => t.classList.remove('active-sub'));
    }

    function setSubContent(index, content) {
      deactivateAllSub();
      subTabs[index].classList.add('active-sub');
      projectSubContent.innerHTML = content;
    }

    // Default: Tower Defense (first tab)
    setSubContent(0, subContent4);

    // Click handlers — order matches the buttons in projectsContent
    subTabs[0].addEventListener('click', () => setSubContent(0, subContent4)); // Tower Defense
    subTabs[1].addEventListener('click', () => setSubContent(1, subContent1)); // Murder Masquerade
    subTabs[2].addEventListener('click', () => setSubContent(2, subContent2)); // Constellation Visualizer
    subTabs[3].addEventListener('click', () => setSubContent(3, subContent3)); // Other Projects
  }

  // Home tab content
  const homeContent = `
    <div style="text-align: center; padding: 2rem 0;">
      <div class="star"></div>
      <h2 style="margin-top: 1rem;">Vivian Van Halsema</h2>
      <p style="font-size: 1.3rem; color: #1e3a5f;">Gameplay Programmer & Game Designer</p>
      <p>Welcome to my portfolio. Explore my <strong>Projects</strong> to see what I've built, or check out my <strong>About</strong> page to learn more about me.</p>
      <div style="margin-top: 2rem;">
        <button onclick="document.getElementById('tab2').click()" style="background: #1e3a5f; color: rgb(255,255,176); border: none; padding: 0.75rem 1.5rem; border-radius: 40px; cursor: pointer; margin-right: 1rem;">View Projects →</button>
        <button onclick="document.getElementById('gameCornerBtn').click()" style="background: transparent; border: 2px solid #1e3a5f; color: #1e3a5f; padding: 0.75rem 1.5rem; border-radius: 40px; cursor: pointer;">Play My Game</button>
      </div>
    </div>
  `;

  // Projects tab content
  const projectsContent = `
    <h2>Projects</h2>
    <div class="sub-tabs">
      <button class="sub-tab-btn" id="projectSub1">Tower Defense</button>
      <button class="sub-tab-btn" id="projectSub2">Murder Masquerade</button>
      <button class="sub-tab-btn" id="projectSub3">Constellation Visualizer</button>
      <button class="sub-tab-btn" id="projectSub4">Other Projects</button>
    </div>
    <div class="sub-content" id="projectSubContent">
      <div class="loading">Loading projects...</div>
    </div>
  `;

  // About tab content
  const aboutContent = `
    <h2>About Vivian</h2>
    <div class="highlight">
      Skills <br>
      <p style="opacity:0.7;">Languages: C++, Java, Processing, Javascript, Lua, and GDScript</p>
      <p style="opacity:0.7;">Programs: Unreal Engine 5, Godot, Blender, 3DS Max, Substance Painter, Photoshop</p>
    </div>
    <p>I am a gameplay programmer with 4 years of experience. I'll never turn down the opportunity to help someone less experienced than me or learn from someone with more.</p>
    <p>I am currently studying Digital Animation and Game Design at Ferris State University, set to graduate 2027.</p>
    <div class="highlight">
      Contact Info <br>
      <p style="opacity:0.7; line-height: 1.4;">(872) 216-5201</p>
      <p style="opacity:0.7; line-height: 1.4;">vivianlvanh@gmail.com</p>
      <p style="opacity:0.7; line-height: 1.4;">https://www.linkedin.com/in/vivian-van-halsema/</p>
    </div>
  `;

  // Game content (shown inside the content card via the corner button)
  const gameContent = `
    <h2>Pattern Memory Game</h2>
    <p>My high score is 25, can you do better?</p>
    <div style="display: flex; justify-content: center; margin: 1rem 0;">
      <iframe 
        src="godot-game/memorygame.html" 
        style="width: 100%; height: 600px; border: none; border-radius: 16px;"
        title="Pattern Memory Game"
      ></iframe>
    </div>
    <div class="highlight">
      <strong></strong> Click the flashing squares in order to see how high of a score you can get!
       <p style="opacity:0.7; line-height: 1.4;">Made in Godot</p>
    </div>
  `;

  // Set initial content to Home
  setContent(homeContent);

  // Attach nav tab click handlers
  tabs[0].addEventListener('click', () => {
    deactivateAll();
    tabs[0].classList.add('active');
    setContent(homeContent);
  });

  tabs[1].addEventListener('click', () => {
    deactivateAll();
    tabs[1].classList.add('active');
    setContent(projectsContent);
    setupProjectSubTabs();
  });

  tabs[2].addEventListener('click', () => {
    deactivateAll();
    tabs[2].classList.add('active');
    setContent(aboutContent);
  });

  // Corner button loads the game into the content card (no nav tab active)
  if (gameBtn) {
    gameBtn.addEventListener('click', () => {
      deactivateAll();
      setContent(gameContent);
    });
  }
});