/*
 * MathCelebrity widget: the math solver with its scientific keyboard and step-by-step solutions, in a frame on your page.
 *
 *   <script src="https://www.mathcelebrity.com/widget.js" async></script>
 *
 * Options on the script tag: data-subject="geometry", data-keyboard="open", data-color="0b5ed7", data-problem="3x+7=22", data-target="#my-box"
 * No key and no account are needed. Get the code with a preview: https://www.mathcelebrity.com/calculator-widget.php
 */
(function () {
    "use strict";
    var SITE = "https://www.mathcelebrity.com";

    function address(o) {
        var list = [];
        if (o.subject) { list.push("subject=" + encodeURIComponent(o.subject)); }
        if (o.keyboard === "open") { list.push("keyboard=1"); }
        if (o.color) { list.push("color=" + encodeURIComponent(String(o.color).replace(/^#/, ""))); }
        if (o.problem) { list.push("q=" + encodeURIComponent(o.problem)); }
        return SITE + "/solver-widget.php" + (list.length ? "?" + list.join("&") : "");
    }

    function mount(o, place) {
        var frame = document.createElement("iframe");
        frame.src = address(o);
        frame.title = "Math solver by MathCelebrity";
        frame.loading = "lazy";
        frame.style.cssText = "display:block;width:100%;max-width:760px;height:" + (o.keyboard === "open" ? 640 : 200) + "px;border:0";
        // The frame reports its height. Only messages from this frame and from our own site count.
        window.addEventListener("message", function (event) {
            var d = event.data;
            if (event.origin !== SITE || event.source !== frame.contentWindow || !d || d.type !== "mathcelebrity-widget-height") { return; }
            if (typeof d.height === "number" && d.height >= 80 && d.height <= 50000) { frame.style.height = Math.ceil(d.height) + "px"; }
        });
        place(frame);
        return frame;
    }

    // for pages that place the widget themselves: MCWidget({ containerEl: element, subject: "geometry" })
    window.MCWidget = function (options) {
        options = options || {};
        if (!options.containerEl) { return null; }
        options.containerEl.textContent = "";
        return mount(options, function (frame) { options.containerEl.appendChild(frame); });
    };

    var script = document.currentScript;
    if (!script || script.getAttribute("data-manual") !== null) { return; }
    function start() {
        var target = script.getAttribute("data-target"), box = target ? document.querySelector(target) : null;
        mount({
            subject: script.getAttribute("data-subject"), keyboard: script.getAttribute("data-keyboard"),
            color: script.getAttribute("data-color"), problem: script.getAttribute("data-problem")
        }, function (frame) { if (box) { box.appendChild(frame); } else { script.parentNode.insertBefore(frame, script); } });
    }
    if (document.readyState === "loading" && script.getAttribute("data-target")) { document.addEventListener("DOMContentLoaded", start); } else { start(); }
})();
