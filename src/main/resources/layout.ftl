<#import "/wcm.ftl" as wcm/> <@wcm.header authenticated="false"/> <@wcm.menu />
<script type="module" crossorigin src="/lt_painel_fiscal2/resources/js/index.js"></script>
<link rel="stylesheet" crossorigin href="/lt_painel_fiscal2/resources/js/index.css" />

<div id="root"></div>
<script>
  if (window.location.search !== "?edit=true") {
    document.querySelector(".responsive-header-widget ").remove();
    document.querySelector(".menu-main").remove();
  }
</script>
