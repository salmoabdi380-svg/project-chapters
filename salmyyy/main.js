// ==================================================
// WAX KA BEDDELKA GUUD: KALA SOOCIDDA CUTUBYADA (CH7, CH8, CH9)
// ==================================================

// Adoo ku daraya style aasaasi ah si uu boggu u ekaado mid fiican
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.background = "#f4f4f4";

// HELPER FUNCTION: Shaqaale yar oo qoraalka ka dhigaya xarfo waaweyn
function setUppercase(element) {
  if (element && element.textContent) {
    element.textContent = element.textContent.toUpperCase();
  }
}

// HEADER
const header = document.createElement("header");
header.textContent = "Welcome to my Website";
header.style = `
    background:red;
    color:white;
    padding:15px;
    font-size:22px;
    text-align:center;
`;
document.body.appendChild(header);

// NAVIGATION
const nav = document.createElement("nav");
nav.style = `
    background:#eee;
    padding:10px;
    text-align:center;
`;

// Badhamada Navigation-ka aasaasiga ah
const homeBtn = createNavButton("Home");
const aboutBtn = createNavButton("About");
const serviceBtn = createNavButton("Services");
const contactBtn = createNavButton("Contact");

// BADHAN CUSUB: Badhanka furaya Cutubyada Advanced JS
const chaptersBtn = createNavButton("Chapters");
chaptersBtn.style.background = "#0f233e";
chaptersBtn.style.color = "white";

function createNavButton(text) {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.style = "margin:5px; padding:8px 15px; cursor:pointer;";
  setUppercase(btn);
  nav.appendChild(btn);
  return btn;
}

document.body.appendChild(nav);

// MAIN CONTENT AREA
const content = document.createElement("div");
content.style = `
    margin:20px auto;
    padding:20px;
    width:80%;
    max-width: 700px;
    border:1px solid #ccc;
    min-height:250px;
    background:white;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
`;
document.body.appendChild(content);

// -----------------------------------------------------------------
// FUNCTIONS EE CONTENT-KA ASAASIGA AH (QAYBTA 1)
// -----------------------------------------------------------------

function showHome() {
  content.innerHTML = "";
  // ... (Koodhka showHome oo sidii hore ah) ...
  const title = document.createElement("h2");
  title.textContent = "Home";
  content.appendChild(title);

  // QAYBTA 1: LIISKA TIRSAN (OL)
  const divBox = document.createElement("div");
  divBox.style = `
    border: 1px solid #777;
    padding: 15px;
    margin-top: 15px;
  `;

  const ol = document.createElement("ol");
  const items = [
    "HTML Basics",
    "CSS Styling",
    "JavaScript Programming",
    "Qoraalka Muhiimka ah",
  ];
  items.forEach((text, index) => {
    const li = document.createElement("li");
    li.textContent = text;
    if (index === 3) li.id = "target-item";
    ol.appendChild(li);
  });

  divBox.appendChild(ol);
  content.appendChild(divBox);

  // QAYBTA 2: BADHAMADA KALA SHAQAYNAYA QORAALKA CUSUB EE 4-AAD
  const btnStyle =
    "margin: 5px; padding: 8px 12px; cursor: pointer; background: #0f233e; color: white; border: none; border-radius: 5px;";

  const appendBtn = document.createElement("button");
  appendBtn.textContent = "1. Kudar Qoraal";
  appendBtn.style = btnStyle;
  appendBtn.onclick = () => {
    const item = document.getElementById("target-item");
    if (item && !item.textContent.includes("| Kudaray")) {
      item.textContent += " | Kudaray";
    }
  };
  setUppercase(appendBtn);

  const replaceBtn = document.createElement("button");
  replaceBtn.textContent = "2. Beddel Qoraal";
  replaceBtn.style = btnStyle;
  replaceBtn.onclick = () => {
    const item = document.getElementById("target-item");
    if (item) {
      item.textContent = "WA SALMO KUDAL";
    }
  };
  setUppercase(replaceBtn);

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "3. Saar Qoraal";
  removeBtn.style = btnStyle;
  removeBtn.onclick = () => {
    const item = document.getElementById("target-item");
    if (item) item.remove();
  };
  setUppercase(removeBtn);

  content.appendChild(document.createElement("hr"));
  content.appendChild(appendBtn);
  content.appendChild(replaceBtn);
  content.appendChild(removeBtn);
}

// About meeeeeeeeee===================================
function showAbout() {
  content.innerHTML = `
    <div style="padding: 30px; max-width: 800px; margin: auto; font-family: 'Poppins', sans-serif; text-align: center; background: #fff;">
        
        <h1 style="color: #0f233e; font-size: 32px; margin-bottom: 10px;">About Me</h1>

        <button id="readStoryBtn" style="background: #f4f4f4; color: #333; border: 1px solid #ccc; padding: 10px 25px; cursor: pointer; font-size: 14px; margin-bottom: 20px; transition: 0.3s; border-radius: 4px; font-weight: bold;">
            Read My Details
        </button>

        <div id="storyContent" style="display: none; margin: 0 auto 25px; padding: 20px; background: #f9f9f9; border-left: 5px solid #0088ff; text-align: left; max-width: 450px; line-height: 1.8; color: #444; font-size: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
            <p><strong>Name:</strong> Salmo Abdimajid Abuukar</p>
            <p><strong>ID:</strong> CS1500995</p>
            <p><strong>Phone:</strong> 0611533244</p>
            <p><strong>Email:</strong> salmoabdi380@gmail.com</p>
            <p><strong>University:</strong> JAZIIRA UNIVERSITY</p>
            <p><strong>Class:</strong> BATCH15B</p>
            <p><strong>Skills:</strong> Programming & Web Development</p>
        </div>

        <div style="margin: 0 auto 20px; width: 280px; border: 1px solid #ddd; padding: 5px; background: #fff; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
            <img src="salmo.jpg" alt="Salmo Abdi" style="width: 100%; display: block" />
        </div>

        <div style="display: flex; gap: 15px; justify-content: center;">
            <a href="https://validthemes.net/site-template/doall/business.html" target="_blank" 
               style="text-decoration: none; background: #0f233e; color: white; padding: 12px 25px; font-weight: bold; border-radius: 5px; font-size: 14px; transition: 0.3s; box-shadow: 0 4px 10px rgba(15,35,62,0.3);">
               BUSINESS TEMPLATE
            </a>
            <a href="https://cumanhospital.vercel.app/" target="_blank"
               style="text-decoration: none; background: #0088ff; color: white; padding: 12px 25px; font-weight: bold; border-radius: 5px; font-size: 14px; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,136,255,0.3);">
               HOSPITAL
            </a>
        </div>
    </div>
  `;

  // SHAQADA BADHANKA (Toggle Logic)
  const btn = document.getElementById("readStoryBtn");
  const story = document.getElementById("storyContent");

  btn.onclick = function () {
    if (story.style.display === "none") {
      story.style.display = "block";
      btn.textContent = "Close Details";
      btn.style.background = "#0f233e";
      btn.style.color = "white";
    } else {
      story.style.display = "none";
      btn.textContent = "Read My Details";
      btn.style.background = "#f4f4f4";
      btn.style.color = "#333";
    }
  };
}

function showServices() {
  content.innerHTML = `
        <h2>Our Services</h2>
        <ul>
            <li>Graphic Design</li>
            <li>Web Development</li>
            <li>Software Development (Learning)</li>
        </ul>
    `;
}

// contect me=====================================================
function showcontact() {
  content.innerHTML = `
        <h1>Contact Us</h1>
        <form style="display:flex; flex-direction:column; gap:15px; width:100%; max-width:400px; margin:20px auto; padding:10px;">
            <input type="text" placeholder="Your Name" required style="padding:10px;border-radius:5px; border:1px solid #ccc;">
            <input type="email" placeholder="Your Email" required style="padding:10px;border-radius:5px; border:1px solid #ccc;">
            <textarea placeholder="Your message" required style="padding:10px;border-radius:5px;border:1px solid #ccc;height:100px;"></textarea>
            <button type="submit" style="padding:10px;background:#0f233e; color:white;border:none;border-radius:5px;cursor:pointer;">Send Message</button>
        </form>
    `;
}

// -----------------------------------------------------------------
// FUNCTIONS EE CUTUBYADA ADVANCED JS (QAYBTA 2)
// -----------------------------------------------------------------

// Tani waa function-ka furaya Cutubyada Dheeraadka ah
function showChaptersNavigation() {
  content.innerHTML = `
        <h2>Advanced JavaScript Chapters</h2>
        <p>Fadlan dooro mid ka mid ah cutubyada si aad u aragto tusaalooyinka shaqeynaya:</p>
        <hr>
        <div id="chapter-buttons"></div>
        <div id="chapter-content-display" style="margin-top: 20px; padding: 15px; border: 1px dashed #ccc; min-height: 100px;">
            <p>Riix badhan si aad u bilowdo tusaalaha cutubka.</p>
        </div>
    `;

  const chapterBtnsDiv = document.getElementById("chapter-buttons");
  const displayDiv = document.getElementById("chapter-content-display");

  const btnStyle =
    "margin: 5px; padding: 10px 20px; cursor: pointer; background: #0088ff; color: white; border: none; border-radius: 5px; font-weight: bold;";

  // Badhanka CH7
  const ch7Btn = document.createElement("button");
  ch7Btn.textContent = "CHAPTER 7: OBJECTS";
  ch7Btn.style = btnStyle;
  ch7Btn.onclick = () => showChapter7(displayDiv);
  chapterBtnsDiv.appendChild(ch7Btn);

  // Badhanka CH8
  const ch8Btn = document.createElement("button");
  ch8Btn.textContent = "CHAPTER 8: DOM";
  ch8Btn.style = btnStyle;
  ch8Btn.onclick = () => showChapter8(displayDiv);
  chapterBtnsDiv.appendChild(ch8Btn);

  // Badhanka CH9
  const ch9Btn = document.createElement("button");
  ch9Btn.textContent = "CHAPTER 9: EVENTS";
  ch9Btn.style = btnStyle;
  ch9Btn.onclick = () => showChapter9(displayDiv);
  chapterBtnsDiv.appendChild(ch9Btn);
}

// ==================================================
// CHAPTER 7: OBJECTS (BUTTON INTERFACE)
// ==================================================

function showChapter7(displayDiv) {
  displayDiv.innerHTML = ""; // Nadiifi meesha wax lagu soo bandhigayo

  // 1. Cinwaanka
  const title = document.createElement("h2");
  title.textContent = "Chapter 7: JavaScript Objects";
  title.style.textAlign = "center";
  displayDiv.appendChild(title);

  // 2. Weelka Badhamada (Container for buttons)
  const btnContainer = document.createElement("div");
  btnContainer.style =
    "display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 20px;";
  displayDiv.appendChild(btnContainer);

  // 3. Meesha natiijada lagu soo bandhigayo (Display Area)
  const resultArea = document.createElement("div");
  resultArea.style =
    "background: #fff; border: 2px solid #ddd; padding: 20px; border-radius: 10px; min-height: 100px; text-align: center;";
  resultArea.innerHTML =
    "<i>Dooro mid ka mid ah badhamada kore si aad u aragto tusaalaha.</i>";
  displayDiv.appendChild(resultArea);

  // Function loogu talagalay in badhanka loo qurxiyo sidii sawirkaaga
  function createExampleBtn(text, action) {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.style =
      "background: #8BC34A; color: black; border: 1px solid #558B2F; border-radius: 20px; padding: 10px 20px; cursor: pointer; font-weight: bold; font-size: 14px; transition: 0.3s;";

    // Hover effect
    btn.onmouseover = () => (btn.style.background = "#7CB342");
    btn.onmouseout = () => (btn.style.background = "#8BC34A");

    btn.onclick = () => {
      resultArea.innerHTML = ""; // Nadiifi natiijadii hore
      action(); // Fuli shaqada badhanka
    };
    btnContainer.appendChild(btn);
  }

  // --- 1. Object Literal Button ---
  createExampleBtn("Object Literal", () => {
    let student = {
      name: "Ali",
      age: 20,
      major: "Computer Science",
      greet: function () {
        return "Hello, my name is " + this.name;
      },
    };
    resultArea.innerHTML = `<h3>Object Literal</h3>
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Age:</strong> ${student.age}</p>
            <p><strong>Function Call:</strong> ${student.greet()}</p>`;
  });

  // --- 2. Constructor Button ---
  createExampleBtn("Constructor", () => {
    function Person(name, age) {
      this.name = name;
      this.age = age;
    }
    let p1 = new Person("Amina", 22);
    resultArea.innerHTML = `<h3>Constructor Function</h3>
            <p>Waxaa la abuuray: <strong>${p1.name}</strong> oo jira <strong>${p1.age}</strong> sano.</p>`;
  });

  // --- 3. Class Example Button ---
  createExampleBtn("Class Example", () => {
    class Car {
      constructor(brand, year) {
        this.brand = brand;
        this.year = year;
      }
    }
    let car1 = new Car("Toyota", 2022);
    resultArea.innerHTML = `<h3>Class Example</h3>
            <p>Baabuurka: <strong>${car1.brand}</strong></p>
            <p>Sanadka: <strong>${car1.year}</strong></p>`;
  });

  // --- 4. Object Loop Button ---
  createExampleBtn("Object Loop", () => {
    let student = { Name: "Ali", Age: 20, Major: "CS" };
    let output = "<h3>Looping through Object:</h3>";
    for (let key in student) {
      output += `<p><strong>${key}:</strong> ${student[key]}</p>`;
    }
    resultArea.innerHTML = output;
  });

  // --- 5. JSON Section Button ---
  createExampleBtn("JSON Stringify", () => {
    let student = { name: "Ali", age: 20 };
    let jsonStr = JSON.stringify(student);
    resultArea.innerHTML = `<h3>JSON Example</h3>
            <p><strong>Original Object:</strong> { name: "Ali", age: 20 }</p>
            <p><strong>JSON String:</strong> <code>${jsonStr}</code></p>`;
  });

  // --- 6. JSON Parse Button ---
  createExampleBtn("JSON Parse", () => {
    let jsonStr = '{"name":"Amina","age":22}';
    let jsonObj = JSON.parse(jsonStr);
    resultArea.innerHTML = `<h3>JSON Parse</h3>
            <p><strong>JSON String:</strong> <code>${jsonStr}</code></p>
            <p><strong>Parsed Name:</strong> ${jsonObj.name}</p>`;
  });

  // --- Back Button ---
  createExampleBtn("Back", () => {
    showChaptersNavigation(); // Ku noqo liiska cutubyada
  });
}

// -----------------------------------------------------------------
// CHAPTER 9: EVENTS & VALIDATIONS (KOODHKII DHAMMAYSTIRNAA - FIXED)
// -----------------------------------------------------------------

function showChapter9(displayDiv) {
  displayDiv.innerHTML = "";
  const mainContainer = document.createElement("div");
  mainContainer.style.textAlign = "left";

  const section1 = document.createElement("section");
  section1.innerHTML = `<h3>1. Mouse Events</h3>`;
  const mouseBox = document.createElement("div");
  mouseBox.style.cssText =
    "width:200px;height:100px;border:2px solid #ccc;padding:20px;margin:10px; cursor:pointer;";
  mouseBox.textContent = "Hover, click, or double-click me!";
  const mouseStatus = document.createElement("p");
  mouseStatus.innerHTML = 'Status: <span id="mouseStatus">No event yet</span>';

  mouseBox.addEventListener("click", () => {
    mainContainer.querySelector("#mouseStatus").textContent = "Clicked!";
    mouseBox.style.background = "lightblue";
  });
  mouseBox.addEventListener("dblclick", () => {
    mainContainer.querySelector("#mouseStatus").textContent = "Double Clicked!";
    mouseBox.style.background = "lightgreen";
  });
  mouseBox.addEventListener("mouseover", () => {
    mouseBox.style.borderColor = "red";
  });
  mouseBox.addEventListener("mouseout", () => {
    mouseBox.style.borderColor = "#ccc";
  });
  section1.append(mouseBox, mouseStatus, document.createElement("hr"));

  const section2 = document.createElement("section");
  section2.innerHTML = `<h3>2. Keyboard Events</h3>`;
  const keyInput = document.createElement("input");
  keyInput.placeholder = "Type here...";
  keyInput.style.cssText =
    "padding:8px;width:300px;border-radius:4px;border:1px solid #ccc;";
  const keyStatus = document.createElement("p");
  keyStatus.innerHTML = 'Last Key Pressed: <span id="keyStatus">None</span>';
  keyInput.addEventListener("keyup", (e) => {
    keyStatus.querySelector("#keyStatus").textContent = e.key;
  });
  section2.append(keyInput, keyStatus, document.createElement("hr"));

  const section3 = document.createElement("section");
  section3.innerHTML = `<h3>3. Focus Events</h3>`;
  const focusInput = document.createElement("input");
  focusInput.placeholder = "Click in and out...";
  focusInput.style.cssText =
    "padding:8px;width:300px;border-radius:4px;border:1px solid #ccc;";
  const focusStatus = document.createElement("p");
  focusStatus.innerHTML =
    'Focus Status: <span id="focusStatus">Not focused</span>';
  focusInput.addEventListener("focus", () => {
    focusStatus.querySelector("#focusStatus").textContent = "Focused ✓";
    focusInput.style.background = "#e6ffe6";
  });
  focusInput.addEventListener("blur", () => {
    focusStatus.querySelector("#focusStatus").textContent = "Blurred ✗";
    focusInput.style.background = "#ffe6e6";
  });
  section3.append(focusInput, focusStatus, document.createElement("hr"));

  const section4 = document.createElement("section");
  section4.innerHTML = `
    <h3>4. Form Events</h3>
    <form id="demoForm" style="border:1px dashed #ccc;padding:15px;width:300px;border-radius:5px;">
        <label>Name: <input type="text" id="nameInput" style="padding:5px;margin-left:5px;"></label><br><br>
        <label>Email: <input type="email" id="emailInput" style="padding:5px;margin-left:5px;"></label><br><br>
        <button type="submit" style="padding:8px 15px; background:#f89e5eff; color:white; border:none; border-radius:4px; cursor:pointer;">Submit Form</button>
    </form>
    <p>Form Status: <span id="formStatus">Ready</span></p>
    <hr>
  `;

  const section5 = document.createElement("section");
  section5.innerHTML = `
    <h3>5. Event Delegation Example</h3>
    <ul id="itemList" style="border:1px solid #ccc;padding:15px;width:200px;border-radius:5px;list-style:none;">
        <li style="cursor:pointer;padding:5px;">Item 1</li>
        <li style="cursor:pointer;padding:5px;">Item 2</li>
    </ul>
    <p>Selected: <span id="selectedItem">None</span></p>
    <button id="addItemBtn" style="padding:8px 15px; background:#fbbb8dff; color:white; border:none; border-radius:4px; cursor:pointer;">Add New Item</button>
    <hr>
  `;

  const section6 = document.createElement("section");
  section6.innerHTML = `<h3>6. Window Events</h3><p>Window Size: <span id="windowSize">${window.innerWidth} x ${window.innerHeight}</span></p>`;

  mainContainer.append(
    section1,
    section2,
    section3,
    section4,
    section5,
    section6
  );
  displayDiv.appendChild(mainContainer);

  const form = section4.querySelector("#demoForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    section4.querySelector("#formStatus").textContent =
      "Form Submitted Successfully!";
  });

  const list = section5.querySelector("#itemList");
  list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI")
      section5.querySelector("#selectedItem").textContent =
        e.target.textContent;
  });
  section5.querySelector("#addItemBtn").onclick = () => {
    const li = document.createElement("li");
    li.textContent = `Item ${list.children.length + 1}`;
    li.style.cssText = "cursor:pointer;padding:5px;";
    list.appendChild(li);
  };
}

// -----------------------------------------------------------------
// CHAPTER 8: DOM MANIPULATION (KOODHKII CUSBAA)
// -----------------------------------------------------------------
function showChapter8(displayDiv) {
  displayDiv.innerHTML = "<h3>CHAPTER 8: DOM MANIPULATION (PURE JS)</h3>";

  const createSection = (title, contentEl, btn) => {
    displayDiv.appendChild(title);
    displayDiv.appendChild(contentEl);
    displayDiv.appendChild(btn);
    displayDiv.appendChild(document.createElement("hr"));
  };

  // 1. getElementById
  const h3_1 = document.createElement("h3");
  h3_1.textContent = "1. getElementById Example";
  const p1 = document.createElement("p");
  p1.id = "content-demo";
  p1.textContent = "This paragraph will change style.";
  const btn1 = document.createElement("button");
  btn1.textContent = "Change Style";
  btn1.onclick = () => {
    const el = document.getElementById("content-demo");
    if (el) {
      el.style.background = "blue";
      el.style.color = "white";
    }
  };

  // 2. getElementsByClassName
  const h3_2 = document.createElement("h3");
  h3_2.textContent = "2. getElementsByClassName Example";
  const p2a = document.createElement("p");
  p2a.className = "demo-class";
  p2a.textContent = "Class Item 1";
  const btn2 = document.createElement("button");
  btn2.textContent = "Change Class Color";
  btn2.onclick = () => {
    const els = document.getElementsByClassName("demo-class");
    for (let el of els) el.style.color = "red";
  };

  // 6. Content & Attributes
  const h3_6 = document.createElement("h3");
  h3_6.textContent = "6. Changing HTML Content & Attributes";
  const link6 = document.createElement("a");
  link6.id = "link-demo";
  link6.href = "https://google.com";
  link6.textContent = "Google";
  link6.style.display = "block";
  const btn6 = document.createElement("button");
  btn6.textContent = "Modify Link";
  btn6.onclick = () => {
    const l = document.getElementById("link-demo");
    l.href = "https://github.com";
    l.textContent = "GitHub";
  };

  // 7. Create & Remove
  const h3_7 = document.createElement("h3");
  h3_7.textContent = "7. Creating & Removing Elements";
  const container7 = document.createElement("div");
  container7.id = "cont-7";
  container7.style = "border:1px solid #ccc; padding:10px; margin-bottom:5px;";
  const btn7a = document.createElement("button");
  btn7a.textContent = "Create Element";
  btn7a.onclick = () => {
    const p = document.createElement("p");
    p.textContent = "New Element!";
    document.getElementById("cont-7").appendChild(p);
  };

  displayDiv.append(
    h3_1,
    p1,
    btn1,
    document.createElement("hr"),
    h3_2,
    p2a,
    btn2,
    document.createElement("hr"),
    h3_6,
    link6,
    btn6,
    document.createElement("hr"),
    h3_7,
    container7,
    btn7a
  );
}

// -----------------------------------------------------------------
// XIRIIRINTA BADHAMADA OO DHAN
// -----------------------------------------------------------------

homeBtn.onclick = showHome;
aboutBtn.onclick = showAbout;
serviceBtn.onclick = showServices;
contactBtn.onclick = showcontact;
chaptersBtn.onclick = showChaptersNavigation; // Badhanka cusub

// Muujinta bogga hore markii ugu horreysay
showHome();

// FOOTER
const footer = document.createElement("footer");
footer.style = `
    margin-top:20px;
    padding:15px;
    background: #0088ff;
    color:white;
    text-align:center;
    font-weight:bold;
`;
footer.textContent = "Prepared by Class B ";
document.body.appendChild(footer);
