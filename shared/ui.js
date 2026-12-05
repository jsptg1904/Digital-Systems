/**
 * shared/ui.js — Tiện ích giao diện dùng chung cho HTS Digital Systems Lab
 * Chạy trực tiếp qua file:// (không dùng ES modules để tránh lỗi CORS).
 */
(function (global) {
  'use strict';

  var HTSLab = global.HTSLab = global.HTSLab || {};
  var toastTimer = null;

  /**
   * Hiển thị toast nhỏ thông báo khối đang hoạt động
   */
  HTSLab.showToast = function (message, durationMs) {
    if (!message) return;
    var el = document.getElementById('lab-global-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'lab-global-toast';
      el.className = 'lab-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, durationMs || 2200);
  };

  /**
   * Nhấp nháy nhẹ khi giá trị trạng thái thay đổi
   */
  HTSLab.flashElement = function (el) {
    if (!el) return;
    el.classList.remove('lab-flash-change');
    void el.offsetWidth;
    el.classList.add('lab-flash-change');
  };

  /**
   * Chuyển đổi chế độ Tối / Sáng qua biến CSS [data-theme]
   */
  HTSLab.toggleTheme = function (btnEl) {
    var root = document.documentElement;
    var current = root.getAttribute('data-theme') || 'dark';
    var next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    if (btnEl) {
      btnEl.textContent = next === 'dark' ? 'Giao diện: Tối' : 'Giao diện: Sáng';
    }
    return next;
  };
})(window);
