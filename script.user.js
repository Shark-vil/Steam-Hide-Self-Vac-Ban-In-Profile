// ==UserScript==
// @name         Steam Remove Profile Ban Status
// @namespace    http://tampermonkey.net/
// @version      1.0.1
// @homepageURL  https://github.com/Shark-vil/Steam-Hide-Self-Vac-Ban-In-Profile
// @updateURL    https://raw.githubusercontent.com/Shark-vil/Steam-Hide-Self-Vac-Ban-In-Profile/main/script.user.js
// @downloadURL  https://raw.githubusercontent.com/Shark-vil/Steam-Hide-Self-Vac-Ban-In-Profile/main/script.user.js
// @license      MIT
// @description  Автоматически удаляет элемент с классом profile_ban_status в Steam
// @author       You
// @match        https://steamcommunity.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // Функция для удаления элемента
    function removeBanStatus() {
        const banStatusElements = document.querySelectorAll('.profile_ban_status');
        banStatusElements.forEach(el => el.remove());
    }

    // Удаляем сразу, если элемент уже есть
    removeBanStatus();

    // Наблюдатель за изменениями в DOM (на случай, если элементы подгружаются динамически через AJAX)
    const observer = new MutationObserver((mutations) => {
        let shouldCheck = false;
        for (let mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                shouldCheck = true;
                break;
            }
        }
        if (shouldCheck) {
            removeBanStatus();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
