// ==UserScript==
// @name         Load Clock
// @namespace    http://tampermonkey.net/
// @version      1.8
// @description  Load Clock
// @author       Majed Abouhatab
// @homepageURL  https://www.hackster.io/abouhatab/skydive-auto-reminder-without-a-microcontroller-ac3ec9
// @updateURL    https://github.com/MajedAbouhatab/Skydive-Auto-Reminder-Without-A-Microcontroller/raw/refs/heads/main/Load%20Clock.user.js
// @downloadURL  https://github.com/MajedAbouhatab/Skydive-Auto-Reminder-Without-A-Microcontroller/raw/refs/heads/main/Load%20Clock.user.js
// @match        https://*.skydivespaceland.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    let lastAnnouncedMinute = null;

    const display = document.createElement("div");
    display.id = "tm-clock-display";
    display.style.position = "fixed";
    display.style.top = "5%";
    display.style.left = "50%";
    display.style.transform = "translate(-50%, -50%)";
    display.style.zIndex = "99999";
    display.style.padding = "12px 18px";
    display.style.background = "rgba(0,0,0,0.85)";
    display.style.color = "#fff";
    display.style.fontSize = "20px";
    display.style.fontFamily = "monospace";
    display.style.borderRadius = "8px";
    display.style.textAlign = "center";
    display.style.pointerEvents = "none";
    display.textContent = "Loading…";

    document.body.appendChild(display);

    setInterval(() => {
        let clockValue = document.querySelector("#root > div > div.Screen > div.LoadClocks > div > span");
        if (clockValue) {
            clockValue = clockValue.textContent.trim();
            display.textContent = clockValue;
            clockValue = clockValue.split(':');
            if (clockValue.length >= 2) {
                const currentMinutes = parseInt(clockValue[clockValue.length - 2], 10);
                if (currentMinutes % 5 === 0 && currentMinutes !== lastAnnouncedMinute) {
                    const Bird = document.querySelector("#root > div > div.Screen > div.LoadClocks > div > header").textContent.trim();
                    const utterance = new SpeechSynthesisUtterance(`${Bird.split("-")[0].split(" ")[0]}, ${Bird.split(" ").pop()}, ${currentMinutes? currentMinutes + " Minutes" : " Now Call"}`);
                    utterance.rate = 0.8;
                    utterance.pitch = 0.8;
                    display.textContent = utterance.text;
                    window.speechSynthesis.speak(utterance);
                    setTimeout(() => {window.speechSynthesis.speak(utterance);}, 10000);
                    lastAnnouncedMinute = currentMinutes;
                }
            }
        }
    }, 1000);
})();
