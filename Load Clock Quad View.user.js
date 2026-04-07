// ==UserScript==
// @name         Load Clock Quad View
// @namespace    http://violentmonkey.net/
// @version      1.8
// @description  Show CLW, HOU, DAL, and SSM on one screen
// @author       Majed Abouhatab
// @homepageURL  https://www.hackster.io/abouhatab/skydive-auto-reminder-without-a-microcontroller-ac3ec9
// @updateURL    https://github.com/MajedAbouhatab/Skydive-Auto-Reminder-Without-A-Microcontroller/raw/refs/heads/main/Load%20Clock%20Quad%20View.user.js
// @downloadURL  https://github.com/MajedAbouhatab/Skydive-Auto-Reminder-Without-A-Microcontroller/raw/refs/heads/main/Load%20Clock%20Quad%20View.user.js
// @match        https://*.skydivespaceland.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // Prevent running inside iframes
    if (window.top !== window.self) return;

    document.documentElement.innerHTML = `
        <head>
            <title>Load Clock Quad View</title>
            <style>
                html, body {
                    margin: 0;
                    padding: 0;
                    height: 100%;
                    overflow: hidden;
                    background: #000;
                }
                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    grid-template-rows: 1fr 1fr;
                    height: 100vh;
                    width: 100vw;
                }
                iframe {
                    width: 100%;
                    height: 100%;
                    border: 1px solid #111;
                }
            </style>
        </head>
        <body>
            <div class="grid">
                <iframe src="https://houstonclock.skydivespaceland.com/#CLW"></iframe>
                <iframe src="https://houstonclock.skydivespaceland.com/#HOU"></iframe>
                <iframe src="https://houstonclock.skydivespaceland.com/#DAL"></iframe>
                <iframe src="https://houstonclock.skydivespaceland.com/#SSM"></iframe>
            </div>
        </body>
    `;
})();
