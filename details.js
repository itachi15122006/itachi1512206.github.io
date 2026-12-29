// Every page: "Title": [group, explanation, [points or steps], code]
const D = {
"Web Development":["service","Building websites and web apps. HTML gives structure, CSS gives design, JavaScript gives behaviour, and a backend stores data.",["Learn HTML and CSS","Add JavaScript","Use a backend such as Firebase","Host the site"]],
"Embedded Systems":["service","A small computer inside a device that does one job, such as the controller in a washing machine.",["Learn basic electronics","Program an Arduino in C++","Read sensors and drive outputs","Move to ESP8266 or ESP32"]],
"Robotics & Automation":["service","Machines that sense their surroundings, decide and act. Used in factories, farms and homes.",["Sensors collect information","A controller decides","Motors or relays act","Test and tune"]],
"IoT Solutions":["service","Internet of Things means devices that send data and take commands over a network.",["Pick a board with Wi-Fi","Connect sensors","Send data to a server","Protect it with a password"]],
"AI & Machine Learning":["service","Programs that learn patterns from examples instead of following only fixed rules.",["Learn Python","Collect good data","Train a model","Check it on new data"]],
"Electronics Prototyping":["service","Turning an idea into a working test circuit before making a final board.",["Draw the circuit","Build on a breadboard","Test with a multimeter","Design a PCB"]],
"Cloud computing":["technology","Renting computers and storage over the internet, so you do not have to own servers.",["Storage","Databases","Hosting","Examples: Firebase, AWS, Azure"]],
"Internet of Things":["technology","Everyday objects connected to a network so they can report and be controlled.",["Smart lights","Health bands","Farm sensors"]],
"Cybersecurity":["technology","Protecting accounts, devices and data from misuse.",["Use long, unique passwords","Turn on two-step verification","Update software","Check links before clicking"]],
"HTML":["programming","The language that describes what is on a web page.",["Tags such as h1, p and a","Forms and images"],"<h1>Hello</h1>\n<p>My first page</p>"],
"CSS":["programming","Controls colours, spacing, layout and animation.",["Selectors","Flexbox and grid","Media queries"],"h1 { color: #0066ff; }"],
"JavaScript":["programming","Makes a page react to clicks and typing.",["Variables and functions","Events","Changing the page"],"document.querySelector('h1').textContent = 'Hi';"],
"Python":["programming","An easy to read language used for automation, data and AI.",["Variables","Loops","Functions","Libraries"],"for i in range(5):\n    print(i)"],
"C++":["programming","A fast language. Arduino sketches are written in it.",["Variables and types","Functions","Classes"],"#include <iostream>\nint main() {\n  std::cout << \"Hello\";\n}"],
"Image classifier":["ai","A model that names what is in a picture.",["Collect photos of two objects","Open Google Teachable Machine","Add each set as a class","Train and test with your camera"]],
"Line-follower robot":["ai","A robot that follows a dark line using two infrared sensors. It uses simple rules.",["Parts: Arduino, 2 IR sensors, motor driver, 2 motors","Both see floor: go straight","Left sees line: turn left","Right sees line: turn right"]],
"Chatbot":["ai","A program that replies to messages. This first version uses fixed answers.",["Save as bot.py","Run: python bot.py","Add more answers"],"answers = {'hi': 'Hello!', 'bye': 'See you!'}\nwhile True:\n    q = input('You: ').lower()\n    print('Bot:', answers.get(q, 'I do not know yet.'))\n    if q == 'bye':\n        break"],
"Your first web page":["tutorial","Make a page and open it in your browser.",["Create page.html","Paste the code and save","Open with Live Server"],"<!doctype html>\n<h1>My page</h1>\n<button onclick=\"alert('Hello!')\">Click me</button>"],
"Blink an LED":["tutorial","Your first Arduino program.",["Connect the board by USB","Select board and port in Arduino IDE","Paste the code","Click Upload"],"void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}"],
"Button and LED":["tutorial","Light the built-in LED while a button is pressed.",["Connect a button between pin 2 and GND","Upload the code","Press the button"],"void setup() {\n  pinMode(2, INPUT_PULLUP);\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, digitalRead(2) == LOW);\n}"],
"Your first Python program":["tutorial","Ask for a name and say hello.",["Install Python","Save as hello.py","Run: python hello.py"],"name = input('Your name: ')\nprint('Hello, ' + name)"],
"Traffic Light":["tutorial","Control red, yellow and green LEDs in order.",["Connect each LED with a 220 ohm resistor: red to pin 8, yellow to 9, green to 10","Connect the other leg to GND","Upload the code"],"void light(int pin, int ms) {\n  digitalWrite(pin, HIGH);\n  delay(ms);\n  digitalWrite(pin, LOW);\n}\nvoid setup() {\n  for (int p = 8; p <= 10; p++) pinMode(p, OUTPUT);\n}\nvoid loop() {\n  light(8, 3000);\n  light(10, 3000);\n  light(9, 1000);\n}"],
"Servo Motor":["tutorial","Turn a small servo between two angles.",["Red to 5V, brown to GND, signal to pin 9","Upload the code"],"#include <Servo.h>\nServo s;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  s.write(0);\n  delay(1000);\n  s.write(90);\n  delay(1000);\n}"],
"Automatic Light":["tutorial","Switch an LED on when the room is dark, using an LDR.",["LDR between 5V and A0","10k resistor between A0 and GND","Upload, then change 400 to suit your room"],"void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, analogRead(A0) < 400);\n  delay(100);\n}"],
"JavaScript Calculator":["tutorial","Add two numbers in the browser.",["Save as calc.html","Open with Live Server"],"<input id=\"a\" type=\"number\">\n<input id=\"b\" type=\"number\">\n<button onclick=\"r.textContent = Number(a.value) + Number(b.value)\">Add</button>\n<p id=\"r\"></p>"],
"Distance Meter":["project","Measures distance with an HC-SR04 ultrasonic sensor and Arduino Uno.",["VCC to 5V, GND to GND","Trig to pin 9, Echo to pin 10","Upload, then open Serial Monitor at 9600"],"void setup() {\n  pinMode(9, OUTPUT);\n  pinMode(10, INPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  digitalWrite(9, LOW);\n  delayMicroseconds(2);\n  digitalWrite(9, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(9, LOW);\n  long t = pulseIn(10, HIGH);\n  Serial.print(t * 0.0343 / 2);\n  Serial.println(\" cm\");\n  delay(500);\n}"],
"Wi-Fi Switch":["project","Turn the ESP8266 NodeMCU LED on and off from your phone on the same Wi-Fi.",["Install the ESP8266 board package","Add your Wi-Fi name and password","Upload and open Serial Monitor at 115200","Type the shown IP address in your phone browser"],"#include <ESP8266WiFi.h>\n#include <ESP8266WebServer.h>\nESP8266WebServer server(80);\nvoid page() {\n  server.send(200, \"text/html\", \"<a href='/on'>ON</a> <a href='/off'>OFF</a>\");\n}\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(LED_BUILTIN, OUTPUT);\n  digitalWrite(LED_BUILTIN, HIGH);\n  WiFi.begin(\"WIFI_NAME\", \"WIFI_PASSWORD\");\n  while (WiFi.status() != WL_CONNECTED) delay(500);\n  Serial.println(WiFi.localIP());\n  server.on(\"/\", page);\n  server.on(\"/on\", []() { digitalWrite(LED_BUILTIN, LOW); page(); });\n  server.on(\"/off\", []() { digitalWrite(LED_BUILTIN, HIGH); page(); });\n  server.begin();\n}\nvoid loop() { server.handleClient(); }"],
"Weather Station":["project","Reads temperature and humidity with a DHT11 sensor and NodeMCU.",["Sensor VCC to 3V3, GND to GND, DATA to D2","Install the Adafruit DHT sensor library","Upload and open Serial Monitor at 115200","Later, send the readings to a web dashboard"],"#include <DHT.h>\nDHT dht(D2, DHT11);\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\nvoid loop() {\n  Serial.print(dht.readTemperature());\n  Serial.print(\" C, \");\n  Serial.print(dht.readHumidity());\n  Serial.println(\" %\");\n  delay(2000);\n}"]
};
const link = (name) => (typeof G !== "undefined" && G[name] ? "lab.html?id=" : "detail.html?id=") + encodeURIComponent(name);
function el(parent, tag, text) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
}
const body = document.getElementById("dBody");
if (body) {
  // Detail page
  const name = new URLSearchParams(location.search).get("id");
  if (typeof G !== "undefined" && Object.hasOwn(G, name)) location.replace(link(name));
  if (Object.hasOwn(D, name)) {
    const [group, text, points, code] = D[name];
    document.getElementById("dTitle").textContent = name;
    el(body, "p", text);
    el(body, "h3", group === "tutorial" || group === "project" ? "Steps" : "Key points");
    const list = el(body, "ol");
    points.forEach((p) => el(list, "li", p));
    if (code) { el(body, "h3", "Code"); el(body, "pre", code); }
  }
} else {
  // Home page: show all tutorials, then add "Read more" to every card
  const grid = document.querySelector('[data-list="tutorials"]');
  grid.textContent = "";
  for (const [name, g] of Object.entries(G).filter(([, g]) => g[0] !== "Boards")) {
    const card = el(grid, "article");
    card.className = "card";
    el(card, "h3", name);
    el(card, "p", g[0] + ": " + g[3]);
  }
  document.querySelectorAll(".card h3, .project h3").forEach((h) => {
    const name = h.textContent;
    if (!Object.hasOwn(D, name)) return;
    const box = h.closest(".card, .project");
    const a = el(h.parentElement, "a", "Read more →");
    a.href = link(name);
    box.style.cursor = "pointer";
    box.addEventListener("click", () => (location.href = link(name)));
  });
}
