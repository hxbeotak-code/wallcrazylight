// Player 1

const int p1LEDs[15] =    { 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36 };
const int p1Buttons[15] = { 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51 };

// Player 2
const int p2LEDs[15] =    { 52,  53,   A0, 2, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12 };
const int p2Buttons[15] = { A13, A14, A15, A1,   3, 4,   5, 6,   8, 9,  10, 11,  12, 13,  14 };

int NUM_BUTTONS = 15;
int k = 0;
void setup() {
  // put your setup code here, to run once:
  for (int i = 0; i < NUM_BUTTONS; i++) {
    pinMode(p1LEDs[i], OUTPUT);
    pinMode(p2LEDs[i], OUTPUT);
    pinMode(p1Buttons[i], INPUT_PULLUP);
    pinMode(p2Buttons[i], INPUT_PULLUP);
  }
  delay(2000);
}

void loop() {
  // put your main code here, to run repeatedly:
  while (k < 2) {
    for (byte i = 0; i < NUM_BUTTONS; i++) {
      digitalWrite(p1LEDs[i], HIGH);
      delay(2000);
      digitalWrite(p1LEDs[i], LOW);
      // delay(1000);
    }
 delay(2000);
    for (byte j = 0; j < NUM_BUTTONS; j++) {
      digitalWrite(p2LEDs[j], HIGH);
      delay(1000);
      digitalWrite(p2LEDs[j], LOW);
    }
    k++;
  }

 
     for (byte i = 0; i < NUM_BUTTONS; i++) {
      if (digitalRead(p1Buttons[i]) == LOW) {
           digitalWrite(p1LEDs[i], HIGH);
           delay(2000);
           digitalWrite(p1LEDs[i], LOW);
      }else if (digitalRead(p2Buttons[i]) == LOW) {
           digitalWrite(p2LEDs[i], HIGH);
           delay(2000);
           digitalWrite(p2LEDs[i], LOW);
      }
      
    }

     /*if (digitalRead(p1Buttons[0]) == LOW) {
           digitalWrite(p1LEDs[0], HIGH);
           delay(2000);
           digitalWrite(p1LEDs[0], LOW);
          
     }*/
  delay(50);
}
