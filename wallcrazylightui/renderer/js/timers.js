var elseconds = 30; // Duration in seconds

function Timer(duration, element) {
	var self = this;
	this.duration = duration;
	this.element = element;
	this.running = false;

	this.els = {
		ticker: document.getElementById('ticker'),
		seconds: document.getElementById('seconds'),
	};





}
let amongBest = false;
Timer.prototype.start = function () {
	var self = this;
	var start = null;
	this.running = true;
	var remainingSeconds = this.els.seconds.textContent = this.duration / 1000;
	function draw(now) {
		if (!start) start = now;
		var diff = now - start;
		var newSeconds = Math.ceil((self.duration - diff) / 1000);
		//elseconds = Math.ceil((self.duration - diff)/1000);

		if (newSeconds == 20) {
			document.querySelector('.countdown').classList.remove('countdown--wide');
			document.querySelector('.countdown__fill').style.backgroundColor = 'orangered';
		}

		if (diff <= self.duration) {
			self.els.ticker.style.height = 100 - (diff / self.duration * 100) + '%';

			if (newSeconds != remainingSeconds) {
				self.els.seconds.textContent = newSeconds;
				remainingSeconds = newSeconds;
			}

			self.frameReq = window.requestAnimationFrame(draw);
		} else {
			//self.running = false;
			self.els.seconds.textContent = 0;
			self.els.ticker.style.height = '0%';
			self.element.classList.add('countdown--ended');
			if (gamePlayers[0].scores[numRound - 1] > gamePlayers[1].scores[numRound - 1]) {
				pointJ1++;
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('redloose');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('greenwin');
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('greenwin');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('redloose');
			} else if (gamePlayers[0].scores[numRound - 1] < gamePlayers[1].scores[numRound - 1]) {
				pointJ2++;
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('greenwin');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('redloose');
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('redloose');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('greenwin');
			} else if (gamePlayers[0].scores[numRound - 1] == gamePlayers[1].scores[numRound - 1]) {
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('greenwin');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('greenwin');
				document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('redloose');
				document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('redloose');
			}

			document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.remove('linecurrentround');
			document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.remove('linecurrentround');

			numRound++;
			audio_roundend.play();
			port.write('E'); // Send 'E' to microcontroller to indicate end of round

			if (numRound < 6) {
				setTimeout(() => {
					audio_onetwothree.play();
					setTimeout(() => {
						document.querySelector('.countdown').classList.add('countdown--wide');
						document.querySelector('.countdown__fill').style.backgroundColor = 'rgba(17, 0, 252, 0.904)';

						document.querySelectorAll('.playerone-score > .carro')[numRound - 1].classList.add('linecurrentround');
						document.querySelectorAll('.playertwo-score > .carro')[numRound - 1].classList.add('linecurrentround');
						document.getElementById('round').textContent = numRound;
						port.write('S'); // Send 'S' to microcontroller to indicate start of next round
						timer.start(); // Restart the timer for the next round
					}, 2000);
				}, 6000);


			} else {
				setTimeout(async () => {
					console.log("End of game reached" , gameMode);
					if (gameMode == "twoplayers") {
						if (pointJ1 > pointJ2) {
							document.querySelector('.winner').innerHTML = gamePlayers[0].pseudo + '<br> Wins!';
						} else if (pointJ1 < pointJ2) {
							document.querySelector('.winner').innerHTML = gamePlayers[1].pseudo + '<br> Wins!';
						} else {
							document.querySelector('.winner').innerHTML = 'No <br> Winner!';
							document.querySelector('.winner').classList.add('nowinner');
						}
					} else {
						amongBest = setTopFive(gamePlayers[0].sumscore);
						if (amongBest) {
							document.querySelector('.winner').innerHTML = 'You are <br>in TOP 5 !';
						} else {
							document.querySelector('.winner').innerHTML = 'Not <br>in TOP 5 !';
							document.querySelector('.winner').classList.add('nowinner');
						}
					}
					//audio_gameover.play();
					document.querySelector('.countdown').classList.remove('countdown--wide');
					document.querySelector('.countdown__fill').style.visibility = 'hidden';
					document.querySelector('.countdown__digit').style.visibility = 'hidden';
					document.querySelector('.winner').style.visibility = 'visible';
					await sendData({
						gamestate: "finish",
						gamename: "arcade wallcrazylight",
						piste: 1
					}, "192.168.1.157");

					port.write('F'); // Send 'F' to microcontroller to indicate end of game
					document.querySelector('.countdown').classList.add('countdown--ended');
				}, 2000);

				setTimeout(() => {

					if (gameMode == "twoplayers") {
						if (pointJ1 > pointJ2) {
							speech.text = gamePlayers[0].pseudo + ' Wins!';
							window.speechSynthesis.speak(speech);
						} else if (pointJ1 < pointJ2) {
							speech.text = gamePlayers[1].pseudo + ' Wins!';
							window.speechSynthesis.speak(speech);
						} else {
							speech.text = 'Nobody Wins!';
							window.speechSynthesis.speak(speech);
						}
					} else {
						if (amongBest) {
							speech.text = 'You are in TOP FIVE !';
							window.speechSynthesis.speak(speech);
						} else {
							speech.text = 'Not in TOP FIVE !';
							window.speechSynthesis.speak(speech);
						}
					}

					setTimeout(() => {
						audio_gameover.play();
					}, 1000);
				}, 3500);

			}

		}
	};

	self.frameReq = window.requestAnimationFrame(draw);
}

Timer.prototype.reset = function () {
	this.running = false;
	window.cancelAnimationFrame(this.frameReq);
	this.els.seconds.textContent = this.duration / 1000;
	this.els.ticker.style.height = null;
	this.element.classList.remove('countdown--ended');
}

Timer.prototype.setDuration = function (duration) {
	this.duration = duration;
	this.els.seconds.textContent = this.duration / 1000;
}

var timer = new Timer(60000, document.getElementById('countdown'));


/*document.querySelector('.countdown__fill').style.visibility = 'hidden';
document.querySelector('.countdown__digit').style.visibility = 'hidden';*/