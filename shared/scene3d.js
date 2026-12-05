/**
 * shared/scene3d.js — Helper Three.js dùng chung cho HTS Digital Systems Lab
 * Tối ưu WebGLRenderer và tự động đồng bộ kích thước theo container.
 */
(function (global) {
  'use strict';

  var HTSLab = global.HTSLab = global.HTSLab || {};

  HTSLab.Scene3D = {
    /**
     * Khởi tạo WebGLRenderer chuẩn và gắn ResizeObserver
     */
    createRenderer: function (container, camera) {
      if (!global.THREE || !container) return null;
      var renderer = new global.THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
      });
      var w = container.clientWidth || global.innerWidth;
      var h = container.clientHeight || global.innerHeight;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      if (camera && global.ResizeObserver) {
        var ro = new global.ResizeObserver(function () {
          var nw = container.clientWidth;
          var nh = container.clientHeight;
          if (nw > 0 && nh > 0) {
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
          }
        });
        ro.observe(container);
      }
      return renderer;
    }
  };
})(window);
