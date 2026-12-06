
/*
 * SmartExpense - Frontend JavaScript
 *
 * This file contains shared frontend interactions.
 *
 * AI assistance acknowledgement:
 * ChatGPT assisted with the initial project scaffolding.
 * The developer is responsible for understanding, reviewing,
 * testing, and adapting the implementation.
 */

"use strict";

/**
 * Display a temporary notification.
 *
 * @param {string} message - Notification message.
 * @param {string} type - success, error, or info.
 */
function showNotification(message, type = "info") {
    const notification = document.createElement("div");

    notification.className = `notification notification-${type}`;
    notification.setAttribute("role", "status");
    notification.textContent = message;

    document.body.appendChild(notification);

    window.setTimeout(() => {
        notification.classList.add("notification-visible");
    }, 10);

    window.setTimeout(() => {
        notification.classList.remove("notification-visible");

        window.setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Confirm an action before proceeding.
 *
 * @param {string} message - Confirmation message.
 * @returns {boolean}
 */
function confirmAction(message) {
    return window.confirm(message);
}

/**
 * Format a number as Kenyan Shillings.
 *
 * @param {number} amount - Amount to format.
 * @returns {string}
 */
function formatCurrency(amount) {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount)) {
        return "KSh 0.00";
    }

    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES"
    }).format(numericAmount);
}

/**
 * Initialize shared frontend functionality.
 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("SmartExpense frontend initialized.");
});
