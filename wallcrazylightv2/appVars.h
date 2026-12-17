int NUM_BUTTONS = 15 ;

int ircmd;
int difficulty;  // 1 = Easy, 2 = Medium, 3 = Hard
 
// Player 1

/*const int p1LEDs[15]    = {22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36};
const int p1Buttons[15] =   {37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51};*/

const int p1LEDs[15]    = { 23,22,25,24,27,26, 30,29,28,32,31,36,35,34,33};
const int p1Buttons[15] = { 38,37,40,39,42,41, 45,44,43,47,46,51,50,49,48};

// Player 2
const int p2LEDs[15]    = {52,  53,  A0,  A1, A2, A3, A4, A5, A6, A7, A8, A9, A10,  A11,A12};
const int p2Buttons[15] = {A13, A14, A15, 2,   3, 4,   5,  6,  8,  9, 10, 11,  12,  20,  14};
/*const int p2LEDs[14]    = {52,  53,  A0,  A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A12};
const int p2Buttons[14] = {A13, A14, A15, 2,   3, 4,   5,  6,  8,  9, 10, 11,  12,  A11};*/


/*
// Player 1
int p1Buttons[4] =    {22, 23, 24, 25};
int p1LEDs[4] = {34, 35, 36, 37};

// Player 2
int p2LEDs[4] = {46, 47, 48, 49};
int p2Buttons[4] = {A4, A5, A6, A7};
*/
int player1Score = 0;
int player2Score = 0;

int currentIndex = -1;
bool waitingForPress = false;

unsigned long lastTriggerTime = 0;
unsigned long roundStartTime = 0;
const unsigned long interval = 1000;           // Between rounds
unsigned long reactionTimeLimit;  // Max time to react
const unsigned long tieThreshold = 50;         // Max time difference for tie
String receivedString;
String gameMode = "twoplayers";
bool gameStart = false;
bool configLoad = false;
bool roundStart = false;
bool gameFinish = false;
String ageLevel = "Adult";
String gameLevel = "Medium";
byte incIRGMODE = 1;
byte incIRGDIFF = 2;
