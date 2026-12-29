// Name: [level, component tags, board, how it works, parts, connections, code, code explained, common mistake]
var G = {
"Arduino Uno":["Boards","Microcontroller","Uno","The best first board: ATmega328P, 5V, 14 digital and 6 analog pins.","Uno board, USB cable","Plug USB into the computer. Choose Tools > Board > Arduino Uno and the right port.",`void setup() { Serial.begin(9600); }
void loop() { Serial.println("Uno ready"); delay(1000); }`,"setup runs once. loop repeats. Open Serial Monitor at 9600.","Wrong port selected."],
"Arduino Mega":["Boards","Microcontroller","Mega 2560","Like the Uno with much more: 54 digital pins, 16 analog pins and 4 serial ports. Use it for big robots.","Mega board, USB cable","Choose Tools > Board > Arduino Mega or Mega 2560.",`void setup() { pinMode(22, OUTPUT); }
void loop() { digitalWrite(22, !digitalRead(22)); delay(500); }`,"Flips pin 22 every half second. Connect an LED with a 220 ohm resistor.","Selecting Uno in the board menu."],
"ESP8266 NodeMCU":["Boards","Microcontroller,Wi-Fi","NodeMCU","A 3.3V board with built-in Wi-Fi, used for IoT.","NodeMCU, data USB cable","In Preferences add http://arduino.esp8266.com/stable/package_esp8266com_index.json to Boards Manager URLs, install esp8266, select NodeMCU 1.0.",`#include <ESP8266WiFi.h>
void setup() { Serial.begin(115200); Serial.println(WiFi.scanNetworks()); }
void loop() {}`,"Prints how many Wi-Fi networks are nearby.","Putting 5V on a signal pin. Pins take 3.3V."],
"D1 Mini":["Boards","Microcontroller,Wi-Fi","D1 Mini","A small ESP8266 board, good for compact IoT projects.","D1 Mini, data USB cable","Install the esp8266 package and select LOLIN(WEMOS) D1 R2 & mini.",`void setup() { pinMode(LED_BUILTIN, OUTPUT); }
void loop() { digitalWrite(LED_BUILTIN, !digitalRead(LED_BUILTIN)); delay(500); }`,"Blinks the built-in LED. LOW turns it on.","Using a charge-only USB cable."],
"Blink an LED":["Basic","LED","Uno or Mega","The pin switches between 5V and 0V, so the LED turns on and off.","Board, LED, 220 ohm resistor, wires","Pin 13 > resistor > long LED leg. Short leg > GND.",`void setup() { pinMode(13, OUTPUT); }
void loop() {
  digitalWrite(13, HIGH); delay(1000);
  digitalWrite(13, LOW);  delay(1000);
}`,"pinMode makes pin 13 an output. delay waits in milliseconds.","LED fitted backwards."],
"Button and LED":["Basic","LED","Uno","The board reads the button and lights the LED while it is pressed.","Uno, push button, wires","Button between pin 2 and GND. Uses the built-in LED.",`void setup() { pinMode(2, INPUT_PULLUP); pinMode(13, OUTPUT); }
void loop() { digitalWrite(13, digitalRead(2) == LOW); }`,"INPUT_PULLUP keeps the pin HIGH until the button pulls it LOW.","Wiring two legs that are already joined inside the button."],
"Traffic Light":["Basic","LED","Uno or Mega","Three LEDs light one after another with timed delays.","Red, yellow, green LEDs, three 220 ohm resistors","Red pin 8, yellow 9, green 10, each through a resistor to GND.",`void light(int pin, int ms) { digitalWrite(pin, HIGH); delay(ms); digitalWrite(pin, LOW); }
void setup() { for (int p = 8; p <= 10; p++) pinMode(p, OUTPUT); }
void loop() { light(8, 3000); light(10, 3000); light(9, 1000); }`,"The light function avoids repeating the same three lines.","Missing resistors."],
"Automatic Light":["Basic","LED,Sensor","Uno","An LDR changes resistance with light. In the dark the reading drops and the LED turns on.","LDR, 10k resistor, Uno","LDR from 5V to A0. 10k from A0 to GND.",`void setup() { pinMode(13, OUTPUT); Serial.begin(9600); }
void loop() {
  int light = analogRead(A0);
  Serial.println(light);
  digitalWrite(13, light < 400);
  delay(200);
}`,"analogRead gives 0 to 1023. Change 400 to match your room.","Forgetting the 10k resistor."],
"Servo Motor":["Basic","Motor","Uno","A servo turns to the angle you ask for.","SG90 servo, Uno","Brown GND, red 5V, orange pin 9.",`#include <Servo.h>
Servo s;
void setup() { s.attach(9); }
void loop() { s.write(0); delay(1000); s.write(90); delay(1000); }`,"attach picks the pin. write sets the angle.","Running large servos from the board instead of a separate supply."],
"Distance Meter":["Intermediate","Sensor","Uno","The sensor sends a sound pulse and times the echo.","HC-SR04, Uno","VCC 5V, GND GND, Trig 9, Echo 10.",`void setup() { pinMode(9, OUTPUT); pinMode(10, INPUT); Serial.begin(9600); }
void loop() {
  digitalWrite(9, HIGH); delayMicroseconds(10); digitalWrite(9, LOW);
  Serial.println(pulseIn(10, HIGH) * 0.0343 / 2);
  delay(500);
}`,"Time times speed of sound, halved for the return trip, gives cm.","Swapping Trig and Echo."],
"Weather Station":["Intermediate","Sensor,Wi-Fi","NodeMCU or D1 Mini","A DHT11 measures temperature and humidity.","DHT11 module, ESP8266 board, Adafruit DHT library","VCC 3V3, GND GND, DATA D2.",`#include <DHT.h>
DHT dht(D2, DHT11);
void setup() { Serial.begin(115200); dht.begin(); }
void loop() {
  Serial.printf("%.1f C  %.1f %%\n", dht.readTemperature(), dht.readHumidity());
  delay(2000);
}`,"Reads every 2 seconds and prints to Serial Monitor.","Library not installed."],
"Wi-Fi Switch":["Intermediate","LED,Wi-Fi","NodeMCU or D1 Mini","The board runs a tiny web page. Your phone opens it and switches the LED.","ESP8266 board, phone on the same Wi-Fi","No wiring: uses the built-in LED.",`#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
ESP8266WebServer server(80);
void page() { server.send(200, "text/html", "<a href='/on'>ON</a> <a href='/off'>OFF</a>"); }
void setup() {
  Serial.begin(115200); pinMode(LED_BUILTIN, OUTPUT);
  WiFi.begin("WIFI_NAME", "WIFI_PASSWORD");
  while (WiFi.status() != WL_CONNECTED) delay(500);
  Serial.println(WiFi.localIP());
  server.on("/", page);
  server.on("/on", [](){ digitalWrite(LED_BUILTIN, LOW); page(); });
  server.on("/off", [](){ digitalWrite(LED_BUILTIN, HIGH); page(); });
  server.begin();
}
void loop() { server.handleClient(); }`,"Type the printed IP address into your phone browser.","Using a 5 GHz network. ESP8266 needs 2.4 GHz."],
"Line-follower robot":["Advanced","Motor,Sensor","Uno","Two IR sensors watch a black line and steer the motors.","Uno, L298N driver, 2 motors, 2 IR sensors, chassis, battery","Left IR pin 2, right IR pin 3. L298N IN1-IN4 to pins 5, 6, 9, 10. Join all GNDs.",`void drive(bool l, bool r) { digitalWrite(5, l); digitalWrite(6, 0); digitalWrite(9, r); digitalWrite(10, 0); }
void setup() { for (int p : {5, 6, 9, 10}) pinMode(p, OUTPUT); }
void loop() { drive(!digitalRead(2), !digitalRead(3)); }`,"When a sensor sees black (HIGH), that side's motor stops and the robot turns toward the line.","Sensors that read black as LOW: remove the ! signs."],
"Obstacle Avoiding Robot":["Advanced","Motor,Sensor","Uno","It drives forward and turns when something is closer than 20 cm.","Uno, L298N, 2 motors, HC-SR04, battery","Trig 11, Echo 12. L298N IN1-IN4 to 5, 6, 9, 10. Join all GNDs.",`void setup() { for (int p : {5, 6, 9, 10, 11}) pinMode(p, OUTPUT); }
void loop() {
  digitalWrite(11, HIGH); delayMicroseconds(10); digitalWrite(11, LOW);
  float cm = pulseIn(12, HIGH) * 0.0343 / 2;
  bool near = cm < 20;
  digitalWrite(5, !near); digitalWrite(6, near);
  digitalWrite(9, HIGH);  digitalWrite(10, LOW);
  delay(near ? 400 : 50);
}`,"Reversing one motor makes the robot spin away.","If a motor runs backwards, swap its two wires."],
"Smart Plant Watering":["Advanced","Sensor,Motor","Uno","A soil sensor checks moisture and a relay runs a small pump when dry.","Uno, soil sensor, relay module, low-voltage pump, separate battery","Sensor AO to A0, relay IN to 7. Pump and battery through relay COM and NO. Low voltage only, never mains.",`void setup() { digitalWrite(7, HIGH); pinMode(7, OUTPUT); }
void loop() {
  if (analogRead(A0) > 600) { digitalWrite(7, LOW); delay(2000); digitalWrite(7, HIGH); }
  delay(30000);
}`,"Most relay modules switch on with LOW. Change 600 after testing your soil.","Powering the pump from the Arduino."],
"Your first Python program":["Basic","Software","Computer","Python runs your instructions line by line.","Python installed, any editor","Save as app.py and run: python app.py",`# 1. Greeting
print("Hello, " + input("Name: "))
# 2. Table of 5
for i in range(1, 11): print(5 * i)
# 3. Even or odd
n = int(input("Number: "))
print("even" if n % 2 == 0 else "odd")`,"input reads text, for repeats, if chooses.","Wrong indentation."],
"JavaScript Calculator":["Basic","Software","Browser","The button reads two boxes and shows their sum.","VS Code, browser","Save as calc.html and open with Live Server.",`<input id="a" type="number"> <input id="b" type="number">
<button onclick="r.textContent = Number(a.value) + Number(b.value)">Add</button>
<p id="r"></p>`,"Number turns the typed text into numbers before adding.","Forgetting Number, which joins text: 2 + 3 = 23."]
};
