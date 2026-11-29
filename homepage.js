// This ensures the code runs after the entire page has loaded
document.addEventListener('DOMContentLoaded', () => {
  // get tabs and content element
  const tab1 = document.getElementById('tab1');
  const tab2 = document.getElementById('tab2');
  const tab3 = document.getElementById('tab3');
  const tab4 = document.getElementById('tab4');
  const contentDiv = document.getElementById('mainContent');

  if (!tab1 || !tab2 || !tab3 || !contentDiv) {
    console.error("Could not find necessary tabs or content area.");
    return;
  }

  function deactivateAll() {
  [tab1, tab2, tab3, tab4].forEach(t => t.classList.remove('active'));
  } 

  // define content for each tab (simple innerHTML)
  function setContent(htmlContent) {
    if (contentDiv) {
      contentDiv.innerHTML = htmlContent;
    }
  }

  // Sub-content definitions
  const subContent1 = `
    <h3>Game Jam Projects</h3>
    <ul>
      <p><strong><a href="https://globalgamejam.org/games/2026/murder-masquerade-0-0">Murder Masquerade</a></strong> is an arcade style game made for Global Game Jam Spring 2026</p>
      <video controls loop style="width: 90%;
  height: auto;">
      <source src="images/MM_Demo.mp4" type="video/mp4">
      Your browser does not support the video tag.
      </video>
      <img class="screenshot"  src="images/murderImage1.PNG" alt="Title Screenshot">
      <img class="screenshot" src="images/murderImage2.PNG" alt="Gameplay Screenshot">
      <img class="screenshot" src="images/murderImage3.PNG" alt="Win Screenshot">
    </ul>
  `;
  
  const subContent2 = `
    <h3>Constellation Vizualizer</h3>
    <ul>
      <li><strong><a href="https://vlvanhalsema.itch.io/hashmapvisualizer">This tool</a></strong> made in Processing explains hashmaps to a beginning coder all through stars and constellations. It also includes a sandbox mode which allows the player to create their own constellations with highly customizable stars.</li>
      <img class="screenshot" src="images/constellationImage1.PNG" alt="Title Screenshot">
      <img class="screenshot" src="images/constellationImage2.PNG" alt="Tutorial Screenshot">
      <img class="screenshot" src="images/constellationImage3.PNG" alt="Customization Screenshot">
      </ul>
  `;
  
  const subContent3 = `
    <h3>Other Game Jam Projects</h3>
    <ul>
      <li><strong><a href="https://thegreatbanana753.itch.io/caw-llector">Caw-llector</a></strong> - An arcade style game made for Ludem Dare Fall 2025</li>
      <li><strong><a href="https://lyle-joslyn.itch.io/garden-garrision">Garden Garrison</a></strong> - A tower defense game made for Ludem Dare Spring 2024</li>
      </ul>
  `;

  // Function to setup project sub-tabs (called after projects content is injected)
  function setupProjectSubTabs() {
    const projectSubtab1 = document.getElementById('projectSub1');
    const projectSubtab2 = document.getElementById('projectSub2');
    const projectSubtab3 = document.getElementById('projectSub3');
    const projectSubContent = document.getElementById('projectSubContent');
    
    if (!projectSubtab1 || !projectSubtab2 || !projectSubtab3 || !projectSubContent) {
      console.error("Could not find sub-tab elements");
      return;
    }
    
    function deactivateAllSub() {
      [projectSubtab1, projectSubtab2, projectSubtab3].forEach(t => t.classList.remove('active-sub'));
    }
    
    // Set default active sub-tab and content
    deactivateAllSub();
    projectSubtab1.classList.add('active-sub');
    projectSubContent.innerHTML = subContent1;
    
    // Add click handlers
    projectSubtab1.addEventListener('click', () => {
      deactivateAllSub();
      projectSubtab1.classList.add('active-sub');
      projectSubContent.innerHTML = subContent1;
    });
    
    projectSubtab2.addEventListener('click', () => {
      deactivateAllSub();
      projectSubtab2.classList.add('active-sub');
      projectSubContent.innerHTML = subContent2;
    });
    
    projectSubtab3.addEventListener('click', () => {
      deactivateAllSub();
      projectSubtab3.classList.add('active-sub');
      projectSubContent.innerHTML = subContent3;
    });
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
      <button onclick="document.getElementById('tab4').click()" style="background: transparent; border: 2px solid #1e3a5f; color: #1e3a5f; padding: 0.75rem 1.5rem; border-radius: 40px; cursor: pointer;">Play My Game</button>
    </div>
  </div>
`;

  // Projects tab content
  const projectsContent = `
    <h2>Projects</h2>
    <p></p>
    
    <!-- Nested tabs -->
    <div class="sub-tabs">
      <button class="sub-tab-btn" id="projectSub1">Murder Masquerade</button>
      <button class="sub-tab-btn" id="projectSub2">Constellation Visualizer</button>
      <button class="sub-tab-btn" id="projectSub3">Other Projects</button>
    </div>
    
    <!-- Nested content area -->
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

  // Home tab click handler
  tab1.addEventListener('click', (e) => {
    deactivateAll();
    tab1.classList.add('active');
    setContent(homeContent);
  });

  // Projects tab click handler
  tab2.addEventListener('click', (e) => {
    deactivateAll();
    tab2.classList.add('active');
    setContent(projectsContent);
    setupProjectSubTabs();  // Initialize nested tabs after DOM is updated
  });

  // About tab click handler
  tab3.addEventListener('click', (e) => {
    deactivateAll();
    tab3.classList.add('active');
    setContent(aboutContent);
  });
  //pattern game click hangler
  tab4.addEventListener('click', (e) => {
  deactivateAll();
  tab4.classList.add('active');
  setContent(gameContent);
});
});