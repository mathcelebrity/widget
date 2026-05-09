(function() {
  const script = document.currentScript;
  const apiKey = script.getAttribute("data-api-key");
  const widgetType = script.getAttribute("data-widget") || "solver";
  const height = script.getAttribute("data-height") || "500";

  const iframe = document.createElement("iframe");
  iframe.src = `https://api.mathcelebrity.com/widget/${widgetType}?key=${apiKey}`;
  iframe.width = "100%";
  iframe.height = height;
  iframe.style.border = "none";
  iframe.loading = "lazy";

  script.parentNode.insertBefore(iframe, script);
})();
