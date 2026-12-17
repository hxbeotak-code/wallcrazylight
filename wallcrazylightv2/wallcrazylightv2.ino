#include <IRremote.h>           // Include IRremote library
#define DECODE_NEC              // Define the protocol (NEC)
const byte IR_RECEIVE_PIN = 7;  // IR receiver pin
#include "appVars.h"
#include "appFunctions.h"

void setup() {
  Serial.begin(115200);

IrReceiver.begin(IR_RECEIVE_PIN, ENABLE_LED_FEEDBACK, USE_DEFAULT_FEEDBACK_LED_PIN);  // Initialize IR receiver


  for (int i = 0; i < NUM_BUTTONS; i++) {
    pinMode(p1LEDs[i], OUTPUT);
    pinMode(p2LEDs[i], OUTPUT);
    pinMode(p1Buttons[i], INPUT_PULLUP);
    pinMode(p2Buttons[i], INPUT_PULLUP);
  }

  //digitalWrite(p2LEDs[13],HIGH);

  difficulty = 2;
  reactionTimeLimit = 2000;

  //gameMode = "oneplayer";
  //configLoad = true;
  randomSeed(analogRead(0));
}

void loop() {
  unsigned long currentTime = millis();

  if (!gameStart && configLoad) {
    if (IrReceiver.decode())  // Check if IR signal received
    {
      IrReceiver.resume();  // Prepare for next signal
    }

    if (IrReceiver.decodedIRData.command != 0)  // If valid IR command received
    {
      checkIRcode();  // Process and print IR code
    }

    if (ircmd == 24) {
      incIRGMODE--;
      if (incIRGMODE == 0) {
        incIRGMODE = 1;
      }
      int k = incIRGMODE % 4;
      if (k == 1) {
        ageLevel = "Adult";
        NUM_BUTTONS = 15;
        //  NUM_BUTTONS = 4;
        Serial.println("AD");
      } else if (k == 2) {
        ageLevel = "Young";
        NUM_BUTTONS = 11;
         // NUM_BUTTONS = 3;
        Serial.println("YO");
      } else if (k == 3) {
        ageLevel = "Child";
        NUM_BUTTONS = 9;
        //  NUM_BUTTONS = 2;
        Serial.println("CH");
      }
      delay(100);
      
    } else if (ircmd == 82) {
      incIRGMODE++;
      if (incIRGMODE == 4) {
        incIRGMODE = 3;
      }
      int k = incIRGMODE % 4;
      if (k == 1) {
        ageLevel = "Adult";
        NUM_BUTTONS = 15;
        //NUM_BUTTONS = 4;
        Serial.println("AD");
      } else if (k == 2) {
        ageLevel = "Young";
        NUM_BUTTONS = 11;
        //NUM_BUTTONS = 3;
        Serial.println("YO");
      } else if (k == 3) {
        ageLevel = "Child";
        NUM_BUTTONS = 9;
        //NUM_BUTTONS = 2;
        Serial.println("CH");
      }
      delay(100);
    } else if (ircmd == 8) {
      incIRGDIFF--;
      if (incIRGDIFF == 0) {
        incIRGDIFF = 1;
      }
      int k = incIRGDIFF % 4;
      if (k == 1) {
        gameLevel = "Hard";
        difficulty = 3; reactionTimeLimit = 1000;
        Serial.println("HD");
      } else if (k == 2) {
        gameLevel = "Medium";
        difficulty = 2; reactionTimeLimit = 2000;
        Serial.println("MD");
      } else if (k == 3) {
        gameLevel = "Easy";
        difficulty = 1; reactionTimeLimit= 1000;
        Serial.println("ES");
      }
      delay(100);
      
    } else if (ircmd == 90) {
      incIRGDIFF++;
      if (incIRGDIFF == 4) {
        incIRGDIFF = 3;
      }
      int k = incIRGDIFF % 4;
      if (k == 1) {
        gameLevel = "Hard";
        difficulty = 3; reactionTimeLimit = 1000;
        Serial.println("HD");
      } else if (k == 2) {
        gameLevel = "Medium";
        Serial.println("MD");
        difficulty = 2; reactionTimeLimit = 2000;
      } else if (k == 3) {
        gameLevel = "Easy";
        difficulty = 1; reactionTimeLimit = 3000;
        Serial.println("ES");
      }
      delay(100);
    }else if (ircmd == 28) {
      gameStart = true;
      roundStart = true;
  

      Serial.println("GS");
      delay(2000);
    }
    ircmd = 0;
  }

  /*if (digitalRead(btn_start) == LOW && !gameStart && configLoad) {
    gameStart = true;
    roundStart = true;
    Serial.println("GS");
  }*/

  if (Serial.available() > 0) {

    receivedString = "";

    while (Serial.available() > 0) {
      delay(50);
      receivedString += char(Serial.read());
    }

    if (receivedString == "z") {
      //digitalWrite(p2LEDs[2],HIGH);
      delay(200);
      resetProg();
    }

    if (receivedString == "o") {
      //digitalWrite(p2LEDs[0],HIGH);
      configLoad = true;
    }

    if (receivedString == "E") {
      roundStart = false;
      digitalWrite(p1LEDs[currentIndex], LOW);
      digitalWrite(p2LEDs[currentIndex], LOW);
      waitingForPress = false;
    }

    if (receivedString == "S") {
      roundStart = true;
      delay(100);
    }
    if (receivedString == "F") {
      gameFinish = true;
      delay(100);
    }

    if (receivedString == "N") {
      //  digitalWrite(p2LEDs[1],HIGH);
      gameMode = "oneplayer";
      delay(100);
    }
  }

  if (!gameFinish && gameMode == "twoplayers") {
    // Start new illuminate buttons
    if (!waitingForPress && currentTime - lastTriggerTime > interval
        && gameStart && roundStart) {
      currentIndex = random(NUM_BUTTONS);
      digitalWrite(p1LEDs[currentIndex], HIGH);
      digitalWrite(p2LEDs[currentIndex], HIGH);
      roundStartTime = millis();
      waitingForPress = true;
    }

    if (waitingForPress && gameStart && roundStart) {
      unsigned long now = millis();
      static bool p1Pressed = false;
      static bool p2Pressed = false;
      static unsigned long p1Time = 0;
      static unsigned long p2Time = 0;

      if (!p1Pressed && digitalRead(p1Buttons[currentIndex]) == LOW) {
        p1Time = millis();
        p1Pressed = true;
      }

      if (!p2Pressed && digitalRead(p2Buttons[currentIndex]) == LOW) {
        p2Time = millis();
        p2Pressed = true;
      }

      // Both players pressed → check tie
      if (p1Pressed && p2Pressed) {
        if (abs((long)(p1Time - p2Time)) <= tieThreshold) {
          //Serial.println("🤝 Tie! Both pressed simultaneously.");
          Serial.println("smt");
        } else if (p1Time < p2Time) {
          player1Score++;
          Serial.println("sc1");
          //Serial.println("Player 1 scores!");
        } else {
          player2Score++;
          Serial.println("sc2");
          //Serial.println("Player 2 scores!");
        }
        endPlayerChoice();
        p1Pressed = p2Pressed = false;
      }

      // One pressed only
      else if (p1Pressed) {
        delay(5);  // Small delay to ensure no simultaneous press
        if (!p2Pressed) {
          player1Score++;
          //Serial.println("Player 1 scores!");
          Serial.println("sc1");
          endPlayerChoice();
          p1Pressed = p2Pressed = false;
        }
      } else if (p2Pressed) {
        delay(5);
        if (!p1Pressed) {
          player2Score++;
          //Serial.println("Player 2 scores!");
          Serial.println("sc2");
          endPlayerChoice();
          p1Pressed = p2Pressed = false;
        }
      }
      // Timeout
      if (now - roundStartTime > reactionTimeLimit) {
        //Serial.println("⏱ Timeout! No one pressed.");
        Serial.println("tmo");
        endPlayerChoice();
        p1Pressed = p2Pressed = false;
      }
    }
  } else if (!gameFinish && gameMode == "oneplayer") {

    // Start new illuminate buttons
    if (!waitingForPress && currentTime - lastTriggerTime > interval
        && gameStart && roundStart) {
      currentIndex = random(NUM_BUTTONS);
      digitalWrite(p1LEDs[currentIndex], HIGH);
      roundStartTime = millis();
      waitingForPress = true;
    }

    if (waitingForPress && gameStart && roundStart) {
      unsigned long now = millis();
      static bool p1Pressed = false;
      static unsigned long p1Time = 0;

      if (!p1Pressed && digitalRead(p1Buttons[currentIndex]) == LOW) {
        p1Time = millis();
        p1Pressed = true;
      }

      // Timeout
      if (now - roundStartTime > reactionTimeLimit) {
        //Serial.println("⏱ Timeout! No button pressed.");
        Serial.println("tmo");
        endPlayer1Choice();
        p1Pressed = false;
      } else if ((now - roundStartTime < reactionTimeLimit) && p1Pressed) {
        delay(5);
        player1Score++;
        //Serial.println("Player 1 scores!");
        Serial.println("sc1");
        endPlayer1Choice();
        p1Pressed = false;
      }
    }
  }
}

void endPlayerChoice() {
  digitalWrite(p1LEDs[currentIndex], LOW);
  digitalWrite(p2LEDs[currentIndex], LOW);
  waitingForPress = false;
  lastTriggerTime = millis();
}
void endPlayer1Choice() {
  digitalWrite(p1LEDs[currentIndex], LOW);
  waitingForPress = false;
  lastTriggerTime = millis();
}

void checkIRcode() {
  /*Serial.print("Raw = ");  
  Serial.print(IrReceiver.decodedIRData.decodedRawData, HEX);  // Print raw data in HEX*/
  Serial.print("   Command = ");
  Serial.println(IrReceiver.decodedIRData.command);  // Print decoded command
  ircmd = IrReceiver.decodedIRData.command;
  IrReceiver.decodedIRData.command = 0;  // Reset command after processing
}
